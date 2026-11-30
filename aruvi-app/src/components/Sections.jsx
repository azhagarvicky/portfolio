import { gallery, services, shop } from '../content.js';
import { GALLERY_KIND, IMAGE_KIND, galleryIndex } from '../lib/catalog.js';
import { contact } from '../lib/contact.js';
import { useOpenState } from '../lib/hours.js';
import ContactAction from './ContactAction.jsx';
import Icon from './Icon.jsx';

export function HowItWorks() {
  const steps = [
    ['Add to your list', 'Tap ADD on the ice creams and dairy you’d like.'],
    ['Send it on WhatsApp', 'Your list opens in WhatsApp, ready to send to the shop.'],
    ['We reply', 'We tell you what’s available today. Nothing is paid on this website.'],
  ];
  return (
    <section className="band band--plain" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <h2 className="title reveal" id="how-title">How it works</h2>
        <ol className="steps">
          {steps.map(([title, text], i) => (
            <li key={title} className="reveal" style={{ '--d': i }}>
              <span className="steps__n">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Visit({ onOpenPhoto }) {
  const shopPhoto = gallery[galleryIndex('images/shop/shop.webp')];
  const status = useOpenState();
  return (
    <section className="wrap sec split" id="visit" aria-labelledby="visit-title">
      <div className="reveal">
        <h2 className="title" id="visit-title">Visit Aruvi{shop.locality ? ` in ${shop.locality}` : ''}</h2>
        <ul className="where">
          <li><Icon name="pin" /><span><b>Address</b>{shop.address ? `: ${shop.address}` : <span className="soon-chip">Being added</span>}</span></li>
          <li><Icon name="clock" /><span><b>Opening hours</b>{shop.hours ? `: ${shop.hours}` : <span className="soon-chip">Being added</span>}{status && <span className={`open-now${status.open ? ' is-open' : ''}`}>{status.text}</span>}</span></li>
          <li><Icon name="phone" /><span><b>Phone</b>{shop.phone ? `: ${shop.phone}` : <span className="soon-chip">Being added</span>}</span></li>
        </ul>
        <ul className="ticks">
          <li>Arun Icecreams, Arokya and Hatsun at one counter</li>
          <li>Chocolate Ball and ice cream cakes for birthdays and get-togethers</li>
          <li>Ask about Aari embroidery and saree pre-pleating while you’re here</li>
        </ul>
      </div>
      <div className="visit reveal" style={{ '--d': 1 }}>
        {contact.mapEmbedSrc ? (
          <div className="map">
            <iframe
              src={contact.mapEmbedSrc}
              title={`Map showing ${shop.name}, ${shop.address}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        ) : (
          <button type="button" className="ph" onClick={(e) => onOpenPhoto(galleryIndex(shopPhoto.image), e.currentTarget)} aria-label="View the shop photo larger">
            <img src={shopPhoto.image} alt={shopPhoto.imageAlt} width={shopPhoto.width} height={shopPhoto.height} loading="lazy" />
            <span className="ph__tag ph__tag--shop">{GALLERY_KIND.shop}</span>
          </button>
        )}
        <div className="visit__acts">
          <ContactAction kind="directions" className="btn btn--red btn--block"><Icon name="pin" /> Get directions</ContactAction>
          {contact.listingHref && (
            <a className="btn btn--line btn--block" href={contact.listingHref} target="_blank" rel="noopener">See us on Google Maps</a>
          )}
          <ContactAction kind="phone" className="btn btn--line btn--block"><Icon name="phone" /> Call the shop</ContactAction>
          <ContactAction kind="whatsapp" message={shop.default_wa_message} className="btn btn--green btn--block"><Icon name="whatsapp" /> WhatsApp us</ContactAction>
        </div>
      </div>
    </section>
  );
}

export function Aari() {
  return (
    <section className="aari" id="aari" aria-labelledby="aari-title">
      <div className="wrap">
        <p className="aari__eyebrow reveal">Also at Aruvi</p>
        <h2 className="title reveal" id="aari-title">A Special Touch for Your Special Occasions</h2>
        <p className="aari__sub reveal">Next to the ice cream counter, two services for weddings, festivals and family functions.</p>
        <ul className="aari__grid">
          {services.map((s, i) => (
            <li key={s.slug} className="acard reveal" style={{ '--d': i }}>
              <span className="acard__img">
                <img src={s.image} alt={s.imageAlt} width={s.width} height={s.height} loading="lazy" />
                {IMAGE_KIND[s.imageKind] && <span className="card__kind" title={IMAGE_KIND[s.imageKind]}>{s.imageKind === 'illustration' ? 'Illustration' : 'Representative'}</span>}
              </span>
              <div>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <ContactAction kind="whatsapp" message={s.waMessage} className="btn"><Icon name="whatsapp" /> {s.ctaLabel}</ContactAction>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const FAQS = [
  ...(shop.address && shop.hours
    ? [['Where is Aruvi, and when is it open?', `${shop.address}. Open ${shop.hours.replace(/^Daily, /, 'every day, ')}. Use “Get directions” in the Visit section to open Google Maps.`]]
    : []),
  ['How do I know what’s available today?', 'Add what you’d like to your list and send it on WhatsApp, or call the shop. Stock and flavours change, so we confirm what’s in before you come.'],
  ['Which brands do you sell?', 'Arun Icecreams (including Chocolate Ball and ice cream cakes), Arokya milk, and Hatsun curd, yogurt, paneer, butter and ghee. These are brands of Hatsun Agro Product Ltd. Aruvi is an independent neighbourhood shop, and this is not an official brand website.'],
  ['Do I pay on this website?', 'No. Nothing is sold or charged here. Your list goes to the shop on WhatsApp, and you pay when you buy at the shop.'],
  ['Are the pictures of the actual products?', 'Pictures marked “Representative image” show the kind of product, not the exact pack. The photo marked “Our shop” is of our counter.'],
  ['Can I ask about Aari embroidery or saree pre-pleating?', 'Yes. Send us a message from the Aari services section with what you have in mind, and we’ll talk you through the options.'],
];

export function Faq() {
  return (
    <section className="wrap sec" id="faq" aria-labelledby="faq-title">
      <h2 className="title reveal" id="faq-title">Frequently asked questions</h2>
      <div className="faq">
        {FAQS.map(([q, a]) => (
          <details key={q} className="reveal">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function UCard({ variant, d, image, icon, children }) {
  return (
    <li className={`ucard ucard--${variant} reveal`} style={{ '--d': d }}>
      {image
        ? <span className="ucard__img"><img src={image} alt="" width="200" height="200" loading="lazy" /></span>
        : <span className="ucard__ic" aria-hidden="true">{icon}</span>}
      <b>{children}</b>
    </li>
  );
}

const WA_ICON = (
  <svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="11" fill="#25D366" /><path fill="#fff" d="M24 12a12 12 0 0 0-10.3 18.1L12 36l6-1.6A12 12 0 1 0 24 12Zm5.4 14.5c-.2-.1-1.8-.8-2-.9-.3-.1-.5-.1-.7.1l-1 1.2c-.1.2-.4.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.6 6.2 6.2 0 0 0 1.3 3.3 14 14 0 0 0 5.4 4.8c2 .9 2.8.9 3.8.8.6-.1 1.8-.8 2-1.5.3-.7.3-1.3.2-1.5l-.6-.2Z" /></svg>
);
const SHOP_ICON = (
  <svg viewBox="0 0 48 48"><path d="M8 20h32v20H8z" fill="#FFE3EA" /><path d="M6 12h36l-3 9H9z" fill="#D81E5B" /><path d="M10 12l2 9M18 12v9M26 12v9M34 12l-1 9" stroke="#fff" strokeWidth="1.6" /><rect x="20" y="28" width="8" height="12" rx="1" fill="#E3C27E" /></svg>
);

export function Usp() {
  return (
    <section className="usp" aria-labelledby="usp-title">
      <div className="wrap">
        <h2 className="usp__title reveal" id="usp-title">What’s waiting for you<br />at Aruvi?</h2>
        <p className="usp__sub reveal" style={{ '--d': 1 }}>Your neighbourhood counter{shop.locality ? ` in ${shop.locality}` : ''} for ice creams and everyday dairy, as easy to reach as sending a message</p>

        <div className="usp__stage">
          <ul className="usp__side usp__side--l">
            <UCard variant="a" d={1} image="images/products/ice-creams.webp">Arun<br />ice creams</UCard>
            <UCard variant="b" d={2} image="images/products/chocolate-ball.webp">Chocolate<br />Ball</UCard>
            <UCard variant="c" d={3} image="images/products/ice-cream-cake.svg">Ice cream<br />cakes</UCard>
            <UCard variant="d" d={4} image="images/products/milk.webp">Arokya<br />milk</UCard>
          </ul>

          <div className="phone reveal" style={{ '--d': 2 }} aria-hidden="true">
            <div className="phone__screen">
              <div className="phone__bar"><span className="phone__av">அ</span><span><b>Aruvi Ice Cream</b><small>WhatsApp</small></span></div>
              <div className="chat">
                <p className="bubble bubble--me"><b>Hello Aruvi!</b> Please let me know if these are available:<br />1. Arun Icecreams Chocolate Ball × 2<br />2. Arokya Milk × 1<br />3. Hatsun Paneer × 1</p>
                <p className="bubble bubble--them">Thank you! Checking the freezer for you 🙏</p>
              </div>
            </div>
            <div className="phone__card">
              <span className="phone__wa"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.5-.2Z" /></svg></span>
              <b>Send your list<br />on WhatsApp</b>
            </div>
          </div>

          <ul className="usp__side usp__side--r">
            <UCard variant="a" d={1} image="images/gallery/dairy-spread.webp">Hatsun<br />dairy</UCard>
            <UCard variant="b" d={2} icon={WA_ICON}>Ask on<br />WhatsApp</UCard>
            <UCard variant="c" d={3} image="images/aari/embroidery.webp">Aari &amp; saree<br />pleating</UCard>
            <UCard variant="d" d={4} icon={SHOP_ICON}>Neighbourhood<br />shop</UCard>
          </ul>
        </div>
      </div>
    </section>
  );
}
