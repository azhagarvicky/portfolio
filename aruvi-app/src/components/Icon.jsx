const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

const PATHS = {
  whatsapp: (
    <path fill="currentColor" fillRule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8ZM8.7 7.3c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6 0 1.6 1.2 3.1 1.3 3.3.2.2 2.3 3.6 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4l-2-.9c-.3-.1-.5-.2-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6Z" />
  ),
  search: (
    <>
      <circle {...STROKE} strokeWidth={1.6} cx="11" cy="11" r="7" />
      <path {...STROKE} strokeWidth={1.6} d="m16.5 16.5 4.5 4.5" />
    </>
  ),
  share: <path {...STROKE} d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13" />,
  chevronLeft: <path {...STROKE} strokeWidth={2} d="M15 5l-7 7 7 7" />,
  chevronRight: <path {...STROKE} strokeWidth={2} d="M9 5l7 7-7 7" />,
  close: <path {...STROKE} strokeWidth={2} d="M6 6l12 12M18 6L6 18" />,
  pin: (
    <>
      <path {...STROKE} d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle {...STROKE} cx="12" cy="9.5" r="2.5" />
    </>
  ),
  phone: <path {...STROKE} d="M6.6 3.5h2.6l1.4 4-1.9 1.3a12 12 0 0 0 6.5 6.5l1.3-1.9 4 1.4v2.6A2.1 2.1 0 0 1 18.4 19.5 15.5 15.5 0 0 1 4.5 5.6 2.1 2.1 0 0 1 6.6 3.5Z" />,
  clock: (
    <>
      <circle {...STROKE} cx="12" cy="12" r="8.5" />
      <path {...STROKE} d="M12 7.5V12l3 2" />
    </>
  ),
};

export default function Icon({ name, className = 'icon' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}

// Filled map pin used in the search bar, as on Mylai Pantry
export function PinFill({ className = 'pin-ic' }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" focusable="false">
      <path d="M10 1.5a6.5 6.5 0 0 0-6.5 6.5c0 4.9 6.5 10.5 6.5 10.5S16.5 12.9 16.5 8A6.5 6.5 0 0 0 10 1.5Zm0 9a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}
