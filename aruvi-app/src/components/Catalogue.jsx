import { useEffect, useRef, useState } from 'react';
import { brands, groups, products, shop } from '../content.js';
import { IMAGE_KIND, brandBySlug, brandCount, groupLabel } from '../lib/catalog.js';

/* ADD button that turns into a − 2 + stepper */
export function AddControl({ product, qty, onSet, size = '' }) {
  if (!qty) {
    return (
      <button type="button" className={`add ${size}`} onClick={() => onSet(product.id, 1)} aria-label={`Add ${product.name} to your list`}>
        ADD <i aria-hidden="true">+</i>
      </button>
    );
  }
  return (
    <div className={`step ${size}`} role="group" aria-label={`${product.name} in your list`}>
      <button type="button" onClick={() => onSet(product.id, qty - 1)} aria-label={`One less ${product.name}`}>−</button>
      <output aria-live="polite">{qty}</output>
      <button type="button" onClick={() => onSet(product.id, qty + 1)} aria-label={`One more ${product.name}`}>+</button>
    </div>
  );
}

/* Chips that stay at the top while you scroll the products */
export function Filters({ group, brand, onGroup, onBrand }) {
  const bar = useRef(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => setStuck(bar.current.getBoundingClientRect().top <= 0.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const all = group === 'all' && brand === 'all';
  return (
    <div ref={bar} className={`filters${stuck ? ' stuck' : ''}`}>
      <div className="wrap filters__row" role="group" aria-label="Filter products">
        <button className="chip" type="button" aria-pressed={all} onClick={() => { onGroup('all'); onBrand('all'); }}>All</button>
        {groups.map((g) => (
          <button key={g.slug} className="chip" type="button" aria-pressed={group === g.slug} onClick={() => onGroup(group === g.slug ? 'all' : g.slug)}>
            {g.label}
          </button>
        ))}
        <span className="filters__div" aria-hidden="true" />
        {brands.map((b) => (
          <button key={b.slug} className="chip" type="button" aria-pressed={brand === b.slug} onClick={() => onBrand(brand === b.slug ? 'all' : b.slug)}>
            {b.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/* Grey band of round photos */
export function Picks({ onOpenProduct }) {
  const rail = useRef(null);
  const [atEnd, setAtEnd] = useState(false);
  const update = () => {
    const el = rail.current;
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };
  useEffect(update, []);

  return (
    <section className="band" aria-labelledby="picks-title">
      <div className="wrap">
        <h2 className="title reveal" id="picks-title">What would you like today?</h2>
        <div className="rail">
          <ul className="picks" ref={rail} onScroll={update}>
            {products.map((p) => (
              <li key={p.id}>
                <button type="button" className="pick" onClick={(e) => onOpenProduct(p.id, e.currentTarget)}>
                  <span className="pick__img"><img src={p.image} alt="" width={p.width} height={p.height} loading="lazy" /></span>
                  <span className="pick__name">{p.name}</span>
                </button>
              </li>
            ))}
          </ul>
          {!atEnd && (
            <button className="rail__next" type="button" aria-label="Scroll for more" onClick={() => rail.current.scrollBy({ left: 368, behavior: 'smooth' })}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/* Brands as round tiles */
export function Brands({ onPickBrand }) {
  return (
    <section className="wrap sec" aria-labelledby="brands-title">
      <h2 className="title reveal" id="brands-title">Shop by brand</h2>
      <ul className="cats">
        {brands.map((b, i) => (
          <li key={b.slug} className="reveal" style={{ '--d': i }}>
            <button type="button" className="cat" onClick={() => onPickBrand(b.slug)}>
              <span className="cat__img"><img src={b.image} alt="" width="400" height="400" loading="lazy" /></span>
              <span className="cat__name">{b.name}</span>
              <span className="cat__blurb">{b.blurb}</span>
              <span className="cat__n">{brandCount[b.slug]} item{brandCount[b.slug] === 1 ? '' : 's'}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Card({ p, qty, onSet, onOpen }) {
  return (
    <li className="card pop-in">
      <button type="button" className="card__open" onClick={(e) => onOpen(p.id, e.currentTarget)} aria-label={`View details: ${p.brand} ${p.name}`}>
        <span className="card__img"><img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} loading="lazy" /></span>
        <span className="card__tag">{p.brand}</span>
        {IMAGE_KIND[p.imageKind] && <span className="card__kind">{IMAGE_KIND[p.imageKind]}</span>}
      </button>
      <div className="card__row">
        <h3 className="card__name"><button type="button" onClick={(e) => onOpen(p.id, e.currentTarget)}>{p.name}</button></h3>
        <span className="card__group">{groupLabel[p.group]}</span>
      </div>
      <p className="card__desc">{p.description}</p>
      <div className="card__row card__row--foot">
        {p.tamilName ? <span className="card__ta" lang="ta">{p.tamilName}</span> : <span className="card__ta">{brandBySlug[p.brandSlug].name}</span>}
        <AddControl product={p} qty={qty(p.id)} onSet={onSet} />
      </div>
    </li>
  );
}

export function Products({ items, query, group, brand, qty, onSet, onOpenProduct, onClear }) {
  const parts = [group !== 'all' && groupLabel[group], brand !== 'all' && brandBySlug[brand].name, query.trim() && `“${query.trim()}”`].filter(Boolean);
  return (
    <section className="wrap sec" id="shop" aria-labelledby="shop-title">
      <h2 className="title reveal" id="shop-title">Ice creams &amp; dairy {shop.locality ? `in ${shop.locality}` : "at Aruvi"}</h2>
      <p className="results" aria-live="polite">
        {items.length} product{items.length === 1 ? '' : 's'}{parts.length ? ` · ${parts.join(' · ')}` : ''}
      </p>
      {items.length > 0 && (
        <ul className="grid">
          {items.map((p) => <Card key={p.id} p={p} qty={qty} onSet={onSet} onOpen={onOpenProduct} />)}
        </ul>
      )}
      {items.length === 0 && (
        <div className="empty">
          <p><b>No matching products</b><br />Try another word, like “ice cream” or “paneer”.</p>
          <button className="btn btn--outline" type="button" onClick={onClear}>Show all products</button>
        </div>
      )}
      <p className="fine">
        Pictures marked <i>Representative image</i> show the kind of product, not the exact pack. Ask us what’s available today.
        Arun Icecreams, Arokya and Hatsun are brands of Hatsun Agro Product Ltd. Aruvi is an independent neighbourhood shop that sells their products; this is not an official brand website.
      </p>
    </section>
  );
}
