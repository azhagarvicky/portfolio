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
    dob: '07-10-1998',         // the date of birth that opens the tree (DD-MM-YYYY)
  };

  /* ---------- 2. PEOPLE: one entry per person ----------
     id       their fixed ID, shown in the pop-up — quote it when asking for a correction
     name     as they are called
     relation how they relate to Azhagarsamy (free text, shown on the card)
     ta       the Tamil word for that relation
     gender   'male' | 'female'
     dob      date of birth, DD-MM-YYYY — the age is worked out from this, never typed
     died     date they passed away, DD-MM-YYYY. Filled in, the card and the pop-up say
              "Late", show the years they lived and the age they reached. Leave it empty
              for someone living; use gone: true if they have passed but the date is unknown
     photo    'photos/appa.jpg' for a photo kept with the site, or left empty
     mobile   their phone number, shown as a tap-to-call link
     village  their place (ஊர்) — shown as Place
     country/state/district/city/pin/note  the rest of where they are
     moved    for someone who married into another place: their second home, as
              { village, city, district, state, country, pin }. The pop-up then shows two
              addresses — பிறந்த வீடு (born home) and புகுந்த வீடு (married home) —
              and the card reads "Panangulam → Ponnamaravathi"                      */
  const PEOPLE = {
    thatha:  { id: 'FT-01', name: 'Azhagarsamy', relation: 'Grandfather', ta: 'தாத்தா', gender: 'male',   dob: '', died: '', gone: true, photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: 'The same name as FT-07, who is named after him.' },
    paatti:  { id: 'FT-02', name: 'Seedaiyammal', relation: 'Grandmother', ta: 'பாட்டி', gender: 'female', dob: '', died: '', gone: true, photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },

    appa:    { id: 'FT-03', name: 'Subburaj', relation: 'Father',   ta: 'அப்பா',       gender: 'male',   dob: '', died: '', gone: true, photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },
    amma:    { id: 'FT-04', name: 'Lakshmi', relation: 'Mother',    ta: 'அம்மா',       gender: 'female', dob: '', died: '', photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },

    // 'maama' is kept as the key for the athai's husband; the Tamil word for him is அத்திம்பேர்
    athai:   { id: 'FT-08', name: '', relation: "Father's sister",  ta: 'அத்தை',       gender: 'female', dob: '', died: '', photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },
    maama:   { id: 'FT-09', name: '', relation: "Athai's husband",  ta: 'அத்திம்பேர்', gender: 'male',   dob: '', died: '', photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },

    sister:  { id: 'FT-05', name: 'Manjula', relation: 'Elder sister', ta: 'அக்கா',       gender: 'female', dob: '', died: '', photo: 'photos/ft-05.jpg', mobile: '', country: 'India', state: 'Tamil Nadu', city: 'Peravurani', district: 'Thanjavur', pin: '614612', village: 'Panangulam', note: '',
                 moved: { village: 'Ponnamaravathi', city: '', district: '', state: 'Tamil Nadu', country: 'India', pin: '' } },
    brother: { id: 'FT-06', name: 'Manikandan', relation: 'Elder brother', ta: 'அண்ணன்',      gender: 'male',   dob: '07-05-1995', died: '', photo: '', mobile: '8667433606', country: 'India', state: 'Tamil Nadu', city: 'Peravurani', district: 'Thanjavur', pin: '614612', village: 'Panangulam', note: '' },
    me:      { id: 'FT-07', name: 'Azhagarsamy', relation: 'Me',    ta: 'நான்',            gender: 'male',   dob: '07-10-1998', died: '', photo: 'photos/ft-07.jpg', mobile: '8098122853', country: 'India', state: 'Tamil Nadu', city: 'Peravurani', district: 'Thanjavur', pin: '614612', village: 'Panangulam', note: 'Named after Thatha, FT-01 — the same name.' },

    // Akka married into Amma's side: Raja is Narayanan's son, and Narayanan is Amma's brother
    raja:    { id: 'FT-12', name: 'Raja', relation: "Sister's husband", ta: 'அத்தான்', also: [{ relation: "Maternal uncle's son", ta: 'மாமா மகன்' }], gender: 'male', dob: '', died: '', photo: 'photos/ft-12.jpg', mobile: '', country: 'India', state: 'Tamil Nadu', city: '', district: '', pin: '', village: 'Ponnamaravathi', note: 'Narayanan\'s son — so Akka married into Amma\'s side of the family.' },
    arjun:   { id: 'FT-13', name: 'Arjun', relation: "Sister's son", ta: 'அக்கா மகன்',    gender: 'male',   dob: '26-09-2010', died: '', photo: '', mobile: '', country: 'India', state: 'Tamil Nadu', city: '', district: '', pin: '', village: 'Ponnamaravathi', note: '' },
    aravind: { id: 'FT-14', name: 'Aravind', relation: "Sister's son", ta: 'அக்கா மகன்',    gender: 'male',   dob: '15-04-2014', died: '', photo: '', mobile: '', country: 'India', state: 'Tamil Nadu', city: '', district: '', pin: '', village: 'Ponnamaravathi', note: '' },

    narayanan:    { id: 'FT-15', name: 'Narayanan', relation: "Mother's brother", ta: 'மாமா', gender: 'male',   dob: '', died: '', photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: 'Raja\'s father.' },
    parameshwari: { id: 'FT-16', name: 'Parameshwari', relation: "Maternal uncle's wife", ta: 'மாமி', gender: 'female', dob: '', died: '', photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },

    // Amma's parents: their children are Lakshmi (FT-04) and Narayanan (FT-15)
    thathaAmma: { id: 'FT-17', name: 'Dhanabal', relation: "Mother's father", ta: 'தாத்தா', gender: 'male',   dob: '', died: '', photo: '', mobile: '', country: '', state: '', city: '', district: '', pin: '', village: '', note: '' },
    paattiAmma: { id: 'FT-18', name: 'Pushbambal', relation: "Mother's mother", ta: 'பாட்டி', gender: 'female', dob: '', died: '', photo: '', mobile: '', country: '', state: '', city: '', district: '', pin: '', village: '', note: '' },

    cousin1: { id: 'FT-10', name: '', relation: "Athai's daughter", ta: 'மச்சினிச்சி', gender: 'female', dob: '', died: '', photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },
    cousin2: { id: 'FT-11', name: '', relation: "Athai's son",      ta: 'மச்சான்',     gender: 'male',   dob: '', died: '', photo: '', mobile: '', country: 'India', state: '', city: '', district: '', pin: '', village: '', note: '' },
  };

  /* ---------- 3. TREE: the shape of the family ----------
     A couple sits side by side; everyone under "children" hangs below them.
     Each block in the list is one branch, with its own heading. Someone who
     belongs in two places (Raja: Akka's husband, and his parents' son) is put
     in both, the second time with again: true, which marks the card as a repeat. */
  const TREE = [
    {
      title: 'அப்பா வழி', titleEn: "Appa's side",
      couple: ['thatha', 'paatti'],
      children: [
        { couple: ['appa', 'amma'], children: [
          { couple: ['sister', 'raja'], children: [{ person: 'arjun' }, { person: 'aravind' }] },
          { person: 'brother' },
          { person: 'me' },
        ] },
        { couple: ['athai', 'maama'], children: [{ person: 'cousin1' }, { person: 'cousin2' }] },
      ],
    },
    {
      title: 'அம்மா வழி', titleEn: "Amma's side",
      couple: ['thathaAmma', 'paattiAmma'],
      children: [
        { couple: ['amma', 'appa'], again: true, children: [
          { person: 'sister', again: true },
          { person: 'brother', again: true },
          { person: 'me', again: true },
        ] },
        { couple: ['narayanan', 'parameshwari'], children: [{ person: 'raja', again: true }] },
      ],
    },
  ];

  /* ================= nothing below here needs editing ================= */

  const SEEN = 'family-tree-seen';
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  // the page only shows what PEOPLE holds — nothing is stored in the visitor's browser
  const person = k => Object.assign({}, PEOPLE[k]);

  // ---------- dates and age ----------
  function parseDob(s) {
    const m = /^(\d{2})[-/](\d{2})[-/](\d{4})$/.exec(String(s || '').trim());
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
  const isGone = p => !!(p.died || p.gone);
  function ageAt(dob, died) {
    const a = parseDob(dob), b = parseDob(died);
    if (!a || !b || b < a) return null;
    let y = b.getFullYear() - a.getFullYear();
    const m = b.getMonth() - a.getMonth();
    if (m < 0 || (m === 0 && b.getDate() < a.getDate())) y--;
    return y >= 0 && y < 130 ? y : null;
  }
  const yearOf = s => { const d = parseDob(s); return d ? d.getFullYear() : null; };
  const prettyDob = s => {
    const dt = parseDob(s);
    if (!dt) return '';
    return `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}/${dt.getFullYear()}`;
  };
  // the day and month of a stored date, however it is punctuated
  const dayMonth = s => { const b = String(s || '').split(/[-/]/); return b.length === 3 ? [b[0], b[1]] : ['', '']; };

  // digits in, DD/MM/YYYY out — so the date can just be typed: 07101998
  function maskDob(v) {
    const d = String(v || '').replace(/\D/g, '').slice(0, 8);
    return d.length > 4 ? `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`
         : d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  }
  const digitsOf = v => String(v || '').replace(/\D/g, '');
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
          input.value = `${String(d).padStart(2, '0')}/${String(view.getMonth() + 1).padStart(2, '0')}/${view.getFullYear()}`;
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

  function openApp() {
    gate.hidden = true;
    app.hidden = false;
    document.body.classList.remove('is-locked');
    buildTree();
    requestAnimationFrame(fit);
    celebrate();
  }

  function initGate() {
    $('#customer').value = GATE.customer;
    const dob = $('#dob'), err = $('#gateError');

    wireDobField(dob);
    wirePicker($('#dobPick'), dob);

    const fail = msg => { err.textContent = msg; err.hidden = false; };
    $('#gateForm').addEventListener('submit', e => {
      e.preventDefault();
      err.hidden = true;
      const typed = maskDob(dob.value);
      dob.value = typed;
      if (!parseDob(typed)) return fail('That date does not look right. Type it as eight digits — day, month, year.'), dob.focus();
      if (digitsOf(typed) !== digitsOf(GATE.dob)) return fail('That date of birth does not match the owner name.'), dob.select();
      try { sessionStorage.setItem(SEEN, '1'); } catch {}
      openApp();
    });

    // already opened in this tab? don't ask again
    let seen = null;
    try { seen = sessionStorage.getItem(SEEN); } catch {}
    if (seen) openApp(); else dob.focus({ preventScroll: true });
  }

  /* ================= the tree ================= */
  const canvas = $('#canvas'), stage = $('#stage');
  let fitBox = null;

  function initials(p) {
    const src = (p.name || p.relation || '?').trim();
    return (src[0] || '?').toUpperCase();
  }

  // a photo if the file is there, the initials if it is not — never a broken picture
  function photoInto(box, p, lazy) {
    const img = el('img');
    img.alt = '';
    if (lazy) img.loading = 'lazy';
    img.addEventListener('error', () => { img.remove(); box.prepend(document.createTextNode(initials(p))); });
    img.src = p.photo;
    box.prepend(img);
  }

  function cardEl(key, again) {
    const p = person(key);
    const gone = isGone(p);
    const age = gone ? ageAt(p.dob, p.died) : ageFrom(p.dob);
    const b = el('button', `card card--${p.gender === 'female' ? 'f' : 'm'}${key === 'me' ? ' card--me' : ''}${gone ? ' card--gone' : ''}${isBirthday(p) ? ' card--bday' : ''}`);
    b.type = 'button';
    b.dataset.key = key;

    const pic = el('span', 'card__pic');
    if (p.photo) photoInto(pic, p, true); else pic.append(document.createTextNode(initials(p)));
    const sex = el('span', 'card__sex', p.gender === 'female' ? '♀' : '♂');
    pic.append(sex);

    const who = el('span', 'card__who');
    const name = el('span', 'card__name' + (p.name ? '' : ' card__name--empty'));
    if (gone) { name.append(el('span', 'late', 'Late')); name.append(document.createTextNode(' ')); }
    name.append(document.createTextNode(p.name || 'Add name'));
    if (isBirthday(p)) { name.append(document.createTextNode(' ')); name.append(el('span', 'cake', '🎂')); }
    const relLine = el('span', 'card__rel');
    relLine.append(document.createTextNode(p.relation || ''));
    if (p.ta) { relLine.append(document.createTextNode(' · ')); relLine.append(el('span', 'ta', p.ta)); }
    (p.also || []).forEach(r => {
      relLine.append(document.createTextNode(' / '));
      relLine.append(el('span', 'ta', r.ta || r.relation));
    });
    who.append(name, relLine);
    const where = p.moved && p.moved.village
      ? `${p.village || '—'} → ${p.moved.village}`
      : [p.village, p.city].filter(Boolean).join(' · ');
    if (where) who.append(el('span', 'card__where', where));

    const ageBox = el('span', age == null ? 'card__age card__age--none' : 'card__age');
    ageBox.append(document.createTextNode(age == null ? '—' : String(age)));
    ageBox.append(el('small', null, age == null ? (gone ? 'late' : 'age') : (gone ? 'lived' : 'yrs')));

    const inner = el('span', 'card__in');
    inner.append(pic, who, ageBox);
    if (again) {
      const mark = el('span', 'card__again', '↑');
      mark.title = 'The same person, shown again';
      inner.append(mark);
    }
    b.append(inner);
    b.setAttribute('aria-label', `${gone ? 'Late ' : ''}${p.name || p.relation}${p.relation && p.name ? ', ' + p.relation : ''}${age == null ? '' : (gone ? ', lived to ' : ', age ') + age}. Open for details.`);
    b.addEventListener('click', () => openSheet(key));
    tilt(b);
    return b;
  }

  // a card leans towards the pointer, like a card held in the hand
  const canHover = () => window.matchMedia('(hover: hover)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tilt(card) {
    card.addEventListener('pointermove', e => {
      if (!canHover()) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 13).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 11).toFixed(2) + 'deg');
    });
    const level = () => { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); };
    card.addEventListener('pointerleave', level);
    card.addEventListener('blur', level);
  }

  function unitEl(node) {
    const unit = el('div', 'unit');
    const couple = el('div', 'couple');
    const keys = node.couple ? node.couple : [node.person];
    keys.forEach((k, i) => {
      if (!PEOPLE[k]) return;
      if (i) couple.append(el('span', 'knot'));
      couple.append(cardEl(k, node.again));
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
    (Array.isArray(TREE) ? TREE : [TREE]).forEach(block => {
      const branch = el('div', 'branch');
      if (block.title || block.titleEn) {
        const h = el('div', 'branch__h');
        if (block.title) h.append(el('span', 'ta', block.title));
        if (block.title && block.titleEn) h.append(document.createTextNode(' · '));
        if (block.titleEn) h.append(document.createTextNode(block.titleEn));
        branch.append(h);
      }
      branch.append(unitEl(block));
      trunk.append(branch);
    });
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
  // on a phone the tree is a list, not a canvas: no zoom, no sizing box
  const narrow = () => window.matchMedia('(max-width: 720px)').matches;

  function applyScale() {
    if (narrow()) {
      scale = 1;
      stage.style.transform = '';
      if (fitBox) { fitBox.style.width = ''; fitBox.style.height = ''; }
      return;
    }
    stage.style.transform = `scale(${scale})`;
    if (fitBox) {
      fitBox.style.width = Math.ceil(stage.offsetWidth * scale) + 'px';
      fitBox.style.height = Math.ceil(stage.offsetHeight * scale) + 'px';
    }
  }
  function setScale(s) { scale = clamp(Math.round(s * 100) / 100, 0.4, 1.6); applyScale(); }
  function fit() {
    if (narrow()) { applyScale(); return; }
    const avail = canvas.clientWidth - 32;
    const w = stage.offsetWidth;
    if (!w || !avail) return;
    setScale(w > avail ? Math.max(0.65, avail / w) : 1);
    centreOnMe();
  }

  // when the tree is wider than the screen, start with Azhagarsamy in the middle.
  // measured from layout, not from live rects — the zoom has a CSS transition running.
  function centreOnMe() {
    if (narrow()) return;          // a list is read from the top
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
      const m = p.moved || {};
      const hay = [p.id, p.name, p.relation, p.ta, p.mobile, p.village, p.city, p.district, p.state, p.country,
                   ...(p.also || []).flatMap(r => [r.relation, r.ta]),
                   m.village, m.city, m.district, m.state, m.country,
                   isGone(p) ? 'late passed away' : 'living'].filter(Boolean).join(' ').toLowerCase();
      const hit = hay.includes(q);
      c.classList.toggle('card--hit', hit);
      c.classList.toggle('card--dim', !hit);
    });
  }

  /* ================= birthdays ================= */
  // whose birthday is today? (someone who has passed is remembered, not celebrated)
  function birthdaysToday() {
    const now = new Date();
    const d = String(now.getDate()).padStart(2, '0'), m = String(now.getMonth() + 1).padStart(2, '0');
    return Object.keys(PEOPLE).filter(k => {
      const p = PEOPLE[k];
      if (!p.dob || isGone(p)) return false;
      const [dd, mm] = dayMonth(p.dob);
      return dd === d && mm === m;
    });
  }

  const isBirthday = p => {
    if (!p.dob || isGone(p)) return false;
    const now = new Date();
    const [dd, mm] = dayMonth(p.dob);
    return dd === String(now.getDate()).padStart(2, '0') && mm === String(now.getMonth() + 1).padStart(2, '0');
  };

  // the line that stays at the top of the page all day
  function birthdayBanner(keys) {
    const bar = el('div', 'bday');
    bar.setAttribute('role', 'status');
    const cake = el('span', 'bday__cake', '🎂');
    const text = el('p', 'bday__text');
    const names = keys.map(k => {
      const p = PEOPLE[k], age = ageFrom(p.dob);
      return (p.name || p.relation) + (age == null ? '' : ` (${age})`);
    });
    const who = names.length === 1 ? names[0]
      : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
    text.append(el('strong', null, who));
    text.append(document.createTextNode(names.length === 1 ? ' has a birthday today' : ' have birthdays today'));
    const go = el('button', 'bday__go', 'Show');
    go.type = 'button';
    go.addEventListener('click', () => {
      const card = stage.querySelector(`.card[data-key="${keys[0]}"]`);
      if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' }); card.focus(); }
    });
    const shut = el('button', 'bday__x', '✕');
    shut.type = 'button';
    shut.setAttribute('aria-label', 'Hide this line');
    shut.addEventListener('click', () => bar.remove());
    bar.append(cake, text, go, shut);
    return bar;
  }

  // a few seconds of confetti, then it is gone
  function confetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layer = el('div', 'confetti');
    const colours = ['#B3A4FF', '#FF9BC8', '#7FB2FF', '#E6B35C', '#4ADE80', '#EFEBF7'];
    for (let i = 0; i < 70; i++) {
      const bit = el('i');
      bit.style.left = (Math.random() * 100).toFixed(2) + '%';
      bit.style.background = colours[i % colours.length];
      bit.style.animationDelay = (Math.random() * 0.7).toFixed(2) + 's';
      bit.style.animationDuration = (2 + Math.random() * 0.9).toFixed(2) + 's';
      bit.style.setProperty('--spin', (Math.random() * 720 - 360).toFixed(0) + 'deg');
      bit.style.setProperty('--drift', (Math.random() * 120 - 60).toFixed(0) + 'px');
      if (i % 3 === 0) bit.style.borderRadius = '50%';
      layer.append(bit);
    }
    document.body.append(layer);
    setTimeout(() => layer.remove(), 3400);
  }

  function celebrate() {
    const keys = birthdaysToday();
    if (!keys.length) return;
    const old = $('.bday'); if (old) old.remove();
    canvas.parentNode.insertBefore(birthdayBanner(keys), canvas);
    confetti();
  }

  /* ================= the person pop-up ================= */
  const sheet = $('#sheet');

  function fact(label, value, href) {
    const f = el('div', 'fact');
    f.append(el('span', null, label));
    if (value && href) {
      const a = el('a', 'fact__link', value);
      a.href = href;
      f.append(a);
    } else {
      f.append(el('strong', value ? null : 'none', value || 'Not added'));
    }
    return f;
  }

  // one address, read straight down: the place, then the rest of it
  function addrFacts(a, tamil, english) {
    const box = el('div', 'addrbox');
    if (tamil) {
      const h = el('div', 'addrbox__h');
      h.append(el('span', 'ta', tamil));
      h.append(document.createTextNode(' · ' + english));
      box.append(h);
    }
    const rows = [
      ['Place', a.village],
      ['City / town', a.city],
      ['District', a.district],
      ['State', a.state],
      ['Country', a.country],
      ['PIN code', a.pin],
    ];
    rows.forEach(([label, value], i) => {
      const r = el('div', i === 0 ? 'addrrow addrrow--lead' : 'addrrow');
      r.append(el('span', null, label));
      r.append(el('strong', value ? null : 'none', value || 'Not added'));
      box.append(r);
    });
    const line = addrLine(a);
    if (line && (a.village || a.city)) {   // a country on its own is no use on a map
      const go = el('a', 'addrbox__map');
      go.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(line);
      go.target = '_blank';
      go.rel = 'noopener';
      go.append(el('span', 'addrbox__pin', '◎'));
      go.append(document.createTextNode('Open in Maps'));
      go.append(el('i', null, '↗'));
      go.setAttribute('aria-label', 'Open this address in Maps: ' + line);
      box.append(go);
    }
    return box;
  }

  // the address as one line, the way you would write it on an envelope
  function addrLine(a) {
    return [a.village, a.city, a.district, a.state, a.pin, a.country].filter(Boolean).join(', ');
  }

  // a named address, for someone who has two
  function addrBlock(tamil, english, a) { return addrFacts(a, tamil, english); }

  function openSheet(key) {
    const p = person(key);
    const gone = isGone(p);
    const lived = gone ? ageAt(p.dob, p.died) : null;
    sheet.textContent = '';

    // head: the photo first and centred, then the name, then how they are related
    const head = el('div', 'sheet__head');
    const pic = el('div', `sheet__pic sheet__pic--${p.gender === 'female' ? 'f' : 'm'}${gone ? ' sheet__pic--gone' : ''}`);
    if (p.photo) photoInto(pic, p, false); else pic.textContent = initials(p);
    const title = el('div', 'sheet__title');
    const h2 = el('h2'); h2.id = 'sheetName';
    if (gone) { h2.append(el('span', 'late', 'Late')); h2.append(document.createTextNode(' ')); }
    h2.append(document.createTextNode(p.name || p.relation || 'This person'));
    const sub = el('p');
    if (p.id) {
      const chip = el('button', 'sheet__id', p.id);
      chip.type = 'button';
      chip.title = 'Copy this ID';
      chip.setAttribute('aria-label', `ID ${p.id}. Copy it.`);
      chip.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(p.id); toast(`${p.id} copied`); }
        catch { toast(`This person is ${p.id}`); }
      });
      sub.append(chip);
    }
    sub.append(document.createTextNode(p.relation || ''));
    if (p.ta) { sub.append(document.createTextNode(' · ')); sub.append(el('span', 'ta', p.ta)); }
    (p.also || []).forEach(r => {
      const line = el('span', 'sheet__also');
      line.append(document.createTextNode(r.relation));
      if (r.ta) { line.append(document.createTextNode(' · ')); line.append(el('span', 'ta', r.ta)); }
      sub.append(line);
    });
    title.append(h2, sub);
    if (gone) {
      const band = el('p', 'sheet__gone');
      const born = yearOf(p.dob), left = yearOf(p.died);
      const span = born && left ? `${born} – ${left}` : left ? `until ${left}` : '';
      band.append(el('span', 'sheet__gone__mark', '✦'));
      band.append(el('span', null, span ? `Passed away · ${span}` : 'Passed away'));
      if (lived != null) band.append(el('small', null, `Lived ${lived} years`));
      title.append(band);
    }
    const close = el('button', 'sheet__close', '✕');
    close.type = 'button'; close.setAttribute('aria-label', 'Close');
    close.addEventListener('click', () => sheet.close());
    head.append(close, pic, title);

    // facts
    const body = el('div', 'sheet__body');
    const age = ageFrom(p.dob);
    const facts = el('div', 'facts');
    facts.append(
      gone ? fact('Age reached', lived == null ? '' : `${lived} years`)
           : fact('Age', age == null ? '' : `${age} years`),
      fact('Date of birth', prettyDob(p.dob)),
      ...(gone ? [fact('Passed away', prettyDob(p.died))] : []),
      ...(gone ? [] : [fact('Mobile', p.mobile, p.mobile ? 'tel:' + p.mobile.replace(/[^\d+]/g, '') : '')]),
    );
    const factWrap = el('div');
    factWrap.append(el('h3', null, 'Details'), facts);
    body.append(factWrap);

    const addr = el('div');
    addr.append(el('h3', null, 'Address'));
    if (p.moved) {
      addr.append(addrBlock('பிறந்த வீடு', 'Born home', p));
      addr.append(addrBlock('புகுந்த வீடு', 'Married home', p.moved));
    } else {
      addr.append(addrFacts(p));
    }
    body.append(addr);
    if (p.note) { const n = el('div'); n.append(el('h3', null, 'Note'), el('p', 'note', p.note)); body.append(n); }

    const foot = el('div', 'sheet__foot');
    const close2 = el('button', 'btn btn--primary', 'Close');
    close2.type = 'button';
    close2.addEventListener('click', () => sheet.close());
    foot.append(close2);
    body.append(foot);

    sheet.className = gone ? 'sheet sheet--gone' : 'sheet';
    sheet.append(head, body);
    if (!sheet.open) sheet.showModal();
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

    $('#printBtn').addEventListener('click', () => { setMenu(false); window.print(); });

    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 150); });
  }

  initGate();
  initApp();
})();
