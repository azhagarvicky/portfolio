import { useEffect, useRef, useState } from 'react';
import { contact } from '../lib/contact.js';
import { listMessage } from '../lib/list.js';
import { AddControl } from './Catalogue.jsx';
import { useNotice } from './ContactAction.jsx';
import Icon from './Icon.jsx';

const items = (n) => `${n} item${n === 1 ? '' : 's'}`;

function Lines({ list }) {
  return (
    <ul className="lines">
      {list.lines.map(({ product: p, qty }) => (
        <li key={p.id}>
          <img src={p.image} alt="" width="56" height="56" />
          <div>
            <p className="lines__name">{p.name}</p>
            <p className="lines__meta">{p.brand}</p>
          </div>
          <AddControl product={p} qty={qty} onSet={list.setQty} size="sm" />
        </li>
      ))}
    </ul>
  );
}

/* Sticky bar that slides up after the first ADD */
export function OrderBar({ list, onContinue }) {
  const [open, setOpen] = useState(false);
  const show = list.count > 0;

  useEffect(() => {
    document.body.classList.toggle('has-obar', show);
    if (!show) setOpen(false);
  }, [show]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (!show) return null;
  return (
    <>
      {open && <div className="obar-shade" onClick={() => setOpen(false)} />}
      <div className="obar">
        {open && (
          <div className="obar__panel" id="obar-panel">
            <div className="wrap">
              <div className="obar__head">
                <h2>Your list</h2>
                <button className="obar__clear" type="button" onClick={list.clear}>Clear list</button>
              </div>
              <Lines list={list} />
            </div>
          </div>
        )}
        <div className="obar__bar">
          <div className="wrap obar__row">
            <button className="obar__toggle" type="button" aria-expanded={open} aria-controls="obar-panel" onClick={() => setOpen(!open)}>
              <span className="obar__caret" aria-hidden="true"><svg viewBox="0 0 12 8"><path d="M1 7 6 1.5 11 7z" /></svg></span>
              <span>Your list <span className="obar__n">({items(list.count)})</span></span>
            </button>
            <p className="obar__sub">We confirm what’s available on WhatsApp</p>
            <button className="btn btn--red obar__go" type="button" onClick={() => { setOpen(false); onContinue(); }}>Continue</button>
          </div>
        </div>
      </div>
    </>
  );
}

/* Side drawer: check the list, add a note, send it on WhatsApp */
export function ListDrawer({ open, onClose, list }) {
  const dialog = useRef(null);
  const openNotice = useNotice();
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(null);

  useEffect(() => {
    if (open && !dialog.current.open) {
      setSent(null);
      dialog.current.showModal();
      document.documentElement.classList.add('locked');
    }
  }, [open]);

  const message = listMessage(list.lines, note);
  const send = () => {
    if (!contact.hasWhatsApp) {
      openNotice('whatsapp', message);
      return;
    }
    const href = contact.whatsappHref(message);
    window.open(href, '_blank', 'noopener');
    setSent(href);
  };

  return (
    <dialog
      ref={dialog}
      className="drawer"
      aria-labelledby="list-title"
      onClose={() => { document.documentElement.classList.remove('locked'); onClose(); }}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="drawer__inner">
        <div className="drawer__head">
          <h2 id="list-title">Your list</h2>
          <button className="xbtn" type="button" aria-label="Close your list" onClick={() => dialog.current.close()}>✕</button>
        </div>

        <div className="drawer__body">
          {sent && (
            <div className="done">
              <div className="done__tick" aria-hidden="true">✓</div>
              <h3>List ready to send</h3>
              <p>WhatsApp has opened with your list. Press <b>send</b> there, and we’ll reply with what’s available.</p>
              <p>Didn’t open? <a href={sent} target="_blank" rel="noopener">Open WhatsApp again</a></p>
              <button className="btn btn--outline btn--block" type="button" onClick={() => { list.clear(); setNote(''); setSent(null); dialog.current.close(); }}>Start a new list</button>
            </div>
          )}

          {!sent && list.count === 0 && (
            <div className="cart-empty">
              <img src="images/products/ice-creams.webp" alt="" width="120" height="120" />
              <p><b>Your list is empty</b><br />Tap ADD on the ice creams and dairy you’d like.</p>
              <button className="btn btn--red" type="button" onClick={() => dialog.current.close()}>Browse products</button>
            </div>
          )}

          {!sent && list.count > 0 && (
            <>
              <div className="box"><Lines list={list} /></div>
              <div className="box field">
                <label htmlFor="list-note">Note <span className="opt">(optional)</span></label>
                <textarea id="list-note" rows="2" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Flavours, cake for a birthday, when you’ll come by…" />
              </div>
              <p className="drawer__fine">Nothing is charged here. Your list opens in WhatsApp so you can send it to the shop, and we reply with what’s available.</p>
            </>
          )}
        </div>

        {!sent && list.count > 0 && (
          <div className="drawer__foot">
            <button className="paybar" type="button" onClick={send}>
              <span className="paybar__l"><b>{items(list.count)}</b><small>IN YOUR LIST</small></span>
              <span className="paybar__r"><Icon name="whatsapp" /> Send on WhatsApp <span aria-hidden="true">›</span></span>
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
