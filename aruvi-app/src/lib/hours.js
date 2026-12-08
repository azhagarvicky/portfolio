// "Open now · until 9 pm" from the shop's daily hours in the database.
// Worked out in India time (UTC+5:30), whatever the visitor's own time zone, and only
// in the browser, so the pre-rendered HTML never shows a stale open/closed state.
import { useEffect, useState } from 'react';
import { shop } from '../content.js';

const minutes = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

export function niceTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const h12 = h % 12 || 12;
  return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'am' : 'pm'}`;
}

export function openState(now = new Date()) {
  if (!shop.opens || !shop.closes) return null;
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const india = (utcMinutes + 330) % 1440;
  const open = india >= minutes(shop.opens) && india < minutes(shop.closes);
  return open
    ? { open: true, text: `Open now · until ${niceTime(shop.closes)}` }
    : { open: false, text: `Closed now · opens ${niceTime(shop.opens)}` };
}

export function useOpenState() {
  const [state, setState] = useState(null);
  useEffect(() => {
    const tick = () => setState(openState());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return state;
}
