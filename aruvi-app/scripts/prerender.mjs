// Render the React page to static HTML and place it in dist/index.html, so the
// content is in the page before any JavaScript runs (fast first paint, good for search).
// The browser then hydrates it and React takes over the interactive parts.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distHtml = path.join(root, 'dist', 'index.html');
const ssrDir = path.join(root, 'dist-ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = readFileSync(distHtml, 'utf8');
if (!template.includes('<!--app-->')) {
  console.error('✗ dist/index.html has no <!--app--> placeholder');
  process.exit(1);
}
writeFileSync(distHtml, template.replace('<!--app-->', render()));
rmSync(ssrDir, { recursive: true, force: true });
console.log('✓ Pre-rendered dist/index.html');
