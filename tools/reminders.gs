/**
 * Engagement reminders · Azhagarsamy ❤ Ramila
 *
 * Lives in the Google Sheet "Azhagarsamy ❤ Ramila · Engagement guests" (Extensions → Apps Script).
 *  - doPost:        the invitation's form sends each guest here; they become a row in "Guests".
 *                   Guests who chose email get a confirmation; you get an email for every note.
 *  - sendReminders: runs every hour. When a reminder is due (Settings: hours before the event),
 *                   it emails guests who chose email, and emails you a list of tap-to-send
 *                   WhatsApp links for guests who chose phone.
 *  - setup:         run once from the editor: creates the hourly timer and asks for permissions.
 *
 * Everything you might change (date, venue, reminder times, on/off) is in the "Settings" tab.
 * The form key in Settings must match the key inside the invitation page.
 */

const GUESTS = 'Guests';
const SETTINGS = 'Settings';
const TZ = 'Asia/Kolkata';
// Guests columns (1-based)
const C = { submitted: 1, updated: 2, name: 3, attending: 4, guests: 5, remindBy: 6, email: 7, phone: 8, note: 9, confirmed: 10, r1: 11, r2: 12 };

/* ---------------- Setup ---------------- */

function setup() {
  ScriptApp.getProjectTriggers()
    .filter((t) => t.getHandlerFunction() === 'sendReminders')
    .forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('sendReminders').timeBased().everyHours(1).create();
  const s = settings_();
  Logger.log('Ready. Event: %s · starts %s · reminders %s · notes go to %s',
    s.title, isNaN(s.start) ? '(date not set)' : fmt_(s.start), s.on ? 'ON' : 'OFF', notifyEmail_(s));
}

/* ---------------- Web app ---------------- */

function doGet() {
  return json_({ ok: true, service: 'engagement reminders' });
}

function doPost(e) {
  let d;
  try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return json_({ ok: false, error: 'bad-request' }); }

  const s = settings_();
  if (!s.key || d.key !== s.key) return json_({ ok: false, error: 'not-allowed' });
  if (d.website) return json_({ ok: true }); // hidden field only bots fill in

  if (d.action === 'test') return json_(sendTest_(s));

  const name = clean_(d.name, 80);
  const attending = d.attending === 'no' ? 'No' : 'Yes';
  const guests = attending === 'Yes' ? Math.max(1, Math.min(20, parseInt(d.guests, 10) || 1)) : 0;
  const remindBy = d.remindBy === 'phone' ? 'Phone' : 'Email';
  const email = remindBy === 'Email' ? clean_(d.email, 120).toLowerCase() : '';
  const phone = remindBy === 'Phone' ? phone_(d.phone) : '';
  const note = clean_(d.note, 1000);

  if (!name) return json_({ ok: false, error: 'name' });
  if (attending === 'Yes') {
    if (remindBy === 'Email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json_({ ok: false, error: 'email' });
    if (remindBy === 'Phone' && !/^\+\d{10,15}$/.test(phone)) return json_({ ok: false, error: 'phone' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_(GUESTS);
    const now = new Date();
    const rows = sh.getDataRange().getValues();
    let row = -1;
    for (let i = rows.length - 1; i >= 1; i--) {
      const r = rows[i];
      if ((email && String(r[C.email - 1]).toLowerCase() === email) || (phone && String(r[C.phone - 1]) === phone)) { row = i + 1; break; }
    }
    const isUpdate = row > 0;
    if (!isUpdate) {
      row = Math.max(sh.getLastRow(), 1) + 1;
      sh.getRange(row, C.submitted).setValue(now);
    }
    sh.getRange(row, C.updated).setValue(now);
    sh.getRange(row, C.phone).setNumberFormat('@');
    sh.getRange(row, C.name, 1, 7).setValues([[name, attending, guests || '', remindBy, email, phone, note]]);

    if (email && attending === 'Yes' && !sh.getRange(row, C.confirmed).getValue()) {
      MailApp.sendEmail({ to: email, subject: `You're on the list · ${s.title}`, htmlBody: confirmationHtml_(s, name), name: s.title });
      sh.getRange(row, C.confirmed).setValue(new Date());
    }
    if (note) {
      const mail = {
        to: notifyEmail_(s),
        subject: `${attending === 'Yes' ? '💌' : '✉️'} Note from ${name} · ${s.title}`,
        htmlBody: noteHtml_(name, attending, guests, email, phone, note),
      };
      if (email) mail.replyTo = email;
      MailApp.sendEmail(mail);
    }
    return json_({ ok: true, updated: isUpdate, remindOn: s.start && !isNaN(s.start) ? fmt_(s.start, "EEEE, d MMMM") : '' });
  } finally {
    lock.releaseLock();
  }
}

/* ---------------- Reminders (hourly) ---------------- */

function sendReminders() {
  const s = settings_();
  if (!s.on || isNaN(s.start)) return;
  const now = Date.now();
  const start = s.start.getTime();
  if (now >= start) return;

  // Reminders that are due now, earliest first: [column, hoursBefore]
  const due = [[C.r1, s.r1], [C.r2, s.r2]]
    .filter(([, h]) => h > 0 && now >= start - h * 3600e3)
    .sort((a, b) => b[1] - a[1]);
  if (!due.length) return;

  const sh = sheet_(GUESTS);
  const rows = sh.getDataRange().getValues();
  const phoneList = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    if (r[C.attending - 1] !== 'Yes') continue;
    const pending = due.filter(([col]) => !r[col - 1]);
    if (!pending.length) continue;
    // Only the most recent due reminder is sent; earlier ones a late sign-up missed are marked skipped
    const [col, hours] = pending[pending.length - 1];
    const name = String(r[C.name - 1]);
    if (r[C.email - 1]) {
      MailApp.sendEmail({ to: String(r[C.email - 1]), subject: reminderSubject_(s, hours), htmlBody: reminderHtml_(s, name, hours), name: s.title });
    } else if (r[C.phone - 1]) {
      phoneList.push({ name, phone: String(r[C.phone - 1]), hours });
    } else {
      continue;
    }
    pending.forEach(([c]) => sh.getRange(i + 1, c).setValue(c === col ? new Date() : 'skipped'));
  }
  if (phoneList.length) {
    MailApp.sendEmail({
      to: notifyEmail_(s),
      subject: `📲 Send ${phoneList.length} WhatsApp reminder${phoneList.length > 1 ? 's' : ''} · ${s.title}`,
      htmlBody: phoneListHtml_(s, phoneList),
    });
  }
}

/* ---------------- Test (from the form endpoint, with the key) ---------------- */

function sendTest_(s) {
  const to = notifyEmail_(s);
  MailApp.sendEmail({ to, subject: `[Test] ${reminderSubject_(s, s.r1 || 24)}`, htmlBody: reminderHtml_(s, 'Test guest', s.r1 || 24), name: s.title });
  MailApp.sendEmail({ to, subject: `[Test] 📲 Send 1 WhatsApp reminder · ${s.title}`, htmlBody: phoneListHtml_(s, [{ name: 'Test guest', phone: '+910000000000', hours: s.r1 || 24 }]) });
  return { ok: true, sentTo: to.replace(/(.).*(@.*)/, '$1…$2') };
}

/* ---------------- Settings & helpers ---------------- */

function settings_() {
  const map = {};
  sheet_(SETTINGS).getDataRange().getValues().forEach((r) => { if (r[0]) map[String(r[0]).trim()] = r[1]; });
  const startRaw = map['Starts (India time)'];
  return {
    title: String(map['Event'] || 'Our engagement'),
    start: startRaw instanceof Date ? startRaw : new Date(String(startRaw || '').trim()),
    venue: String(map['Venue'] || ''),
    address: String(map['Address'] || ''),
    map: String(map['Map link'] || ''),
    link: String(map['Invitation link'] || ''),
    r1: parseFloat(map['Reminder 1 (hours before)']) || 0,
    r2: parseFloat(map['Reminder 2 (hours before)']) || 0,
    on: String(map['Reminders on']).trim().toUpperCase() === 'TRUE',
    notify: String(map['Notify email'] || '').trim(),
    key: String(map['Form key'] || '').trim(),
  };
}

function sheet_(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sh) throw new Error(`Missing tab "${name}"`);
  return sh;
}

function notifyEmail_(s) { return s.notify || Session.getEffectiveUser().getEmail(); }

function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

// Trim, cap length, and stop text being read as a spreadsheet formula
function clean_(v, max) {
  let t = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  if (/^[=+\-@]/.test(t)) t = "'" + t;
  return t;
}

// Indian numbers by default: 98765 43210 → +919876543210; numbers starting with + are kept
function phone_(v) {
  const raw = String(v == null ? '' : v).trim();
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) return '+' + digits;
  if (digits.length === 10) return '+91' + digits;
  if (digits.length === 11 && digits.startsWith('0')) return '+91' + digits.slice(1);
  if (digits.length === 12 && digits.startsWith('91')) return '+' + digits;
  return '+' + digits;
}

function fmt_(date, pattern) { return Utilities.formatDate(date, TZ, pattern || "EEEE, d MMMM yyyy 'at' h:mm a"); }

function esc_(t) { return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function whenText_(s, hours) {
  const time = fmt_(s.start, 'h:mm a');
  return hours >= 20 ? `tomorrow, ${fmt_(s.start, 'EEEE d MMMM')}, at ${time}` : `today at ${time}`;
}

function reminderSubject_(s, hours) {
  return `${hours >= 20 ? 'Tomorrow' : 'Today'}: ${s.title} 💐`;
}

/* ---------------- Email bodies ---------------- */

function card_(inner) {
  return `<div style="background:#FFF8F2;padding:28px 16px;font-family:Georgia,'Times New Roman',serif;color:#3B1E24">
  <div style="max-width:520px;margin:0 auto;background:#FFFCF8;border:1px solid #E8D3B0;border-radius:22px;padding:28px 26px;text-align:center">
  <div style="font-size:28px;color:#D9808C">❤</div>${inner}</div></div>`;
}

function details_(s) {
  const map = s.map ? `<p style="margin:14px 0 0"><a href="${esc_(s.map)}" style="color:#8C2E45">Get directions</a></p>` : '';
  const link = s.link ? `<p style="margin:8px 0 0"><a href="${esc_(s.link)}" style="color:#8C2E45">Open the invitation</a></p>` : '';
  return `<div style="margin:18px 0 0;padding:16px;border-top:1px dashed #E3C9C2;border-bottom:1px dashed #E3C9C2;font-family:Arial,sans-serif;font-size:15px;line-height:1.55">
    <b>${esc_(fmt_(s.start))}</b><br>${esc_(s.venue)}${s.address ? '<br>' + esc_(s.address) : ''}</div>${map}${link}`;
}

function confirmationHtml_(s, name) {
  const when = s.r1 ? 'the day before' : 'before the day';
  return card_(`<h1 style="font-style:italic;font-weight:400;font-size:30px;margin:8px 0 4px">You're on the list</h1>
  <p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;margin:10px 0 0">Dear ${esc_(name)}, thank you! We'll send you a reminder ${when}.</p>
  ${details_(s)}<p style="font-style:italic;color:#C2526A;margin:20px 0 0">With love, ${esc_(s.title.replace(/^Engagement of /, ''))}</p>`);
}

function reminderHtml_(s, name, hours) {
  return card_(`<h1 style="font-style:italic;font-weight:400;font-size:30px;margin:8px 0 4px">See you ${hours >= 20 ? 'tomorrow' : 'today'}!</h1>
  <p style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;margin:10px 0 0">Dear ${esc_(name)}, a gentle reminder: the ${esc_(s.title.charAt(0).toLowerCase() + s.title.slice(1))} is ${esc_(whenText_(s, hours))}.</p>
  ${details_(s)}<p style="font-style:italic;color:#C2526A;margin:20px 0 0">We can't wait to celebrate with you.</p>`);
}

function noteHtml_(name, attending, guests, email, phone, note) {
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#3B1E24">
  <p><b>${esc_(name)}</b> left a note on the invitation:</p>
  <blockquote style="margin:0;padding:12px 16px;background:#FFF4EE;border-left:3px solid #C2526A;white-space:pre-wrap">${esc_(note)}</blockquote>
  <p>Attending: ${esc_(attending)}${guests ? ` (${guests})` : ''}<br>${email ? 'Email: ' + esc_(email) : ''}${phone ? 'Phone: ' + esc_(phone) : ''}</p>
  <p style="color:#80636A">${email ? 'Reply to this email to answer them directly.' : ''}${phone ? `<a href="https://wa.me/${phone.replace(/\D/g, '')}">Reply on WhatsApp</a>` : ''}</p></div>`;
}

function phoneListHtml_(s, list) {
  const items = list.map(({ name, phone, hours }) => {
    const text = `Hi ${name}! A gentle reminder: the ${s.title.charAt(0).toLowerCase() + s.title.slice(1)} is ${whenText_(s, hours)}. ` +
      `${s.venue}${s.address ? ', ' + s.address : ''}.${s.map ? ' Directions: ' + s.map : ''} See you there! 💐`;
    const url = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
    return `<li style="margin:0 0 12px"><b>${esc_(name)}</b> · ${esc_(phone)}<br><a href="${url}" style="display:inline-block;margin-top:4px;padding:8px 14px;background:#25D366;color:#fff;border-radius:999px;text-decoration:none">Send on WhatsApp</a></li>`;
  }).join('');
  return `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#3B1E24">
  <p>Time to remind these guests. Open this email on your phone and tap each button: WhatsApp opens with the message ready, just press send.</p>
  <ol style="padding-left:20px">${items}</ol></div>`;
}
