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

export const contact = {
  hasWhatsApp: Boolean(waNumber),
  whatsappHref: (message) => (waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}` : ''),
  phoneHref: phoneNumber ? `tel:+${phoneNumber}` : '',
  directionsHref:
    shop.maps_url ||
    (shop.address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name}, ${shop.address}`)}`
      : ''),
};
