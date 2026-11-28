import { brands, groups, products } from '../content.js';
import ContactAction from './ContactAction.jsx';
import Icon from './Icon.jsx';
import { Container, ImgNote, SectionHead, buttonClass } from './ui.jsx';

const owners = [...new Set(brands.map((b) => b.owner))];

export default function Counter({ group, onGroupChange }) {
  const visible = products.filter((p) => group === 'all' || p.group === group);
  const chips = [{ slug: 'all', label: 'All', count: products.length }, ...groups.map((g) => ({ ...g, count: products.filter((p) => p.group === g.slug).length }))];
  const activeLabel = groups.find((g) => g.slug === group)?.label.toLowerCase();

  return (
    <section id="counter" aria-labelledby="counter-title" className="py-[clamp(80px,11vw,140px)]">
      <Container>
        <SectionHead
          id="counter-title"
          eyebrow="The counter"
          title="Ice creams & everyday dairy"
          aside="Stock changes through the day, so message us to check what's in before you come."
        />

        <div className="mb-[34px] flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5 border-b border-line pb-[22px]">
          <div role="group" aria-label="Filter products" className="flex flex-wrap gap-2.5">
            {chips.map((c) => {
              const on = c.slug === group;
              return (
                <button
                  key={c.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onGroupChange(c.slug)}
                  className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-[18px] text-[14.5px] font-medium transition-colors ${
                    on ? 'border-ink bg-ink text-paper' : 'border-line-strong text-body hover:border-wine hover:text-wine'
                  }`}
                >
                  {c.label}
                  <span className={`text-xs tabular-nums ${on ? 'text-gold-soft' : 'text-mute'}`}>{c.count}</span>
                </button>
              );
            })}
          </div>
          <p role="status" className="text-sm text-mute">
            {group === 'all' ? `${products.length} products` : `${visible.length} of ${products.length} · ${activeLabel}`}
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-[clamp(18px,2.4vw,32px)] lg:grid-cols-3">
          {products.map((p) => {
            const shown = group === 'all' || p.group === group;
            return (
              // Re-keying on filter change replays the entrance animation for the cards that appear
              <li key={`${p.id}-${shown ? group : 'hidden'}`} hidden={!shown} className="group flex flex-col animate-card-in">
                <div className="relative aspect-square overflow-hidden rounded-[14px] bg-sand">
                  <img
                    src={p.image}
                    width={p.width}
                    height={p.height}
                    alt={p.imageAlt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.035]"
                  />
                  <ImgNote kind={p.imageKind} className="right-2 bottom-2 sm:right-3.5 sm:bottom-3" />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[.18em] text-gold">{p.brand}</p>
                  <h3 className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-[23px] sm:text-[30px]">
                    {p.name}
                    {p.tamilName && <span lang="ta" className="text-[13px] font-medium text-mute sm:text-[15px]">{p.tamilName}</span>}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] sm:text-base">{p.description}</p>
                  <ContactAction
                    kind="whatsapp"
                    message={p.waMessage}
                    className="group/cta mt-auto inline-flex items-center gap-2 self-start pt-4 text-sm font-semibold text-wine no-underline decoration-1 underline-offset-[5px] hover:underline sm:text-[15px]"
                  >
                    {p.ctaLabel}
                    <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover/cta:translate-x-[3px]" />
                  </ContactAction>
                </div>
              </li>
            );
          })}

          <li className="col-span-2 flex flex-col justify-center rounded-[14px] border border-line-strong bg-card sm:col-span-1">
            <div className="p-[28px_22px] sm:p-[36px_30px]">
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-gold">Looking for something else?</p>
              <h3 className="mt-1.5 text-4xl">Just ask us</h3>
              <p className="mt-2.5">Tell us what you need and we'll let you know if we have it.</p>
              <ContactAction kind="whatsapp" message="Hello Aruvi! I'm looking for a product. Do you have it?" className={buttonClass({ variant: 'outline', className: 'mt-6' })}>
                <Icon name="whatsapp" /> Message the shop
              </ContactAction>
            </div>
          </li>
        </ul>

        <p className="mt-14 max-w-[90ch] border-t border-line pt-[22px] text-[13px] leading-relaxed text-mute">
          Pictures marked <em>Representative</em> or <em>Illustration</em> are not photos of the actual packs. {brands.map((b) => b.name).join(', ').replace(/, ([^,]*)$/, ' and $1')} are brands of {owners.join(', ')}. Aruvi is an independent neighbourhood shop that sells their products; this is not an official brand website.
        </p>
      </Container>
    </section>
  );
}
