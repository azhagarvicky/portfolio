# Azhagar — portfolio site

A scroll-animated portfolio in plain HTML/CSS/JS (GSAP + ScrollTrigger + Lenis from CDN, no build step).

```
index.html   page content — edit text here
style.css    colours, fonts, layout
script.js    all animation
assets/      your photo and videos go here
```

## Preview locally

```bash
python3 -m http.server 5173
```

Then open http://localhost:5173. (Opening `index.html` directly also works, but video scrubbing is smoother through a server.)

## Make it yours

**1. Your photo** — save a portrait as `assets/me.jpg` (3:4, about 1200×1600). It replaces the silhouette automatically.

**2. Showreel walk-in** — the Showreel section plays `assets/walk/000–099.webp` as you scroll: 100 transparent frames cut from a green-screen AI video (Kling). To replace it, make a new vertical video of you on a plain green background, keep it around 5 seconds, and ask Claude to regenerate the frames.

**3. Projects** — the "Selected work" section is hidden for now: in `index.html` it sits inside `<template id="work-hidden">`. To show it, delete the `<template>` and `</template>` lines, then change each card's title, description, tool icons and year. To show a real clip, put a video inside `.card__media`:

```html
<video src="assets/work-1.mp4" muted loop playsinline></video>
```

It plays on hover (desktop) or when visible (phone). An `<img>` works too.

**4. Skills** — each tile in the "Software I think in" section has a label (`Daily driver`, `Advanced`…) and a bar length (`--lvl: .95`). Delete or duplicate tiles freely. Available icons: `ic-figma`, `ic-pr`, `ic-ae`, `ic-ps`, `ic-ai`, `ic-lr`, `ic-davinci`, `ic-blender`.

**5. Name, email, socials** — search `index.html` for:
- `Azhagar` (nav logo, hero name ×2, `data-name` on the reel section, title)
- `azhagar154@gmail.com` (4 places in the contact section)
- the Instagram / LinkedIn / YouTube links

## Aruvi Ice Cream & Aari Works page

A separate shop website served at `/aruvi-ice-cream/`
(UAT: https://uat.azhagar.com/aruvi-ice-cream/ · production: https://azhagar.com/aruvi-ice-cream/).
Built with **React** (food-delivery layout like Mylai Pantry: search, filters, ADD buttons and a list sent on
WhatsApp; no prices, payments or delivery), content stored in **SQLite**, pre-rendered to static HTML at build time.

```
aruvi-app/data/aruvi.db        the content database (shop details, brands, products, services, gallery)
aruvi-app/data/schema.sql      table definitions, with the rules each row must follow
aruvi-app/data/seed.sql        the starting content (used only by `npm run db:reset`)
aruvi-app/src/components/      the page: TopBar, ShopHead, Catalogue, Sections, ListUI, Overlays, Footer
aruvi-app/src/lib/list.js      the customer's list (kept in their browser) and the WhatsApp message
aruvi-app/src/index.css        all styles: colours, fonts, layout
aruvi-app/public/images/       product, shop and Aari pictures
aruvi-app/scripts/             SQLite export, pre-render, database reset
```

How a build works: `npm run build` reads `aruvi.db` (failing on any broken row or missing picture),
builds the React app with Vite, renders it to HTML, and writes `aruvi-app/dist/`. `build.sh` then
places that at `/aruvi-ice-cream/`. GitHub Actions does all of this on every push, so UAT updates itself.

**Change content (no code):** open `aruvi-app/data/aruvi.db` in the free
[DB Browser for SQLite](https://sqlitebrowser.org), edit rows, *Write Changes*, then commit and push.
Or ask Claude to change it.
- **Shop location (filled in):** `address`, `locality`, `street`, `postal_code`, `latitude`/`longitude`,
  `hours`, `opens`/`closes` and `maps_url` come from the shop's Google Business Profile
  (https://share.google/196c9OygGvQRs9rBi). They drive the map, Get directions, "Open now" and the
  Google business data. Keep them identical to the Google listing.
- **Contact details:** fill `phone` and `whatsapp` in the `shop` table
  (numbers with +91). The WhatsApp, Call and Directions buttons, "Send on WhatsApp" for the list,
  the "Being added" labels and the Google business data all switch over by themselves.
- **Brands:** each row in `brands` is a round "Shop by brand" tile (`blurb`, `image`) and a filter chip.
- **Products:** add a row to `products`. `group_slug` decides the filter (`ice-cream` or `dairy`);
  set `active = 0` to hide one without deleting it. Use the exact name printed on the pack, and set
  `image_kind = 'photo'` once the picture is a real photo of the pack (the "Representative" label goes away).

**Run it on this Mac** (Node.js lives in `.tools/`, not installed system-wide):
```bash
export PATH="$PWD/.tools/node/bin:$PATH"; cd aruvi-app && npm ci && npm run dev
```

- **Search:** `build.sh` adds `noindex` to every UAT page and lists every page in the production
  sitemap. A new page has to be added to `PAGES` in `build.sh`.

## Mylai Pantry (Chennai home-foods shop)

An online-order website for a friend's home-food kitchen, served at `/mylai-pantry/`
(UAT: https://uat.azhagar.com/mylai-pantry/ · production: https://azhagar.com/mylai-pantry/).
"Mylai Pantry" is a placeholder brand name. Plain HTML/CSS/JS, no build step.

```
mylai-pantry/index.html    page text: hero, how to order, delivery, FAQ
mylai-pantry/script.js     THE SHOP DATA at the top: WhatsApp number, delivery charges, categories, products
mylai-pantry/style.css     colours, fonts, layout
mylai-pantry/images/products/<n>.webp  one square photo per product (800×800), numbered as in the price list
mylai-pantry/images/og.jpg the WhatsApp/social link preview
```

- **Photos:** one square photo per product in `images/products/<n>.webp` (800×800), numbered as in the price list.
  Tapping a product opens it large. To change one, replace that file. `PICKS` and `COVER` in `script.js` choose
  which photos appear in the round "Inspiration" row and on the category tiles.
- **Prices and products:** edit the `PRODUCTS` list at the top of `script.js` (name, Tamil name, category, price, one-line description).
- **Where orders go:** put the shop's WhatsApp number in `SHOP.whatsapp` (e.g. `'919876543210'`). While it is
  empty, the order opens WhatsApp and the customer picks the chat to send it to.
- **Delivery:** `SHOP.freeDeliveryAt` and `SHOP.deliveryFee`. Orders are accepted for every Chennai pincode (600xxx), checked by `isServed` in `script.js`. `AREAS` there only gives friendly area names for common pincodes.
- **Current location:** the 📍 in the search bar, "Use my current location" under the pincode checker and in the
  checkout ask the phone for its location (free browser feature), look up the pincode and street with OpenStreetMap
  (free, no key), and add a Google Maps link to the WhatsApp order. If location is blocked or off, a pop-up shows how
  to turn it on. Nothing about the location is stored.
- The cart lives in the visitor's browser; nothing is charged on the site. Payment is agreed on WhatsApp.

## Wedding page (Azhagarsamy ❤ Ramila)

The engagement invitation at `/azhagar-weds-ramila/`
(UAT: https://uat.azhagar.com/azhagar-weds-ramila/ · production: https://azhagar.com/azhagar-weds-ramila/).
The old `/wedding/` address forwards there (`wedding/index.html` is only a redirect).
Plain HTML/CSS/JS like the main page, **locked behind a secret code**.

The invitation is encrypted (AES-256-GCM, key from the code via PBKDF2-SHA256, 600,000 rounds).
The published page holds only a code screen and the encrypted invitation, so without the code
nobody can read it, not even in the page source or on GitHub. The code itself is stored nowhere.
Still readable without the code: the link-preview title, tagline and `assets/og.jpg` (names only).

```
private/azhagar-weds-ramila.html  THE READABLE INVITATION: edit this one. Lives only on this Mac
                                  (git ignores private/), never on GitHub.
private/couple.webp               the couple photo; embedded in the encrypted page when locked
tools/lock-invite.mjs             encrypts it into azhagar-weds-ramila/index.html
azhagar-weds-ramila/index.html    generated: code screen + encrypted invitation (don't edit)
azhagar-weds-ramila/style.css     colours, fonts, layout
azhagar-weds-ramila/script.js     countdown, calendar, WhatsApp RSVP, kolam, thoranam, petals
azhagar-weds-ramila/assets/       og.jpg (the WhatsApp link preview) and any photo you add
```

**Change the date, venue or story:** edit the JSON block marked `EDIT YOUR DETAILS HERE` in
`private/azhagar-weds-ramila.html`, then lock it and push:

```bash
.tools/node/bin/node tools/lock-invite.mjs
```

It asks for the secret code (or reads `WEDDING_CODE`). Every place on the page that shows the date,
time, venue, map button, calendar invite and RSVP message reads from that block. Set `"draft": false`
once the details are final to remove the "sample details" note. Add parents' names under `families`
to show the "With the blessings of" section. `"photo": "private/couple.webp"` shows the framed photo
between the event and the story; the lock script embeds it inside the encrypted page, so it is never a
public file. To change the photo, replace `private/couple.webp` and lock again.

- **New computer, or the private copy is lost:** `.tools/node/bin/node tools/lock-invite.mjs --unlock`
  rebuilds `private/azhagar-weds-ramila.html` from the published page (needs the code).
- **Change the code:** run the lock command with the new code. The footer button and the invitation
  both check against the encrypted page, so nothing else needs changing.
- **Footer Wedding button:** on the main page, the footer's *Wedding* button asks for the code, checks
  it by decrypting the invitation, and opens it without asking again in that browser tab.
- The page is listed in `PRIVATE_PAGES` in `build.sh`: it carries `noindex` and stays out of the sitemap.
- An 8-digit code is fine against anyone casually opening the link. Someone determined who guesses
  it is a date could try codes offline, so use a longer code if the details ever become sensitive.

### Guest replies and reminders (Google Sheet)

The invitation's form ("Will you join us?") saves each guest to the Google Sheet
**Azhagarsamy ❤ Ramila · Engagement guests** in your Google Drive, through a small Google Apps
Script attached to that sheet (`tools/reminders.gs`, a copy of what is pasted there).

- **Guests tab:** name, attending, guest count, email or WhatsApp number, note. Submitting again with the
  same email or number updates that row.
- **Settings tab:** event date/time, venue, map link, reminder hours, the on/off switch, and the form key
  (which must match `reminders.key` in the private invitation).
- Guests who choose **email** get a confirmation, then reminders before the event (default: 24 hours
  and 3 hours before), sent from your Gmail (about 100 emails a day allowed).
- For guests who choose **WhatsApp**, you get an email at reminder time with a "Send on WhatsApp"
  button per guest: tap it on your phone and press send.
- Every note or question a guest leaves is emailed to you straight away.
- Reminders only go out while **Reminders on** is `TRUE` in Settings (it starts `FALSE` while the date is a sample).

**One-time setup (in the sheet):** Extensions → Apps Script → paste `tools/reminders.gs` over the
sample code → Save → choose `setup` and press Run (approve with your Google account; on "Google hasn't
verified this app" choose Advanced → Go to …) → Deploy → New deployment → type **Web app**, Execute as
**Me**, Who has access **Anyone** → Deploy. Put the web-app URL in `reminders.endpoint` in the private
invitation and lock it again.

## Family Tree (private)

A family tree at `/family-tree/`, linked from the footer's *Private* column
(UAT: https://uat.azhagar.com/family-tree/ · production: https://azhagar.com/family-tree/).
Plain HTML/CSS/JS, no build step. It exists so that when you meet a relative you can place
them straight away: who they are, how they are related, and which place (ஊர்) they are from.

```
family-tree/index.html   the code screen, the tree and the person pop-up (read only)
family-tree/script.js    GATE, PEOPLE and TREE at the top — edit those; behaviour below
family-tree/style.css    colours, fonts, layout
family-tree/photos/      permanent photos, e.g. photos/appa.jpg
```

**The code screen.** Before the tree opens it asks for two things: the owner name (frozen on
`AZHAGARSAMY`) and the date of birth. The date can be typed as eight digits (`07101998`) or picked
from the page's own calendar, which has month and year menus so a year of birth is two taps away, and
refuses dates still to come. Once opened it does not ask again in that browser tab.

**Change who is in the tree:** edit the three blocks at the top of `script.js`.

- `GATE` — the owner name and the date of birth that opens it.
- `PEOPLE` — one entry per person: `id` (fixed, e.g. `FT-07` — see below), `name`, `relation`
  (free text, e.g. `Father`), `ta` (the Tamil word,
  e.g. `அப்பா`), `also` (any further relationships that apply, as
  `[{ relation: "Maternal uncle's son", ta: 'மாமா மகன்' }]` — Raja is both), `gender`,
  `dob` written `DD-MM-YYYY` and shown as `DD/MM/YYYY`, `died` (empty for someone living), `photo`,
  `mobile`, `village` (their place, shown as
  **Place**), and country / state / district / city / pin. Each address is one panel in the pop-up, with a
  **Open in Maps** button that hands the whole address to Google Maps. **The age is never typed** — it is worked out from `dob`, so it is right every year. The
  mobile number shows in the pop-up as a tap-to-call link.
- `moved` — only for someone who married into another place. Give them
  `moved: { village: 'Ponnamaravathi', city: '', state: 'Tamil Nadu', country: 'India', pin: '' }`
  and their pop-up shows two addresses under **Address** — **பிறந்த வீடு · Born home** (the fields
  above) and **புகுந்த வீடு · Married home**, each one box read straight down — while their card reads
  `Panangulam → Ponnamaravathi`. Both places are searchable.
- `TREE` — the shape, as a list of branches. Each branch has a `title` (Tamil) and `titleEn`, a
  `couple` side by side, and everyone under its `children` hanging below. Today there are two:
  அப்பா வழி and அம்மா வழி. Someone who belongs in both — Raja is Akka's husband *and* Narayanan's
  son — is listed in both, the second time as `{ person: 'raja', again: true }`, which marks that
  card with a small ↑ so it reads as the same man, not a second one.
  Add a person to `PEOPLE`, then put their key in `TREE`.

**On a phone.** Under 720px the same tree is laid out as an indented list, top to bottom: full-width
cards at full size, a couple one above the other joined by the gold knot, children on a rail under
their parents. There is no zooming there — nothing is scaled, so nothing is too small to read, and
the page never scrolls sideways. The canvas with its Fit / zoom controls is the wider-screen layout.

**Birthdays.** When someone's `dob` falls on today's date the page says so on its own: a line
across the top — *🎂 Arjun (16) has a birthday today*, with a **Show** button that scrolls to them —
their card gets a gold edge and a cake, and a few seconds of confetti falls when the tree opens.
Several on one day are listed together. Someone who has passed away is never celebrated, and
confetti is skipped for anyone who asks for reduced motion.

**Every person has an ID.** `FT-01` at the top of the tree down to `FT-18`, shown as a chip in their
pop-up (tap it to copy) and searchable from the header. It is the way to ask for a correction without
ambiguity — "FT-05 is called Revathi, born 12-03-1994" — because two relatives can share a name but
not an ID. IDs are fixed in `PEOPLE` and never change when people are added; give a new person the
next free number.

**Photos.** Put a square photo (about 600×600) in `family-tree/photos/` and point a `photo` at it.
The convention is the person's ID, e.g. `photo: 'photos/ft-07.jpg'`. If the file is not there the box
falls back to the person's initial, so a missing photo never shows as a broken picture. Photos come
only from that folder — the pop-up has no upload button, so a relative cannot put a picture of
themselves into someone else's browser by accident.

**Someone who has passed away.** Give them `died: '12-03-2008'` (or `gone: true` if the date is not
known). Their card is marked without being opened: a gold top edge, a *Late* chip before the name, the
photo in black and white, and the age box showing the years they lived rather than their age today. The
pop-up repeats it — *✦ Passed away · 1928 – 2008 · Lived 79 years* — shows **Age reached** instead of
**Age**, and leaves the mobile number out.

**Hovering a card.** On a mouse or trackpad the card lifts, grows a little and leans towards the
pointer in 3D, with the photo and name standing out in front of it. Touch screens and anyone who asks
for reduced motion get the page still.

- **The page is read only.** Tapping a person shows their details; nobody can change anything from the
  page, and nothing is stored in the visitor's browser. Corrections come to you by message, quoting the
  ID — "FT-05 is Revathi, born 12-03-1994" — and go into `PEOPLE` in `script.js`. If relatives should
  be able to send photos and details themselves one day, that needs a backend: the Google Apps Script +
  Sheet behind the wedding RSVP (`tools/reminders.gs`) is the pattern already used in this repo.
- **The code screen is a doorbell, not a lock.** `PEOPLE` is part of the published page, so anyone with
  the link can read every name, date of birth, mobile number and ஊர் in the page source without typing
  the date of birth. Real details are in there now (FT-07), so this is the next thing worth doing:
  encrypt it the way the wedding invitation is (`tools/lock-invite.mjs`, AES-256-GCM, key from a code).
- The page is listed in `PRIVATE_PAGES` in `build.sh`: it carries `noindex` and stays out of the sitemap.

## UAT and production

| Environment | URL | Updates when | Hosted by |
|---|---|---|---|
| UAT | https://uat.azhagar.com | **Automatically**, on every push to `main` | `azhagarvicky/portfolio` (this repo) |
| Production | https://azhagar.com | **Only when you release** | `azhagarvicky/portfolio-production` |

```bash
git add -A && git commit -m "Describe the change"
git push              # → uat.azhagar.com updates in ~1 minute
./release.sh          # → azhagar.com gets exactly what is on UAT (asks first)
```

- No terminal? On GitHub open **portfolio-production → Actions → Deploy production → Run workflow**.
- **Roll back:** `./release.sh <older-commit>`, or paste that commit into the workflow's "ref" box.
- UAT shows a red "UAT · commit" badge and `[UAT]` in the tab title, and is hidden from search engines. Both sites serve `/version.txt` with the live commit.
- `./build.sh uat dist/uat` builds a copy locally if you want to inspect the output.

### DNS (GoDaddy → Domain → DNS → DNS Records)

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | azhagarvicky.github.io |
| CNAME | uat | azhagarvicky.github.io |

Leave the NS, SOA, `_domainconnect` and `_dmarc` records as they are.
