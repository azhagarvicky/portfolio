import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { contact } from '../lib/contact.js';
import { buttonClass } from './ui.jsx';

const NOTICE_COPY = {
  whatsapp: {
    title: 'WhatsApp enquiries are almost ready',
    text: "The shop's WhatsApp number hasn't been added yet. Once it is, this button opens a chat with this message ready to send:",
  },
  phone: { title: 'Phone number coming soon', text: "The shop's phone number hasn't been added yet." },
  directions: { title: 'Directions coming soon', text: "The shop's address and map location haven't been added yet." },
};

const NoticeContext = createContext(() => {});

export function NoticeProvider({ children }) {
  const dialog = useRef(null);
  const [notice, setNotice] = useState({ kind: 'whatsapp', quote: '' });

  const openNotice = useCallback((kind, quote = '') => {
    setNotice({ kind, quote });
    dialog.current?.showModal();
  }, []);

  const copy = NOTICE_COPY[notice.kind];
  return (
    <NoticeContext.Provider value={openNotice}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="notice-title"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(460px,calc(100vw-32px))] rounded-[14px] bg-card p-0 text-body shadow-lift open:animate-dialog-in backdrop:bg-ink/45 backdrop:backdrop-blur-sm"
      >
        <form method="dialog" className="grid gap-3.5 p-8">
          <h2 id="notice-title" className="text-3xl">{copy.title}</h2>
          <p>{copy.text}</p>
          {notice.quote && (
            <blockquote className="m-0 rounded-r-lg border-l-2 border-gold bg-sand px-4 py-3.5 text-[15px] text-ink">{notice.quote}</blockquote>
          )}
          <button className={buttonClass({ className: 'mt-1.5 justify-self-start' })} value="close">Okay</button>
        </form>
      </dialog>
    </NoticeContext.Provider>
  );
}

// A link that WhatsApps, calls or opens directions when the detail exists in the
// database, and otherwise opens a short "coming soon" note.
export default function ContactAction({ kind, message = '', className = '', children, ...props }) {
  const openNotice = useContext(NoticeContext);
  const href =
    kind === 'whatsapp' ? contact.whatsappHref(message)
    : kind === 'phone' ? contact.phoneHref
    : contact.directionsHref;

  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener' } : {})} {...props}>
        {children}
      </a>
    );
  }
  return (
    <a
      href="#visit"
      role="button"
      aria-haspopup="dialog"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        openNotice(kind, kind === 'whatsapp' ? message : '');
      }}
      {...props}
    >
      {children}
    </a>
  );
}
