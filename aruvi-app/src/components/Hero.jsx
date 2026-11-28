import { brands } from '../content.js';
import Icon from './Icon.jsx';
import { ArrowLink, Container, Eyebrow, ImgNote, buttonClass } from './ui.jsx';

// Which filter each brand name in the hero opens
const BRAND_GROUP = { arun: 'ice-cream', arokya: 'dairy', hatsun: 'dairy' };
const BRAND_ORDER = ['arun', 'arokya', 'hatsun'];

export default function Hero({ onFilter }) {
  const brandList = BRAND_ORDER.map((slug) => brands.find((b) => b.slug === slug)).filter(Boolean);

  return (
    <section id="home" aria-labelledby="hero-title" className="pt-5 pb-[clamp(72px,9vw,120px)] md:pt-[clamp(36px,6vw,88px)]">
      <Container className="grid items-center gap-9 md:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] md:gap-[clamp(40px,6vw,96px)]">
        <div>
          <Eyebrow className="flex-wrap gap-x-3 gap-y-1">
            <span lang="ta" className="text-[15px] font-semibold normal-case tracking-normal text-wine">அருவி</span>
            <span aria-hidden="true" className="h-px w-7 bg-gold-soft max-sm:hidden" />
            Ice cream · Dairy · Aari works
          </Eyebrow>
          <h1 id="hero-title" className="text-[clamp(50px,7.2vw,104px)] leading-[.98] tracking-[-.02em]">
            A little happiness in <em className="block text-wine">every scoop.</em>
          </h1>
          <p className="mt-[26px] max-w-[34ch] text-[clamp(18px,1.5vw,20px)] leading-[1.55]">
            Arun Icecreams, Arokya milk and Hatsun dairy at your neighbourhood counter, with Aari embroidery and saree pre-pleating for the days that matter.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-[30px] gap-y-[18px]">
            <a href="#counter" className={buttonClass({ size: 'lg', className: 'group' })}>
              Browse the counter
              <Icon name="arrowRight" className="size-[18px] transition-transform duration-300 ease-soft group-hover:translate-x-[3px]" />
            </a>
            <ArrowLink href="#visit" className="text-ink">Plan a visit</ArrowLink>
          </div>
          <div className="mt-10 flex flex-wrap items-baseline gap-x-[18px] gap-y-2.5 border-t border-line pt-[22px] md:mt-[52px]">
            <span className="text-xs font-semibold uppercase tracking-[.2em] text-mute">At our counter</span>
            <ul className="flex flex-wrap gap-x-[22px] gap-y-1.5">
              {brandList.map((b) => (
                <li key={b.slug}>
                  <a href="#counter" onClick={() => onFilter(BRAND_GROUP[b.slug])} className="font-serif text-[22px] font-semibold text-ink no-underline transition-colors hover:text-wine">
                    {b.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Phones: the food leads, then the promise */}
        <div className="relative order-first mx-auto w-full max-w-[520px] pr-3.5 pb-[30px] md:order-none md:max-w-none md:pr-0 md:pb-11 md:pl-7">
          <figure className="relative m-0">
            <span aria-hidden="true" className="absolute inset-[22px_-18px_-18px_22px] rounded-t-[170px] rounded-b-[14px] border border-gold-soft md:rounded-t-[220px]" />
            <img
              src="images/hero/ice-creams.webp"
              width="790"
              height="940"
              fetchPriority="high"
              alt="Scoops of pink, chocolate and vanilla-coloured ice cream in waffle cones and a bowl, with mint and a strawberry"
              className="relative h-[clamp(260px,62vw,420px)] w-full rounded-t-[170px] rounded-b-[14px] object-cover shadow-soft md:aspect-[4/5] md:h-auto md:rounded-t-[220px]"
            />
            <ImgNote kind="representative" label="Representative image" className="top-[18px] left-1/2 -translate-x-1/2 md:top-auto md:right-4 md:bottom-4 md:left-auto md:translate-x-0" />
          </figure>
          <a
            href="#shop"
            className="group absolute bottom-0 left-2.5 flex items-center gap-2.5 rounded-full bg-card py-2 pr-3.5 pl-2 text-ink no-underline shadow-soft transition-transform duration-300 ease-soft hover:-translate-y-0.5 sm:gap-3.5 sm:py-2.5 sm:pr-[18px] sm:pl-2.5 md:left-0"
          >
            <img src="images/shop/shop-thumb.webp" width="240" height="234" alt="" className="size-[42px] rounded-full object-cover sm:size-[52px]" />
            <span>
              <strong className="block text-sm font-semibold sm:text-[15px]">Step inside our shop</strong>
              <small className="block text-xs text-mute sm:text-[13px]">The real counter &amp; freezers</small>
            </span>
            <Icon name="arrowRight" className="ml-1 size-4 text-wine transition-transform duration-300 group-hover:translate-x-[3px]" />
          </a>
        </div>
      </Container>
    </section>
  );
}
