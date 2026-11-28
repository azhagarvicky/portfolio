// Create data/aruvi.db from data/schema.sql + data/seed.sql.
// Refuses to replace an existing database (so edits are never lost) unless run with --force.
import { DatabaseSync } from 'node:sqlite';
import { existsSync, readFileSync, renameSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dbPath = path.join(root, 'data', 'aruvi.db');
const tmpPath = `${dbPath}.tmp`;

if (existsSync(dbPath) && !process.argv.includes('--force')) {
  console.error(`✗ ${path.relative(root, dbPath)} already exists. Run with --force to rebuild it from seed.sql (this discards edits made in the database).`);
  process.exit(1);
}
if (existsSync(tmpPath)) unlinkSync(tmpPath);

const db = new DatabaseSync(tmpPath);
db.exec(readFileSync(path.join(root, 'data', 'schema.sql'), 'utf8'));
db.exec(readFileSync(path.join(root, 'data', 'seed.sql'), 'utf8'));
db.close();
renameSync(tmpPath, dbPath);

const check = new DatabaseSync(dbPath, { readOnly: true });
const counts = ['products', 'services', 'gallery'].map((t) => `${t}: ${check.prepare(`SELECT count(*) AS n FROM ${t}`).get().n}`);
check.close();
console.log(`✓ Created ${path.relative(root, dbPath)} (${counts.join(', ')})`);
