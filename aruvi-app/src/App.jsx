import { useCallback, useEffect, useMemo, useState } from 'react';
import { Brands, Filters, Picks, Products } from './components/Catalogue.jsx';
import { NoticeProvider } from './components/ContactAction.jsx';
import { StructuredData, useToast } from './components/Extras.jsx';
import Footer from './components/Footer.jsx';
import { ListDrawer, OrderBar } from './components/ListUI.jsx';
import { Lightbox, ProductSheet } from './components/Overlays.jsx';
import { Aari, Faq, HowItWorks, Usp, Visit } from './components/Sections.jsx';
import ShopHead from './components/ShopHead.jsx';
import TopBar from './components/TopBar.jsx';
import { products, shop } from './content.js';
import { matches, productById } from './lib/catalog.js';
import { useList } from './lib/list.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Headings and cards rise in once as they scroll into view (instantly with reduced motion)
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.reveal')];
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('all');
  const [brand, setBrand] = useState('all');
  const [sheet, setSheet] = useState(null); // { id, opener }
  const [photo, setPhoto] = useState(null); // { index, opener }
  const [listOpen, setListOpen] = useState(false);
  const [toast, showToast] = useToast();
  const list = useList();
  useReveal();

  const items = useMemo(
    () => products.filter((p) => (group === 'all' || p.group === group) && (brand === 'all' || p.brandSlug === brand) && matches(p, query)),
    [group, brand, query],
  );

  const toShop = () => document.getElementById('shop')?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
  const pickGroup = (g) => { setGroup(g); toShop(); };
  const pickBrand = (b) => { setBrand(b); setGroup('all'); setQuery(''); toShop(); };
  const showAll = () => { setQuery(''); setGroup('all'); setBrand('all'); };
  const openProduct = useCallback((id, opener) => setSheet({ id, opener }), []);
  const openPhoto = useCallback((index, opener) => setPhoto({ index, opener }), []);

  const { qty, setQty: rawSetQty } = list;
  const setQty = useCallback((id, q) => {
    if (!qty(id) && q > 0) showToast(`Added ${productById.get(id).name} to your list`);
    rawSetQty(id, q);
  }, [qty, rawSetQty, showToast]);
  const listApi = { ...list, setQty };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: shop.name, text: 'Arun Icecreams, Arokya milk and Hatsun dairy at Aruvi', url });
        return;
      }
      await navigator.clipboard.writeText(url);
      showToast('Link copied');
    } catch (e) {
      if (e?.name !== 'AbortError') showToast('Couldn’t share. Copy the address from your browser.');
    }
  };

  return (
    <NoticeProvider>
      <a className="skip" href="#shop">Skip to the products</a>
      <TopBar query={query} onQuery={setQuery} onSearch={toShop} count={list.count} onOpenList={() => setListOpen(true)} />
      <main id="main">
        <ShopHead onOpenPhoto={openPhoto} onShare={share} />
        <Filters group={group} brand={brand} onGroup={pickGroup} onBrand={(b) => { setBrand(b); toShop(); }} />
        <Picks onOpenProduct={openProduct} />
        <Brands onPickBrand={pickBrand} />
        <Products items={items} query={query} group={group} brand={brand} qty={qty} onSet={setQty} onOpenProduct={openProduct} onClear={showAll} />
        <HowItWorks />
        <Visit onOpenPhoto={openPhoto} />
        <Aari />
        <Faq />
        <Usp />
      </main>
      <Footer onPickBrand={pickBrand} onOpenList={() => setListOpen(true)} onOpenPhoto={openPhoto} />
      <OrderBar list={listApi} onContinue={() => setListOpen(true)} />
      <ListDrawer open={listOpen} onClose={() => setListOpen(false)} list={listApi} />
      <ProductSheet open={sheet} onClose={() => setSheet(null)} onOpenProduct={openProduct} list={listApi} />
      <Lightbox open={photo} onClose={() => setPhoto(null)} />
      {toast}
      <StructuredData />
    </NoticeProvider>
  );
}
