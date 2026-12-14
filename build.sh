#!/usr/bin/env bash
# Build the site for one environment into a folder.
#   ./build.sh uat  dist/uat     → noindex, "UAT" badge, for uat.azhagar.com
#   ./build.sh prod dist/prod    → clean build with sitemap, for azhagar.com
# The GitHub Actions workflows call this; you can also run it locally to look.
set -euo pipefail

ENV="${1:-}"
[[ "$ENV" == uat || "$ENV" == prod ]] && [[ -n "${2:-}" ]] || { echo "Usage: ./build.sh uat|prod <out-dir>"; exit 1; }

DOMAIN="azhagar.com"
[[ "$ENV" == uat ]] && HOST="uat.$DOMAIN" || HOST="$DOMAIN"

ROOT="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$2"
OUT="$(cd "$2" && pwd)"
if [[ "$OUT" == "/" || "$OUT" == "$ROOT" || "$ROOT" == "$OUT"/* ]]; then
  echo "✗ Refusing to build into $OUT — pick an empty folder like dist/$ENV"; exit 1
fi

COMMIT="$(git -C "$ROOT" rev-parse --short HEAD)"

# Every page on the site, as a path under the domain. Add new pages here.
# Plain HTML/CSS/JS project pages, copied as they are.
STATIC_PAGES=("mylai-pantry/" "tracker/")
PAGES=("" "aruvi-ice-cream/" "${STATIC_PAGES[@]}")
# Personal pages: shared by link only, so they stay out of the sitemap and carry
# noindex in production too (it is written into their own index.html).
PRIVATE_PAGES=("azhagar-weds-ramila/" "family-tree/")
# Old addresses kept as folders whose index.html forwards to the new address.
REDIRECTS=("wedding/")

# The Aruvi page is a React app (aruvi-app/): build it first with `npm run build` there.
# Its file names carry content hashes, so browsers always fetch fresh CSS and JS.
ARUVI_DIST="$ROOT/aruvi-app/dist"
[[ -f "$ARUVI_DIST/index.html" ]] || { echo "✗ aruvi-app/dist is missing. Build it first: (cd aruvi-app && npm ci && npm run build)"; exit 1; }

rm -rf "${OUT:?}"/* "$OUT"/.[!.]* 2>/dev/null || true
cp -R "$ROOT"/index.html "$ROOT"/style.css "$ROOT"/script.js "$ROOT"/assets "$OUT"/
cp -R "$ARUVI_DIST" "$OUT/aruvi-ice-cream"
for page in "${STATIC_PAGES[@]}" "${PRIVATE_PAGES[@]}" "${REDIRECTS[@]}"; do cp -R "$ROOT/${page%/}" "$OUT/${page%/}"; done
# Plain CSS/JS files keep their names, so tag them with the commit to skip stale browser caches
for page in "" "${STATIC_PAGES[@]}" "${PRIVATE_PAGES[@]}"; do
  perl -pi -e "s#(href|src)=\"(style\\.css|script\\.js)\"#\$1=\"\$2?v=$COMMIT\"#g" "$OUT/${page}index.html"
done
find "$OUT" \( -name '.gitkeep' -o -name '.DS_Store' \) -delete
echo "$COMMIT $(date -u +%Y-%m-%dT%H:%M:%SZ) $ENV" > "$OUT/version.txt"

if [[ "$ENV" == uat ]]; then
  # Keep UAT out of search results with noindex on every page. Crawlers have to be able
  # to fetch a page to see its noindex, so robots.txt blocks only the image folders.
  printf 'User-agent: *\nDisallow: /assets/\nDisallow: /aruvi-ice-cream/images/\nDisallow: /mylai-pantry/images/\n' > "$OUT/robots.txt"
  BADGE="<div style=\"position:fixed;top:calc(env(safe-area-inset-top,0px) + 62px);left:50%;transform:translateX(-50%);z-index:300;padding:6px 10px;border-radius:999px;background:#FF4B3E;color:#fff;font:600 11px/1 ui-monospace,Menlo,monospace;letter-spacing:.1em;pointer-events:none\">UAT · $COMMIT</div>"
  for page in "${PAGES[@]}" "${PRIVATE_PAGES[@]}"; do
    perl -0pi -e 's#<head>#<head>\n<meta name="robots" content="noindex, nofollow">#; s#<title>#<title>[UAT] #' "$OUT/${page}index.html"
    BADGE="$BADGE" perl -0pi -e 's#</body>#$ENV{BADGE}\n</body>#' "$OUT/${page}index.html"
  done
  # Link previews of a UAT page should show UAT's own image, which exists before release
  perl -pi -e 's#(<meta (?:property="og:(?:url|image)"|name="twitter:image") content=")https://azhagar\.com/#$1https://uat.azhagar.com/#' "$OUT/aruvi-ice-cream/index.html"
  for page in "${STATIC_PAGES[@]}" "${PRIVATE_PAGES[@]}"; do
    perl -pi -e 's#(<meta (?:property="og:(?:url|image)"|name="twitter:image") content=")https://azhagar\.com/#$1https://uat.azhagar.com/#' "$OUT/${page}index.html"
  done
else
  printf 'User-agent: *\nAllow: /\n\nSitemap: https://%s/sitemap.xml\n' "$HOST" > "$OUT/robots.txt"
  {
    echo '<?xml version="1.0" encoding="UTF-8"?>'
    echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    for page in "${PAGES[@]}"; do
      echo "  <url><loc>https://$HOST/$page</loc><lastmod>$(date -u +%Y-%m-%d)</lastmod></url>"
    done
    echo '</urlset>'
  } > "$OUT/sitemap.xml"
fi

echo "Built $ENV ($COMMIT) into $OUT"
