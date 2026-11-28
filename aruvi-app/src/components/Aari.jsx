import { services } from '../content.js';
import ContactAction from './ContactAction.jsx';
import Icon, { Ornament } from './Icon.jsx';
import { Container, ImgNote, SectionHead, buttonClass } from './ui.jsx';

const ORDINAL = ['Service one', 'Service two', 'Service three', 'Service four'];

export default function Aari() {
  return (
    <section id="aari" aria-labelledby="aari-title" className="relative overflow-hidden bg-wine-deep py-[clamp(80px,11vw,140px)] text-paper/75">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(216,191,146,.12),transparent_70%)]" />
      <Container className="relative">
        <Ornament className="mx-auto mb-[22px] h-5 w-[120px] text-gold-soft" />
        <SectionHead
          id="aari-title"
          center
          dark
          eyebrow="Aari works"
          title={<>A special touch for your <em className="text-gold-soft">special occasions</em></>}
          intro="Next to our ice cream counter, we offer two services for weddings, festivals and family functions."
        />

        <div className="mx-auto grid max-w-[1040px] gap-[clamp(20px,3vw,40px)] md:grid-cols-2">
          {services.map((s, i) => (
            <article key={s.slug} className="reveal group flex flex-col overflow-hidden rounded-[14px] border border-gold-soft/25 bg-white/[.03]" style={{ '--i': i }}>
              <div className="relative aspect-[16/11] overflow-hidden">
                <img src={s.image} width={s.width} height={s.height} alt={s.imageAlt} loading="lazy" className="size-full object-cover transition-transform duration-1000 ease-soft group-hover:scale-[1.04]" />
                <ImgNote kind={s.imageKind} />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-[24px_22px_28px] sm:p-[30px_30px_34px]">
                <p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">{ORDINAL[i] || 'Service'}</p>
                <h3 className="text-[30px] text-paper sm:text-4xl">{s.name}</h3>
                <p>{s.description}</p>
                <ContactAction
                  kind="whatsapp"
                  message={s.waMessage}
                  className="group/cta mt-auto inline-flex items-center gap-2 self-start pt-3.5 text-[15px] font-semibold text-gold-soft underline decoration-1 underline-offset-[7px]"
                >
                  {s.ctaLabel}
                  <Icon name="arrowRight" className="size-4 transition-transform duration-300 group-hover/cta:translate-x-[3px]" />
                </ContactAction>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[clamp(44px,5vw,64px)] text-center">
          <ContactAction
            kind="whatsapp"
            message="Hello Aruvi! I'd like to enquire about your Aari embroidery and saree pre-pleating services."
            className={buttonClass({ variant: 'gold', size: 'lg' })}
          >
            <Icon name="whatsapp" /> Enquire about Aari works
          </ContactAction>
        </div>
      </Container>
    </section>
  );
}
