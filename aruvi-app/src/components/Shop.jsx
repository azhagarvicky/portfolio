import { gallery } from '../content.js';
import Icon from './Icon.jsx';
import { Container, Eyebrow } from './ui.jsx';

const POINTS = [
  { icon: 'cone', title: 'Ice creams', text: 'Arun Icecreams, Chocolate Ball & ice cream cakes' },
  { icon: 'milk', title: 'Dairy', text: 'Arokya milk and Hatsun curd, paneer, butter & ghee' },
  { icon: 'needle', title: 'Aari works', text: 'Embroidery and saree pre-pleating' },
];

export default function Shop({ onOpenImage }) {
  const photo = gallery.find((g) => g.kind === 'shop');

  return (
    <section id="shop" aria-labelledby="shop-title" className="bg-sand py-[clamp(80px,11vw,140px)]">
      <Container className="grid items-center gap-[clamp(40px,7vw,110px)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
        {photo && (
          <figure className="reveal m-0">
            <button
              type="button"
              onClick={(e) => onOpenImage(photo.id, e.currentTarget)}
              aria-label="View the shop photo larger"
              className="group block w-full cursor-zoom-in overflow-hidden rounded-[14px] shadow-soft"
            >
              <img
                src={photo.image}
                width={photo.width}
                height={photo.height}
                alt="Inside Aruvi: an ice cream counter with Arun Icecreams branding, two Hatsun freezers, shelves and red and green chairs"
                loading="lazy"
                className="w-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="mt-4 flex items-center gap-2.5 text-sm text-mute">
              <span aria-hidden="true" className="size-2 rounded-full bg-wine" />
              Our shop: the counter, freezers and seating
            </figcaption>
          </figure>
        )}

        <div className="reveal" style={{ '--i': 1 }}>
          <Eyebrow>Our shop</Eyebrow>
          <h2 id="shop-title" className="text-[clamp(38px,4.6vw,56px)]">Your neighbourhood stop for something cool</h2>
          <p className="mt-[22px] font-serif text-2xl italic text-wine">
            <span lang="ta" className="text-[19px] font-semibold">அருவி</span> means waterfall in Tamil.
          </p>
          <p className="mt-[18px]">
            Aruvi is a friendly little shop for ice creams and everyday dairy. Stop by for an Arun ice cream with the family, or pick up Arokya milk and Hatsun curd, paneer and ghee for the kitchen on your way home.
          </p>
          <p className="mt-[18px]">
            Alongside the freezers we take enquiries for Aari embroidery and saree pre-pleating, so you can plan an outfit for a special day while you're here.
          </p>
          <ul className="mt-[34px] border-t border-line-strong">
            {POINTS.map((pt) => (
              <li key={pt.title} className="flex gap-4 border-b border-line-strong py-4">
                <Icon name={pt.icon} className="mt-0.5 size-[22px] text-gold" />
                <span className="text-[15.5px]">
                  <strong className="block font-semibold text-ink">{pt.title}</strong>
                  {pt.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
