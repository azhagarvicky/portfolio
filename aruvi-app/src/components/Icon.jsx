const STROKE = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };

const PATHS = {
  whatsapp: (
    <path fill="currentColor" fillRule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 0 1 12 3.8ZM8.7 7.3c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6 0 1.6 1.2 3.1 1.3 3.3.2.2 2.3 3.6 5.6 4.9 2.8 1.1 3.3.9 3.9.8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4l-2-.9c-.3-.1-.5-.2-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6Z" />
  ),
  arrowRight: <path {...STROKE} strokeWidth={1.8} d="M5 12h14M13 6l6 6-6 6" />,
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
  cone: (
    <>
      <path {...STROKE} strokeWidth={1.6} d="M7 11a5 5 0 0 1 10 0" />
      <path {...STROKE} strokeWidth={1.6} d="M6.5 11h11L12 21.5Z" />
    </>
  ),
  milk: (
    <>
      <path {...STROKE} strokeWidth={1.6} d="M9 2.8h6M9.5 2.8v3L7.5 9v11.2h9V9l-2-3.2v-3" />
      <path {...STROKE} strokeWidth={1.6} d="M7.5 13h9" />
    </>
  ),
  needle: (
    <>
      <path {...STROKE} strokeWidth={1.6} d="M19.5 4.5 6 18M17.6 3.8a1.6 1.6 0 1 1 2.6 2" />
      <path {...STROKE} strokeWidth={1.4} d="M6 18c-2.5 1.2-3 2.3-1.6 2.6 2 .4 5.6-1.6 8.6-1.2 2.2.3 3.4 1.2 6 .6" />
    </>
  ),
};

export default function Icon({ name, className = 'size-[18px]' }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}

export function Ornament({ className = '' }) {
  return (
    <svg viewBox="0 0 120 20" className={className} aria-hidden="true" focusable="false">
      <path d="M2 10h40M78 10h40" stroke="currentColor" strokeWidth="1" />
      <path d="M60 2c3 4 7 6 12 8-5 2-9 4-12 8-3-4-7-6-12-8 5-2 9-4 12-8Z" fill="currentColor" />
      <circle cx="45" cy="10" r="1.6" fill="currentColor" />
      <circle cx="75" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}
