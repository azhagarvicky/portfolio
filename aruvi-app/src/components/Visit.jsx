import { shop } from '../content.js';
import ContactAction from './ContactAction.jsx';
import Icon from './Icon.jsx';
import { Container, Eyebrow, buttonClass } from './ui.jsx';

// Each detail comes from the shop row in SQLite. NULL shows "Being added".
const DETAILS = [
  { key: 'address', icon: 'pin', label: 'Address', pending: 'Shop address, locality, city & PIN code' },
  { key: 'hours', icon: 'clock', label: 'Opening hours', pending: 'Opening days and times' },
  { key: 'phone', icon: 'phone', label: 'Phone', pending: 'Shop phone number' },
  { key: 'whatsapp', icon: 'whatsapp', label: 'WhatsApp', pending: 'Shop WhatsApp number' },
];

export default function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="pb-[clamp(80px,11vw,140px)]">
      <Container className="reveal grid items-start gap-[clamp(36px,6vw,90px)] md:grid-cols-2">
        <div className="min-w-0 pt-[clamp(20px,3vw,36px)]">
          <Eyebrow>Visit &amp; contact</Eyebrow>
          <h2 id="visit-title" className="text-[clamp(44px,6vw,76px)]">Come say hello</h2>
          <p className="mt-[18px] max-w-[36ch] text-lg">Drop in for an ice cream, or message us to check what's in before you come.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ContactAction kind="whatsapp" message={shop.default_wa_message} className={buttonClass()}>
              <Icon name="whatsapp" /> WhatsApp us
            </ContactAction>
            <ContactAction kind="directions" className={buttonClass({ variant: 'outline' })}>
              <Icon name="pin" /> Get directions
            </ContactAction>
            <ContactAction kind="phone" className={buttonClass({ variant: 'outline' })}>
              <Icon name="phone" /> Call us
            </ContactAction>
          </div>
        </div>

        <dl className="m-0 min-w-0 rounded-[14px] border border-line bg-card px-[clamp(24px,3vw,40px)] py-[clamp(10px,2vw,16px)] shadow-soft">
          {DETAILS.map((d) => (
            <div key={d.key} className="grid gap-x-5 gap-y-1.5 border-b border-line py-[22px] last:border-b-0 md:grid-cols-[150px_1fr]">
              <dt className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[.12em] text-ink">
                <Icon name={d.icon} className="size-[18px] text-gold" />
                {d.label}
              </dt>
              <dd className="m-0">
                {shop[d.key] ? (
                  <span className="text-body">{shop[d.key]}</span>
                ) : (
                  <span className="grid gap-[3px] text-[15px] text-mute">
                    <span className="justify-self-start rounded-full bg-gold-pale px-[9px] py-0.5 text-[11px] font-semibold uppercase tracking-[.06em] text-wine-ink">Being added</span>
                    {d.pending}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
