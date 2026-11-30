import { shop } from '../content.js';
import Icon, { PinFill } from './Icon.jsx';

export default function TopBar({ query, onQuery, onSearch, count, onOpenList }) {
  return (
    <header className="top">
      <div className="wrap top__row">
        <a className="logo" href="#main" aria-label="Aruvi Ice Cream & Aari Works, back to top">
          <span className="logo__mark" lang="ta" aria-hidden="true">அ</span>
          <span className="logo__word"><b>aruvi</b><small>ice cream &amp; aari works</small></span>
        </a>

        <form className="searchbar" role="search" onSubmit={(e) => { e.preventDefault(); onSearch(); }}>
          <a className="searchbar__loc" href="#visit" aria-label={`Shop location: ${shop.locality || shop.region}. Go to visit details`}>
            <PinFill />
            <span>{shop.locality || shop.region}</span>
            <svg className="caret" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5h10L6 7z" /></svg>
          </a>
          <span className="searchbar__div" aria-hidden="true" />
          <label className="searchbar__q">
            <Icon name="search" />
            <span className="sr">Search ice creams and dairy</span>
            <input
              type="search"
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search for ice cream, milk or paneer"
              autoComplete="off"
              enterKeyHint="search"
            />
          </label>
        </form>

        <nav className="top__links" aria-label="Main">
          <a href="#how">How it works</a>
          <button className={`cartlink${count ? ' has' : ''}`} type="button" onClick={onOpenList} aria-label={`Your list, ${count} item${count === 1 ? '' : 's'}`}>
            Your list <b className="cartlink__n">{count}</b>
          </button>
        </nav>
      </div>
    </header>
  );
}
