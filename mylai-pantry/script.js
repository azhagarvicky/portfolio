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

  // We deliver to every Chennai pincode (600xxx). This list only gives friendly area names for common pincodes;
  // any other 600xxx pincode is still accepted and shown as its OpenStreetMap area or simply "Chennai".
  const AREAS = {
    '600001': 'Parrys / George Town / Mannady / Sowcarpet',
    '600004': 'Mylapore / Mandaveli / Santhome',
    '600017': 'T. Nagar',
    '600020': 'Adyar / Indira Nagar / Kasturba Nagar',
    '600028': 'R. A. Puram / Foreshore Estate',
    '600034': 'Nungambakkam',
    '600040': 'Anna Nagar / Thirumangalam',
    '600042': 'Velachery',
    '600045': 'Tambaram',
    '600053': 'Ambattur',
    '600078': 'K. K. Nagar',
    '600083': 'Ashok Nagar / Jafferkhanpet',
    '600090': 'Besant Nagar',
    '600096': 'Perungudi',
    '600107': 'Koyambedu / Nerkundram',
    '600116': 'Porur',
    '600119': 'Sholinganallur / Semmancheri',
    '600130': 'Navallur / Karapakkam',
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
  // Photos: images/products/<n>.webp, square (800×800), numbered as in the price list above.
  // Shown as round photos in the "Inspiration" row, in this order:
  const PICKS = [1, 18, 16, 22, 27, 17, 10, 11, 23, 2];
  // Photo used for each category's round tile:
  const COVER = { podi: 1, mix: 20, chutney: 4, bake: 12, snack: 24 };
  /* ============================================================== */

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  const catOf = (id) => CATS.find((c) => c.id === id);
  const byN = new Map(PRODUCTS.map((p) => [p.n, p]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (n) => `images/products/${n}.webp`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smooth = reduced ? 'auto' : 'smooth';

  /* ---------- Scroll reveal: things fade up as they come into view ---------- */
  const io = 'IntersectionObserver' in window && !reduced
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;
  function reveal(root = document) {
    $$('[data-reveal]:not(.in)', root).forEach((el) => (io ? io.observe(el) : el.classList.add('in')));
  }
  document.documentElement.classList.add('js');

  /* ---------- Cart (kept in this browser) ---------- */
  const KEY = 'mylai-pantry-cart';
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
  for (const k of Object.keys(cart)) if (!byN.has(+k) || !(cart[k] > 0)) delete cart[k];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* private mode */ } };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = () => Object.entries(cart).reduce((s, [n, q]) => s + byN.get(+n).price * q, 0);
  const deliveryFor = (sub) => (sub === 0 || sub >= SHOP.freeDeliveryAt ? 0 : SHOP.deliveryFee);

  // ADD button or − n + stepper, used on cards, the product sheet and the cart
  function ctl(p, size = '') {
    const q = cart[p.n] || 0;
    return q === 0
      ? `<button class="add ${size}" type="button" data-add="${p.n}" aria-label="Add ${esc(p.name)} to cart">ADD<i aria-hidden="true">+</i></button>`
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

  // Redraw every control for product n, keeping keyboard focus where it was
  function refreshControls(n) {
    const a = document.activeElement;
    const kind = a && a.dataset ? (a.dataset.add ? 'add' : a.dataset.inc ? 'inc' : a.dataset.dec ? 'dec' : null) : null;
    const mine = kind && +(a.dataset.add || a.dataset.inc || a.dataset.dec) === n;
    $$(`[data-ctl="${n}"]`).forEach((box) => {
      const had = box.contains(a);
      box.innerHTML = ctl(byN.get(n), box.dataset.size || '');
      if (mine && had) box.querySelector(!cart[n] ? '[data-add]' : kind === 'dec' ? '[data-dec]' : '[data-inc]')?.focus();
    });
  }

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
    if (panelOpen) renderPanel();
  });

  /* ---------- Inspiration rail (round dish photos) ---------- */
  const picks = $('[data-picks]');
  picks.innerHTML = PICKS.map((n, i) => {
    const p = byN.get(n);
    return `<li data-reveal style="--d:${i % 6}"><button class="pick" type="button" data-open-product="${n}">
      <span class="pick__img"><img src="${img(n)}" alt="" width="800" height="800" loading="lazy"></span>
      <span class="pick__name">${esc(p.name)}</span>
    </button></li>`;
  }).join('');
  const railNext = $('[data-rail-next]');
  const railUpdate = () => {
    const end = picks.scrollLeft + picks.clientWidth >= picks.scrollWidth - 4;
    railNext.hidden = end || picks.scrollWidth <= picks.clientWidth + 4;
  };
  railNext.addEventListener('click', () => picks.scrollBy({ left: picks.clientWidth * 0.8, behavior: smooth }));
  picks.addEventListener('scroll', railUpdate, { passive: true });
  addEventListener('resize', railUpdate);

  /* ---------- Category tiles + chips ---------- */
  let activeCat = 'all';
  let under80 = false;
  let query = '';
  let sortBy = 'list';

  $('[data-cat-cards]').innerHTML = CATS.map((c, i) => {
    const k = PRODUCTS.filter((p) => p.cat === c.id).length;
    return `<li data-reveal style="--d:${i}"><button class="cat" type="button" data-cat="${c.id}">
      <span class="cat__img"><img src="${img(COVER[c.id])}" alt="" width="800" height="800" loading="lazy"></span>
      <span class="cat__name">${c.name}</span>
      <span class="cat__n">${k} items · from ${rupees(Math.min(...PRODUCTS.filter((p) => p.cat === c.id).map((p) => p.price)))}</span>
    </button></li>`;
  }).join('');

  $('[data-chips]').insertAdjacentHTML('beforeend', CATS.map((c) =>
    `<button class="chip" type="button" data-chip="${c.id}" aria-pressed="false">${c.name}</button>`).join(''));

  function syncChips() {
    $$('[data-chip]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.chip === activeCat)));
    $('[data-under]').setAttribute('aria-pressed', String(under80));
  }
  function pickCat(id, scroll) {
    activeCat = activeCat === id && !scroll ? 'all' : id; // tapping the active chip again clears it
    syncChips();
    renderGrid();
    if (scroll) $('#shop').scrollIntoView({ behavior: smooth });
  }
  $('[data-chips]').addEventListener('click', (e) => { const b = e.target.closest('[data-chip]'); if (b) pickCat(b.dataset.chip); });
  $('[data-cat-cards]').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) pickCat(b.dataset.cat, true); });
  // Footer "Shop" column: one link per category
  $('[data-foot-cats]').innerHTML = CATS.map((c) => `<li><a href="#shop" data-foot-cat="${c.id}">${c.name}</a></li>`).join('');
  $('[data-foot-cats]').addEventListener('click', (e) => {
    const a = e.target.closest('[data-foot-cat]');
    if (a) { e.preventDefault(); activeCat = 'all'; pickCat(a.dataset.footCat, true); }
  });
  $('[data-under]').addEventListener('click', () => { under80 = !under80; syncChips(); renderGrid(); });

  let searchScrolled = false;
  $('[data-search]').addEventListener('input', (e) => {
    query = e.target.value.trim().toLowerCase();
    renderGrid();
    if (query && !searchScrolled) { searchScrolled = true; $('#shop').scrollIntoView({ behavior: smooth }); }
    if (!query) searchScrolled = false;
  });
  $('[data-sort]').addEventListener('change', (e) => { sortBy = e.target.value; renderGrid(); });
  $('[data-clear]').addEventListener('click', () => {
    query = ''; $('[data-search]').value = ''; under80 = false; activeCat = 'all'; syncChips(); renderGrid();
  });

  /* ---------- Product cards ---------- */
  const grid = $('[data-grid]');

  function card(p, i) {
    const c = catOf(p.cat);
    return `<li class="card" data-reveal style="--d:${i % 3}">
      <button class="card__open" type="button" data-open-product="${p.n}" aria-label="View ${esc(p.name)}">
        <span class="card__img"><img src="${img(p.n)}" alt="${esc(p.name)}" width="800" height="800" loading="lazy"></span>
        <span class="card__tag">100 g pack</span>
      </button>
      <div class="card__row">
        <h3 class="card__name"><button type="button" data-open-product="${p.n}">${esc(p.name)}</button></h3>
        <span class="card__price">${rupees(p.price)}</span>
      </div>
      <div class="card__row card__row--mute">
        <span class="card__cat">${c.name}</span>
        <span>per 100 g</span>
      </div>
      <div class="card__row card__row--foot">
        <span class="card__ta" lang="ta">${p.ta}</span>
        <div class="ctl" data-ctl="${p.n}">${ctl(p)}</div>
      </div>
    </li>`;
  }

  function renderGrid() {
    let list = PRODUCTS.filter((p) => (activeCat === 'all' || p.cat === activeCat) && (!under80 || p.price < 80));
    if (query) list = list.filter((p) => (p.name + ' ' + p.ta + ' ' + p.desc + ' ' + catOf(p.cat).name).toLowerCase().includes(query));
    if (sortBy === 'low') list = [...list].sort((a, b) => a.price - b.price || a.n - b.n);
    if (sortBy === 'high') list = [...list].sort((a, b) => b.price - a.price || a.n - b.n);
    if (sortBy === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    grid.innerHTML = list.map(card).join('');
    $('[data-empty]').hidden = list.length > 0;
    const bits = [];
    if (activeCat !== 'all') bits.push(catOf(activeCat).name);
    if (under80) bits.push('under ₹80');
    if (query) bits.push(`“${query}”`);
    $('[data-results]').textContent = `${list.length} product${list.length === 1 ? '' : 's'}${bits.length ? ' · ' + bits.join(' · ') : ''}`;
    reveal(grid);
  }

  /* ---------- Product sheet: big photo + details ---------- */
  const sheet = $('#product');
  function openProduct(n) {
    const p = byN.get(n);
    const im = $('[data-pd-img]');
    im.src = img(n);
    im.alt = p.name;
    $('[data-pd-cat]').textContent = catOf(p.cat).name;
    $('[data-pd-name]').textContent = p.name;
    $('[data-pd-ta]').textContent = p.ta;
    $('[data-pd-price]').textContent = rupees(p.price);
    const box = $('[data-pd-ctl]');
    box.dataset.ctl = n;
    box.dataset.size = 'lg';
    box.innerHTML = ctl(p, 'lg');
    $('[data-pd-desc]').textContent = p.desc;
    const more = PRODUCTS.filter((x) => x.cat === p.cat && x.n !== n).concat(PRODUCTS.filter((x) => x.cat !== p.cat)).slice(0, 8);
    $('[data-pd-more]').innerHTML = more.map((x) => `<li class="mini">
        <button type="button" class="mini__open" data-open-product="${x.n}" aria-label="View ${esc(x.name)}"><img src="${img(x.n)}" alt="" width="800" height="800" loading="lazy"></button>
        <p class="mini__name">${esc(x.name)}</p>
        <div class="mini__foot"><b>${rupees(x.price)}</b><div class="ctl" data-ctl="${x.n}" data-size="sm">${ctl(x, 'sm')}</div></div>
      </li>`).join('');
    if (!sheet.open) { sheet.showModal(); lock(); }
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
  sheet.addEventListener('close', lock);

  /* ---------- Cart drawer ---------- */
  const drawer = $('#cart');
  const lines = $('[data-lines]');
  const checkout = $('[data-checkout]');
  const done = $('[data-done]');

  function renderLines() {
    lines.innerHTML = Object.entries(cart).map(([n, q]) => {
      const p = byN.get(+n);
      return `<li class="line">
        <img class="line__img" src="${img(p.n)}" alt="" width="800" height="800">
        <div class="line__info">
          <p class="line__name">${esc(p.name)}</p>
          <p class="line__size">100 g · ${rupees(p.price)}</p>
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
    $('.cartlink').classList.toggle('has', k > 0);
    $('.cartlink').setAttribute('aria-label', k ? `Open cart: ${k} item${k === 1 ? '' : 's'}, ${rupees(sub + del)}` : 'Open cart, empty');
    const showBar = k > 0 && done.hidden;
    $('[data-cartbar]').hidden = !showBar || drawer.open;
    document.body.classList.toggle('has-obar', showBar);
    $('[data-obar-sub]').textContent = rupees(sub);
    if (!showBar && panelOpen) setPanel(false);

    if (!done.hidden) { $('[data-cart-foot]').hidden = true; return; }
    $('[data-cart-empty]').hidden = k > 0;
    $('[data-items-box]').hidden = k === 0;
    $('[data-sum]').hidden = k === 0;
    checkout.hidden = k === 0;
    $('[data-cart-foot]').hidden = k === 0;
    $('[data-subtotal]').textContent = rupees(sub);
    $('[data-delivery]').innerHTML = del ? rupees(del) : `<s>${rupees(SHOP.deliveryFee)}</s> <b class="free">FREE</b>`;
    $$('[data-total]').forEach((el) => (el.textContent = rupees(sub + del)));
    const gap = SHOP.freeDeliveryAt - sub;
    $('[data-free-hint]').textContent = sub > 0 && gap > 0 ? `Add items worth ${rupees(gap)} more for free delivery` : '';
  }

  /* ---------- Sticky order bar: list opens upward, Continue goes to checkout ---------- */
  const panel = $('[data-obar-panel]');
  const shade = $('[data-obar-shade]');
  const toggleBtn = $('[data-obar-toggle]');
  let panelOpen = false;
  function renderPanel() {
    $('[data-obar-list]').innerHTML = Object.entries(cart).map(([n, q]) => {
      const p = byN.get(+n);
      return `<li>
        <img class="obar__img" src="${img(p.n)}" alt="" width="800" height="800">
        <div><p class="obar__name">${esc(p.name)}</p><p class="obar__meta">100 g · ${rupees(p.price)} each</p></div>
        <div class="obar__right"><span class="obar__price">${rupees(p.price * q)}</span><div class="ctl" data-ctl="${p.n}" data-size="sm">${ctl(p, 'sm')}</div></div>
      </li>`;
    }).join('') + '<li class="obar__more"><button type="button" class="obar__clear-m" data-obar-clear>Clear cart</button></li>';
  }
  function setPanel(open) {
    panelOpen = open;
    if (open) renderPanel();
    panel.hidden = !open;
    shade.hidden = !open;
    $$('[data-obar-clear]').forEach((b) => (b.hidden = !open));
    toggleBtn.setAttribute('aria-expanded', String(open));
  }
  toggleBtn.addEventListener('click', () => setPanel(!panelOpen));
  $('[data-obar-close]').addEventListener('click', () => setPanel(false));
  shade.addEventListener('click', () => setPanel(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && panelOpen) setPanel(false); });
  $('[data-obar-continue]').addEventListener('click', () => { setPanel(false); openCart(); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-obar-clear]')) return;
    const ns = Object.keys(cart).map(Number);
    cart = {}; save();
    ns.forEach(refreshControls);
    setPanel(false);
    renderCartState();
    toast('Cart cleared');
  });

  function lock() {
    document.documentElement.classList.toggle('locked', drawer.open || sheet.open);
    renderCartState();
  }
  const openCart = () => {
    if (sheet.open) sheet.close();
    if (drawer.open) return;
    renderLines();
    drawer.showModal();
    lock();
    if (here && here.pin && isServed(here.pin) && !$('#f-pin').value) fillCheckout();
  };
  const closeCart = () => drawer.open && drawer.close();
  drawer.addEventListener('close', lock);
  drawer.addEventListener('click', (e) => { if (e.target === drawer) closeCart(); });
  $$('[data-open-cart]').forEach((b) => b.addEventListener('click', openCart));
  $$('[data-close-cart]').forEach((b) => b.addEventListener('click', closeCart));

  /* ---------- Checkout → WhatsApp ---------- */
  const digits = (el) => (el.value = el.value.replace(/\D/g, ''));
  ['#f-phone', '#f-pin', '#pin-input'].forEach((s) => $(s).addEventListener('input', (e) => digits(e.target)));

  const isServed = (pin) => /^600\d{3}$/.test(pin);
  const areaName = (pin) => AREAS[pin] || (here && here.pin === pin && here.place) || 'Chennai';
  const CHECKS = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
    phone: (v) => (/^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit mobile number.'),
    address: (v) => (v.trim().length >= 10 ? '' : 'Please add your full address.'),
    pincode: (v) => (!/^\d{6}$/.test(v) ? 'Enter a 6-digit pincode.' : isServed(v) ? '' : 'Sorry, we deliver only within Chennai (pincodes starting with 600).'),
  };
  function check(el) {
    const msg = CHECKS[el.name] ? CHECKS[el.name](el.value) : '';
    const box = el.closest('.field');
    box.classList.toggle('bad', !!msg);
    box.querySelector('.err').textContent = msg;
    el.setAttribute('aria-invalid', String(!!msg));
    return !msg;
  }
  // Show the area name as soon as a served pincode is typed in the checkout
  $('#f-pin').addEventListener('input', (e) => {
    const v = e.target.value;
    $('[data-pin-area]').textContent = v.length === 6 && isServed(v) ? `✓ ${areaName(v)}` : '';
    if (v.length === 6) check(e.target);
  });
  $$('input[name],textarea[name]', checkout).forEach((el) => el.addEventListener('blur', () => el.value && check(el)));

  checkout.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = ['name', 'phone', 'address', 'pincode'].map((n) => checkout.elements[n]).filter((el) => !check(el));
    if (bad.length) { bad[0].focus(); bad[0].scrollIntoView({ block: 'center', behavior: smooth }); return; }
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
      `Address: ${f.address.value.trim().replace(/\s*\n\s*/g, ', ').replace(/[,\s]+$/, '')}, ${areaName(f.pincode.value) === 'Chennai' ? '' : areaName(f.pincode.value) + ', '}Chennai ${f.pincode.value}`,
      here && (!here.pin || here.pin === f.pincode.value) ? `Map: ${mapLink(here)}` : null,
      `Slot: ${f.slot.value}`,
      f.note.value.trim() ? `Note: ${f.note.value.trim()}` : '',
    ].filter((l) => l !== null).join('\n').trim();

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
    $('[data-loc-note]').hidden = true;
    renderCartState();
    closeCart();
  });

  /* ---------- Current location: phone GPS (free) + OpenStreetMap address lookup (free) ---------- */
  let here = null; // { lat, lng, pin, line, place } once the customer shares their location
  const locDlg = $('#locate');
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);
  const inApp = /Instagram|FBAN|FBAV|FB_IAB|WhatsApp|Line\//.test(ua);
  let lastSource = null;

  const HELP = {
    denied: {
      title: 'Allow location access',
      text: 'Location is blocked for this website. Turn it on, then tap Try again.',
      steps: isIOS
        ? ['Open <b>Settings</b> → <b>Privacy &amp; Security</b> → <b>Location Services</b> and make sure it is <b>On</b>.', 'In the same screen, tap <b>Safari Websites</b> (or <b>Chrome</b>) and choose <b>While Using the App</b>.', 'Come back here and tap <b>Try again</b>.']
        : isAndroid
          ? ['Tap the <b>ⓘ</b> or lock icon at the left of the address bar.', 'Tap <b>Permissions</b> → <b>Location</b> → <b>Allow</b>.', 'Tap <b>Try again</b>.']
          : ['Click the lock icon at the left of the address bar.', 'Set <b>Location</b> to <b>Allow</b>, then reload the page if asked.', 'Click <b>Try again</b>.'],
    },
    off: {
      title: 'Turn on your phone’s location',
      text: 'We couldn’t get your position. Your device’s location may be switched off.',
      steps: isIOS
        ? ['Open <b>Settings</b> → <b>Privacy &amp; Security</b> → <b>Location Services</b>.', 'Switch <b>Location Services</b> on.', 'Come back and tap <b>Try again</b>.']
        : isAndroid
          ? ['Swipe down from the top of the screen.', 'Tap <b>Location</b> to turn it on.', 'Tap <b>Try again</b>.']
          : ['Make sure location is turned on in your computer’s privacy settings.', 'Click <b>Try again</b>, or type your address instead.'],
    },
    timeout: { title: 'Still looking for you…', text: 'Finding your location took too long. Move near a window or check your internet, then try again.', steps: [] },
    unsupported: { title: 'Location isn’t available here', text: 'This browser can’t share your location. Open this page in Chrome or Safari, or type your address.', steps: [] },
  };

  function locHelp(kind) {
    const h = HELP[kind];
    $('[data-loc-title]').textContent = h.title;
    $('[data-loc-text]').textContent = h.text;
    $('[data-loc-steps]').innerHTML = h.steps.map((x) => `<li>${x}</li>`).join('');
    $('[data-loc-inapp]').hidden = !inApp || kind === 'timeout';
    $('[data-loc-retry]').hidden = kind === 'unsupported';
    if (!locDlg.open) locDlg.showModal();
  }
  $('[data-loc-close]').addEventListener('click', () => locDlg.close());
  locDlg.addEventListener('click', (e) => { if (e.target === locDlg) locDlg.close(); });
  $('[data-loc-retry]').addEventListener('click', () => { locDlg.close(); runLocate(lastSource); });
  $('[data-loc-type]').addEventListener('click', () => {
    locDlg.close();
    if (drawer.open) $('#f-addr').focus();
    else { $('#delivery').scrollIntoView({ behavior: smooth }); setTimeout(() => $('#pin-input').focus({ preventScroll: true }), reduced ? 0 : 500); }
  });

  async function permissionState() {
    try { return (await navigator.permissions.query({ name: 'geolocation' })).state; } catch { return 'prompt'; }
  }
  const getPosition = () => new Promise((res, rej) =>
    navigator.geolocation.getCurrentPosition(res, rej, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }));

  // Free reverse lookup (OpenStreetMap Nominatim). Light use only: one lookup per tap.
  async function lookup(lat, lng) {
    const u = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=en`;
    const r = await fetch(u, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('lookup failed');
    const a = (await r.json()).address || {};
    const pin = String(a.postcode || '').replace(/\D/g, '').slice(0, 6);
    const parts = [a.house_number, a.building, a.road, a.neighbourhood, a.suburb || a.quarter].filter((x) => x && !/^(Ward|Zone)\b/i.test(x));
    return { pin, line: [...new Set(parts)].join(', '), place: [a.neighbourhood, a.suburb, a.quarter].find((x) => x && !/^(Ward|Zone)\b|\bBlock\b/i.test(x)) || '' };
  }

  let locating = false;
  async function locate(btn) {
    if (locating) return null;
    if (!('geolocation' in navigator) || !window.isSecureContext) { locHelp('unsupported'); return null; }
    if ((await permissionState()) === 'denied') { locHelp('denied'); return null; }
    locating = true;
    btn.classList.add('is-busy');
    btn.setAttribute('aria-busy', 'true');
    const label = btn.querySelector('[data-loc-label]') || btn.querySelector('span b') || btn.querySelector('span');
    const was = label ? label.textContent : '';
    if (label) label.textContent = 'Locating…';
    try {
      const pos = await getPosition();
      const lat = +pos.coords.latitude.toFixed(6);
      const lng = +pos.coords.longitude.toFixed(6);
      here = { lat, lng, pin: '', line: '', place: '' };
      try { Object.assign(here, await lookup(lat, lng)); } catch { /* keep the map pin even if the lookup fails */ }
      return here;
    } catch (err) {
      locHelp(err && err.code === 1 ? 'denied' : err && err.code === 3 ? 'timeout' : 'off');
      return null;
    } finally {
      locating = false;
      btn.classList.remove('is-busy');
      btn.removeAttribute('aria-busy');
      if (label) label.textContent = was;
    }
  }

  const mapLink = (h) => `https://maps.google.com/?q=${h.lat},${h.lng}`;
  const shortArea = (pin) => areaName(pin).split(' / ')[0];

  function showHereInHeader() {
    if (!here) return;
    $('[data-loc-label]').textContent = here.pin && isServed(here.pin)
      ? (areaName(here.pin) === 'Chennai' ? `Chennai ${here.pin}` : shortArea(here.pin))
      : here.place || here.pin || 'Your location';
  }

  // Put the location into the checkout form (pincode, address if empty, note with a map link)
  function fillCheckout() {
    if (!here) return;
    const note = $('[data-loc-note]');
    const pinEl = $('#f-pin');
    const addrEl = $('#f-addr');
    if (here.pin) { pinEl.value = here.pin; pinEl.dispatchEvent(new Event('input')); }
    if (here.line && !addrEl.value.trim() && (!here.pin || isServed(here.pin))) addrEl.value = here.line + ', ';
    note.hidden = false;
    note.classList.toggle('warn', !!here.pin && !isServed(here.pin));
    note.innerHTML = !here.pin
      ? `📍 Location added (<a href="${mapLink(here)}" target="_blank" rel="noopener">see on map</a>). Please type your pincode.`
      : isServed(here.pin)
        ? `📍 Location added: ${esc(areaName(here.pin))}, ${here.pin} (<a href="${mapLink(here)}" target="_blank" rel="noopener">see on map</a>). Please add your door number. <span class="osm">Address © OpenStreetMap</span>`
        : `Your location is in ${here.pin}${here.place ? ' (' + esc(here.place) + ')' : ''}. Sorry, we deliver only within Chennai.`;
    if (here.line) addrEl.focus();
  }

  async function runLocate(source) {
    lastSource = source;
    const btn = $(`[data-locate="${source}"]`);
    const h = await locate(btn);
    if (!h) return;
    showHereInHeader();
    if (source === 'checkout') { fillCheckout(); return; }
    if (!h.pin) { toast('Got your location. Please type your pincode.', 3200); return; }
    const pinIn = $('#pin-input');
    pinIn.value = h.pin;
    $('[data-pin]').requestSubmit();
    toast(isServed(h.pin) ? `Yes, we deliver to ${h.pin}${areaName(h.pin) === 'Chennai' ? '' : ' (' + shortArea(h.pin) + ')'}` : `Sorry, we deliver only within Chennai (${h.pin} is outside)`, 3200);
  }
  $$('[data-locate]').forEach((b) => b.addEventListener('click', () => runLocate(b.dataset.locate)));

  /* ---------- Pincode checker ---------- */
  $('[data-pin]').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#pin-input').value;
    const out = $('[data-pin-out]');
    out.className = 'pin__out';
    if (!/^\d{6}$/.test(v)) { out.textContent = 'Please enter a 6-digit pincode.'; out.classList.add('no'); return; }
    if (isServed(v)) { out.textContent = `Yes, we deliver to ${v}${areaName(v) === 'Chennai' ? '' : ' (' + areaName(v) + ')'}.`; out.classList.add('yes'); }
    else { out.textContent = `Sorry, ${v} is outside Chennai. We deliver to pincodes starting with 600.`; out.classList.add('no'); }
  });

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  function toast(text, ms = 1600) {
    toastEl.textContent = text;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), ms);
  }

  /* ---------- Filters bar gets a shadow once it sticks ---------- */
  const filters = $('.filters');
  const onScroll = () => filters.classList.toggle('stuck', filters.getBoundingClientRect().top <= 0.5);
  addEventListener('scroll', onScroll, { passive: true });

  $$('[data-free-at]').forEach((el) => (el.textContent = rupees(SHOP.freeDeliveryAt)));
  $$('[data-fee]').forEach((el) => (el.textContent = rupees(SHOP.deliveryFee)));
  renderGrid();
  renderCartState();
  reveal();
  railUpdate();
  onScroll();
})();
