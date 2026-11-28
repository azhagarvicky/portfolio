import { shop } from '../content.js';
import { contact, withCountryCode } from '../lib/contact.js';
import ContactAction from './ContactAction.jsx';
import Icon from './Icon.jsx';
import { buttonClass } from './ui.jsx';

// Thumb-reach WhatsApp bar on phones. Only exists once the shop's number is in the database.
export function StickyCta() {
  if (!contact.hasWhatsApp) return null;
  return (
    <>
      <div aria-hidden="true" className="h-[76px] md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))] backdrop-blur-md md:hidden">
        <ContactAction kind="whatsapp" message={shop.default_wa_message} className={buttonClass({ block: true })}>
          <Icon name="whatsapp" /> Ask what's in today
        </ContactAction>
      </div>
    </>
  );
}

// Business details for search engines, from the database. Unconfirmed details are left out.
export function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'IceCreamShop',
    '@id': 'https://azhagar.com/aruvi-ice-cream/#shop',
    name: shop.name,
    url: 'https://azhagar.com/aruvi-ice-cream/',
    image: 'https://azhagar.com/aruvi-ice-cream/images/og.jpg',
    description: 'Neighbourhood shop selling Arun Icecreams, Arokya milk and Hatsun curd, yogurt, paneer, butter and ghee, with Aari embroidery and saree pre-pleating services.',
    address: {
      '@type': 'PostalAddress',
      ...(shop.address ? { streetAddress: shop.address } : {}),
      addressRegion: shop.region,
      addressCountry: 'IN',
    },
    ...(shop.phone ? { telephone: `+${withCountryCode(shop.phone)}` } : {}),
    ...(shop.maps_url ? { hasMap: shop.maps_url } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
