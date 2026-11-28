import { useCallback, useEffect, useState } from 'react';
import Aari from './components/Aari.jsx';
import { NoticeProvider } from './components/ContactAction.jsx';
import Counter from './components/Counter.jsx';
import { StickyCta, StructuredData } from './components/Extras.jsx';
import Footer from './components/Footer.jsx';
import Gallery, { Lightbox } from './components/Gallery.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Intents from './components/Intents.jsx';
import Shop from './components/Shop.jsx';
import Visit from './components/Visit.jsx';

// Sections fade up once as they scroll into view (instantly with reduced motion)
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll('.reveal')];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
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
  const [group, setGroup] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const openImage = useCallback((id, opener) => setLightbox({ id, opener }), []);
  useReveal();

  return (
    <NoticeProvider>
      <a href="#main" className="absolute -top-16 left-3 z-[100] rounded-full bg-wine px-4 py-2.5 text-paper no-underline focus:top-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero onFilter={setGroup} />
        <Intents onFilter={setGroup} />
        <Counter group={group} onGroupChange={setGroup} />
        <Shop onOpenImage={openImage} />
        <Aari />
        <Gallery onOpenImage={openImage} />
        <Visit />
      </main>
      <Footer />
      <StickyCta />
      <Lightbox open={lightbox} onClose={() => setLightbox(null)} />
      <StructuredData />
    </NoticeProvider>
  );
}
