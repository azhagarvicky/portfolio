import { useEffect, useRef, useState } from 'react';
import { gallery } from '../content.js';
import Icon from './Icon.jsx';
import { Container, SectionHead } from './ui.jsx';

const KIND_LABEL = { shop: 'Our shop', work: 'Our work', banner: 'Shop banner', illustrative: 'Representative' };
const LAYOUT = {
  hero: 'col-span-2 row-span-2',
  wide: 'col-span-2',
  normal: '',
};

function Tag({ kind, className = '' }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[.05em] ${kind === 'shop' ? 'bg-wine text-paper' : 'bg-card/85 text-body'} ${className}`}>
      {KIND_LABEL[kind]}
    </span>
  );
}

export default function Gallery({ onOpenImage }) {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-[clamp(80px,11vw,140px)]">
      <Container>
        <SectionHead
          id="gallery-title"
          eyebrow="Gallery"
          title="A look around Aruvi"
          aside={
            <>
              Tap any picture to see it larger.{' '}
              <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                <span aria-hidden="true" className="size-2 rounded-full bg-wine" />Our shop
              </span>{' '}
              pictures are of our premises; the rest show the kind of products and work we offer.
            </>
          }
        />
        <ul className="grid auto-rows-[150px] grid-cols-2 gap-[clamp(10px,1.4vw,18px)] [grid-auto-flow:dense] md:auto-rows-[clamp(150px,17vw,230px)] md:grid-cols-4">
          {gallery.map((g, i) => (
            <li key={g.id} className={`reveal min-w-0 ${LAYOUT[g.layout]}`} style={{ '--i': i % 3 }}>
              <button
                type="button"
                onClick={(e) => onOpenImage(g.id, e.currentTarget)}
                aria-label={`View larger: ${g.caption} (${KIND_LABEL[g.kind]})`}
                className="group relative block size-full cursor-zoom-in overflow-hidden rounded-[10px] bg-sand"
              >
                <img src={g.image} width={g.width} height={g.height} alt={g.imageAlt} loading="lazy" className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.04]" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-wine-ink/55 to-transparent to-45% transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />
                <Tag kind={g.kind} className="absolute top-3 left-3" />
                <span className="absolute bottom-2.5 left-3 z-[1] text-left font-serif text-[17px] text-paper transition-[opacity,transform] duration-500 ease-soft md:bottom-3.5 md:left-4 md:translate-y-1.5 md:text-[21px] md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                  {g.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// Full-screen picture viewer: arrow keys, swipe on phones, focus returns to the picture that opened it
export function Lightbox({ open, onClose }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const opener = useRef(null);
  const touchX = useRef(null);

  useEffect(() => {
    if (!open) return;
    opener.current = open.opener;
    setIndex(Math.max(0, gallery.findIndex((g) => g.id === open.id)));
    if (!dialog.current.open) dialog.current.showModal();
    document.documentElement.classList.add('no-scroll');
  }, [open]);

  const go = (step) => setIndex((i) => (i + step + gallery.length) % gallery.length);
  const g = gallery[index];

  return (
    <dialog
      ref={dialog}
      aria-label="Picture viewer"
      onClose={() => {
        document.documentElement.classList.remove('no-scroll');
        opener.current?.focus({ preventScroll: true });
        onClose();
      }}
      onClick={(e) => (e.target === dialog.current || e.target.dataset.backdrop) && dialog.current.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="m-0 h-dvh max-h-dvh w-screen max-w-[100vw] border-0 bg-[rgba(28,8,12,.94)] p-0 text-paper backdrop:bg-transparent"
    >
      <div data-backdrop="true" className="relative grid size-full place-items-center px-3 pt-[70px] pb-[90px] sm:px-[72px] sm:py-16">
        {g && (
          <figure className="m-0 grid max-h-full max-w-full justify-items-center gap-4">
            <img src={g.image} alt={g.imageAlt} className="max-h-[calc(100dvh-180px)] w-auto max-w-[min(1100px,100%)] rounded-lg object-contain" />
            <figcaption className="flex flex-wrap items-center justify-center gap-3 font-serif text-[22px]">
              <Tag kind={g.kind} className="font-sans" />
              {g.caption}
              <span className="font-sans text-[13px] tabular-nums text-paper/60">{index + 1} / {gallery.length}</span>
            </figcaption>
          </figure>
        )}
        <LbButton label="Previous picture" icon="chevronLeft" onClick={() => go(-1)} className="max-sm:bottom-[22px] max-sm:left-[calc(50%-60px)] sm:top-1/2 sm:left-[18px] sm:-translate-y-1/2" />
        <LbButton label="Next picture" icon="chevronRight" onClick={() => go(1)} className="max-sm:right-[calc(50%-60px)] max-sm:bottom-[22px] sm:top-1/2 sm:right-[18px] sm:-translate-y-1/2" />
        <LbButton label="Close picture viewer" icon="close" onClick={() => dialog.current.close()} className="top-[18px] right-[18px]" />
      </div>
    </dialog>
  );
}

function LbButton({ label, icon, onClick, className }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`absolute grid size-12 cursor-pointer place-items-center rounded-full border border-gold-soft/35 bg-white/[.04] text-paper transition-colors hover:bg-white/[.12] ${className}`}>
      <Icon name={icon} className="size-5" />
    </button>
  );
}
