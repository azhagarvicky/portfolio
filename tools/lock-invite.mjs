#!/usr/bin/env node
/*
  Locks the wedding invitation behind the secret code.

  The readable invitation lives only on this computer, in private/azhagar-weds-ramila.html
  (git ignores that folder, so it never reaches the public GitHub repo). This script
  encrypts everything inside its <body> with AES-256-GCM, using a key made from the
  secret code with PBKDF2-SHA256, and writes azhagar-weds-ramila/index.html: the same
  <head> (title, link preview), a code screen, and the encrypted invitation.
  The code itself is never written anywhere.

    WEDDING_CODE=xxxxxxxx node tools/lock-invite.mjs            lock (after editing the private copy)
    WEDDING_CODE=xxxxxxxx node tools/lock-invite.mjs --unlock   rebuild the private copy from the
                                                                published page (e.g. on a new computer)
  Without WEDDING_CODE it asks for the code. Spaces and capitals in the code don't matter.
  A photo set as "photo": "private/NAME.webp" in the details is embedded and encrypted too.
*/
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash, webcrypto } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';

const { subtle } = webcrypto;
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAGE_DIR = join(ROOT, 'azhagar-weds-ramila');
const SRC = join(ROOT, 'private', 'azhagar-weds-ramila.html');
const OUT = join(PAGE_DIR, 'index.html');
const ITERATIONS = 600000;

const b64 = (bytes) => Buffer.from(bytes).toString('base64');
const unb64 = (text) => new Uint8Array(Buffer.from(text, 'base64'));
const normalize = (code) => code.replace(/\s+/g, '').toLowerCase();

async function askCode() {
  if (process.env.WEDDING_CODE) return normalize(process.env.WEDDING_CODE);
  if (!process.stdin.isTTY) throw new Error('Set WEDDING_CODE to the secret code.');
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const code = await rl.question('Secret code: ');
  rl.close();
  return normalize(code);
}

async function keyFor(code, salt) {
  const base = await subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

function split(html) {
  const open = html.indexOf('<body>');
  const close = html.lastIndexOf('</body>');
  if (open < 0 || close < 0) throw new Error('Expected <body> and </body> in the page.');
  return { head: html.slice(0, open), body: html.slice(open + 6, close), tail: html.slice(close + 7) };
}

// Photos named like "photo": "private/couple.webp" are read from the private folder and put
// inside the page as data, so they are encrypted with it and never published as files.
function inlinePrivatePhotos(html) {
  const types = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };
  return html.replace(/("photo"\s*:\s*")private\/([^"]+)(")/g, (_, open, name, close) => {
    const file = join(ROOT, 'private', name);
    const type = types[name.split('.').pop().toLowerCase()];
    if (!type) throw new Error(`Unsupported photo type: ${name} (use .webp, .jpg or .png)`);
    if (!existsSync(file)) throw new Error(`Photo not found: private/${name}`);
    return `${open}data:${type};base64,${readFileSync(file).toString('base64')}${close}`;
  });
}

// Tag the page's own CSS/JS with a hash of their content, so a browser never pairs a new
// invitation with an old cached file. (script.js sits inside the encrypted part.)
function versionAssets(html) {
  const v = (file) => createHash('sha256').update(readFileSync(join(PAGE_DIR, file))).digest('hex').slice(0, 8);
  return html
    .replace('href="style.css"', `href="style.css?v=${v('style.css')}"`)
    .replace('src="script.js"', `src="script.js?v=${v('script.js')}"`);
}

const LOCK_CSS = `<style id="lock-css">
.lock{min-height:100vh;min-height:100svh;display:grid;place-items:center;padding:24px 16px;background:radial-gradient(60vmax 48vmax at 8% -4%,#FADAD0 0%,transparent 62%),radial-gradient(52vmax 44vmax at 100% 18%,#FCEAD8 0%,transparent 60%),radial-gradient(70vmax 60vmax at 50% 112%,#F8DCD4 0%,transparent 62%),var(--ivory)}
.lock__card{position:relative;width:min(420px,100%);padding:36px 26px 30px;text-align:center;background:var(--card);border:1px solid var(--card-line);border-radius:30px;box-shadow:var(--shadow)}
.lock__card::before{content:"";position:absolute;inset:7px;border:1px solid rgba(176,130,54,.2);border-radius:23px;pointer-events:none}
.lock__heart{width:40px;height:36px;margin:0 auto 14px;color:#D9808C}
.lock__title{margin:.3em 0 0;font:italic 400 clamp(2.3rem,9vw,2.9rem)/1.05 var(--serif);color:var(--ink)}
.lock__title em{font:italic 400 1em/1 var(--serif);color:var(--rose)}
.lock__ta{margin:.4em 0 0;font:600 1rem/1.5 var(--tamil);color:var(--gold)}
.lock__lede{margin:14px 0 20px;font-size:.98rem;color:var(--body)}
.lock__input{text-align:center;font-size:20px;letter-spacing:.2em}
.lock__input::placeholder{font-size:16px;letter-spacing:.06em}
.lock__input.is-wrong{border-color:#B3261E;animation:lock-shake .42s}
@keyframes lock-shake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.lock__error{margin:10px 0 0;font-size:.88rem;color:#B3261E}
.lock__go{width:100%;min-height:52px;margin-top:16px}
.lock__go:disabled{opacity:.7;cursor:progress}
@media (prefers-reduced-motion:reduce){.lock__input.is-wrong{animation:none}}
</style>
`;

const LOCK_SCREEN = `
<main class="lock" id="lock">
  <form class="lock__card" novalidate>
    <svg class="lock__heart" viewBox="0 0 32 29" aria-hidden="true"><path d="M16 28.5C6 21.2 0 15.6 0 9.1 0 4 3.9 0 8.7 0c3.2 0 6 1.8 7.3 4.4C17.3 1.8 20.1 0 23.3 0 28.1 0 32 4 32 9.1c0 6.5-6 12.1-16 19.4z" fill="currentColor"/></svg>
    <p class="eyebrow">Private invitation</p>
    <h1 class="lock__title">You're <em>invited</em></h1>
    <p class="lock__ta" lang="ta">அன்புடன் அழைக்கிறோம்</p>
    <p class="lock__lede">This invitation is for family and friends. Enter the secret code shared with you to open it.</p>
    <label><span class="sr-only">Secret code</span><input class="lock__input" name="code" type="text" inputmode="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Secret code" required></label>
    <p class="lock__error" role="alert" hidden></p>
    <button class="btn btn--solid lock__go" type="submit">Open invitation</button>
    <noscript><p class="lock__error">Please turn on JavaScript to open this invitation.</p></noscript>
  </form>
</main>
`;

// Runs in the browser: unlocks with a key saved by the footer button (or earlier in this tab),
// or with the code typed here, then puts the invitation in place of the code screen.
const UNLOCK_JS = `<script data-unlock>
(() => {
  const sealed = JSON.parse(document.getElementById('sealed').textContent);
  const lock = document.getElementById('lock');
  const form = lock.querySelector('form');
  const input = form.elements.code;
  const error = lock.querySelector('.lock__error');
  const go = lock.querySelector('.lock__go');
  const SAVED = 'wedding-key';
  const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const text = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const fail = (msg) => {
    error.textContent = msg;
    error.hidden = false;
    input.classList.remove('is-wrong');
    void input.offsetWidth;
    input.classList.add('is-wrong');
    input.select();
  };
  const busy = (on) => { go.disabled = on; go.textContent = on ? 'Opening…' : 'Open invitation'; };

  async function open(key) {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(sealed.iv) }, key, bytes(sealed.data));
    return new TextDecoder().decode(plain);
  }
  function show(html) {
    lock.remove();
    document.body.insertAdjacentHTML('afterbegin', html);
    // Scripts added as HTML don't run on their own: re-create the invitation's scripts
    document.querySelectorAll('body script').forEach((old) => {
      if (old.id === 'sealed' || old.hasAttribute('data-unlock')) return;
      if (old.type && old.type !== 'text/javascript' && old.type !== 'module') return;
      const s = document.createElement('script');
      for (const a of old.attributes) s.setAttribute(a.name, a.value);
      s.async = false;
      s.text = old.text;
      old.replaceWith(s);
    });
    window.scrollTo(0, 0);
  }
  async function tryKey(key) {
    try { show(await open(key)); return true; } catch { return false; }
  }

  if (!window.crypto || !crypto.subtle) {
    fail('Please open this page over https to continue.');
    return;
  }

  let saved = null;
  try { saved = sessionStorage.getItem(SAVED); } catch {}
  if (saved) {
    busy(true);
    crypto.subtle.importKey('raw', bytes(saved), 'AES-GCM', false, ['decrypt'])
      .then(tryKey)
      .catch(() => false)
      .then((ok) => {
        if (ok) return;
        try { sessionStorage.removeItem(SAVED); } catch {}
        busy(false);
        input.focus();
      });
  } else {
    input.focus();
  }

  input.addEventListener('input', () => { error.hidden = true; input.classList.remove('is-wrong'); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = input.value.replace(/\\s+/g, '').toLowerCase();
    if (!code) { fail('Please enter the secret code.'); return; }
    busy(true);
    try {
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']);
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: bytes(sealed.salt), iterations: sealed.iter, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, true, ['decrypt']);
      const html = await open(key);
      try { sessionStorage.setItem(SAVED, text(await crypto.subtle.exportKey('raw', key))); } catch {}
      show(html);
    } catch {
      busy(false);
      fail('That code doesn’t match. Please check it and try again.');
    }
  });
})();
</script>
`;

async function lock() {
  if (!existsSync(SRC)) throw new Error(`Missing ${SRC}. Run with --unlock to recreate it from the published page.`);
  const code = await askCode();
  if (!code) throw new Error('The code is empty.');
  const { head, body, tail } = split(versionAssets(inlinePrivatePhotos(readFileSync(SRC, 'utf8'))));
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const key = await keyFor(code, salt);
  const data = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(body)));
  const sealed = JSON.stringify({ v: 1, iter: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(data) });

  // Round-trip check before writing anything
  const back = new TextDecoder().decode(await subtle.decrypt({ name: 'AES-GCM', iv }, key, data));
  if (back !== body) throw new Error('Round-trip check failed; nothing written.');

  const notice = '<!-- Generated by tools/lock-invite.mjs from private/azhagar-weds-ramila.html.\n     The invitation below is encrypted with the secret code. Edit the private copy, not this file. -->\n';
  const lockedHead = head.replace('</head>', `${LOCK_CSS}</head>`);
  const page = `${lockedHead}<body>\n${notice}${LOCK_SCREEN}<script id="sealed" type="application/json">${sealed}</script>\n${UNLOCK_JS}</body>${tail}`;
  writeFileSync(OUT, page);
  console.log(`Locked ${OUT.replace(ROOT + '/', '')} (${(data.length / 1024).toFixed(1)} KB encrypted, ${ITERATIONS.toLocaleString()} PBKDF2 rounds).`);
}

async function unlock() {
  if (existsSync(SRC) && !process.argv.includes('--force')) throw new Error(`${SRC} already exists. Add --force to overwrite it.`);
  const html = readFileSync(OUT, 'utf8');
  const m = html.match(/<script id="sealed" type="application\/json">([\s\S]*?)<\/script>/);
  if (!m) throw new Error('No encrypted invitation found in the published page.');
  const sealed = JSON.parse(m[1]);
  const code = await askCode();
  const key = await keyFor(code, unb64(sealed.salt));
  let body;
  try {
    body = new TextDecoder().decode(await subtle.decrypt({ name: 'AES-GCM', iv: unb64(sealed.iv) }, key, unb64(sealed.data)));
  } catch {
    throw new Error('That code does not open the invitation.');
  }
  const { head, tail } = split(html);
  const strip = (s) => s.replace(/(style\.css|script\.js)\?v=[0-9a-f]{8}/g, '$1');
  const source = `${strip(head.replace(/<style id="lock-css">[\s\S]*?<\/style>\n/, ''))}<body>${strip(body)}</body>${tail}`;
  mkdirSync(dirname(SRC), { recursive: true });
  writeFileSync(SRC, source);
  console.log(`Recreated ${SRC.replace(ROOT + '/', '')}.`);
}

(process.argv.includes('--unlock') ? unlock() : lock()).catch((err) => {
  console.error(`✗ ${err.message}`);
  process.exit(1);
});
