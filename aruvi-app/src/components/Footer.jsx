import { brands, shop } from '../content.js';
import ContactAction from './ContactAction.jsx';
import { PinFill } from './Icon.jsx';

export default function Footer({ onPickBrand, onOpenList, onOpenPhoto }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <a className="foot__logo" href="#main" aria-label="Aruvi Ice Cream & Aari Works, back to top">
          <b>aruvi</b><small>ice cream &amp; aari works</small>
        </a>
        <div className="foot__cols">
          <nav aria-label="Footer: shop">
            <h3>Shop</h3>
            <ul>
              {brands.map((b) => (
                <li key={b.slug}><button type="button" className="foot__link" onClick={() => onPickBrand(b.slug)}>{b.name}</button></li>
              ))}
              <li><a href="#shop">All products</a></li>
            </ul>
          </nav>
          <nav aria-label="Footer: your list">
            <h3>Your list</h3>
            <ul>
              <li><a href="#how">How it works</a></li>
              <li><button type="button" className="foot__link" onClick={onOpenList}>Open your list</button></li>
              <li><a href="#faq">FAQs</a></li>
              <li><a href="#visit">Visit the shop</a></li>
            </ul>
          </nav>
          <nav aria-label="Footer: more">
            <h3>Learn more</h3>
            <ul>
              <li><a href="#aari">Aari embroidery</a></li>
              <li><a href="#aari">Saree pre-pleating</a></li>
              <li><button type="button" className="foot__link" onClick={(e) => onOpenPhoto(0, e.currentTarget)}>Photos</button></li>
              <li><a href="../">Made by Azhagar</a></li>
            </ul>
          </nav>
          <div className="foot__order">
            <h3>Ask in a tap</h3>
            <ContactAction kind="whatsapp" message={shop.default_wa_message} className="badge badge--wa">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.5-.2Z" /></svg>
              <span><small>Ask on</small>WhatsApp</span>
            </ContactAction>
            <a className="badge badge--pin" href="#visit">
              <PinFill className="" />
              <span><small>Visit the shop in</small>{shop.locality || shop.region}</span>
            </a>
          </div>
        </div>
        <p className="foot__legal">
          Arun Icecreams, Arokya and Hatsun are brands of Hatsun Agro Product Ltd. Aruvi is an independent neighbourhood shop that sells their products; this is not an official brand website.
          Pictures marked “Representative image” show the kind of product, not the exact pack. Nothing is sold or charged on this website: your list is sent to the shop on WhatsApp.
          <br />© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {shop.name}, {shop.address || shop.region}. Website by Azhagar.
        </p>
      </div>
    </footer>
  );
}
