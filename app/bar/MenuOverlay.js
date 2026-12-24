'use client';
import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import MenuBook, { Cover } from './MenuBook';
import s from './menuBook.module.css';

// Any button on the page can open the full-page menu by sending this event.
const OPEN_EVENT = 'paakuyi:open-menu';
const openMenu = () => window.dispatchEvent(new Event(OPEN_EVENT));

/* Gold pill button, e.g. "Explore Menu" in the hero and "View Menu" in the menu section */
export function OpenMenuButton({ children, className = '' }) {
  return (
    <button type="button" onClick={openMenu}
      className={`group inline-flex items-center gap-2 rounded-full bg-linear-to-b from-[#f3d27a] to-[#c9a24a] px-6 py-3 text-sm font-semibold text-night shadow-[0_8px_24px_-8px_rgba(253,203,69,0.6)] transition hover:brightness-110 ${className}`}>
      {children}
      <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
    </button>
  );
}

/* The closed book standing on the table in the "Our Menu" section: click it to open the menu */
export function MenuTeaserBook() {
  return (
    <div className="relative mx-auto h-[26rem] w-[18.5rem] [perspective:1400px] sm:h-[30rem] sm:w-[21rem]">
      <div className="relative size-full transition duration-700 [transform:rotateY(-14deg)] hover:[transform:rotateY(-4deg)]" style={{ transformStyle: 'preserve-3d' }}>
        {/* Page block and spine give the book its thickness */}
        <span aria-hidden className="absolute inset-y-2 -right-2.5 w-4 rounded-r-md bg-[repeating-linear-gradient(0deg,#e9dcc0_0_2px,#d8c7a2_2px_3px)] shadow-inner" />
        <span aria-hidden className="absolute inset-y-0 -left-2 w-3 rounded-l-md bg-[#071b13]" />
        <Cover onOpen={openMenu} />
      </div>
      {/* Reflection on the polished table */}
      <span aria-hidden className="absolute -bottom-4 left-1/2 h-6 w-[115%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-lg" />
    </div>
  );
}

/* The menu book on its own full page, over everything else */
export default function MenuOverlay() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const show = () => setShown(true);
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (!shown) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShown(false); };
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = overflow; window.removeEventListener('keydown', onKey); };
  }, [shown]);

  if (!shown) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Paakuyi Bar menu"
      className={`fixed inset-0 z-[200] overflow-y-auto bg-mist ${s.overlayIn}`}>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-pine/10 bg-mist/90 px-5 py-3 backdrop-blur sm:px-8">
        <p className="font-display text-2xl text-pine">
          Paakuyi <span className="text-gold-dark">Bar</span>
          <span className="ml-3 hidden text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-pine/50 sm:inline">Menu book</span>
        </p>
        <button type="button" onClick={() => setShown(false)} aria-label="Close the menu"
          className="grid size-11 place-items-center rounded-full border border-pine/20 text-pine transition hover:bg-pine hover:text-gold">
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <div className="px-4 py-8 sm:px-8">
        <MenuBook autoOpen />
      </div>
    </div>
  );
}
