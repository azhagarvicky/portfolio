/* ==========================================================
   Family Tree — one page, no build step.
   EDIT THE THREE BLOCKS BELOW: GATE, PEOPLE, TREE.
   Everything a visitor changes is saved in their own browser
   (localStorage) and never leaves their device.
   ========================================================== */
(() => {
  'use strict';

  /* ---------- 1. GATE: who this tree belongs to, and the date that opens it ---------- */
  const GATE = {
    customer: 'AZHAGARSAMY',   // shown frozen in the Owner Name box
    who: 'Azhagarsamy',        // used in "enter your relation with …"
    dob: '07-10-1998',         // the date of birth that opens the tree (DD-MM-YYYY)
  };

  /* ---------- 2. PEOPLE: one entry per person ----------
     name     as they are called
     relation how they relate to Azhagarsamy (free text, shown on the card)
     ta       the Tamil word for that relation
     gender   'male' | 'female'
     dob      date of birth, DD-MM-YYYY — the age is worked out from this, never typed
     photo    'photos/appa.jpg' for a permanent photo, or left empty
     country/state/city/pin/village/note  filled in from the pop-up                     */
  const PEOPLE = {
    thatha:  { name: '', relation: 'Grandfather',      ta: 'தாத்தா',      gender: 'male',   dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },
    paatti:  { name: '', relation: 'Grandmother',      ta: 'பாட்டி',      gender: 'female', dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },

    appa:    { name: 'Subburaj', relation: 'Father',   ta: 'அப்பா',       gender: 'male',   dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },
    amma:    { name: '', relation: 'Mother',           ta: 'அம்மா',       gender: 'female', dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },

    // 'maama' is kept as the key for the athai's husband; the Tamil word for him is அத்திம்பேர்
    athai:   { name: '', relation: "Father's sister",  ta: 'அத்தை',       gender: 'female', dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },
    maama:   { name: '', relation: "Athai's husband",  ta: 'அத்திம்பேர்', gender: 'male',   dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },

    sister:  { name: '', relation: 'Sister',           ta: 'அக்கா',       gender: 'female', dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },
    brother: { name: '', relation: 'Brother',          ta: 'அண்ணா',       gender: 'male',   dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },
    me:      { name: 'Azhagarsamy', relation: 'Me',    ta: '',            gender: 'male',   dob: '07-10-1998', photo: '', country: 'India', state: 'Tamil Nadu', city: '', pin: '', village: '', note: '' },

    cousin1: { name: '', relation: "Athai's daughter", ta: 'மச்சினிச்சி', gender: 'female', dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },
    cousin2: { name: '', relation: "Athai's son",      ta: 'மச்சான்',     gender: 'male',   dob: '', photo: '', country: 'India', state: '', city: '', pin: '', village: '', note: '' },
  };

  /* ---------- 3. TREE: the shape of the family ----------
     A couple sits side by side; everyone under "children" hangs below them.      */
  const TREE = {
    couple: ['thatha', 'paatti'],
    children: [
      { couple: ['appa', 'amma'],   children: [{ person: 'sister' }, { person: 'brother' }, { person: 'me' }] },
      { couple: ['athai', 'maama'], children: [{ person: 'cousin1' }, { person: 'cousin2' }] },
    ],
  };

  /* ================= nothing below here needs editing ================= */

  const STORE = 'family-tree-v1';
  const SEEN = 'family-tree-seen';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  // ---------- what the visitor has changed, kept in their browser ----------
  let edits = {};
  try { edits = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { edits = {}; }
  const saveEdits = () => { try { localStorage.setItem(STORE, JSON.stringify(edits)); } catch { toast('This browser would not save the change'); } };
  const person = k => Object.assign({}, PEOPLE[k], edits[k] || {});

  // ---------- dates and age ----------
  function parseDob(s) {
    const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(String(s || '').trim());
    if (!m) return null;
    const [, d, mo, y] = m.map(Number);
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return dt > new Date() ? null : dt;
  }
  function ageFrom(s) {
    const dt = parseDob(s);
    if (!dt) return null;
    const now = new Date();
    let a = now.getFullYear() - dt.getFullYear();
    const m = now.getMonth() - dt.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < dt.getDate())) a--;
    return a >= 0 && a < 130 ? a : null;
  }
  const prettyDob = s => { const dt = parseDob(s); return dt ? dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; };

  // digits in, DD-MM-YYYY out — so the date can just be typed: 07101998
  function maskDob(v) {
    const d = String(v || '').replace(/\D/g, '').slice(0, 8);
    return d.length > 4 ? `${d.slice(0, 2)}-${d.slice(2, 4)}-${d.slice(4)}`
         : d.length > 2 ? `${d.slice(0, 2)}-${d.slice(2)}` : d;
  }
  function wireDobField(input, onChange) {
    input.addEventListener('input', () => {
      const back = input.value.length - input.selectionStart;
      input.value = maskDob(input.value);
      const pos = Math.max(0, input.value.length - back);
      try { input.setSelectionRange(pos, pos); } catch {}
      onChange && onChange(input.value);
    });
  }
  /* ---------- the calendar ----------
     The browser's own date picker starts at today and is a long way from a
     year of birth, so this one has month and year menus and matches the page. */
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DOWS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const FIRST_YEAR = 1900;
  let openCal = null;

  function closeCal() {
    if (!openCal) return;
    openCal.pop.remove();
    document.removeEventListener('click', openCal.away, true);
    document.removeEventListener('keydown', openCal.esc);
    openCal = null;
  }

  function wirePicker(btn, input, onChange) {
    if (!btn || !input) return;
    btn.addEventListener('click', e => {
      e.preventDefault();
      if (openCal && openCal.input === input) { closeCal(); return; }
      buildCal(btn, input, onChange);
    });
  }

  function buildCal(btn, input, onChange) {
    closeCal();
    const host = btn.parentNode;                 // .field__row, which is positioned
    const today = new Date();
    const chosen = parseDob(input.value);
    const view = chosen ? new Date(chosen.getFullYear(), chosen.getMonth(), 1)
                        : new Date(1990, 0, 1); // a year of birth is a better guess than today

    const pop = el('div', 'cal');
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Choose a date of birth');

    const head = el('div', 'cal__head');
    const prev = el('button', 'cal__nav', '‹'); prev.type = 'button'; prev.setAttribute('aria-label', 'Previous month');
    const next = el('button', 'cal__nav', '›'); next.type = 'button'; next.setAttribute('aria-label', 'Next month');
    const mSel = el('select', 'cal__sel'); mSel.setAttribute('aria-label', 'Month');
    MONTHS.forEach((m, i) => { const o = el('option', null, m); o.value = String(i); mSel.append(o); });
    const ySel = el('select', 'cal__sel cal__sel--y'); ySel.setAttribute('aria-label', 'Year');
    for (let y = today.getFullYear(); y >= FIRST_YEAR; y--) { const o = el('option', null, String(y)); o.value = String(y); ySel.append(o); }
    head.append(prev, mSel, ySel, next);

    const dows = el('div', 'cal__dows');
    DOWS.forEach((d, i) => { const s = el('span', null, d); s.setAttribute('aria-hidden', 'true'); dows.append(s); });

    const grid = el('div', 'cal__grid');

    const foot = el('div', 'cal__foot');
    const clear = el('button', 'cal__clear', 'Clear'); clear.type = 'button';
    const hint = el('span', 'cal__hint', 'Tap a day');
    foot.append(clear, hint);

    pop.append(head, dows, grid, foot);
    host.append(pop);

    function draw() {
      mSel.value = String(view.getMonth());
      ySel.value = String(view.getFullYear());
      grid.textContent = '';
      const first = new Date(view.getFullYear(), view.getMonth(), 1).getDay();
      const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
      for (let i = 0; i < first; i++) grid.append(el('span', 'cal__pad'));
      for (let d = 1; d <= days; d++) {
        const when = new Date(view.getFullYear(), view.getMonth(), d);
        const b = el('button', 'cal__day', String(d));
        b.type = 'button';
        if (when > today) { b.disabled = true; b.title = 'Still to come'; }
        if (chosen && when.getTime() === chosen.getTime()) b.classList.add('is-on');
        if (when.toDateString() === today.toDateString()) b.classList.add('is-today');
        b.setAttribute('aria-label', `${d} ${MONTHS[view.getMonth()]} ${view.getFullYear()}`);
        b.addEventListener('click', () => {
          input.value = `${String(d).padStart(2, '0')}-${String(view.getMonth() + 1).padStart(2, '0')}-${view.getFullYear()}`;
          onChange && onChange(input.value);
          closeCal();
          input.focus();
        });
        grid.append(b);
      }
      // a month with six rows must not spill out of the sheet
      pop.classList.toggle('cal--tall', first + days > 35);
    }

    const step = n => { view.setMonth(view.getMonth() + n); draw(); };
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    mSel.addEventListener('change', () => { view.setMonth(+mSel.value); draw(); });
    ySel.addEventListener('change', () => { view.setFullYear(+ySel.value); draw(); });
    clear.addEventListener('click', () => { input.value = ''; onChange && onChange(''); closeCal(); input.focus(); });

    const away = e => { if (!pop.contains(e.target) && e.target !== btn && !btn.contains(e.target)) closeCal(); };
    const esc = e => { if (e.key === 'Escape') { e.stopPropagation(); closeCal(); btn.focus(); } };
    document.addEventListener('click', away, true);
    document.addEventListener('keydown', esc);
    openCal = { pop, input, away, esc };

    draw();
    place();
    (grid.querySelector('.is-on') || mSel).focus();

    // below the field if it fits, else above it, else centred on the screen
    function place() {
      pop.classList.remove('cal--up', 'cal--mid');
      const h = pop.offsetHeight, r = btn.getBoundingClientRect();
      const below = window.innerHeight - r.bottom - 12, above = r.top - 12;
      if (h <= below) return;
      pop.classList.add(h <= above ? 'cal--up' : 'cal--mid');
    }
  }

  // ---------- toast ----------
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 2400);
  }

  /* ================= the gate ================= */
  const gate = $('#gate'), app = $('#app');

  function openApp(relation) {
    gate.hidden = true;
    app.hidden = false;
    document.body.classList.remove('is-locked');
    const as = $('#viewingAs');
    if (relation) { as.innerHTML = 'Viewing as <b></b>'; as.querySelector('b').textContent = relation; }
    else as.hidden = true;
    buildTree();
    requestAnimationFrame(fit);
  }

  function initGate() {
    $('#customer').value = GATE.customer;
    $('#relWho').textContent = GATE.who;
    const dob = $('#dob'), rel = $('#relation'), err = $('#gateError');

    wireDobField(dob);
    wirePicker($('#dobPick'), dob);

    const fail = msg => { err.textContent = msg; err.hidden = false; };
    $('#gateForm').addEventListener('submit', e => {
      e.preventDefault();
      err.hidden = true;
      const typed = maskDob(dob.value);
      dob.value = typed;
      if (!parseDob(typed)) return fail('That date does not look right. Type it as eight digits — day, month, year.'), dob.focus();
      if (typed !== GATE.dob) return fail('That date of birth does not match the owner name.'), dob.select();
      if (rel.value.trim().length < 2) return fail('Please say how you are related, so the tree knows who is looking.'), rel.focus();
      const relation = rel.value.trim().replace(/\s+/g, ' ');
      try { sessionStorage.setItem(SEEN, relation); } catch {}
      openApp(relation);
    });

    // already opened in this tab? don't ask again
    let seen = null;
    try { seen = sessionStorage.getItem(SEEN); } catch {}
    if (seen) openApp(seen); else dob.focus({ preventScroll: true });
  }

  /* ================= the tree ================= */
  const canvas = $('#canvas'), stage = $('#stage');
  let fitBox = null;

  function initials(p) {
    const src = (p.name || p.relation || '?').trim();
    return (src[0] || '?').toUpperCase();
  }

  function cardEl(key) {
    const p = person(key);
    const age = ageFrom(p.dob);
    const b = el('button', `card card--${p.gender === 'female' ? 'f' : 'm'}${key === 'me' ? ' card--me' : ''}`);
    b.type = 'button';
    b.dataset.key = key;

    const pic = el('span', 'card__pic');
    if (p.photo) { const img = el('img'); img.src = p.photo; img.alt = ''; img.loading = 'lazy'; pic.append(img); }
    else pic.append(document.createTextNode(initials(p)));
    const sex = el('span', 'card__sex', p.gender === 'female' ? '♀' : '♂');
    pic.append(sex);

    const who = el('span', 'card__who');
    const name = el('span', 'card__name' + (p.name ? '' : ' card__name--empty'), p.name || 'Add name');
    const relLine = el('span', 'card__rel');
    relLine.append(document.createTextNode(p.relation || ''));
    if (p.ta) { relLine.append(document.createTextNode(' · ')); relLine.append(el('span', 'ta', p.ta)); }
    who.append(name, relLine);
    const where = [p.village, p.city].filter(Boolean).join(' · ');
    if (where) who.append(el('span', 'card__where', where));

    const ageBox = el('span', age == null ? 'card__age card__age--none' : 'card__age');
    ageBox.append(document.createTextNode(age == null ? '—' : String(age)));
    ageBox.append(el('small', null, age == null ? 'age' : 'yrs'));

    b.append(pic, who, ageBox);
    b.setAttribute('aria-label', `${p.name || p.relation}${p.relation && p.name ? ', ' + p.relation : ''}${age == null ? '' : ', age ' + age}. Open to edit.`);
    b.addEventListener('click', () => openSheet(key));
    return b;
  }

  function unitEl(node) {
    const unit = el('div', 'unit');
    const couple = el('div', 'couple');
    const keys = node.couple ? node.couple : [node.person];
    keys.forEach((k, i) => {
      if (!PEOPLE[k]) return;
      if (i) couple.append(el('span', 'knot'));
      couple.append(cardEl(k));
    });
    unit.append(couple);
    if (node.children && node.children.length) {
      const row = el('div', 'row');
      node.children.forEach(ch => { const item = el('div', 'item'); item.append(unitEl(ch)); row.append(item); });
      unit.append(row);
    }
    return unit;
  }

  function buildTree() {
    stage.textContent = '';
    const trunk = el('div', 'trunk');
    trunk.append(unitEl(TREE));
    stage.append(trunk);
    if (!fitBox) {
      fitBox = el('div', 'stagefit');
      stage.parentNode.insertBefore(fitBox, stage);
      fitBox.append(stage);
    }
    applyScale();
    runSearch();
  }

  /* ---------- zoom: fits the screen on open, 65% at the smallest ---------- */
  let scale = 1;
  function applyScale() {
    stage.style.transform = `scale(${scale})`;
    if (fitBox) {
      fitBox.style.width = Math.ceil(stage.offsetWidth * scale) + 'px';
      fitBox.style.height = Math.ceil(stage.offsetHeight * scale) + 'px';
    }
  }
  function setScale(s) { scale = clamp(Math.round(s * 100) / 100, 0.4, 1.6); applyScale(); }
  function fit() {
    const avail = canvas.clientWidth - 32;
    const w = stage.offsetWidth;
    if (!w || !avail) return;
    setScale(w > avail ? Math.max(0.65, avail / w) : 1);
    centreOnMe();
  }

  // when the tree is wider than the screen, start with Azhagarsamy in the middle.
  // measured from layout, not from live rects — the zoom has a CSS transition running.
  function centreOnMe() {
    const card = stage.querySelector('.card--me') || stage.querySelector('.card');
    if (!card || !fitBox) return;
    let x = 0, n = card;
    while (n && n !== fitBox) { x += n.offsetLeft; n = n.offsetParent; }
    const mid = (x + card.offsetWidth / 2) * scale;
    canvas.scrollLeft = Math.max(0, fitBox.offsetLeft + mid - canvas.clientWidth / 2);
  }

  /* ---------- search ---------- */
  function runSearch() {
    const q = ($('#search')?.value || '').trim().toLowerCase();
    const cards = stage.querySelectorAll('.card');
    if (!q) { cards.forEach(c => c.classList.remove('card--hit', 'card--dim')); return; }
    cards.forEach(c => {
      const p = person(c.dataset.key);
      const hay = [p.name, p.relation, p.ta, p.village, p.city, p.state, p.country].filter(Boolean).join(' ').toLowerCase();
      const hit = hay.includes(q);
      c.classList.toggle('card--hit', hit);
      c.classList.toggle('card--dim', !hit);
    });
  }

  /* ================= the person pop-up ================= */
  const sheet = $('#sheet');
  let pending = null;   // a photo chosen but not saved yet

  function fact(label, value) {
    const f = el('div', 'fact');
    f.append(el('span', null, label));
    f.append(el('strong', value ? null : 'none', value || 'Not added'));
    return f;
  }

  function openSheet(key) {
    const p = person(key);
    pending = null;
    sheet.textContent = '';

    // head
    const head = el('div', 'sheet__head');
    const pic = el('div', 'sheet__pic');
    if (p.photo) { const img = el('img'); img.src = p.photo; img.alt = ''; pic.append(img); } else pic.textContent = initials(p);
    const title = el('div', 'sheet__title');
    const h2 = el('h2'); h2.id = 'sheetName'; h2.textContent = p.name || p.relation || 'This person';
    const sub = el('p');
    sub.append(document.createTextNode(p.relation || ''));
    if (p.ta) { sub.append(document.createTextNode(' · ')); sub.append(el('span', 'ta', p.ta)); }
    title.append(h2, sub);
    const close = el('button', 'sheet__close', '✕');
    close.type = 'button'; close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', () => sheet.close());
    head.append(pic, title, close);

    // facts
    const body = el('div', 'sheet__body');
    const age = ageFrom(p.dob);
    const facts = el('div', 'facts');
    facts.append(
      fact('Age', age == null ? '' : `${age} years`),
      fact('Date of birth', prettyDob(p.dob)),
      fact('ஊர் · Village', p.village),
      fact('City / town', p.city),
      fact('State', p.state),
      fact('Country', p.country),
      fact('PIN code', p.pin),
    );
    const factWrap = el('div');
    factWrap.append(el('h3', null, 'Details'), facts);
    body.append(factWrap);
    if (p.note) { const n = el('div'); n.append(el('h3', null, 'Note'), el('p', 'note', p.note)); body.append(n); }

    // edit form
    const form = el('form', 'editform');
    form.noValidate = true;
    const grid = el('div', 'editgrid');
    const field = (label, name, value, type, full) => {
      const l = el('label', full ? 'full' : null);
      l.append(document.createTextNode(label));
      const i = el('input');
      i.name = name; i.value = value || ''; i.type = type || 'text'; i.autocomplete = 'off';
      l.append(i);
      return l;
    };

    // photo
    const photoRow = el('label', 'full');
    photoRow.append(document.createTextNode('Photo'));
    const pickWrap = el('div', 'photo-pick');
    const pickBtn = el('button', 'photo-pick__btn');
    pickBtn.type = 'button';
    pickBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V5M8 9l4-4 4 4M5 19h14"/></svg>';
    pickBtn.append(document.createTextNode(p.photo ? 'Change photo' : 'Upload a photo'));
    const file = el('input'); file.type = 'file'; file.accept = 'image/*'; file.hidden = true;
    pickBtn.addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
      const f = file.files && file.files[0];
      if (!f) return;
      try {
        pending = await squarePhoto(f);
        pic.textContent = '';
        const img = el('img'); img.src = pending; img.alt = ''; pic.append(img);
        toast('Photo ready — press Save details');
      } catch { toast('That picture could not be read'); }
    });
    pickWrap.append(pickBtn, file);
    if (p.photo) {
      const drop = el('button', 'photo-pick__drop', 'Remove');
      drop.type = 'button';
      drop.addEventListener('click', () => { pending = ''; pic.textContent = initials(p); toast('Photo removed — press Save details'); });
      pickWrap.append(drop);
    }
    photoRow.append(pickWrap);
    grid.append(photoRow);

    grid.append(field('Name', 'name', p.name, 'text', true));
    grid.append(field('Relation', 'relation', p.relation));

    const sexL = el('label');
    sexL.append(document.createTextNode('Man or woman'));
    const sexS = el('select'); sexS.name = 'gender';
    [['male', 'Man'], ['female', 'Woman']].forEach(([v, t]) => { const o = el('option', null, t); o.value = v; if (p.gender === v) o.selected = true; sexS.append(o); });
    sexL.append(sexS);
    grid.append(sexL);

    // date of birth, with the age worked out as it is typed
    const dobL = el('label', 'full');
    dobL.append(document.createTextNode('Date of birth (DD-MM-YYYY) '));
    const live = el('span', 'age-live');
    dobL.append(live);
    const dobRow = el('div', 'field__row');
    const dobI = el('input'); dobI.name = 'dob'; dobI.value = p.dob || ''; dobI.placeholder = 'DD-MM-YYYY'; dobI.inputMode = 'numeric'; dobI.maxLength = 10; dobI.autocomplete = 'off';
    const dobBtn = el('button', 'field__icon'); dobBtn.type = 'button'; dobBtn.setAttribute('aria-label', 'Pick the date from a calendar');
    dobBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/></svg>';
    dobRow.append(dobI, dobBtn);
    dobL.append(dobRow);
    const showAge = v => { const a = ageFrom(v); live.textContent = a == null ? '' : `→ ${a} years old`; };
    showAge(p.dob);
    wireDobField(dobI, showAge);
    wirePicker(dobBtn, dobI, showAge);
    grid.append(dobL);

    grid.append(field('ஊர் · Village', 'village', p.village, 'text', true));
    grid.append(field('City / town', 'city', p.city));
    grid.append(field('PIN code', 'pin', p.pin));
    grid.append(field('State', 'state', p.state));
    grid.append(field('Country', 'country', p.country));

    const noteL = el('label', 'full');
    noteL.append(document.createTextNode('Note'));
    const noteT = el('textarea'); noteT.name = 'note'; noteT.rows = 2; noteT.value = p.note || '';
    noteL.append(noteT);
    grid.append(noteL);

    const formWrap = el('div');
    formWrap.append(el('h3', null, 'Edit details'), grid);
    form.append(formWrap);

    const foot = el('div', 'sheet__foot');
    const save = el('button', 'btn btn--primary', 'Save details');
    save.type = 'submit';
    const cancel = el('button', 'btn btn--ghost', 'Close');
    cancel.type = 'button';
    cancel.addEventListener('click', () => sheet.close());
    foot.append(save, cancel);
    form.append(foot);

    form.addEventListener('submit', e => {
      e.preventDefault();
      const data = new FormData(form);
      const next = {};
      ['name', 'relation', 'gender', 'dob', 'village', 'city', 'pin', 'state', 'country', 'note'].forEach(k => {
        next[k] = String(data.get(k) ?? '').trim();
      });
      next.dob = maskDob(next.dob);
      if (next.dob && !parseDob(next.dob)) { toast('That date of birth does not look right'); dobI.focus(); return; }
      if (pending !== null) next.photo = pending;
      edits[key] = Object.assign({}, edits[key], next);
      saveEdits();
      buildTree();
      toast('Saved on this device');
      sheet.close();
    });

    body.append(form);
    sheet.append(head, body);
    if (!sheet.open) sheet.showModal();
    sheet.addEventListener('close', closeCal, { once: true });
  }

  // square-crop and shrink a chosen photo, so it fits in this browser's storage
  function squarePhoto(fileObj, size = 360) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onerror = reject;
      fr.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const side = Math.min(img.width, img.height);
          const c = document.createElement('canvas');
          c.width = c.height = size;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
          resolve(c.toDataURL('image/jpeg', 0.82));
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(fileObj);
    });
  }

  /* ================= header actions ================= */
  function initApp() {
    $('#search').addEventListener('input', runSearch);
    $('#zIn').addEventListener('click', () => setScale(scale + 0.1));
    $('#zOut').addEventListener('click', () => setScale(scale - 0.1));
    $('#zFit').addEventListener('click', fit);

    const menuBtn = $('#menuBtn'), pop = $('#menuPop');
    const setMenu = on => { pop.hidden = !on; menuBtn.setAttribute('aria-expanded', String(on)); };
    menuBtn.addEventListener('click', () => setMenu(pop.hidden));
    document.addEventListener('click', e => { if (!pop.hidden && !pop.contains(e.target) && e.target !== menuBtn) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    $('#dlBtn').addEventListener('click', () => {
      setMenu(false);
      const blob = new Blob([JSON.stringify(edits, null, 2)], { type: 'application/json' });
      const a = el('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'family-tree-changes.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast('Downloaded family-tree-changes.json');
    });

    $('#upBtn').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const data = JSON.parse(fr.result);
          if (!data || typeof data !== 'object' || Array.isArray(data)) throw 0;
          Object.keys(data).forEach(k => { if (PEOPLE[k]) edits[k] = Object.assign({}, edits[k], data[k]); });
          saveEdits(); buildTree(); setMenu(false);
          toast('Changes loaded');
        } catch { toast('That file could not be read'); }
      };
      fr.readAsText(f);
      e.target.value = '';
    });

    $('#printBtn').addEventListener('click', () => { setMenu(false); window.print(); });

    $('#wipeBtn').addEventListener('click', () => {
      setMenu(false);
      if (!confirm('Undo every change made in this browser? Photos and details you added here will be removed.')) return;
      edits = {};
      saveEdits();
      buildTree();
      toast('Back to the original tree');
    });

    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 150); });
  }

  initGate();
  initApp();
})();
