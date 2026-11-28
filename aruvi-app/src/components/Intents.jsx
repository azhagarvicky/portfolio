import Icon from './Icon.jsx';
import { Container, SectionHead } from './ui.jsx';

// Shop by reason for visiting: each card jumps to the right part of the page.
const INTENTS = [
  {
    kicker: 'Arun Icecreams',
    title: 'Something sweet',
    text: 'Ice creams, Chocolate Ball and ice cream cakes.',
    cta: 'See ice creams',
    href: '#counter',
    group: 'ice-cream',
    image: { src: 'images/brands/arun.webp', width: 800, height: 620, alt: 'Scoops of chocolate, strawberry and vanilla-coloured ice cream in waffle cones' },
  },
  {
    kicker: 'Arokya & Hatsun',
    title: 'For the kitchen',
    text: 'Milk, curd, yogurt, paneer, butter and ghee.',
    cta: 'See dairy',
    href: '#counter',
    group: 'dairy',
    image: { src: 'images/gallery/dairy-spread.webp', width: 1240, height: 682, alt: 'Paneer cubes, butter, clay bowls of curd and a jar of ghee on a wooden table' },
  },
  {
    kicker: 'Aari works',
    title: 'For a special day',
    text: 'Aari embroidery and saree pre-pleating.',
    cta: 'See Aari works',
    href: '#aari',
    image: { src: 'images/aari/embroidery.webp', width: 560, height: 560, alt: 'Gold Aari embroidery with green stones on maroon silk, stretched on an embroidery hoop' },
  },
];

export default function Intents({ onFilter }) {
  return (
    <section aria-labelledby="intents-title" className="bg-sand py-[clamp(80px,11vw,140px)]">
      <Container>
        <SectionHead id="intents-title" eyebrow="Start here" title="What brings you in today?" />
        <ul className="grid gap-[clamp(16px,2vw,28px)] md:grid-cols-3">
          {INTENTS.map((item, i) => (
            <li key={item.title} className="reveal" style={{ '--i': i }}>
              <a
                href={item.href}
                onClick={() => item.group && onFilter(item.group)}
                className="group grid h-full grid-cols-[38%_1fr] overflow-hidden rounded-[14px] bg-card text-body no-underline shadow-[0_1px_2px_rgba(43,21,25,.04)] transition-[transform,box-shadow] duration-500 ease-soft hover:-translate-y-1 hover:shadow-soft md:flex md:flex-col"
              >
                <span className="block h-full overflow-hidden md:aspect-[4/3] md:h-auto">
                  <img
                    src={item.image.src}
                    width={item.image.width}
                    height={item.image.height}
                    alt={item.image.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.04]"
                  />
                </span>
                <span className="grid gap-[5px] p-[18px_18px_20px] md:gap-2 md:p-[26px_26px_28px]">
                  <span className="text-xs font-semibold uppercase tracking-[.18em] text-gold">{item.kicker}</span>
                  <span className="font-serif text-[26px] leading-[1.05] text-ink md:text-[32px]">{item.title}</span>
                  <span className="text-[15px] md:text-[17px]">{item.text}</span>
                  <span className="mt-2.5 inline-flex items-center gap-2 text-[15px] font-semibold text-wine">
                    {item.cta}
                    <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover:translate-x-[3px]" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
