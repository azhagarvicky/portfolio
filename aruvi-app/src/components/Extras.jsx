import { useCallback, useRef, useState } from 'react';
import { shop } from '../content.js';
import { withCountryCode } from '../lib/contact.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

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
      ...(shop.street ? { streetAddress: shop.street } : {}),
      ...(shop.locality ? { addressLocality: shop.locality } : {}),
      ...(shop.postal_code ? { postalCode: shop.postal_code } : {}),
      addressRegion: shop.region,
      addressCountry: 'IN',
    },
    ...(shop.latitude && shop.longitude ? { geo: { '@type': 'GeoCoordinates', latitude: shop.latitude, longitude: shop.longitude } } : {}),
    ...(shop.opens && shop.closes
      ? { openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: shop.opens, closes: shop.closes }] }
      : {}),
    ...(shop.phone ? { telephone: `+${withCountryCode(shop.phone)}` } : {}),
    ...(shop.maps_url ? { hasMap: shop.maps_url, sameAs: [shop.maps_url] } : {}),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Short message at the bottom of the screen ("Added Paneer to your list")
export function useToast() {
  const [text, setText] = useState('');
  const [on, setOn] = useState(false);
  const timer = useRef(null);
  const show = useCallback((message, ms = 1800) => {
    setText(message);
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), ms);
  }, []);
  const node = <div className={`toast${on ? ' on' : ''}`} role="status" aria-live="polite">{text}</div>;
  return [node, show];
}
