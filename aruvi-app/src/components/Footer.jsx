import { brands, shop } from '../content.js';
import { contact } from '../lib/contact.js';
import ContactAction from './ContactAction.jsx';
import { Brand, NAV } from './Header.jsx';
import Icon from './Icon.jsx';
import { Container, buttonClass } from './ui.jsx';

export default function Footer() {
  const owner = brands[0]?.owner;
  return (
    <footer className="bg-wine-ink text-paper/70">
      <Container className="flex flex-wrap items-center justify-between gap-6 border-b border-gold-soft/20 py-[clamp(56px,8vw,96px)]">
        <p className="max-w-[16ch] font-serif text-[clamp(34px,5vw,62px)] leading-[1.02] text-paper">
          A little happiness in <em className="text-gold-soft">every scoop.</em>
        </p>
        <a href="#counter" className={buttonClass({ variant: 'gold', className: 'group' })}>
          Browse the counter
          <Icon name="arrowRight" className="size-[18px] transition-transform duration-300 group-hover:translate-x-[3px]" />
        </a>
      </Container>

      <Container className="grid grid-cols-2 gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Brand light />
          <p className="mt-[18px] max-w-[40ch] text-[15px]">
            Arun Icecreams, Arokya milk and Hatsun dairy, with Aari embroidery and saree pre-pleating. A neighbourhood shop in {shop.region}.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[.2em] text-gold-soft">Explore</h2>
          <ul className="grid gap-2.5">
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="text-paper/80 no-underline transition-colors hover:text-paper">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[.2em] text-gold-soft">Get in touch</h2>
          <ul className="grid gap-2.5">
            <li>
              <ContactAction kind="whatsapp" message={shop.default_wa_message} className="text-paper/80 no-underline transition-colors hover:text-paper">
                WhatsApp the shop
              </ContactAction>
            </li>
            <li><a href="#visit" className="text-paper/80 no-underline transition-colors hover:text-paper">{contact.directionsHref ? 'Address & opening hours' : 'Address & hours (being added)'}</a></li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-gold-soft/20 pt-[22px] pb-7 text-[13px] text-paper/50">
        <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {shop.name}</p>
        {owner && <p>{brands.map((b) => b.name).join(', ').replace(/, ([^,]*)$/, ' and $1')} are brands of {owner}.</p>}
      </Container>
    </footer>
  );
}
