/* Tracker: a Jira-style project & task tracker in one page.
   Everything is saved in this browser (localStorage). Export/Import JSON to back up. */
(() => {
  'use strict';

  // ---------- constants ----------
  const STORE = 'tracker-v1';
  const STATUSES = [
    { id: 'todo', name: 'To Do' },
    { id: 'progress', name: 'In Progress' },
    { id: 'review', name: 'In Review' },
    { id: 'done', name: 'Done' },
  ];
  const TYPES = ['Task', 'Story', 'Bug', 'Subtask'];
  const PRIORITIES = ['Highest', 'High', 'Medium', 'Low', 'Lowest'];
  const COLORS = ['#2F6BFF', '#E5484D', '#30A46C', '#8E4EC6', '#F76B15', '#0090FF', '#D6409F', '#12A594', '#AB6400', '#5B5BD6'];

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => new Date().toLocaleDateString('en-CA');
  const dayOffset = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const statusName = id => (STATUSES.find(s => s.id === id) || STATUSES[0]).name;
  const fmtDate = d => d ? new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '';
  const fmtTime = iso => new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  // ---------- sample data ----------
  function sample() {
    const now = new Date().toISOString();
    const P = [
      { id: 'p1', key: 'PW', name: 'Product work', counter: 0 },
      { id: 'p2', key: 'PF', name: 'Portfolio site', counter: 0 },
    ];
    const issues = [];
    const add = (pid, o, parent) => {
      const p = P.find(x => x.id === pid);
      const it = Object.assign({
        id: uid(), projectId: pid, key: `${p.key}-${++p.counter}`, parentId: parent ? parent.id : null,
        type: parent ? 'Subtask' : 'Task', title: '', description: '', status: 'todo', priority: 'Medium',
        assignee: '', start: '', due: '', completed: '', remarks: '', blockers: [],
        log: [{ at: now, text: 'created this issue' }], created: now, updated: now,
      }, o);
      issues.push(it);
      return it;
    };
    const blk = (description, owner, raisedAgo, nextIn) => ({ id: uid(), description, owner, status: 'Open', raised: dayOffset(-raisedAgo), last: dayOffset(-raisedAgo), next: dayOffset(nextIn), resolved: '', remarks: '' });

    // Product work: from the WorkTrack sample
    const sms = add('p1', { type: 'Story', title: 'Drop-off SMS implementation', assignee: 'Dev team', status: 'progress', priority: 'High', start: dayOffset(-20), due: dayOffset(3), remarks: 'UAT and Live', description: 'Send an SMS when a customer drops off mid-journey, for five scenarios, so they can pick up where they left off.' });
    add('p1', { title: 'Finalize five SMS scenarios', assignee: 'Product', status: 'done', completed: dayOffset(-15) }, sms);
    add('p1', { title: 'Share SMS content', assignee: 'Product', status: 'done', completed: dayOffset(-12) }, sms);
    add('p1', { title: 'Implement SMS triggers', assignee: 'Dev team', status: 'progress', blockers: [blk('Awaiting developer confirmation on trigger events', 'Dev team', 12, 1)] }, sms);
    add('p1', { title: 'UAT testing', assignee: 'QA', status: 'todo' }, sms);
    add('p1', { title: 'Live deployment', assignee: 'Dev team', status: 'todo' }, sms);
    const waive = add('p1', { type: 'Story', title: 'Waive-off functionality', assignee: 'Product', status: 'progress', start: dayOffset(-15), due: dayOffset(7) });
    add('p1', { title: 'Prepare BRD', assignee: 'Product', status: 'done', completed: dayOffset(-10) }, waive);
    add('p1', { title: 'Development', assignee: 'Dev team', status: 'progress' }, waive);
    add('p1', { title: 'UAT testing', assignee: 'QA', status: 'todo' }, waive);
    add('p1', { type: 'Bug', title: 'Bank verification issue review', assignee: 'Product', status: 'review', priority: 'Highest', start: dayOffset(-10), due: dayOffset(-1), blockers: [blk('Vendor clarification pending', 'Vendor', 12, 1)] });
    add('p1', { title: 'Review mobile success page', assignee: 'Design', status: 'done', start: dayOffset(-19), due: dayOffset(-4), completed: dayOffset(-4) });
    add('p1', { title: 'Prepare release checklist', assignee: 'Product', status: 'todo', due: dayOffset(8) });
    add('p1', { title: 'Review repayment test cases', assignee: 'QA', status: 'todo', priority: 'Low', due: dayOffset(10) });

    // Portfolio site
    const mp = add('p2', { type: 'Story', title: 'Mylai Pantry ordering site', assignee: 'Azhagar', status: 'done', priority: 'High', completed: dayOffset(-9), description: 'Online ordering with a WhatsApp cart for a Chennai home-food kitchen.' });
    add('p2', { title: 'Product catalogue with 28 items', assignee: 'Azhagar', status: 'done' }, mp);
    add('p2', { title: 'WhatsApp cart', assignee: 'Azhagar', status: 'done' }, mp);
    add('p2', { title: 'Tracker page', assignee: 'Azhagar', status: 'review', priority: 'High', due: dayOffset(2), description: 'A Jira-style tracker linked from the footer and the Projects panel.' });
    add('p2', { title: 'Promo reel for Instagram', assignee: 'Azhagar', status: 'progress', due: dayOffset(5) });
    add('p2', { type: 'Bug', title: 'Gallery widens the page on small phones', assignee: 'Azhagar', status: 'done', priority: 'Medium', completed: dayOffset(-20) });
    add('p2', { title: 'Add case studies to Selected work', assignee: 'Azhagar', status: 'todo', priority: 'Low', due: dayOffset(21) });
    return { projects: P, issues, current: 'p1', view: 'board' };
  }

  // ---------- state ----------
  let db;
  try { db = JSON.parse(localStorage.getItem(STORE)); } catch { db = null; }
  if (!db || !Array.isArray(db.projects) || !db.projects.length) db = sample();
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(db)); } catch { toast('Browser storage is full or blocked: changes may be lost'); } };

  const F = { q: '', people: new Set(), type: '', priority: '', blocked: false, overdue: false, subs: false };
  let sort = { by: 'key', dir: 'asc' };
  let openId = null;

  const project = () => db.projects.find(p => p.id === db.current) || db.projects[0];
  const inProject = () => db.issues.filter(i => i.projectId === project().id);
  const byId = id => db.issues.find(i => i.id === id);
  const kids = it => db.issues.filter(i => i.parentId === it.id);
  const openBlocks = it => it.blockers.filter(b => b.status === 'Open').length + kids(it).reduce((n, k) => n + k.blockers.filter(b => b.status === 'Open').length, 0);
  const isLate = it => it.due && it.due < today() && it.status !== 'done';
  const progress = it => { const k = kids(it); return k.length ? Math.round(k.filter(x => x.status === 'done').length / k.length * 100) : null; };
  const people = () => [...new Set(inProject().map(i => i.assignee).filter(Boolean))].sort();
  const colorFor = name => { let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
  const initials = name => name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const avatar = name => name ? `<span class="avatar" style="background:${colorFor(name)}" title="${esc(name)}">${esc(initials(name))}</span>` : `<span class="avatar avatar--none" title="Unassigned">?</span>`;
  const typeIcon = t => {
    const m = { Task: ['task', '<path d="M6 12.5l4 4L18 8.5"/>'], Story: ['story', '<path d="M7 4.5h10v15l-5-3.5-5 3.5z"/>'], Bug: ['bug', '<circle cx="12" cy="12" r="4.5"/>'], Subtask: ['sub', '<rect x="5" y="5" width="8" height="8" rx="1"/><rect x="11" y="11" width="8" height="8" rx="1"/>'] }[t] || ['task', ''];
    return `<span class="type type--${m[0]}" title="${t}"><svg viewBox="0 0 24 24">${m[1]}</svg></span>`;
  };
  const prioIcon = p => {
    const d = { Highest: 'M6 13l6-6 6 6M6 19l6-6 6 6', High: 'M6 15l6-6 6 6', Medium: 'M6 9.5h12M6 14.5h12', Low: 'M6 9l6 6 6-6', Lowest: 'M6 5l6 6 6-6M6 11l6 6 6-6' }[p];
    return `<span class="prio prio--${p}" title="${p} priority"><svg viewBox="0 0 24 24"><path d="${d}"/></svg></span>`;
  };
  const statusPill = s => `<span class="pill st--${s}">${statusName(s)}</span>`;

  function log(it, text, comment) {
    it.log.unshift({ at: new Date().toISOString(), text, ...(comment ? { comment } : {}) });
    it.updated = new Date().toISOString();
  }
  function setStatus(it, s) {
    if (it.status === s) return;
    log(it, `changed status from ${statusName(it.status)} to ${statusName(s)}`);
    it.status = s;
    it.completed = s === 'done' ? (it.completed || today()) : '';
  }

  // ---------- filtering ----------
  function visible() {
    const q = F.q.trim().toLowerCase();
    return inProject().filter(it => {
      const parent = it.parentId ? byId(it.parentId) : null;
      if (q && ![it.key, it.title, it.assignee, it.description, parent?.title].join(' ').toLowerCase().includes(q)) return false;
      if (F.people.size && !F.people.has(it.assignee || '')) return false;
      if (F.type && it.type !== F.type) return false;
      if (F.priority && it.priority !== F.priority) return false;
      if (F.blocked && !openBlocks(it)) return false;
      if (F.overdue && !isLate(it)) return false;
      if (F.subs && !it.parentId) return false;
      return true;
    });
  }
  const filtersOn = () => F.q || F.people.size || F.type || F.priority || F.blocked || F.overdue || F.subs;

  // ---------- render: chrome ----------
  function renderChrome() {
    const p = project();
    $('#projectPick').innerHTML = db.projects.map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${esc(x.name)} (${esc(x.key)})</option>`).join('');
    $('#projAvatar').textContent = p.key.slice(0, 2);
    $('#projName').textContent = p.name;
    $('#projKey').textContent = `Key ${p.key} · ${inProject().length} issues`;
    $('#crumbProj').textContent = p.name;
    $$('.side__item[data-view]').forEach(b => b.classList.toggle('is-on', b.dataset.view === db.view));
    $('#viewTitle').textContent = { board: `${p.key} board`, list: 'All issues', dash: 'Dashboard' }[db.view];
    ['board', 'list', 'dash'].forEach(v => { $('#' + v).hidden = db.view !== v; });
    $('.filters').hidden = db.view === 'dash';
    $('#people').innerHTML = people().map(n => `<button type="button" data-person="${esc(n)}" class="${F.people.has(n) ? 'is-on' : ''}" aria-pressed="${F.people.has(n)}">${avatar(n)}</button>`).join('');
    $('#assignees').innerHTML = [...new Set(db.issues.map(i => i.assignee).filter(Boolean))].map(n => `<option value="${esc(n)}">`).join('');
    $('#fBlocked').setAttribute('aria-pressed', F.blocked);
    $('#fOverdue').setAttribute('aria-pressed', F.overdue);
    $('#fMine').setAttribute('aria-pressed', F.subs);
    $('#clearF').hidden = !filtersOn();
  }

  // ---------- render: board ----------
  // A parent card's subtask breakdown: coloured bar, counts, and each subtask with its status
  function subSummary(it, k) {
    const n = s => k.filter(x => x.status === s).length;
    const done = n('done'), pending = k.length - done;
    const blocked = k.filter(x => x.blockers.some(b => b.status === 'Open')).length;
    const pct = Math.round(done / k.length * 100);
    const seg = STATUSES.slice().reverse().map(s => n(s.id) ? `<i class="seg--${s.id}" style="width:${n(s.id) / k.length * 100}%" title="${s.name}: ${n(s.id)}"></i>` : '').join('');
    const cnt = (cls, num, label) => num ? `<span class="cnt cnt--${cls}">${num} ${label}</span>` : '';
    return `<div class="subsum">
      <div class="subsum__head"><span>${k.length} subtask${k.length > 1 ? 's' : ''}</span><b>${pct}% done</b></div>
      <div class="segbar">${seg}</div>
      <div class="subsum__counts">
        ${cnt('done', done, 'done')}${cnt('pending', pending, 'pending')}${cnt('blocked', blocked, 'blocked')}
      </div>
      <ul class="sublist">${k.map(s => {
        const sb = s.blockers.some(b => b.status === 'Open');
        return `<li data-sub="${s.id}" class="${s.status === 'done' ? 'is-done' : ''}" title="Open ${esc(s.key)}">
          <i class="dot dot--${s.status}" aria-hidden="true"></i>
          <span class="sublist__name">${esc(s.title || 'Untitled')}</span>
          ${sb ? '<span class="pill flag" title="Blocked">⚑</span>' : ''}
          <span class="pill st--${s.status}">${statusName(s.status)}</span>
        </li>`;
      }).join('')}</ul>
    </div>`;
  }

  function cardHTML(it) {
    const parent = it.parentId ? byId(it.parentId) : null;
    const b = openBlocks(it), k = kids(it);
    const health = k.length && k.every(x => x.status === 'done') ? 'is-complete' : b ? 'is-blocked' : '';
    return `<div class="card ${health}" data-id="${it.id}" tabindex="0" role="button" aria-label="${esc(it.key + ' ' + it.title)}">
      ${parent ? `<span class="card__parent">↳ ${esc(parent.key)} ${esc(parent.title)}</span>` : ''}
      <span class="card__title">${esc(it.title || 'Untitled')}</span>
      ${k.length ? subSummary(it, k) : ''}
      <span class="card__tags">${b ? `<span class="pill flag">⚑ ${b} open blocker${b > 1 ? 's' : ''}</span>` : ''}${isLate(it) ? '<span class="pill late">Overdue</span>' : ''}</span>
      <span class="card__foot">${typeIcon(it.type)}<span class="key">${esc(it.key)}</span>${it.due ? `<span class="card__due ${isLate(it) ? 'is-late' : ''}">${fmtDate(it.due)}</span>` : ''}${prioIcon(it.priority)}${avatar(it.assignee)}</span>
    </div>`;
  }
  function renderBoard() {
    // Subtasks appear inside their parent's card. They get a card of their own only when
    // "Only subtasks" is on, or when a filter keeps the subtask but hides its parent.
    const all = visible(), ids = new Set(all.map(i => i.id));
    const v = all.filter(i => !i.parentId || F.subs || !ids.has(i.parentId));
    $('#board').innerHTML = STATUSES.map(s => {
      const items = v.filter(i => i.status === s.id);
      return `<div class="col" data-status="${s.id}">
        <div class="col__head"><span>${s.name}</span><span class="col__count">${items.length}</span></div>
        ${items.map(cardHTML).join('') || `<div class="col__empty">${filtersOn() ? 'No matches' : 'Drop issues here'}</div>`}
        <button class="col__add" type="button" data-add="${s.id}">+ Create issue</button>
      </div>`;
    }).join('');
  }

  // ---------- render: list ----------
  function renderList() {
    const v = visible();
    const val = (it, k) => k === 'priority' ? PRIORITIES.indexOf(it.priority) : k === 'status' ? STATUSES.findIndex(s => s.id === it.status) : k === 'key' ? +it.key.split('-')[1] : (it[k] || '￿').toString().toLowerCase();
    const sorted = [...v].sort((a, b) => { const x = val(a, sort.by), y = val(b, sort.by); return (x > y ? 1 : x < y ? -1 : 0) * (sort.dir === 'asc' ? 1 : -1); });
    // keep subtasks under their parent when sorted by key and no filter hides the parent
    let rows = sorted;
    if (sort.by === 'key' && sort.dir === 'asc') {
      const ids = new Set(sorted.map(i => i.id));
      rows = [];
      sorted.filter(i => !i.parentId || !ids.has(i.parentId)).forEach(i => { rows.push(i); sorted.filter(k => k.parentId === i.id).forEach(k => rows.push(k)); });
    }
    const th = (k, label) => `<th><button type="button" data-sort="${k}" ${sort.by === k ? `data-dir="${sort.dir}"` : ''}>${label}</button></th>`;
    $('#list').innerHTML = rows.length ? `<table>
      <thead><tr>${th('key', 'Key')}${th('title', 'Summary')}${th('status', 'Status')}${th('assignee', 'Assignee')}${th('priority', 'Priority')}${th('due', 'Due')}<th>Flags</th></tr></thead>
      <tbody>${rows.map(it => {
        const b = openBlocks(it), pr = progress(it);
        return `<tr data-id="${it.id}" class="${it.parentId ? 'is-sub' : ''}">
          <td><span class="key">${esc(it.key)}</span></td>
          <td><span class="summary">${typeIcon(it.type)}${esc(it.title || 'Untitled')}${pr !== null ? ` <span class="key">${pr}%</span>` : ''}</span></td>
          <td><select data-status-of="${it.id}" aria-label="Status of ${esc(it.key)}">${STATUSES.map(s => `<option value="${s.id}" ${s.id === it.status ? 'selected' : ''}>${s.name}</option>`).join('')}</select></td>
          <td><span class="who">${avatar(it.assignee)}${esc(it.assignee || 'Unassigned')}</span></td>
          <td><span class="who">${prioIcon(it.priority)}${it.priority}</span></td>
          <td>${it.due ? `<span class="${isLate(it) ? 'pill late' : ''}">${fmtDate(it.due)}</span>` : '<span class="key">—</span>'}</td>
          <td>${b ? `<span class="pill flag">⚑ ${b}</span>` : ''}</td>
        </tr>`;
      }).join('')}</tbody></table>` : `<p class="list__empty">${filtersOn() ? 'No issues match these filters.' : 'No issues yet. Press <b>Create</b> to add one.'}</p>`;
  }

  // ---------- render: dashboard ----------
  function renderDash() {
    const all = inProject();
    const top = all.filter(i => !i.parentId);
    const cnt = s => all.filter(i => i.status === s).length;
    const blocked = all.filter(i => i.blockers.some(b => b.status === 'Open'));
    const late = all.filter(isLate);
    const done = cnt('done');
    const pct = all.length ? Math.round(done / all.length * 100) : 0;
    const colors = { todo: 'var(--faint)', progress: 'var(--brand)', review: 'var(--violet)', done: 'var(--green)' };
    const byPerson = people().map(n => [n, all.filter(i => i.assignee === n && i.status !== 'done').length]).sort((a, b) => b[1] - a[1]);
    const maxP = Math.max(1, ...byPerson.map(x => x[1]));
    const followUps = all.flatMap(it => it.blockers.filter(b => b.status === 'Open').map(b => ({ it, b }))).sort((a, b) => (a.b.next || '9') < (b.b.next || '9') ? -1 : 1);
    const dueSoon = all.filter(i => i.due && i.status !== 'done' && i.due >= today() && i.due <= dayOffset(7)).sort((a, b) => a.due < b.due ? -1 : 1);
    const tile = (label, v) => `<div class="tile"><small>${label}</small><strong>${v}</strong></div>`;
    $('#dash').innerHTML = `
      ${tile('Issues', `${all.length}<small style="font-size:14px;font-weight:500"> · ${top.length} top-level</small>`)}
      ${tile('Done', `${pct}%`)}
      ${tile('Blocked', blocked.length)}
      ${tile('Overdue', late.length)}
      <div class="tile tile--wide"><h3>Status</h3>
        <div class="stack">${STATUSES.map(s => `<i style="width:${all.length ? cnt(s.id) / all.length * 100 : 0}%;background:${colors[s.id]}"></i>`).join('')}</div>
        <div class="legend">${STATUSES.map(s => `<span><i style="background:${colors[s.id]}"></i>${s.name} · ${cnt(s.id)}</span>`).join('')}</div>
      </div>
      <div class="tile tile--wide"><h3>Open work by assignee</h3>
        ${byPerson.map(([n, v]) => `<div class="hbar"><span>${esc(n)}</span><span><b style="width:${v / maxP * 100}%;background:${colorFor(n)}"></b></span><em>${v}</em></div>`).join('') || '<p class="key">Nobody assigned yet.</p>'}
      </div>
      <div class="tile tile--wide"><h3>Blocker follow-ups</h3><div class="follow">
        ${followUps.map(({ it, b }) => `<button type="button" data-open="${it.id}"><span class="pill flag">⚑</span><span><strong>${esc(b.description || 'Untitled blocker')}</strong><p>${esc(it.key)} · ${esc(b.owner || 'No owner')}</p></span><span class="pill ${b.next && b.next <= today() ? 'late' : 'st--todo'}">${b.next ? 'Follow up ' + fmtDate(b.next) : 'No date'}</span></button>`).join('') || '<p class="key">No open blockers.</p>'}
      </div></div>
      <div class="tile tile--wide"><h3>Due in the next 7 days</h3><div class="follow">
        ${[...late, ...dueSoon].map(it => `<button type="button" data-open="${it.id}">${typeIcon(it.type)}<span><strong>${esc(it.title)}</strong><p>${esc(it.key)} · ${esc(it.assignee || 'Unassigned')}</p></span><span class="pill ${isLate(it) ? 'late' : 'st--progress'}">${isLate(it) ? 'Overdue · ' : ''}${fmtDate(it.due)}</span></button>`).join('') || '<p class="key">Nothing due this week.</p>'}
      </div></div>`;
  }

  function render() {
    renderChrome();
    if (db.view === 'board') renderBoard();
    else if (db.view === 'list') renderList();
    else renderDash();
    if (openId) renderIssue();
  }
  const commit = () => { save(); render(); };

  // ---------- issue detail ----------
  let issueTab = 'comments';
  function openIssue(id) {
    openId = id;
    renderIssue();
    const dlg = $('#issue');
    if (!dlg.open) dlg.showModal();
    history.replaceState(null, '', '#' + byId(id).key);
  }
  function closeIssue() { openId = null; $('#issue').close(); history.replaceState(null, '', location.pathname + location.search); }

  function renderIssue() {
    const it = byId(openId);
    if (!it) { closeIssue(); return; }
    const parent = it.parentId ? byId(it.parentId) : null;
    const k = kids(it);
    const f = (name, label, type = 'text') => `<label>${label}<input type="${type}" data-f="${name}" value="${esc(it[name])}" ${name === 'assignee' ? 'list="assignees"' : ''}></label>`;
    const sel = (name, label, opts) => `<label>${label}<select data-f="${name}">${opts.map(o => { const [v, n] = Array.isArray(o) ? o : [o, o]; return `<option value="${v}" ${v === it[name] ? 'selected' : ''}>${n}</option>`; }).join('')}</select></label>`;
    const scrollTop = $('.issue__body')?.scrollTop || 0;
    $('#issue').innerHTML = `
      <div class="issue__head">
        <span class="crumb">${esc(project().name)} / ${parent ? `<button type="button" data-open="${parent.id}">${esc(parent.key)}</button> / ` : ''}${typeIcon(it.type)}<b class="key">${esc(it.key)}</b></span>
        <span class="sp"></span>
        <button class="icon-btn" type="button" data-copy title="Copy link"><svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg></button>
        <button class="icon-btn" type="button" data-delete title="Delete issue"><svg viewBox="0 0 24 24"><path d="M5 7h14M10 11v6M14 11v6M6.5 7l1 12.5h9l1-12.5M9.5 7V4.5h5V7"/></svg></button>
        <button class="icon-btn" type="button" data-close title="Close (Esc)" autofocus><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="issue__body">
        <div class="issue__main">
          <input class="issue__title" data-f="title" value="${esc(it.title)}" aria-label="Summary" placeholder="Summary">
          <div class="sec"><label>Description<textarea data-f="description" rows="4" placeholder="Add a description…">${esc(it.description)}</textarea></label></div>
          <div class="sec"><label>Remarks<textarea data-f="remarks" rows="2" placeholder="Notes, environments, links…">${esc(it.remarks)}</textarea></label></div>

          ${it.parentId ? '' : `<div class="sec">
            <div class="sec__head"><h3>Subtasks ${k.length ? `<span class="key">${k.filter(x => x.status === 'done').length}/${k.length} done</span>` : ''}</h3></div>
            ${k.length ? `<div class="bar"><i style="width:${progress(it)}%"></i></div><div class="subs">${k.map(s => `<div class="sub">
              ${typeIcon('Subtask')}<span class="key">${esc(s.key)}</span>
              <button class="sub__name" type="button" data-open="${s.id}">${esc(s.title || 'Untitled')}${s.blockers.some(b => b.status === 'Open') ? ' <span class="pill flag">⚑</span>' : ''}</button>
              ${avatar(s.assignee)}
              <select data-sub-status="${s.id}" aria-label="Status of ${esc(s.key)}">${STATUSES.map(x => `<option value="${x.id}" ${x.id === s.status ? 'selected' : ''}>${x.name}</option>`).join('')}</select>
            </div>`).join('')}</div>` : ''}
            <form class="sub-add" data-sub-add><input name="t" placeholder="What needs to be done?" aria-label="New subtask" autocomplete="off"><button class="btn">+ Subtask</button></form>
          </div>`}

          <div class="sec">
            <div class="sec__head"><h3>Blockers</h3><button class="btn" type="button" data-add-blocker>+ Blocker</button></div>
            ${it.blockers.map((b, i) => `<div class="blk ${b.status === 'Resolved' ? 'is-resolved' : ''}">
              <label>Blocker<input data-b="${i}" data-bf="description" value="${esc(b.description)}" placeholder="What is blocking this?"></label>
              <div class="grid2">
                <label>Responsible<input data-b="${i}" data-bf="owner" value="${esc(b.owner)}" list="assignees"></label>
                <label>Status<select data-b="${i}" data-bf="status">${['Open', 'Resolved'].map(o => `<option ${o === b.status ? 'selected' : ''}>${o}</option>`).join('')}</select></label>
                <label>Raised<input type="date" data-b="${i}" data-bf="raised" value="${esc(b.raised)}"></label>
                <label>Last follow-up<input type="date" data-b="${i}" data-bf="last" value="${esc(b.last)}"></label>
                <label>Next follow-up<input type="date" data-b="${i}" data-bf="next" value="${esc(b.next)}"></label>
                <label>Resolved on<input type="date" data-b="${i}" data-bf="resolved" value="${esc(b.resolved)}"></label>
              </div>
              <label style="margin-top:8px">Resolution remarks<textarea data-b="${i}" data-bf="remarks" rows="2">${esc(b.remarks)}</textarea></label>
              <div class="blk__foot"><span class="key">${b.status === 'Open' ? '⚑ Open' : '✓ Resolved'}</span><button class="link btn--danger" type="button" data-rm-blocker="${i}">Remove</button></div>
            </div>`).join('') || '<p class="key">No blockers. 🎉</p>'}
          </div>

          <div class="sec">
            <div class="tabs"><button type="button" data-tab="comments" class="${issueTab === 'comments' ? 'is-on' : ''}">Comments</button><button type="button" data-tab="all" class="${issueTab === 'all' ? 'is-on' : ''}">History</button></div>
            <form class="comment" data-comment><textarea name="c" rows="2" placeholder="Add a comment…" aria-label="Comment"></textarea><button class="btn btn--primary">Save</button></form>
            <div class="log">${it.log.filter(l => issueTab === 'all' || l.comment).map(l => `<div class="log__item">${avatar('You')}<div><p><b>You</b> ${esc(l.text)} <time>${fmtTime(l.at)}</time></p>${l.comment ? `<div class="c">${esc(l.comment)}</div>` : ''}</div></div>`).join('') || '<p class="key">No comments yet.</p>'}</div>
          </div>
        </div>

        <aside class="issue__side"><div class="side-f">
          <div class="status-big">${sel('status', 'Status', STATUSES.map(s => [s.id, s.name]))}</div>
          ${f('assignee', 'Assignee')}
          ${sel('priority', 'Priority', PRIORITIES)}
          ${sel('type', 'Type', it.parentId ? ['Subtask'] : TYPES.filter(t => t !== 'Subtask'))}
          ${f('start', 'Start date', 'date')}
          ${f('due', 'Due date', 'date')}
          ${f('completed', 'Completed', 'date')}
          ${!it.parentId ? '' : `<label>Parent<select data-f="parentId">${inProject().filter(x => !x.parentId).map(x => `<option value="${x.id}" ${x.id === it.parentId ? 'selected' : ''}>${esc(x.key)} ${esc(x.title)}</option>`).join('')}</select></label>`}
          <div class="meta"><span>Created ${fmtTime(it.created)}</span><span>Updated ${fmtTime(it.updated)}</span></div>
        </div></aside>
      </div>`;
    const body = $('.issue__body');
    if (body) body.scrollTop = scrollTop;
  }

  // field edits in the issue dialog: text fields save on input, log on change
  const FIELD_NAMES = { title: 'summary', description: 'description', remarks: 'remarks', assignee: 'assignee', priority: 'priority', type: 'type', start: 'start date', due: 'due date', completed: 'completed date', parentId: 'parent' };
  $('#issue').addEventListener('input', e => {
    const it = byId(openId); if (!it) return;
    const el = e.target;
    if (el.dataset.f && el.tagName !== 'SELECT') { it[el.dataset.f] = el.value; it.updated = new Date().toISOString(); save(); renderChrome(); refreshBehind(); }
    if (el.dataset.bf && el.tagName !== 'SELECT') { it.blockers[+el.dataset.b][el.dataset.bf] = el.value; save(); refreshBehind(); }
  });
  $('#issue').addEventListener('change', e => {
    const it = byId(openId); if (!it) return;
    const el = e.target;
    if (el.dataset.f) {
      const k = el.dataset.f;
      if (k === 'status') setStatus(it, el.value);
      else if (el.tagName === 'SELECT' || el.type === 'date') {
        const shown = k === 'parentId' ? byId(el.value)?.key : el.value || 'none';
        it[k] = el.value; log(it, `set ${FIELD_NAMES[k]} to ${shown}`);
      } else log(it, `updated the ${FIELD_NAMES[k]}`);
      commit();
    } else if (el.dataset.bf) {
      const b = it.blockers[+el.dataset.b];
      if (el.dataset.bf === 'status') {
        b.status = el.value;
        if (el.value === 'Resolved' && !b.resolved) b.resolved = today();
        log(it, `${el.value === 'Resolved' ? 'resolved' : 'reopened'} blocker “${b.description || 'untitled'}”`);
        commit();
      }
    } else if (el.dataset.subStatus) {
      setStatus(byId(el.dataset.subStatus), el.value); commit();
    }
  });
  // refresh board/list behind the dialog without re-rendering the dialog (keeps focus while typing)
  function refreshBehind() { if (db.view === 'board') renderBoard(); else if (db.view === 'list') renderList(); else renderDash(); }

  $('#issue').addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    const it = byId(openId);
    if (t.dataset.open) openIssue(t.dataset.open);
    else if ('close' in t.dataset) closeIssue();
    else if ('copy' in t.dataset) {
      const url = location.origin + location.pathname + '#' + it.key;
      (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Link copied'), () => toast(url));
    } else if ('delete' in t.dataset) {
      const n = kids(it).length;
      if (!confirm(`Delete ${it.key}${n ? ` and its ${n} subtask${n > 1 ? 's' : ''}` : ''}? This can't be undone.`)) return;
      const gone = new Set([it.id, ...kids(it).map(k => k.id)]);
      db.issues = db.issues.filter(i => !gone.has(i.id));
      const back = it.parentId; closeIssue(); commit(); toast(`${it.key} deleted`);
      if (back && byId(back)) openIssue(back);
    } else if ('addBlocker' in t.dataset) {
      it.blockers.push({ id: uid(), description: '', owner: it.assignee, status: 'Open', raised: today(), last: '', next: dayOffset(2), resolved: '', remarks: '' });
      log(it, 'added a blocker'); commit();
      const inputs = $$('[data-bf="description"]', $('#issue')); inputs[inputs.length - 1]?.focus();
    } else if (t.dataset.rmBlocker !== undefined) {
      const b = it.blockers.splice(+t.dataset.rmBlocker, 1)[0];
      log(it, `removed blocker “${b.description || 'untitled'}”`); commit();
    } else if (t.dataset.tab) { issueTab = t.dataset.tab; renderIssue(); }
  });
  $('#issue').addEventListener('submit', e => {
    e.preventDefault();
    const it = byId(openId);
    if (e.target.matches('[data-sub-add]')) {
      const v = e.target.t.value.trim(); if (!v) return;
      const s = newIssue({ title: v, parentId: it.id, type: 'Subtask', assignee: it.assignee });
      log(it, `added subtask ${s.key}`); commit();
      $('[data-sub-add] input', $('#issue'))?.focus();
    } else if (e.target.matches('[data-comment]')) {
      const v = e.target.c.value.trim(); if (!v) return;
      log(it, 'commented', v); commit();
    }
  });
  $('#issue').addEventListener('cancel', e => { e.preventDefault(); closeIssue(); });
  $('#issue').addEventListener('click', e => { if (e.target === $('#issue')) closeIssue(); });

  function newIssue(o) {
    const p = project();
    p.counter = Math.max(p.counter || 0, ...inProject().map(i => +i.key.split('-')[1] || 0)) + 1;
    const now = new Date().toISOString();
    const it = Object.assign({ id: uid(), projectId: p.id, key: `${p.key}-${p.counter}`, parentId: null, type: 'Task', title: '', description: '', status: 'todo', priority: 'Medium', assignee: '', start: '', due: '', completed: '', remarks: '', blockers: [], log: [{ at: now, text: 'created this issue' }], created: now, updated: now }, o);
    if (it.status === 'done') it.completed = today();
    db.issues.push(it);
    return it;
  }

  // ---------- create dialog ----------
  const cf = $('#createForm');
  cf.type.innerHTML = TYPES.filter(t => t !== 'Subtask').map(t => `<option>${t}</option>`).join('');
  cf.priority.innerHTML = PRIORITIES.map(p => `<option ${p === 'Medium' ? 'selected' : ''}>${p}</option>`).join('');
  cf.status.innerHTML = STATUSES.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  function openCreate(status = 'todo') {
    cf.reset(); cf.status.value = status; cf.priority.value = 'Medium';
    $('#createTitle').textContent = `Create issue in ${project().name}`;
    $('#create').showModal(); cf.title.focus();
  }
  $('#create').addEventListener('close', () => {
    if ($('#create').returnValue !== 'ok') return;
    const d = Object.fromEntries(new FormData(cf));
    const it = newIssue({ title: d.title.trim(), type: d.type, priority: d.priority, assignee: d.assignee.trim(), status: d.status, start: d.start, due: d.due, description: d.description });
    commit(); toast(`${it.key} created`);
  });
  $('#createBtn').addEventListener('click', () => openCreate());

  // ---------- board interactions: click to open, drag to move ----------
  let drag = null;
  $('#board').addEventListener('click', e => {
    const add = e.target.closest('[data-add]'); if (add) { openCreate(add.dataset.add); return; }
  });
  $('#board').addEventListener('keydown', e => {
    const c = e.target.closest('.card');
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openIssue(c.dataset.id); }
  });
  $('#board').addEventListener('pointerdown', e => {
    const c = e.target.closest('.card'); if (!c || e.button > 0) return;
    drag = { card: c, id: c.dataset.id, open: e.target.closest('[data-sub]')?.dataset.sub || c.dataset.id, x: e.clientX, y: e.clientY, on: false, armed: e.pointerType !== 'touch', pid: e.pointerId };
    if (!drag.armed) drag.timer = setTimeout(() => { if (drag) { drag.armed = true; navigator.vibrate?.(15); start(e.clientX, e.clientY); } }, 280);
  });
  function start(x, y) {
    drag.on = true;
    const g = drag.card.cloneNode(true);
    g.classList.add('card', 'card__ghost'); g.style.width = drag.card.offsetWidth + 'px';
    document.body.appendChild(g); drag.ghost = g; drag.card.classList.add('is-dragging');
    drag.dx = x - drag.card.getBoundingClientRect().left; drag.dy = y - drag.card.getBoundingClientRect().top;
    move(x, y);
  }
  function move(x, y) {
    drag.ghost.style.left = x - drag.dx + 'px'; drag.ghost.style.top = y - drag.dy + 'px';
    const col = document.elementFromPoint(x, y)?.closest('.col');
    $$('.col').forEach(c => c.classList.toggle('is-over', c === col));
    drag.over = col;
    // auto-scroll the board sideways near its edges (phones)
    const b = $('#board').getBoundingClientRect();
    if (x > b.right - 40) $('#board').scrollLeft += 12; else if (x < b.left + 40) $('#board').scrollLeft -= 12;
  }
  window.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.pid) return;
    const dist = Math.hypot(e.clientX - drag.x, e.clientY - drag.y);
    if (!drag.armed) { if (dist > 8) { clearTimeout(drag.timer); drag = null; } return; }
    if (!drag.on && dist > 6) start(e.clientX, e.clientY);
    if (drag.on) move(e.clientX, e.clientY);
  });
  document.addEventListener('touchmove', e => { if (drag?.on) e.preventDefault(); }, { passive: false });
  const endDrag = (e, cancel) => {
    if (!drag || (e && e.pointerId !== drag.pid)) return;
    clearTimeout(drag.timer);
    const d = drag; drag = null;
    if (!d.on) { if (!cancel) openIssue(d.open); return; }
    d.ghost.remove(); d.card.classList.remove('is-dragging'); $$('.col').forEach(c => c.classList.remove('is-over'));
    if (!cancel && d.over) {
      const it = byId(d.id), s = d.over.dataset.status;
      if (it.status !== s) { setStatus(it, s); commit(); toast(`${it.key} → ${statusName(s)}`); }
    }
  };
  window.addEventListener('pointerup', e => endDrag(e, false));
  window.addEventListener('pointercancel', e => endDrag(e, true));
  $('#board').addEventListener('contextmenu', e => { if (e.target.closest('.card')) e.preventDefault(); });

  // ---------- list & dashboard interactions ----------
  $('#list').addEventListener('click', e => {
    const s = e.target.closest('[data-sort]');
    if (s) { sort = { by: s.dataset.sort, dir: sort.by === s.dataset.sort && sort.dir === 'asc' ? 'desc' : 'asc' }; renderList(); return; }
    if (e.target.closest('select')) return;
    const r = e.target.closest('tr[data-id]'); if (r) openIssue(r.dataset.id);
  });
  $('#list').addEventListener('change', e => {
    const id = e.target.dataset.statusOf; if (!id) return;
    const it = byId(id); setStatus(it, e.target.value); commit(); toast(`${it.key} → ${statusName(it.status)}`);
  });
  $('#dash').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) openIssue(b.dataset.open); });

  // ---------- filters & chrome ----------
  $('#search').addEventListener('input', e => { F.q = e.target.value; render(); });
  $('#people').addEventListener('click', e => {
    const b = e.target.closest('[data-person]'); if (!b) return;
    const n = b.dataset.person; F.people.has(n) ? F.people.delete(n) : F.people.add(n); render();
  });
  $('#fType').innerHTML += TYPES.map(t => `<option>${t}</option>`).join('');
  $('#fPriority').innerHTML += PRIORITIES.map(p => `<option>${p}</option>`).join('');
  $('#fType').addEventListener('change', e => { F.type = e.target.value; render(); });
  $('#fPriority').addEventListener('change', e => { F.priority = e.target.value; render(); });
  $('#fBlocked').addEventListener('click', () => { F.blocked = !F.blocked; render(); });
  $('#fOverdue').addEventListener('click', () => { F.overdue = !F.overdue; render(); });
  $('#fMine').addEventListener('click', () => { F.subs = !F.subs; render(); });
  $('#clearF').addEventListener('click', () => {
    Object.assign(F, { q: '', type: '', priority: '', blocked: false, overdue: false, subs: false }); F.people.clear();
    $('#search').value = ''; $('#fType').value = ''; $('#fPriority').value = ''; render();
  });
  $$('.side__item[data-view]').forEach(b => b.addEventListener('click', () => { db.view = b.dataset.view; save(); render(); }));
  $('#projectPick').addEventListener('change', e => { db.current = e.target.value; F.people.clear(); save(); render(); });

  $('#newProject').addEventListener('click', () => {
    const name = prompt('Project name', 'My project'); if (!name?.trim()) return;
    let key = (prompt('Short key for issue numbers (2–5 letters)', name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'PRJ') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
    if (!key) return;
    if (db.projects.some(p => p.key === key)) { alert(`Key ${key} is already used.`); return; }
    const p = { id: uid(), key, name: name.trim(), counter: 0 };
    db.projects.push(p); db.current = p.id; db.view = 'board'; commit(); toast(`Project ${key} created`);
  });
  $('#exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `tracker-${today()}.json` });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('#importFile').addEventListener('change', async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const d = JSON.parse(await file.text());
      if (!Array.isArray(d.projects) || !Array.isArray(d.issues)) throw new Error();
      if (!confirm(`Replace everything here with ${d.issues.length} issues from ${file.name}?`)) return;
      db = d; db.current = db.current || db.projects[0]?.id; db.view = db.view || 'board'; commit(); toast('Imported');
    } catch { alert('That file is not a Tracker export.'); }
    e.target.value = '';
  });
  $('.side label.side__item').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('#importFile').click(); } });
  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Replace all projects and issues with the sample data?')) return;
    db = sample(); closeIssueIfOpen(); commit(); toast('Sample data restored');
  });
  function closeIssueIfOpen() { if ($('#issue').open) closeIssue(); }

  // keyboard: "/" search, "c" create
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (e.key === '/') { e.preventDefault(); $('#search').focus(); }
    else if (e.key === 'c') { e.preventDefault(); openCreate(); }
  });

  let tt;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2200); }

  // ---------- start ----------
  render();
  // deep link: tracker/#PW-3 opens that issue
  const fromHash = () => {
    const k = decodeURIComponent(location.hash.slice(1)).toUpperCase(); if (!k) return;
    const it = db.issues.find(i => i.key === k);
    if (it) { if (it.projectId !== db.current) { db.current = it.projectId; render(); } openIssue(it.id); }
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();
