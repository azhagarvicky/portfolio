import { useEffect, useState } from 'react';
import { shop } from '../content.js';
import ContactAction from './ContactAction.jsx';
import Icon from './Icon.jsx';
import { Container, buttonClass } from './ui.jsx';

export const NAV = [
  { id: 'counter', label: 'The Counter' },
  { id: 'shop', label: 'Our Shop' },
  { id: 'aari', label: 'Aari Works' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'visit', label: 'Visit' },
];

export function Brand({ light = false }) {
  return (
    <a href="#home" className="inline-flex items-center gap-3 no-underline" aria-label={`${shop.name}, back to top`}>
      <span
        lang="ta"
        aria-hidden="true"
        className={`grid size-10 place-items-center rounded-full pt-0.5 text-[19px] font-semibold leading-none ${
          light ? 'bg-gold-pale text-wine-ink' : 'bg-wine text-gold-pale shadow-[inset_0_0_0_1px_rgba(216,191,146,.45)]'
        }`}
      >
        அ
      </span>
      <span className="grid leading-none">
        <span className={`font-serif text-[27px] font-semibold ${light ? 'text-paper' : 'text-ink'}`}>Aruvi</span>
        <span className={`mt-[3px] text-[10px] font-semibold uppercase tracking-[.2em] max-sm:hidden ${light ? 'text-paper/55' : 'text-mute'}`}>
          Ice Cream &amp; Aari Works
        </span>
      </span>
    </a>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav link for the section in the middle of the screen
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'home' ? '' : e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['home', ...NAV.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  // Menu: lock page scroll while open, close on Escape or when the screen gets wide
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', open);
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = (e) => e.matches && setOpen(false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-[14px] backdrop-saturate-150 transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-paper/95' : 'border-transparent bg-paper/85'
      }`}
    >
      <Container className="flex h-[76px] items-center justify-between gap-6">
        <Brand />

        <nav aria-label="Main" className="max-lg:hidden">
          <ul className="flex gap-[clamp(18px,2.4vw,34px)]">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative py-2 text-[14.5px] font-medium no-underline transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-wine after:transition-transform after:duration-300 after:ease-soft hover:text-wine hover:after:scale-x-100 ${
                    active === n.id ? 'text-wine after:scale-x-100' : 'after:scale-x-0'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <ContactAction kind="whatsapp" message={shop.default_wa_message} className={buttonClass({ size: 'sm', className: 'max-sm:w-11 max-sm:px-0' })} aria-label="WhatsApp the shop">
            <Icon name="whatsapp" />
            <span className="max-sm:hidden">WhatsApp us</span>
          </ContactAction>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong lg:hidden"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span aria-hidden="true" className="grid w-[18px] gap-[5px]">
              <span className={`block h-[1.5px] rounded bg-ink transition-transform duration-300 ${open ? 'translate-y-[3.25px] rotate-45' : ''}`} />
              <span className={`block h-[1.5px] rounded bg-ink transition-transform duration-300 ${open ? '-translate-y-[3.25px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </Container>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <Container className="pt-3 pb-6">
          <ul className="mb-[18px]">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 font-serif text-[26px] text-ink no-underline">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <ContactAction kind="whatsapp" message={shop.default_wa_message} className={buttonClass({ block: true })}>
            <Icon name="whatsapp" /> WhatsApp the shop
          </ContactAction>
        </Container>
      </div>
    </header>
  );
}
