// The customer's list: what they'd like to check is available. Kept in this browser
// only (localStorage), sent to the shop as a WhatsApp message. Nothing is charged.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { productById } from './catalog.js';

const KEY = 'aruvi-list-v1';
const MAX = 20;

export function useList() {
  const [items, setItems] = useState({});

  // Read after the first render, so the pre-rendered HTML and React agree
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      setItems(Object.fromEntries(Object.entries(saved).filter(([id, q]) => productById.has(+id) && q > 0)));
    } catch { /* private mode or bad data: start empty */ }
  }, []);

  const save = (next) => {
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
    return next;
  };

  const setQty = useCallback((id, qty) => {
    setItems((prev) => {
      const next = { ...prev };
      const q = Math.max(0, Math.min(MAX, qty));
      if (q) next[id] = q; else delete next[id];
      return save(next);
    });
  }, []);

  const clear = useCallback(() => setItems(save({})), []);

  const lines = useMemo(
    () => Object.entries(items).map(([id, qty]) => ({ product: productById.get(+id), qty })).filter((l) => l.product),
    [items],
  );
  const count = lines.reduce((n, l) => n + l.qty, 0);

  return { items, lines, count, setQty, clear, qty: (id) => items[id] || 0 };
}

export function listMessage(lines, note = '') {
  const rows = lines.map((l, i) => `${i + 1}. ${l.product.brand} ${l.product.name} × ${l.qty}`);
  return [
    'Hello Aruvi! Please let me know if these are available:',
    ...rows,
    ...(note.trim() ? [`Note: ${note.trim()}`] : []),
  ].join('\n');
}
