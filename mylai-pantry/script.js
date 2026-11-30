/* Mylai Pantry: product list, cart and WhatsApp checkout. No build step. */
(() => {
  'use strict';

  /* ===================== EDIT THE SHOP HERE ===================== */
  const SHOP = {
    // WhatsApp number that receives orders, with country code and no + or spaces (e.g. '919876543210').
    // Left empty, the order opens WhatsApp and lets the customer pick the chat to send it to.
    whatsapp: '',
    freeDeliveryAt: 499, // ₹: orders at or above this ship free
    deliveryFee: 40,     // ₹: charged below that
  };

  const CATS = [
    { id: 'podi',    name: 'Podis & Masalas',   ta: 'பொடி & மசாலா',      color: '#B8322A', tint: '#F6DFD6' },
    { id: 'mix',     name: 'Instant Mixes',     ta: 'இன்ஸ்டன்ட் மிக்ஸ்', color: '#C98A0E', tint: '#F8EAC4' },
    { id: 'chutney', name: 'Chutneys',          ta: 'சட்னி',             color: '#2F6B3A', tint: '#DCEBD9' },
    { id: 'bake',    name: 'Cookies & Bakes',   ta: 'குக்கீஸ் & கேக்',    color: '#8A5A2B', tint: '#EEDFCC' },
    { id: 'snack',   name: 'Snacks & Sweets',   ta: 'தின்பண்டம்',         color: '#D4672A', tint: '#F8E0CF' },
  ];

  // Numbered as in the shop's price list. All packs are 100 g.
  const PRODUCTS = [
    { n: 1,  name: 'Idly Podi',                ta: 'இட்லி பொடி',               cat: 'podi',    price: 70,  desc: 'Classic gun powder for idly and dosa. Mix with gingelly oil.' },
    { n: 2,  name: 'Garlic Podi',              ta: 'பூண்டு பொடி',              cat: 'podi',    price: 90,  desc: 'Roasted garlic and red chilli, bold and nutty.' },
    { n: 3,  name: 'Paruppu Podi',             ta: 'பருப்பு பொடி',             cat: 'podi',    price: 60,  desc: 'Roasted dal powder. Hot rice, ghee, done.' },
    { n: 4,  name: 'Peanut Chutney',           ta: 'வேர்க்கடலை சட்னி',          cat: 'chutney', price: 75,  desc: 'Roasted peanut chutney for idly, dosa and chapati.' },
    { n: 5,  name: 'Idly Sambar Instant Mix',  ta: 'இட்லி சாம்பார் மிக்ஸ்',    cat: 'mix',     price: 80,  desc: 'Hotel-style tiffin sambar in minutes. Just add water.' },
    { n: 6,  name: 'Vada Mix',                 ta: 'வடை மிக்ஸ்',               cat: 'mix',     price: 70,  desc: 'Crisp medu vada without the soaking and grinding.' },
    { n: 7,  name: 'Coconut Chutney',          ta: 'தேங்காய் சட்னி',            cat: 'chutney', price: 75,  desc: 'Coconut chutney, ready when the dosa is.' },
    { n: 8,  name: 'Gongura',                  ta: 'கோங்குரா',                 cat: 'chutney', price: 75,  desc: 'Tangy sorrel-leaf favourite. Great with rice and curd rice.' },
    { n: 9,  name: 'Curry Leaves',             ta: 'கறிவேப்பிலை பொடி',          cat: 'podi',    price: 75,  desc: 'Curry leaf podi for rice, idly and buttermilk.' },
    { n: 10, name: 'Puliogare Mix',            ta: 'புளியோதரை மிக்ஸ்',         cat: 'mix',     price: 80,  desc: 'Temple-style tamarind rice. Mix with cooked rice.' },
    { n: 11, name: 'Butter Cookies',           ta: 'வெண்ணெய் குக்கீஸ்',         cat: 'bake',    price: 85,  desc: 'Melt-in-the-mouth butter cookies for tea time.' },
    { n: 12, name: 'Coconut Cookies',          ta: 'தேங்காய் குக்கீஸ்',          cat: 'bake',    price: 85,  desc: 'Crunchy cookies with toasted coconut.' },
    { n: 13, name: 'Salt Cookies',             ta: 'உப்பு குக்கீஸ்',             cat: 'bake',    price: 80,  desc: 'Light, savoury and a little salty. Made for chai.' },
    { n: 14, name: 'Ragi Cookies',             ta: 'கேழ்வரகு குக்கீஸ்',          cat: 'bake',    price: 80,  desc: 'Finger-millet cookies with a nutty bite.' },
    { n: 15, name: 'Drumstick Spinach Podi',   ta: 'முருங்கைக்கீரை பொடி',       cat: 'podi',    price: 90,  desc: 'Murungai keerai podi. Greens in every spoon.' },
    { n: 16, name: 'M. Mixture',               ta: 'மிக்சர்',                  cat: 'snack',   price: 90,  desc: 'Crunchy savoury mixture, the evening tea staple.' },
    { n: 17, name: 'Brownie',                  ta: 'பிரவுனி',                  cat: 'bake',    price: 120, desc: 'Fudgy chocolate brownie, baked at home.' },
    { n: 18, name: 'B. Murukku',               ta: 'முறுக்கு',                 cat: 'snack',   price: 80,  desc: 'Crisp, light murukku that melts as you bite.' },
    { n: 19, name: 'Garam Masala',             ta: 'கரம் மசாலா',               cat: 'podi',    price: 190, desc: 'Whole spices, roasted and ground at home.' },
    { n: 20, name: 'Adai Mix',                 ta: 'அடை மிக்ஸ்',               cat: 'mix',     price: 50,  desc: 'Mixed-dal adai batter mix. Protein-rich breakfast.' },
    { n: 21, name: 'Rasam Powder',             ta: 'ரசப் பொடி',                cat: 'podi',    price: 85,  desc: 'Pepper-cumin rasam powder, the way Amma makes it.' },
    { n: 22, name: 'Banana Chips',             ta: 'வாழைக்காய் சிப்ஸ்',         cat: 'snack',   price: 100, desc: 'Thin, crisp raw-banana chips.' },
    { n: 23, name: 'Thenguzhal',               ta: 'தேன்குழல்',                cat: 'snack',   price: 75,  desc: 'Rice-flour thenguzhal, crisp and light.' },
    { n: 24, name: 'Magizhampoo',              ta: 'மகிழம்பூ',                 cat: 'snack',   price: 75,  desc: 'Flower-shaped crunchy snack, a festive favourite.' },
    { n: 25, name: 'Namkeen',                  ta: 'நம்கீன்',                  cat: 'snack',   price: 80,  desc: 'Spiced savoury namkeen for munching any time.' },
    { n: 26, name: 'Ribbon Pakoda',            ta: 'ரிப்பன் பக்கோடா',           cat: 'snack',   price: 80,  desc: 'Ribbon-shaped crispy pakoda.' },
    { n: 27, name: 'Adhirasam',                ta: 'அதிரசம்',                  cat: 'snack',   price: 100, desc: 'Jaggery and rice-flour sweet, soft inside.' },
    { n: 28, name: 'Eggless Plum Cake',        ta: 'முட்டையில்லா பிளம் கேக்',    cat: 'bake',    price: 130, desc: 'Rich, fruity plum cake, fully eggless.' },
  ];

  // Representative photos (images/products/<n>.webp) from Wikimedia Commons: [author, licence, source page].
  // Replace a file with the real pack photo (square, 640×640) and delete its line here.
  const CREDITS = {
    1: ['Booradleyp1', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Idli_Podi.jpg'],
    2: ['Iammrameez', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dry_Red_Chilly_%26_Garlic_Chutney.jpg'],
    3: ['Talupu', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chutney_Powder_(Chutney_Pudi).jpg'],
    4: ['Rakesh Origanti', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plain_Dosa_with_Peanut_Chutney.jpg'],
    5: ['Pratheepps', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Idly_sambar_vada.JPG'],
    6: ['Thamizhpparithi Maari', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aesthetic_Medu_Vadai.jpg'],
    7: ['Mailz2kumar', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coconut_Chutney_-_Home_Made.JPG'],
    8: ['Lathajan25', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gongura_recipe.jpg'],
    9: ['Sonja Pauen - Stanhopea', 'CC BY 2.0 de', 'https://commons.wikimedia.org/wiki/File:Murraya_koenigii_leaves_-_curry_leaves.jpg'],
    10: ['Talupu', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tamarind_Rice_(Puliyogare).jpg'],
    11: ['sdnet01', 'CC0', 'https://commons.wikimedia.org/wiki/File:Danish-butter-cookies-1032894.jpg'],
    12: ['Kanikatwl', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coconut_cookies-.jpg'],
    13: ['Biswarup Ganguly', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Salted_Biscuits_-_Kolkata_2011-11-17_7129.JPG'],
    14: ['H.Janani priya', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Healthy_ragi_cookies.jpg'],
    15: ['Satyalatha', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moringa_leaves_powder.jpg'],
    16: ['Sannidhishetty', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:South_Indian_Mixture.jpg'],
    17: ['Wikimedia Commons contributor', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Chocolate_brownies_without_table.jpg'],
    18: ['Thamizhpparithi Maari', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Butter_murukku.jpg'],
    19: ['Miansari66', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Garam_Masala.JPG'],
    20: ['Sudhan Ram', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Adai_Dosai_with_Chutney_01.jpg'],
    21: ['Nithyasrm', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rasam_powder_picture.JPG'],
    22: ['Ramesh NG', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Kerala_banana_chips_Upperi_varuthath.jpg'],
    23: ['Vikram Rajashekar', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Thenkuzhal_Murukku.jpg'],
    24: ['Keerthiga', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Murukku_or_Chakli.jpg'],
    25: ['J.P.Lon', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Bombaymix.jpg'],
    26: ['The Grand Sweets And Snacks', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Corn_Ribbon_Pakoda_The_Grand_Sweets_And_Snacks.jpg'],
    27: ['Thamizhpparithi Maari', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aesthetic_Adhirasam.jpg'],
    28: ['TheMightyGrog', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Traditional_English_Fruitcake_(cropped).jpg'],
  };
  /* ============================================================== */

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  const catOf = (id) => CATS.find((c) => c.id === id);
  const byN = new Map(PRODUCTS.map((p) => [p.n, p]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (p) => `images/products/${p.n}.webp`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cart (kept in this browser) ---------- */
  const KEY = 'mylai-pantry-cart';
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
  for (const k of Object.keys(cart)) if (!byN.has(+k) || !(cart[k] > 0)) delete cart[k];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* private mode */ } };

  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = () => Object.entries(cart).reduce((s, [n, q]) => s + byN.get(+n).price * q, 0);
  const deliveryFor = (sub) => (sub === 0 || sub >= SHOP.freeDeliveryAt ? 0 : SHOP.deliveryFee);

  // One ADD button / stepper markup, used on cards, the product sheet and the cart
  function ctl(p, size = '') {
    const q = cart[p.n] || 0;
    return q === 0
      ? `<button class="add ${size}" type="button" data-add="${p.n}" aria-label="Add ${esc(p.name)} to cart">ADD</button>`
      : `<div class="step ${size}" role="group" aria-label="Quantity of ${esc(p.name)}">
          <button type="button" data-dec="${p.n}" aria-label="One less ${esc(p.name)}">−</button>
          <output>${q}</output>
          <button type="button" data-inc="${p.n}" aria-label="One more ${esc(p.name)}">+</button>
        </div>`;
  }

  function setQty(n, q) {
    q = Math.max(0, Math.min(50, q));
    if (q === 0) delete cart[n]; else cart[n] = q;
    save();
    refreshControls(n);
    renderCartState();
  }

  // Re-draw every ADD/stepper for product n, keeping keyboard focus where it was
  function refreshControls(n) {
    const active = document.activeElement;
    const kind = active && (active.dataset.add ? 'add' : active.dataset.inc ? 'inc' : active.dataset.dec ? 'dec' : null);
    const hadFocus = kind && +(active.dataset.add || active.dataset.inc || active.dataset.dec) === n;
    $$(`[data-ctl="${n}"]`).forEach((box) => {
      const contains = box.contains(active);
      box.innerHTML = ctl(byN.get(n), box.dataset.size || '');
      if (hadFocus && contains) {
        const want = !cart[n] ? '[data-add]' : kind === 'dec' ? '[data-dec]' : '[data-inc]';
        box.querySelector(want)?.focus();
      }
    });
  }

  // One click handler for every ADD / + / − on the page
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-inc],[data-dec]');
    if (!t) return;
    e.stopPropagation();
    const n = +(t.dataset.add || t.dataset.inc || t.dataset.dec);
    const q = cart[n] || 0;
    if (t.dataset.add) { setQty(n, 1); toast(`${byN.get(n).name} added to cart`); }
    else if (t.dataset.inc) setQty(n, q + 1);
    else setQty(n, q - 1);
    if (drawer.open) renderLines();
  });

  /* ---------- Category tiles + tabs ---------- */
  let activeCat = 'all';
  let query = '';
  let sortBy = 'list';

  const coverOf = { podi: 1, mix: 5, chutney: 7, bake: 11, snack: 18 };
  $('[data-cat-cards]').innerHTML = CATS.map((c) => {
    const k = PRODUCTS.filter((p) => p.cat === c.id).length;
    return `<button class="cat" type="button" data-cat="${c.id}">
      <span class="cat__img" style="--t:${c.tint}"><img src="images/products/${coverOf[c.id]}.webp" alt="" width="640" height="640" loading="lazy"></span>
      <span class="cat__name">${c.name}</span>
      <span class="cat__n">${k} items</span>
    </button>`;
  }).join('');

  $('[data-chips]').innerHTML = [{ id: 'all', name: 'All' }, ...CATS].map((c) =>
    `<button class="tab" type="button" role="tab" data-chip="${c.id}" aria-selected="${c.id === activeCat}">${c.name}</button>`).join('');

  function pickCat(id, scroll) {
    activeCat = id;
    $$('[data-chip]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.chip === id)));
    $(`[data-chip="${id}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
    renderGrid();
    if (scroll) $('#shop').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
  $('[data-chips]').addEventListener('click', (e) => { const b = e.target.closest('[data-chip]'); if (b) pickCat(b.dataset.chip); });
  $('[data-cat-cards]').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) pickCat(b.dataset.cat, true); });

  let searchScrolled = false;
  $('[data-search]').addEventListener('input', (e) => {
    query = e.target.value.trim().toLowerCase();
    if (query && activeCat !== 'all') { activeCat = 'all'; $$('[data-chip]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.chip === 'all'))); }
    renderGrid();
    // Bring the results into view the first time someone types
    if (query && !searchScrolled) { searchScrolled = true; $('#shop').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); }
    if (!query) searchScrolled = false;
  });
  $('[data-sort]').addEventListener('change', (e) => { sortBy = e.target.value; renderGrid(); });
  $('[data-clear]').addEventListener('click', () => { query = ''; $('[data-search]').value = ''; pickCat('all'); });

  /* ---------- Product grid ---------- */
  const grid = $('[data-grid]');

  function card(p) {
    return `<li class="card">
      <button class="card__open" type="button" data-open-product="${p.n}" aria-label="View ${esc(p.name)} photo and details">
        <span class="card__img"><img src="${img(p)}" alt="${esc(p.name)}" width="640" height="640" loading="lazy"></span>
      </button>
      <div class="card__body">
        <p class="card__size">100 g</p>
        <h3 class="card__name"><button type="button" class="card__link" data-open-product="${p.n}">${esc(p.name)}</button></h3>
        <p class="card__ta" lang="ta">${p.ta}</p>
        <div class="card__foot">
          <p class="price">${rupees(p.price)}</p>
          <div class="ctl" data-ctl="${p.n}">${ctl(p)}</div>
        </div>
      </div>
    </li>`;
  }

  function renderGrid() {
    let list = PRODUCTS.filter((p) => activeCat === 'all' || p.cat === activeCat);
    if (query) list = list.filter((p) => (p.name + ' ' + p.ta + ' ' + p.desc + ' ' + catOf(p.cat).name).toLowerCase().includes(query));
    if (sortBy === 'low') list = [...list].sort((a, b) => a.price - b.price || a.n - b.n);
    if (sortBy === 'high') list = [...list].sort((a, b) => b.price - a.price || a.n - b.n);
    if (sortBy === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    grid.innerHTML = list.map(card).join('');
    $('[data-empty]').hidden = list.length > 0;
    const where = activeCat === 'all' ? '' : ` in ${catOf(activeCat).name}`;
    $('[data-results]').textContent = list.length ? `${list.length} item${list.length === 1 ? '' : 's'}${where}${query ? ` for “${query}”` : ''}` : '';
  }

  /* ---------- Product sheet: big photo + details ---------- */
  const sheet = $('#product');
  let openN = null;

  function openProduct(n) {
    const p = byN.get(n);
    const c = catOf(p.cat);
    openN = n;
    const im = $('[data-pd-img]');
    im.src = img(p);
    im.alt = `${p.name} (representative photo)`;
    $('[data-pd-cat]').textContent = c.name;
    $('[data-pd-name]').textContent = p.name;
    $('[data-pd-ta]').textContent = p.ta;
    $('[data-pd-price]').innerHTML = `${rupees(p.price)} <small>(inclusive of all taxes)</small>`;
    const box = $('[data-pd-ctl]');
    box.dataset.ctl = n;
    box.dataset.size = 'lg';
    box.innerHTML = ctl(p, 'lg');
    $('[data-pd-desc]').textContent = p.desc;
    const cr = CREDITS[n];
    $('[data-pd-credit]').innerHTML = cr
      ? `Photo: ${esc(cr[0])}, <a href="${cr[2]}" target="_blank" rel="noopener">${esc(cr[1])}, Wikimedia Commons</a>. Representative picture, not the actual pack.`
      : '';
    const more = PRODUCTS.filter((x) => x.cat === p.cat && x.n !== n).concat(PRODUCTS.filter((x) => x.cat !== p.cat)).slice(0, 8);
    $('[data-pd-more]').innerHTML = more.map((x) => `<li class="mini">
        <button type="button" class="mini__open" data-open-product="${x.n}" aria-label="View ${esc(x.name)}"><img src="${img(x)}" alt="" width="640" height="640" loading="lazy"></button>
        <p class="mini__name">${esc(x.name)}</p>
        <div class="mini__foot"><b>${rupees(x.price)}</b><div class="ctl" data-ctl="${x.n}" data-size="sm">${ctl(x, 'sm')}</div></div>
      </li>`).join('');
    if (!sheet.open) { sheet.showModal(); lock(true); }
    sheet.querySelector('.sheet__inner').scrollTop = 0;
    $('.sheet__x', sheet).focus();
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open-product]');
    if (t) openProduct(+t.dataset.openProduct);
  });
  const closeProduct = () => sheet.open && sheet.close();
  $('[data-close-product]').addEventListener('click', closeProduct);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) closeProduct(); });
  sheet.addEventListener('close', () => { openN = null; lock(false); });

  /* ---------- Cart drawer ---------- */
  const drawer = $('#cart');
  const lines = $('[data-lines]');
  const checkout = $('[data-checkout]');
  const done = $('[data-done]');

  function renderLines() {
    lines.innerHTML = Object.entries(cart).map(([n, q]) => {
      const p = byN.get(+n);
      return `<li class="line">
        <img class="line__img" src="${img(p)}" alt="" width="640" height="640">
        <div class="line__info">
          <p class="line__name">${esc(p.name)}</p>
          <p class="line__size">100 g</p>
          <p class="line__price">${rupees(p.price * q)}</p>
        </div>
        <div class="ctl" data-ctl="${p.n}" data-size="sm">${ctl(p, 'sm')}</div>
      </li>`;
    }).join('');
  }

  function renderCartState() {
    const k = count();
    const sub = subtotal();
    const del = deliveryFor(sub);
    $$('[data-cart-count]').forEach((el) => (el.textContent = k));
    $$('[data-cart-word]').forEach((el) => (el.textContent = k === 1 ? 'item' : 'items'));
    $$('[data-cart-total]').forEach((el) => (el.textContent = rupees(sub + del)));
    const btn = $('.cartbtn');
    btn.classList.toggle('has', k > 0);
    $('[data-cartbtn-txt]').innerHTML = k ? `<b>${k} item${k === 1 ? '' : 's'}</b><span>${rupees(sub + del)}</span>` : 'My Cart';
    btn.setAttribute('aria-label', k ? `Open cart: ${k} item${k === 1 ? '' : 's'}, ${rupees(sub + del)}` : 'Open cart, empty');
    $('[data-cartbar]').hidden = k === 0 || drawer.open || sheet.open;

    if (!done.hidden) { $('[data-cart-foot]').hidden = true; return; } // keep the "sent" screen until a new order starts
    $('[data-cart-empty]').hidden = k > 0;
    $('[data-items-box]').hidden = k === 0;
    $('[data-sum]').hidden = k === 0;
    checkout.hidden = k === 0;
    $('[data-cart-foot]').hidden = k === 0;
    $('[data-cart-items-n]').textContent = `${k} item${k === 1 ? '' : 's'}`;

    $('[data-subtotal]').textContent = rupees(sub);
    $('[data-delivery]').innerHTML = del ? rupees(del) : `<s>${rupees(SHOP.deliveryFee)}</s> <b class="free">FREE</b>`;
    $$('[data-total]').forEach((el) => (el.textContent = rupees(sub + del)));
    const gap = SHOP.freeDeliveryAt - sub;
    $('[data-free-hint]').textContent = sub > 0 && gap > 0 ? `Add items worth ${rupees(gap)} more for free delivery` : '';
  }

  function lock(on) {
    document.documentElement.classList.toggle('locked', on || drawer.open || sheet.open);
    renderCartState();
  }
  const openCart = () => {
    if (sheet.open) sheet.close();
    if (drawer.open) return;
    renderLines();
    drawer.showModal();
    lock(true);
  };
  const closeCart = () => drawer.open && drawer.close();
  drawer.addEventListener('close', () => lock(false));
  drawer.addEventListener('click', (e) => { if (e.target === drawer) closeCart(); });
  $$('[data-open-cart]').forEach((b) => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach((b) => b.addEventListener('click', closeCart));

  /* ---------- Checkout → WhatsApp ---------- */
  const digits = (el) => (el.value = el.value.replace(/\D/g, ''));
  ['#f-phone', '#f-pin', '#pin-input'].forEach((s) => $(s).addEventListener('input', (e) => digits(e.target)));

  const isChennai = (pin) => /^600\d{3}$/.test(pin);
  const CHECKS = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
    phone: (v) => (/^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit mobile number.'),
    address: (v) => (v.trim().length >= 10 ? '' : 'Please add your full address.'),
    pincode: (v) => (!/^\d{6}$/.test(v) ? 'Enter a 6-digit pincode.' : isChennai(v) ? '' : 'Sorry, we deliver only in Chennai (600xxx).'),
  };
  function check(el) {
    const msg = CHECKS[el.name] ? CHECKS[el.name](el.value) : '';
    const box = el.closest('.field');
    box.classList.toggle('bad', !!msg);
    box.querySelector('.err').textContent = msg;
    el.setAttribute('aria-invalid', String(!!msg));
    return !msg;
  }
  $$('input[name],textarea[name]', checkout).forEach((el) => el.addEventListener('blur', () => el.value && check(el)));

  checkout.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = ['name', 'phone', 'address', 'pincode'].map((n) => checkout.elements[n]);
    const bad = fields.filter((el) => !check(el));
    if (bad.length) { bad[0].focus(); bad[0].scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' }); return; }
    if (!count()) return;

    const f = checkout.elements;
    const sub = subtotal();
    const del = deliveryFor(sub);
    const id = 'MP-' + Date.now().toString(36).toUpperCase().slice(-6);
    const items = Object.entries(cart).map(([n, q], i) => {
      const p = byN.get(+n);
      return `${i + 1}. ${p.name} (100 g) × ${q} = ${rupees(p.price * q)}`;
    });
    const msg = [
      `*New order ${id}* · Mylai Pantry`, '',
      ...items, '',
      `Items: ${rupees(sub)}`,
      `Delivery: ${del ? rupees(del) : 'Free'}`,
      `*Total: ${rupees(sub + del)}*`, '',
      `Name: ${f.name.value.trim()}`,
      `Mobile: +91 ${f.phone.value}`,
      `Address: ${f.address.value.trim().replace(/\s*\n\s*/g, ', ')}, Chennai ${f.pincode.value}`,
      `Slot: ${f.slot.value}`,
      f.note.value.trim() ? `Note: ${f.note.value.trim()}` : '',
    ].join('\n').trim();

    const url = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');

    $('[data-order-id]').textContent = id;
    $('[data-wa-again]').href = url;
    ['[data-cart-empty]', '[data-items-box]', '[data-sum]', '[data-cart-foot]'].forEach((s) => ($(s).hidden = true));
    checkout.hidden = true;
    done.hidden = false;
    const ns = Object.keys(cart).map(Number);
    cart = {}; save();
    ns.forEach(refreshControls);
    renderCartState();
    $('[data-new-order]').focus();
  });

  $('[data-new-order]').addEventListener('click', () => {
    done.hidden = true;
    checkout.reset();
    renderCartState();
    closeCart();
  });

  /* ---------- Pincode checker (also the header location button) ---------- */
  $('[data-open-pin]').addEventListener('click', () => {
    $('#delivery').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    setTimeout(() => $('#pin-input').focus({ preventScroll: true }), reduced ? 0 : 450);
  });
  $('[data-pin]').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#pin-input').value;
    const out = $('[data-pin-out]');
    out.className = 'pin__out';
    if (!/^\d{6}$/.test(v)) { out.textContent = 'Please enter a 6-digit pincode.'; out.classList.add('no'); return; }
    if (isChennai(v)) { out.textContent = `Yes, we deliver to ${v}.`; out.classList.add('yes'); }
    else { out.textContent = `Sorry, ${v} is outside Chennai. We deliver to 600xxx pincodes only.`; out.classList.add('no'); }
  });

  /* ---------- Photo credits ---------- */
  const creditsDlg = $('#credits');
  $('[data-credits-list]').innerHTML = PRODUCTS.map((p) => {
    const c = CREDITS[p.n];
    return c ? `<li><b>${esc(p.name)}</b>: ${esc(c[0])}, <a href="${c[2]}" target="_blank" rel="noopener">${esc(c[1])}</a></li>` : '';
  }).join('');
  $('[data-open-credits]').addEventListener('click', () => creditsDlg.showModal());
  $('[data-close-credits]').addEventListener('click', () => creditsDlg.close());
  creditsDlg.addEventListener('click', (e) => { if (e.target === creditsDlg) creditsDlg.close(); });

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 1600);
  }

  $$('[data-free-at]').forEach((el) => (el.textContent = rupees(SHOP.freeDeliveryAt)));
  $$('[data-fee]').forEach((el) => (el.textContent = rupees(SHOP.deliveryFee)));
  const top = $('.top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 4);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  renderGrid();
  renderCartState();
})();
