/* Azhagarsamy ❤ Ramila — engagement invitation.
   All content comes from the JSON "details" block in index.html. */
(() => {
  'use strict';

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const TZ = 'Asia/Kolkata';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Details ---------- */
  let D;
  try {
    D = JSON.parse($('#details').textContent);
  } catch (err) {
    const box = $('.details-error');
    box.textContent = 'The details block in index.html has a typo (' + err.message + '). Check the quotes and commas.';
    box.hidden = false;
    return;
  }
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), D);

  $$('[data-f]').forEach((el) => {
    const v = get(el.dataset.f);
    if (v == null || v === '') {
      if (el.hasAttribute('data-optional')) el.hidden = true;
      return;
    }
    el.textContent = v;
  });

  /* ---------- Dates (always shown in India time) ---------- */
  const start = new Date(D.event.start);
  const end = D.event.end ? new Date(D.event.end) : new Date(start.getTime() + 3 * 3600e3);
  const fmt = (opts) => new Intl.DateTimeFormat('en-IN', { timeZone: TZ, ...opts }).format(start);
  const dates = {
    weekday: fmt({ weekday: 'long' }),
    day: fmt({ day: 'numeric' }),
    monthYear: fmt({ month: 'long', year: 'numeric' }),
    year: fmt({ year: 'numeric' }),
    time: fmt({ hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase() + ' onwards',
  };
  dates.full = `${dates.weekday}, ${dates.day} ${dates.monthYear}`;
  dates.heroLine = [dates.weekday, `${dates.day} ${dates.monthYear}`, D.event.city].filter(Boolean).join('  ·  ');
  $$('[data-date]').forEach((el) => { el.textContent = dates[el.dataset.date] || ''; });

  if (D.draft) $('.event__draft').hidden = false;

  /* ---------- Countdown ---------- */
  const cdBox = $('.countdown');
  const cd = Object.fromEntries(['d', 'h', 'm', 's'].map((k) => [k, $(`[data-cd="${k}"]`)]));
  const pad = (n) => String(n).padStart(2, '0');
  function tick() {
    const now = Date.now();
    const left = start.getTime() - now;
    if (left <= 0) {
      const done = $('.countdown__done');
      done.textContent = now < end.getTime()
        ? 'It’s happening right now. Come celebrate with us!'
        : 'We’re engaged! Thank you for all your blessings.';
      cdBox.hidden = true;
      done.hidden = false;
      done.classList.add('is-in');
      return false;
    }
    const s = Math.floor(left / 1000);
    cd.d.textContent = pad(Math.floor(s / 86400));
    cd.h.textContent = pad(Math.floor((s % 86400) / 3600));
    cd.m.textContent = pad(Math.floor((s % 3600) / 60));
    cd.s.textContent = pad(s % 60);
    return true;
  }
  if (tick()) {
    const timer = setInterval(() => { if (!tick()) clearInterval(timer); }, 1000);
  }

  /* ---------- Directions & calendar ---------- */
  const pageUrl = location.origin + location.pathname;
  const couple = `${D.groom.name} & ${D.bride.name}`;
  const calTitle = `${couple}: ${D.event.title}`;
  const place = [D.event.venue, D.event.address, D.event.city].filter(Boolean).join(', ');
  const calText = `${D.tagline}\n\nDetails, directions and RSVP: ${pageUrl}`;
  const utc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

  $$('[data-map]').forEach((a) => {
    if (D.event.mapUrl) a.href = D.event.mapUrl;
    else a.hidden = true;
  });

  const gcal = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE',
    text: calTitle,
    dates: `${utc(start)}/${utc(end)}`,
    details: calText,
    location: place,
    ctz: TZ,
  });
  $$('[data-gcal]').forEach((a) => { a.href = gcal; });

  function icsFile() {
    const esc = (s) => String(s).replace(/[\\;,]/g, (m) => '\\' + m).replace(/\r?\n/g, '\\n');
    return [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//azhagar.com//Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${utc(start)}-${slug(couple)}@azhagar.com`,
      `DTSTAMP:${utc(new Date())}`,
      `DTSTART:${utc(start)}`,
      `DTEND:${utc(end)}`,
      `SUMMARY:${esc(calTitle)}`,
      `DESCRIPTION:${esc(calText)}`,
      `LOCATION:${esc(place)}`,
      `URL:${pageUrl}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(calTitle)} is tomorrow`, 'TRIGGER:-P1D', 'END:VALARM',
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(calTitle)} starts soon`, 'TRIGGER:-PT3H', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
  }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  $$('[data-ics]').forEach((btn) => btn.addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([icsFile()], { type: 'text/calendar;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `${slug(couple)}-${slug(D.event.title)}.ics` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }));

  /* ---------- Sharing ---------- */
  const shareText = `${couple} are getting engaged! ${dates.full}. Details and reminders:`;
  $$('[data-wa-share]').forEach((a) => { a.href = 'https://wa.me/?text=' + encodeURIComponent(`${shareText} ${pageUrl}`); });
  $$('[data-copy]').forEach((btn) => btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      toast('Invitation link copied');
    } catch {
      window.prompt('Copy this link:', pageUrl);
    }
  }));

  /* ---------- Couple photo (its own framed section) ---------- */
  if (D.photo) {
    const photo = $('[data-photo]');
    photo.alt = `${D.groom.name} and ${D.bride.name} at their ring ceremony`;
    photo.src = D.photo;
    $('#photo').hidden = false;
  }

  /* ---------- Story & families ---------- */
  const story = $('[data-story]');
  (D.story || []).forEach((text) => story.append(Object.assign(document.createElement('p'), { textContent: text })));

  const fam = D.families || {};
  if (['groom', 'bride'].some((k) => (fam[k] || []).length)) {
    $('#family').hidden = false;
    ['groom', 'bride'].forEach((k) => {
      const names = fam[k] || [];
      const list = $(`[data-family="${k}"]`);
      names.forEach((n) => list.append(Object.assign(document.createElement('li'), { textContent: n })));
      if (!names.length) list.closest('.family__col').hidden = true;
    });
  }

  /* ---------- Reply & reminder form (answers go to the Google Sheet) ---------- */
  const R = D.reminders || {};
  const form = $('.rsvp__form');
  const done = $('.rsvp__done');
  const status = $('.rsvp__status', form);
  const saveBtn = $('.btn--save', form);
  const saveLabel = $('span', saveBtn);
  const guestsOut = form.querySelector('output');
  const F = form.elements;
  const SAVED_REPLY = 'wedding-reply';
  let guests = 2;

  const fieldOf = (input) => input.closest('.field');
  const setError = (input, on) => {
    const field = fieldOf(input);
    field.classList.toggle('is-error', on);
    $('.field__error', field).hidden = !on;
  };
  const showStatus = (msg) => { status.textContent = msg; status.hidden = !msg; };
  // Same rule as the sheet's script: Indian 10-digit numbers get +91; numbers starting with + are kept
  const phoneOk = (v) => {
    const raw = v.trim();
    const digits = raw.replace(/\D/g, '');
    if (raw.startsWith('+')) return digits.length >= 10 && digits.length <= 15;
    return digits.length === 10 || (digits.length === 11 && digits.startsWith('0')) || (digits.length === 12 && digits.startsWith('91'));
  };
  const emailOk = (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim());

  function syncForm() {
    const yes = F.attending.value === 'yes';
    const byPhone = F.remindBy.value === 'phone';
    $('.field--guests', form).hidden = !yes;
    $('.rsvp__contact', form).hidden = !yes;
    $('.field--email', form).hidden = byPhone;
    $('.field--phone', form).hidden = !byPhone;
    saveLabel.textContent = yes ? 'Save my reminder' : 'Send my reply';
  }

  function showDone(reply) {
    const first = reply.name.split(/\s+/)[0];
    $('.rsvp__done-title', done).textContent = reply.attending === 'yes' ? `You’re on the list, ${first}!` : `Thank you, ${first}`;
    $('.rsvp__done-text', done).textContent = reply.attending === 'yes'
      ? (reply.remindBy === 'phone'
        ? `We’ll send a WhatsApp reminder to ${reply.contact} before the ${D.event.title.toLowerCase()}.`
        : `We’ll email a reminder to ${reply.contact} before the ${D.event.title.toLowerCase()}. A confirmation is on its way.`)
      : 'We’ll miss you, and we’re grateful you let us know.';
    form.hidden = true;
    done.hidden = false;
  }

  form.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-step]');
    if (!btn) return;
    guests = Math.min(20, Math.max(1, guests + Number(btn.dataset.step)));
    guestsOut.value = guests;
  });
  form.addEventListener('change', (e) => { if (e.target.name === 'attending' || e.target.name === 'remindBy') { syncForm(); showStatus(''); } });
  [F.guest, F.email, F.phone].forEach((input) => input.addEventListener('input', () => { setError(input, false); showStatus(''); }));
  $('[data-rsvp-again]', done).addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    F.guest.focus();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    showStatus('');
    const yes = F.attending.value === 'yes';
    const byPhone = F.remindBy.value === 'phone';
    const name = F.guest.value.trim();
    let bad = null;
    if (!name) { setError(F.guest, true); bad = bad || F.guest; }
    if (yes && !byPhone && !emailOk(F.email.value)) { setError(F.email, true); bad = bad || F.email; }
    if (yes && byPhone && !phoneOk(F.phone.value)) { setError(F.phone, true); bad = bad || F.phone; }
    if (bad) { bad.focus(); return; }
    if (!R.endpoint) { showStatus('Reminders open very soon. Please try again in a little while.'); return; }

    const reply = {
      key: R.key,
      website: F.website.value,
      name,
      attending: yes ? 'yes' : 'no',
      guests: yes ? guests : 0,
      remindBy: byPhone ? 'phone' : 'email',
      email: yes && !byPhone ? F.email.value.trim() : '',
      phone: yes && byPhone ? F.phone.value.trim() : '',
      note: F.note.value.trim(),
    };
    saveBtn.disabled = true;
    saveLabel.textContent = 'Saving…';
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      // Plain-text body keeps this a "simple" request, which Google Apps Script accepts from any site
      const res = await fetch(R.endpoint, { method: 'POST', body: JSON.stringify(reply), signal: ctrl.signal });
      const out = await res.json();
      if (!out.ok) {
        if (out.error === 'email') { setError(F.email, true); F.email.focus(); }
        else if (out.error === 'phone') { setError(F.phone, true); F.phone.focus(); }
        else if (out.error === 'name') { setError(F.guest, true); F.guest.focus(); }
        else showStatus('Sorry, that didn’t save. Please try again.');
        return;
      }
      const saved = { name, attending: reply.attending, remindBy: reply.remindBy, contact: reply.email || reply.phone };
      try { localStorage.setItem(SAVED_REPLY, JSON.stringify(saved)); } catch {}
      showDone(saved);
      done.focus();
    } catch {
      showStatus('Couldn’t reach us just now. Please check your connection and try again.');
    } finally {
      clearTimeout(timer);
      saveBtn.disabled = false;
      syncForm();
    }
  });

  syncForm();
  // Already replied on this device: show the thank-you card (with a way to change the answer)
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_REPLY) || 'null');
    if (saved && saved.name) showDone(saved);
  } catch {}

  /* ---------- Toast ---------- */
  const toastEl = $('.toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2600);
  }

  /* ---------- Kolam (drawn with gold lines, then dotted) ---------- */
  function el(tag, attrs, parent) {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.append(node);
    return node;
  }
  function drawKolam(svg) {
    const g = el('g', {}, svg);
    let i = 0;
    const line = (d, rot = 0) => el('path', { d, transform: `rotate(${rot})`, class: 'ln', pathLength: 1, style: `--i:${i++}` }, g);
    const ring = (r) => el('circle', { r, class: 'ln', pathLength: 1, style: `--i:${i++}` }, g);
    const dot = (r, deg, size = 2.3) => {
      const a = (deg - 90) * Math.PI / 180;
      el('circle', { cx: (r * Math.cos(a)).toFixed(2), cy: (r * Math.sin(a)).toFixed(2), r: size, class: 'pulli', style: `--i:${i++}` }, g);
    };

    ring(7);
    ring(15);
    for (let k = 0; k < 8; k++) line('M0,-17C11,-31 11,-50 0,-64C-11,-50 -11,-31 0,-17Z', k * 45);
    for (let k = 0; k < 8; k++) line('M0,-47C24,-66 20,-97 0,-112C-20,-97 -24,-66 0,-47Z', k * 45 + 22.5);
    for (let k = 0; k < 8; k++) line('M0,-98C-24,-118 -15,-142 0,-142C15,-142 24,-118 0,-98Z', k * 45);
    // scalloped outer ring
    let d = '';
    const R = 152;
    for (let j = 0; j <= 24; j++) {
      const a = (j * 15 - 90) * Math.PI / 180;
      const x = (R * Math.cos(a)).toFixed(2);
      const y = (R * Math.sin(a)).toFixed(2);
      d += j === 0 ? `M${x},${y}` : `A20,20 0 0 1 ${x},${y}`;
    }
    line(d);

    el('circle', { r: 2.6, class: 'pulli', style: `--i:${i++}` }, g);
    for (let k = 0; k < 8; k++) dot(41, k * 45 + 22.5);
    for (let k = 0; k < 8; k++) dot(86, k * 45);
    for (let k = 0; k < 8; k++) dot(124, k * 45, 2.6);
    for (let k = 0; k < 8; k++) dot(140, k * 45 + 22.5, 2);
  }
  $$('.kolam').forEach((svg) => {
    drawKolam(svg);
    if (reduceMotion) { svg.classList.add('is-drawn'); return; }
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      requestAnimationFrame(() => requestAnimationFrame(() => svg.classList.add('is-drawn')));
      io.disconnect();
    });
    io.observe(svg);
  });

  /* ---------- Thoranam: mango leaves and marigolds strung across the top ---------- */
  const thoranam = $('.thoranam');
  function drawThoranam() {
    const w = Math.round(thoranam.getBoundingClientRect().width || innerWidth);
    if (thoranam.dataset.w === String(w)) return;
    thoranam.dataset.w = w;
    thoranam.setAttribute('viewBox', `0 0 ${w} 120`);
    thoranam.textContent = '';

    const defs = el('defs', {}, thoranam);
    [['leafA', '#3F6E38', '#7FA65A'], ['leafB', '#2F5D33', '#5F8F48']].forEach(([id, a, b]) => {
      const grad = el('linearGradient', { id, x1: 0, x2: 1 }, defs);
      el('stop', { offset: 0, 'stop-color': a }, grad);
      el('stop', { offset: 1, 'stop-color': b }, grad);
    });

    const sag = w < 600 ? 14 : 22;
    const ropeY = (x) => { const t = x / w; return 8 + 4 * sag * t * (1 - t); };
    el('path', { d: `M0,8Q${w / 2},${8 + 2 * sag} ${w},8`, fill: 'none', stroke: '#8A5A2B', 'stroke-width': 2.2 }, thoranam);
    el('path', { d: `M0,8Q${w / 2},${8 + 2 * sag} ${w},8`, fill: 'none', stroke: '#E2BD72', 'stroke-width': 1.1, 'stroke-dasharray': '5 4' }, thoranam);

    const gap = w < 600 ? 22 : 27;
    const count = Math.floor((w + gap) / gap);
    const offset = (w - (count - 1) * gap) / 2;
    const leafLen = w < 600 ? 50 : 62;
    const leafD = `M0,0C${leafLen * .17},${leafLen * .16} ${leafLen * .2},${leafLen * .58} 0,${leafLen}C${-leafLen * .2},${leafLen * .58} ${-leafLen * .17},${leafLen * .16} 0,0Z`;

    for (let k = 0; k < count; k++) {
      const x = offset + k * gap;
      const y = ropeY(x);
      const pos = el('g', { transform: `translate(${x.toFixed(1)},${(y + 1).toFixed(1)})` }, thoranam);
      if (k % 4 === 2) {
        // marigold on a short string
        const sway = el('g', { class: 'leaf', style: `--r:0deg;--d:${(-k * .23).toFixed(2)}s` }, pos);
        el('path', { d: 'M0,0V9', stroke: '#8A5A2B', 'stroke-width': 1 }, sway);
        const f = el('g', { transform: 'translate(0,19)' }, sway);
        for (let p = 0; p < 12; p++) {
          const a = p * 30 * Math.PI / 180;
          el('circle', { cx: (6.4 * Math.cos(a)).toFixed(2), cy: (6.4 * Math.sin(a)).toFixed(2), r: 4, fill: '#F0932B' }, f);
        }
        for (let p = 0; p < 8; p++) {
          const a = (p * 45 + 20) * Math.PI / 180;
          el('circle', { cx: (3.4 * Math.cos(a)).toFixed(2), cy: (3.4 * Math.sin(a)).toFixed(2), r: 3.2, fill: '#F8B547' }, f);
        }
        el('circle', { r: 2.6, fill: '#D9691A' }, f);
      } else {
        const tilt = ((k % 2 ? 1 : -1) * (3 + (k % 3) * 2)).toFixed(1);
        const len = k % 3 === 1 ? .86 : 1;
        const leaf = el('g', { class: 'leaf', style: `--r:${tilt}deg;--d:${(-k * .19).toFixed(2)}s` }, pos);
        const inner = el('g', { transform: `scale(${len})` }, leaf);
        el('path', { d: leafD, fill: `url(#${k % 2 ? 'leafA' : 'leafB'})` }, inner);
        el('path', { d: `M0,3V${leafLen - 6}`, stroke: 'rgba(255,255,255,.35)', 'stroke-width': 1 }, inner);
      }
    }
  }
  drawThoranam();
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawThoranam, 150); });

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    // The hero (first screen) animates in with CSS on load; everything below reveals on scroll
    $$('.reveal').forEach((node) => { if (!node.closest('.hero')) io.observe(node); });
  } else {
    $$('.reveal').forEach((node) => node.classList.add('is-in'));
  }

  /* ---------- Falling petals ---------- */
  const canvas = $('.petals');
  if (reduceMotion || !canvas.getContext) {
    canvas.remove();
    return;
  }
  const ctx = canvas.getContext('2d');
  const colors = ['#F2AFB4', '#EB97A3', '#F8CDC2', '#F3DEC6', '#F5BE73'];
  let W = 0, H = 0, petals = [], raf = 0, last = 0;

  const spawn = (anywhere) => ({
    x: Math.random() * W,
    y: anywhere ? Math.random() * H : -20 - Math.random() * 40,
    s: 5 + Math.random() * 6.5,
    vy: .35 + Math.random() * .55,
    vx: (Math.random() - .5) * .3,
    a: Math.random() * Math.PI * 2,
    va: (Math.random() - .5) * .03,
    ph: Math.random() * Math.PI * 2,
    sw: .5 + Math.random() * 1.1,
    c: colors[(Math.random() * colors.length) | 0],
    o: .45 + Math.random() * .4,
  });

  function resize() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(34, Math.max(14, W / 42)));
    while (petals.length < n) petals.push(spawn(true));
    petals.length = n;
  }

  function frame(now) {
    const dt = Math.min(3, (now - last) / 16.67);
    last = now;
    ctx.clearRect(0, 0, W, H);
    for (const p of petals) {
      p.ph += .02 * dt;
      p.y += p.vy * dt;
      p.x += (p.vx + Math.sin(p.ph) * p.sw * .5) * dt;
      p.a += p.va * dt;
      if (p.y > H + 24 || p.x < -40 || p.x > W + 40) Object.assign(p, spawn(false));
      const s = p.s;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a);
      ctx.scale(1, .5 + .5 * Math.abs(Math.cos(p.ph * 1.3)));
      ctx.globalAlpha = p.o;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * .95, -s * .85, s * .75, s * .75, 0, s);
      ctx.bezierCurveTo(-s * .75, s * .75, -s * .95, -s * .85, 0, -s);
      ctx.fill();
      ctx.restore();
    }
    raf = requestAnimationFrame(frame);
  }

  resize();
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  last = performance.now();
  raf = requestAnimationFrame(frame);
})();
