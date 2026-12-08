import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { contact } from '../lib/contact.js';

const NOTICE_COPY = {
  whatsapp: {
    title: 'WhatsApp is almost ready',
    text: "The shop's WhatsApp number hasn't been added yet. Once it is, this button opens a chat with this message ready to send:",
  },
  phone: { title: 'Phone number coming soon', text: "The shop's phone number hasn't been added yet." },
  directions: { title: 'Directions coming soon', text: "The shop's address and map location haven't been added yet." },
};

const NoticeContext = createContext(() => {});
export const useNotice = () => useContext(NoticeContext);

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
      <dialog ref={dialog} className="notice" aria-labelledby="notice-title" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <form method="dialog">
          <h2 id="notice-title">{copy.title}</h2>
          <p>{copy.text}</p>
          {notice.quote && <blockquote>{notice.quote}</blockquote>}
          <button className="btn btn--red" value="close">Okay</button>
        </form>
      </dialog>
    </NoticeContext.Provider>
  );
}

// WhatsApps, calls or opens directions when the shop's detail is in the database.
// Until then it is marked "soon" and opens a short note instead of linking anywhere wrong.
export default function ContactAction({ kind, message = '', className = '', children, ...props }) {
  const openNotice = useNotice();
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
      className={`${className} is-pending`}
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
