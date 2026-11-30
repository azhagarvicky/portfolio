// Contact links built only from confirmed details in the database.
// A detail that is NULL in SQLite gives an empty href, and the button then
// explains the detail is coming instead of linking somewhere wrong.
import { shop } from '../content.js';

// Indian numbers written without a country code get +91.
export function withCountryCode(raw) {
  const digits = (raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (raw.trim().startsWith('+')) return digits;
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
}

const waNumber = withCountryCode(shop.whatsapp);
const phoneNumber = withCountryCode(shop.phone);
const place = shop.address ? encodeURIComponent(`${shop.name}, ${shop.address}`) : '';

export const contact = {
  hasWhatsApp: Boolean(waNumber),
  whatsappHref: (message) => (waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}` : ''),
  phoneHref: phoneNumber ? `tel:+${phoneNumber}` : '',
  // Opens Google Maps navigation straight to the shop
  directionsHref: place ? `https://www.google.com/maps/dir/?api=1&destination=${place}` : shop.maps_url || '',
  // The shop's Google listing (photos, hours, reviews)
  listingHref: shop.maps_url || '',
  mapEmbedSrc: place ? `https://maps.google.com/maps?q=${place}&z=16&output=embed` : '',
};
