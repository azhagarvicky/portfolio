// Read the SQLite content database and write src/content.generated.json for React.
// Runs before every dev server start and build. Fails loudly on bad data so a
// broken database can never reach UAT.
import { DatabaseSync } from 'node:sqlite';
import { existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dbPath = path.join(root, 'data', 'aruvi.db');
const outPath = path.join(root, 'src', 'content.generated.json');
const fail = (msg) => { console.error(`✗ ${msg}`); process.exit(1); };

if (!existsSync(dbPath)) fail('data/aruvi.db is missing. Create it with: npm run db:reset');

const db = new DatabaseSync(dbPath, { readOnly: true });
const all = (sql) => db.prepare(sql).all().map((row) => ({ ...row }));

const integrity = db.prepare('PRAGMA integrity_check').get();
if (Object.values(integrity)[0] !== 'ok') fail(`Database integrity check failed: ${JSON.stringify(integrity)}`);
const brokenLinks = all('PRAGMA foreign_key_check');
if (brokenLinks.length) fail(`Rows point at brands or groups that don't exist: ${JSON.stringify(brokenLinks)}`);

const shop = { ...db.prepare('SELECT * FROM shop WHERE id = 1').get() };
if (!shop.name) fail('The shop table needs its one row (id = 1).');
delete shop.id;

const content = {
  shop,
  brands: all('SELECT slug, name, owner, blurb, image FROM brands ORDER BY sort'),
  groups: all('SELECT slug, label FROM product_groups ORDER BY sort'),
  products: all(`
    SELECT p.id, p.name, p.tamil_name AS tamilName, b.name AS brand, b.slug AS brandSlug, p.group_slug AS group_,
           p.description, p.image, p.image_alt AS imageAlt, p.image_kind AS imageKind,
           p.width, p.height, p.cta_label AS ctaLabel, p.wa_message AS waMessage
      FROM products p JOIN brands b ON b.slug = p.brand_slug
     WHERE p.active = 1
     ORDER BY p.sort`).map(({ group_, ...p }) => ({ ...p, group: group_ })),
  services: all(`
    SELECT slug, name, description, image, image_alt AS imageAlt, image_kind AS imageKind,
           width, height, cta_label AS ctaLabel, wa_message AS waMessage
      FROM services ORDER BY sort`),
  gallery: all(`
    SELECT id, image, image_alt AS imageAlt, caption, kind, layout, width, height
      FROM gallery ORDER BY sort`),
};
db.close();

// Every picture the database mentions must exist in public/
const images = [...content.brands, ...content.products, ...content.services, ...content.gallery].map((r) => r.image);
const missing = [...new Set(images)].filter((img) => !existsSync(path.join(root, 'public', img)));
if (missing.length) fail(`Pictures listed in the database but not in public/: ${missing.join(', ')}`);

writeFileSync(outPath, `${JSON.stringify(content, null, 2)}\n`);
console.log(`✓ Content from SQLite: ${content.products.length} products, ${content.services.length} services, ${content.gallery.length} gallery pictures`);
