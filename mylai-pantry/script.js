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
  /* ============================================================== */

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rupees = (n) => '₹' + n.toLocaleString('en-IN');
  const catOf = (id) => CATS.find((c) => c.id === id);
  const byN = new Map(PRODUCTS.map((p) => [p.n, p]));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Pack art: a stand-up pouch in the category colour ---------- */
  function pouch(p) {
    const c = catOf(p.cat);
    const initial = p.ta.charAt(0);
    return `<svg class="pouch" viewBox="0 0 120 140" role="img" aria-label="${esc(p.name)} pack">
      <defs><linearGradient id="g${p.n}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>
      <ellipse cx="60" cy="134" rx="40" ry="4" fill="#2A1D12" opacity=".12"/>
      <path d="M22 18h76l4 108c0 4-3 7-7 7H25c-4 0-7-3-7-7l4-108Z" fill="${c.color}"/>
      <path d="M22 18h76l4 108c0 4-3 7-7 7H25c-4 0-7-3-7-7l4-108Z" fill="url(#g${p.n})"/>
      <rect x="22" y="10" width="76" height="12" rx="2" fill="${c.color}"/>
      <path d="M24 26h72" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 3"/>
      <rect x="32" y="44" width="56" height="64" rx="6" fill="#FFFDF8"/>
      <g fill="${c.color}" opacity=".9"><circle cx="60" cy="54" r="1.6"/><circle cx="52" cy="54" r="1.2"/><circle cx="68" cy="54" r="1.2"/></g>
      <text x="60" y="82" text-anchor="middle" font-family="'Noto Sans Tamil', sans-serif" font-weight="600" font-size="22" fill="${c.color}">${esc(initial)}</text>
      <text x="60" y="100" text-anchor="middle" font-family="'DM Sans', sans-serif" font-weight="700" font-size="8" letter-spacing="1.2" fill="#2A1D12" opacity=".6">100 G</text>
    </svg>`;
  }

  /* ---------- Cart (kept in this browser) ---------- */
  const KEY = 'mylai-pantry-cart';
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { cart = {}; }
  for (const k of Object.keys(cart)) if (!byN.has(+k) || !(cart[k] > 0)) delete cart[k];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* private mode */ } };

  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = () => Object.entries(cart).reduce((s, [n, q]) => s + byN.get(+n).price * q, 0);
  const deliveryFor = (sub) => (sub === 0 || sub >= SHOP.freeDeliveryAt ? 0 : SHOP.deliveryFee);

  function setQty(n, q) {
    q = Math.max(0, Math.min(50, q));
    if (q === 0) delete cart[n]; else cart[n] = q;
    save();
    renderCartState();
  }

  /* ---------- Category cards + chips ---------- */
  let activeCat = 'all';
  let query = '';
  let sortBy = 'list';

  const catCards = $('[data-cat-cards]');
  catCards.innerHTML = CATS.map((c) => {
    const items = PRODUCTS.filter((p) => p.cat === c.id);
    const from = Math.min(...items.map((p) => p.price));
    return `<button class="catcard" type="button" data-cat="${c.id}" style="--c:${c.color};--t:${c.tint}">
      <span class="catcard__ta">${c.ta}</span>
      <span class="catcard__name">${c.name}</span>
      <span class="catcard__meta">${items.length} items · from ${rupees(from)}</span>
    </button>`;
  }).join('');

  const chips = $('[data-chips]');
  chips.innerHTML = [{ id: 'all', name: 'All' }, ...CATS].map((c) => {
    const k = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.cat === c.id).length;
    return `<button class="chip" type="button" role="tab" data-chip="${c.id}" aria-selected="${c.id === activeCat}">${c.name}<span>${k}</span></button>`;
  }).join('');

  function pickCat(id, scroll) {
    activeCat = id;
    $$('[data-chip]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.chip === id)));
    renderGrid();
    if (scroll) $('#shop').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  chips.addEventListener('click', (e) => { const b = e.target.closest('[data-chip]'); if (b) pickCat(b.dataset.chip); });
  catCards.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) pickCat(b.dataset.cat, true); });

  $('[data-search]').addEventListener('input', (e) => { query = e.target.value.trim().toLowerCase(); renderGrid(); });
  $('[data-sort]').addEventListener('change', (e) => { sortBy = e.target.value; renderGrid(); });
  $('[data-clear]').addEventListener('click', () => { query = ''; $('[data-search]').value = ''; pickCat('all'); });

  /* ---------- Product grid ---------- */
  const grid = $('[data-grid]');

  function controlsFor(p) {
    const q = cart[p.n] || 0;
    return q === 0
      ? `<button class="add" type="button" data-add="${p.n}">Add <span aria-hidden="true">+</span></button>`
      : `<div class="step" role="group" aria-label="Quantity of ${esc(p.name)}">
          <button type="button" data-dec="${p.n}" aria-label="One less ${esc(p.name)}">−</button>
          <output aria-live="polite">${q}</output>
          <button type="button" data-inc="${p.n}" aria-label="One more ${esc(p.name)}">+</button>
        </div>`;
  }

  function renderGrid() {
    let list = PRODUCTS.filter((p) => activeCat === 'all' || p.cat === activeCat);
    if (query) list = list.filter((p) => (p.name + ' ' + p.ta + ' ' + p.desc + ' ' + catOf(p.cat).name).toLowerCase().includes(query));
    if (sortBy === 'low') list = [...list].sort((a, b) => a.price - b.price || a.n - b.n);
    if (sortBy === 'high') list = [...list].sort((a, b) => b.price - a.price || a.n - b.n);
    if (sortBy === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.map((p) => {
      const c = catOf(p.cat);
      return `<li class="card" style="--c:${c.color};--t:${c.tint}">
        <div class="card__art">${pouch(p)}</div>
        <div class="card__body">
          <p class="card__cat">${c.name}</p>
          <h3 class="card__name">${esc(p.name)}</h3>
          <p class="card__ta" lang="ta">${p.ta}</p>
          <p class="card__desc">${esc(p.desc)}</p>
          <div class="card__foot">
            <p class="price"><b>${rupees(p.price)}</b><span>/ 100 g</span></p>
            <div class="card__ctl" data-ctl="${p.n}">${controlsFor(p)}</div>
          </div>
        </div>
      </li>`;
    }).join('');

    $('[data-empty]').hidden = list.length > 0;
    const label = activeCat === 'all' ? 'items' : catOf(activeCat).name.toLowerCase();
    $('[data-results]').textContent = list.length ? `Showing ${list.length} ${label}${query ? ` for “${query}”` : ''}` : '';
  }

  grid.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-inc],[data-dec]');
    if (!t) return;
    const n = +(t.dataset.add || t.dataset.inc || t.dataset.dec);
    const q = cart[n] || 0;
    if (t.dataset.add) { setQty(n, 1); toast(`${byN.get(n).name} added`); }
    else if (t.dataset.inc) setQty(n, q + 1);
    else setQty(n, q - 1);
    const box = $(`[data-ctl="${n}"]`);
    if (box) {
      box.innerHTML = controlsFor(byN.get(n));
      // Keep keyboard focus on the control the person was using
      (box.querySelector(t.dataset.dec && !cart[n] ? '[data-add]' : (t.dataset.dec ? '[data-dec]' : '[data-inc]')) || box.querySelector('button'))?.focus();
    }
  });

  /* ---------- Cart drawer ---------- */
  const drawer = $('#cart');
  const lines = $('[data-lines]');
  const checkout = $('[data-checkout]');
  const done = $('[data-done]');

  function renderCartState() {
    const k = count();
    const sub = subtotal();
    const del = deliveryFor(sub);
    $$('[data-cart-count]').forEach((el) => (el.textContent = k));
    $$('[data-cart-total]').forEach((el) => (el.textContent = rupees(sub + del)));
    $$("[data-cart-word]").forEach((el) => (el.textContent = k === 1 ? "item" : "items"));
    $('[data-open-cart].cartbtn').setAttribute('aria-label', `Open cart, ${k} item${k === 1 ? '' : 's'}`);
    $('.cartbtn').classList.toggle('has', k > 0);
    $('[data-cartbar]').hidden = k === 0 || drawer.open;

    if (!done.hidden) return; // keep the "sent" screen until a new order starts
    $('[data-cart-empty]').hidden = k > 0;
    $('[data-sum]').hidden = k === 0;
    checkout.hidden = k === 0;

    lines.innerHTML = Object.entries(cart).map(([n, q]) => {
      const p = byN.get(+n);
      return `<li class="line" style="--c:${catOf(p.cat).color}">
        <div class="line__art">${pouch(p)}</div>
        <div class="line__info">
          <p class="line__name">${esc(p.name)}</p>
          <p class="line__each">${rupees(p.price)} × ${q} = <b>${rupees(p.price * q)}</b></p>
        </div>
        <div class="step step--sm" role="group" aria-label="Quantity of ${esc(p.name)}">
          <button type="button" data-ldec="${p.n}" aria-label="One less ${esc(p.name)}">−</button>
          <output>${q}</output>
          <button type="button" data-linc="${p.n}" aria-label="One more ${esc(p.name)}">+</button>
        </div>
      </li>`;
    }).join('');

    $('[data-subtotal]').textContent = rupees(sub);
    $('[data-delivery]').textContent = del ? rupees(del) : 'Free';
    $('[data-total]').textContent = rupees(sub + del);
    const gap = SHOP.freeDeliveryAt - sub;
    $('[data-free-hint]').textContent = sub > 0 && gap > 0 ? `Add ${rupees(gap)} more for free delivery.` : sub > 0 ? 'You get free delivery.' : '';
  }

  lines.addEventListener('click', (e) => {
    const t = e.target.closest('[data-linc],[data-ldec]');
    if (!t) return;
    const n = +(t.dataset.linc || t.dataset.ldec);
    setQty(n, (cart[n] || 0) + (t.dataset.linc ? 1 : -1));
    const box = $(`[data-ctl="${n}"]`);
    if (box) box.innerHTML = controlsFor(byN.get(n));
    const again = lines.querySelector(`[data-${t.dataset.linc ? 'linc' : 'ldec'}="${n}"]`);
    (again || lines.querySelector('button') || $('[data-close-cart]', drawer))?.focus();
  });

  const openCart = () => {
    if (drawer.open) return;
    drawer.showModal();
    document.documentElement.classList.add('locked');
    renderCartState();
  };
  const closeCart = () => drawer.open && drawer.close();
  drawer.addEventListener('close', () => { document.documentElement.classList.remove('locked'); renderCartState(); });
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
    if (bad.length) { bad[0].focus(); return; }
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
      `*New order ${id}* · Mylai Pantry`,
      '',
      ...items,
      '',
      `Items: ${rupees(sub)}`,
      `Delivery: ${del ? rupees(del) : 'Free'}`,
      `*Total: ${rupees(sub + del)}*`,
      '',
      `Name: ${f.name.value.trim()}`,
      `Mobile: +91 ${f.phone.value}`,
      `Address: ${f.address.value.trim().replace(/\s*\n\s*/g, ', ')}, Chennai ${f.pincode.value}`,
      `Slot: ${f.slot.value}`,
      f.note.value.trim() ? `Note: ${f.note.value.trim()}` : '',
    ].filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n').trim();

    const url = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener');

    $('[data-order-id]').textContent = id;
    $('[data-wa-again]').href = url;
    $('[data-cart-empty]').hidden = true;
    lines.innerHTML = '';
    $('[data-sum]').hidden = true;
    checkout.hidden = true;
    done.hidden = false;
    cart = {}; save();
    renderGrid();
    renderCartState();
    $('[data-new-order]').focus();
  });

  $('[data-new-order]').addEventListener('click', () => {
    done.hidden = true;
    checkout.reset();
    renderCartState();
    closeCart();
  });

  /* ---------- Pincode checker ---------- */
  $('[data-pin]').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('#pin-input').value;
    const out = $('[data-pin-out]');
    out.className = 'pin__out';
    if (!/^\d{6}$/.test(v)) { out.textContent = 'Please enter a 6-digit pincode.'; out.classList.add('no'); return; }
    if (isChennai(v)) { out.textContent = `Yes! We deliver to ${v}.`; out.classList.add('yes'); }
    else { out.textContent = `Sorry, ${v} is outside Chennai. We deliver to 600xxx pincodes only.`; out.classList.add('no'); }
  });

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastT;
  function toast(text) {
    toastEl.textContent = text;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 1800);
  }

  /* ---------- Hero pouches, delivery figures, header shadow ---------- */
  $$('[data-pouch]').forEach((el) => (el.innerHTML = pouch(byN.get(+el.dataset.pouch))));
  $$('[data-free-at]').forEach((el) => (el.textContent = rupees(SHOP.freeDeliveryAt)));
  $$('[data-fee]').forEach((el) => (el.textContent = rupees(SHOP.deliveryFee)));
  const top = $('.top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  renderGrid();
  renderCartState();
})();
