import { gallery, shop } from '../content.js';
import { GALLERY_KIND, galleryIndex } from '../lib/catalog.js';
import { useOpenState } from '../lib/hours.js';
import ContactAction from './ContactAction.jsx';
import Icon from './Icon.jsx';

// Photo collage like a restaurant page: ice creams large, the real shop beside it
const COLLAGE = [
  { image: 'images/hero/ice-creams.webp', className: 'collage__big', eager: true },
  { image: 'images/shop/shop.webp' },
  { image: 'images/hero/dairy.webp', className: 'ph--hide-sm' },
  { image: 'images/aari/embroidery.webp', className: 'ph--hide-sm' },
  { image: 'images/gallery/banner.webp', more: true },
];

const MODES = [
  { href: '#shop', label: 'Ice creams & dairy', image: 'images/products/ice-creams.webp', on: true },
  { href: '#how', label: 'How it works', image: 'images/products/milk.webp' },
  { href: '#visit', label: 'Visit the shop', image: 'images/shop/shop-thumb.webp' },
  { href: '#aari', label: 'Aari services', image: 'images/aari/embroidery.webp' },
];

export default function ShopHead({ onOpenPhoto, onShare }) {
  const status = useOpenState();
  return (
    <>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="../">Home</a><span aria-hidden="true">/</span>
          <a href="#visit">{shop.locality || shop.region}</a><span aria-hidden="true">/</span>
          <span aria-current="page">{shop.name}</span>
        </nav>

        <div className="collage">
          {COLLAGE.map((c) => {
            const g = gallery[galleryIndex(c.image)];
            return (
              <button
                key={c.image}
                type="button"
                className={`ph ${c.className || ''}`}
                onClick={(e) => onOpenPhoto(galleryIndex(c.image), e.currentTarget)}
                aria-label={c.more ? `View all ${gallery.length} photos` : `View photo: ${g.caption} (${GALLERY_KIND[g.kind]})`}
              >
                <img src={g.image} alt={g.imageAlt} width={g.width} height={g.height} {...(c.eager ? { fetchPriority: 'high' } : { loading: 'lazy' })} />
                {!c.more && <span className={`ph__tag${g.kind === 'shop' ? ' ph__tag--shop' : ''}`}>{GALLERY_KIND[g.kind]}</span>}
                {c.more && <span className="ph__more">View all {gallery.length} photos</span>}
              </button>
            );
          })}
        </div>

        <div className="info">
          <div>
            <h1>{shop.name}</h1>
            <p className="info__what">Arun Icecreams · Arokya milk · Hatsun dairy · Aari works</p>
            <p className="info__where">
              <span>{shop.address || shop.region}</span>
              {shop.hours
                ? <span className="info__badge"><Icon name="clock" className="icon" /> {shop.hours}</span>
                : <span className="soon-chip">Opening hours being added</span>}
              {status && <span className={`open-now${status.open ? ' is-open' : ''}`}>{status.text}</span>}
            </p>
          </div>
          <div className="info__acts">
            <ContactAction kind="directions" className="btn btn--line"><Icon name="pin" /> Directions</ContactAction>
            <ContactAction kind="whatsapp" message={shop.default_wa_message} className="btn btn--line"><Icon name="whatsapp" /> WhatsApp</ContactAction>
            <ContactAction kind="phone" className="btn btn--line"><Icon name="phone" /> Call</ContactAction>
            <button type="button" className="btn btn--line" onClick={onShare}><Icon name="share" /> Share</button>
          </div>
        </div>
      </div>

      <nav className="wrap modes" aria-label="Sections">
        {MODES.map((m) => (
          <a key={m.href} className={`mode${m.on ? ' is-on' : ''}`} href={m.href} {...(m.on ? { 'aria-current': 'true' } : {})}>
            <span className="mode__ic"><img src={m.image} alt="" width="120" height="120" loading="lazy" /></span>
            <span>{m.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
