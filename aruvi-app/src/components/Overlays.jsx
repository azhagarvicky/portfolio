import { useEffect, useRef, useState } from 'react';
import { gallery, products } from '../content.js';
import { GALLERY_KIND, IMAGE_KIND, brandBySlug, groupLabel, productById } from '../lib/catalog.js';
import { AddControl } from './Catalogue.jsx';
import Icon from './Icon.jsx';

/* Product details sheet */
export function ProductSheet({ open, onClose, onOpenProduct, list }) {
  const dialog = useRef(null);
  const opener = useRef(null);
  const p = open ? productById.get(open.id) : null;

  useEffect(() => {
    if (!open) return;
    if (!opener.current) opener.current = open.opener;
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.querySelector('.sheet__inner').scrollTop = 0;
  }, [open]);

  const more = p ? products.filter((x) => x.id !== p.id).sort((a, b) => (b.group === p.group) - (a.group === p.group)) : [];

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="pd-name"
      onClose={() => { opener.current?.focus({ preventScroll: true }); opener.current = null; onClose(); }}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      {p && (
        <div className="sheet__inner">
          <button className="xbtn sheet__x" type="button" aria-label="Close" onClick={() => dialog.current.close()}>✕</button>
          <div className="pd">
            <figure className="pd__photo">
              <img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} />
              {IMAGE_KIND[p.imageKind] && <span className="card__kind">{IMAGE_KIND[p.imageKind]}</span>}
            </figure>
            <div className="pd__info">
              <p className="pd__brand">{p.brand}</p>
              <h2 className="pd__name" id="pd-name">{p.name}</h2>
              {p.tamilName && <p className="pd__ta" lang="ta">{p.tamilName}</p>}
              <div className="pd__buy">
                <p className="pd__ask">Check availability<small>The shop confirms what’s in on WhatsApp</small></p>
                <AddControl product={p} qty={list.qty(p.id)} onSet={list.setQty} size="lg" />
              </div>
              <h3>About this product</h3>
              <p className="pd__desc">{p.description}</p>
              <dl className="pd__facts">
                <div><dt>Brand</dt><dd>{p.brand}</dd></div>
                <div><dt>Made by</dt><dd>{brandBySlug[p.brandSlug].owner}</dd></div>
                <div><dt>Category</dt><dd>{groupLabel[p.group]}</dd></div>
                <div><dt>Picture</dt><dd>{IMAGE_KIND[p.imageKind] || 'Photo of the product'}</dd></div>
              </dl>
            </div>
          </div>
          <div className="pd__more">
            <h3>You might also like</h3>
            <ul className="hscroll">
              {more.map((m) => (
                <li key={m.id} className="mini">
                  <button type="button" className="mini__open" onClick={() => onOpenProduct(m.id)} aria-label={`View details: ${m.name}`}>
                    <img src={m.image} alt="" width="160" height="160" loading="lazy" />
                  </button>
                  <p className="mini__name">{m.name}</p>
                  <div className="mini__foot"><span>{m.brand}</span><AddControl product={m} qty={list.qty(m.id)} onSet={list.setQty} size="sm" /></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  );
}

/* Full-screen photo viewer: arrow keys, swipe on phones, focus returns to what opened it */
export function Lightbox({ open, onClose }) {
  const dialog = useRef(null);
  const opener = useRef(null);
  const touchX = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!open) return;
    opener.current = open.opener;
    setIndex(open.index);
    if (!dialog.current.open) dialog.current.showModal();
    document.documentElement.classList.add('locked');
  }, [open]);

  const go = (step) => setIndex((i) => (i + step + gallery.length) % gallery.length);
  const g = gallery[index];

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={() => { document.documentElement.classList.remove('locked'); opener.current?.focus({ preventScroll: true }); onClose(); }}
      onClick={(e) => (e.target === dialog.current || e.target.classList.contains('lightbox__in')) && dialog.current.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="lightbox__in">
        {open && g && (
          <figure>
            <img src={g.image} alt={g.imageAlt} />
            <figcaption>
              <span className={`ph__tag${g.kind === 'shop' ? ' ph__tag--shop' : ''}`}>{GALLERY_KIND[g.kind]}</span>
              {g.caption}
              <span className="lightbox__n">{index + 1} / {gallery.length}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lb-btn lb-prev" aria-label="Previous photo" onClick={() => go(-1)}><Icon name="chevronLeft" className="" /></button>
        <button type="button" className="lb-btn lb-next" aria-label="Next photo" onClick={() => go(1)}><Icon name="chevronRight" className="" /></button>
        <button type="button" className="lb-btn lb-close" aria-label="Close photo viewer" onClick={() => dialog.current.close()}><Icon name="close" className="" /></button>
      </div>
    </dialog>
  );
}
