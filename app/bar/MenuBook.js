'use client';
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { BookOpen, ChefHat, Pointer, Soup, UtensilsCrossed, X } from 'lucide-react';
import DrinkArt from './DrinkArt';
import { barMenu, rupees } from '@/lib/bardata';
import { contact } from '@/lib/data';
import s from './menuBook.module.css';

// The book works for any menu (the bar's, the restaurant's...): every part reads the menu it shows from here.
// See lib/bardata.js for the fields a menu has.
const MenuCtx = createContext(barMenu);
const useMenu = () => useContext(MenuCtx);

// A menu can name a line icon (menu.icon) to use instead of the drink drawings.
const lineIcons = { utensils: UtensilsCrossed, chef: ChefHat, soup: Soup };
function Art({ kind, className = '' }) {
  const Icon = lineIcons[useMenu().icon];
  if (Icon) return <Icon className={className} strokeWidth={1.2} aria-hidden />;
  return <DrinkArt kind={kind} className={className} />;
}
// A photo with its own background (cat.photo) fills its frame; a cut-out picture stands on the page.
const pictureClass = (photo) => photo
  ? 'rounded-xl object-cover shadow-[0_18px_30px_-12px_rgba(11,42,29,0.45)]'
  : 'object-contain object-bottom drop-shadow-[0_18px_22px_rgba(11,42,29,0.25)]';

// How much fits on one page, in rem, and an estimate of each row's height.
// Each category gets a spread: its picture fills the left page and its items fill the right page.
// Drinks that share a picture (all the coffees, all the whiskeys...) go on one page together.
// A long group uses a tighter layout, and the list shrinks a little if it still needs to (see ItemsList).
const PAGE_REM = 35;
const FIT_REM = 48; // the most a page may hold before the group continues on the next spread
const HEADING_REM = 3.1;
const DENSE_HEADING_REM = 3;
const lines = (text, perLine) => Math.max(1, Math.ceil(text.length / perLine));
const nameLines = (item, cat) => lines(item.name, priceColumns(cat).length > 1 ? 24 : 32 - (item.prices ? item.prices.length * 6 : 0));
const rowRem = (item, cat) => 0.6 + nameLines(item, cat) * 1.35 + (item.desc ? Math.min(3, lines(item.desc, 62)) * 1.05 : 0);
const denseRowRem = (item, cat) => 0.24 + nameLines(item, cat) * 1.35 + (item.desc ? Math.min(2, lines(item.desc, 62)) * 1.05 : 0);

// Title for a picture page that shows several categories
function groupTitle(chapter, image, cat) {
  if (cat?.group) return cat.group;
  const name = image?.split('/').pop().replace('.webp', '');
  const titles = { coffee: 'Coffee', whiskey: 'Whiskey', spirits: 'Spirits', wine: 'Wines', tea: 'Tea', beer: 'Beers', shake: 'Shakes', quenchers: 'Quenchers' };
  if (name === 'mocktail') return chapter.title === 'Cocktails' ? 'Cocktails' : 'Mocktails & Ice Tea';
  return titles[name] ?? chapter.title;
}
const OPEN_MS = 1100;

function pagePicture(blocks) {
  // Every page holds one category; show that category's photo.
  const pageCat = blocks.find((b) => b.cat)?.cat;
  if (pageCat?.image) return { image: pageCat.image, label: pageCat.title, photo: pageCat.photo };
  const items = blocks.filter((b) => b.type === 'item');
  const withPhoto = items.find((b) => b.item.image);
  if (withPhoto) return { image: withPhoto.item.image, label: withPhoto.item.name };
  const counts = {};
  items.forEach((b) => { const k = b.item.kind ?? b.cat.kind; counts[k] = (counts[k] ?? 0) + 1; });
  const kind = Object.keys(counts).sort((x, y) => counts[y] - counts[x])[0];
  const cat = items.find((b) => (b.item.kind ?? b.cat.kind) === kind)?.cat;
  return { kind, label: cat?.title };
}

function priceColumns(cat) {
  const shot = cat.items.some((i) => i.shot != null);
  const bottle = cat.items.some((i) => i.bottle != null);
  if (shot || bottle) return [shot && ['shot', '30 ml'], bottle && ['bottle', 'Bottle']].filter(Boolean);
  // No price column at all when the category has no prices yet
  return cat.items.some((i) => i.price != null || i.prices) ? [['price', null]] : [];
}

function paginate(menu) {
  // Like a real book: the inside of the cover on the left, the title page on the right,
  // then one spread per category: the picture on the left page, the items on the right page.
  const pages = [{ type: 'inside' }, { type: 'intro' }];
  const chapterStart = [];
  menu.chapters.forEach((chapter, ci) => {
    const itemPages = [];
    let page;
    let groupKey;
    const newPage = () => { page = { type: 'items', chapter: chapter.title, blocks: [], used: 0, normal: 0 }; itemPages.push(page); };
    chapter.categories.forEach((cat) => {
      // A new page only when the picture changes: every coffee category shares one page, and so on.
      const key = cat.image ?? cat.title;
      if (!page || (key !== groupKey && !cat.samePage)) newPage();
      groupKey = key;
      let headed = false;
      cat.items.forEach((item, ii) => {
        if (page.used + denseRowRem(item, cat) + (headed ? 0 : DENSE_HEADING_REM) > FIT_REM + 1e-6) { newPage(); headed = false; }
        if (!headed) {
          page.blocks.push({ type: 'heading', cat, cont: ii > 0 });
          page.used += DENSE_HEADING_REM; page.normal += HEADING_REM; headed = true;
        }
        page.blocks.push({ type: 'item', item, cat });
        page.used += denseRowRem(item, cat); page.normal += rowRem(item, cat);
      });
    });
    itemPages.forEach((ip) => { ip.dense = ip.normal > PAGE_REM; });
    chapterStart[ci] = pages.length;
    itemPages.forEach((ip) => {
      ip.picture = pagePicture(ip.blocks);
      const heads = ip.blocks.filter((b) => b.type === 'heading');
      pages.push({
        type: 'picture', chapter: chapter.title, picture: ip.picture,
        title: heads.length === 1 ? heads[0].cat.title : groupTitle(chapter, heads[0]?.cat.image, heads[0]?.cat),
        tagline: heads.length === 1 ? heads[0].cat.tagline : null,
        names: heads.length > 1 ? heads.map((h) => h.cat.title) : null,
        cont: heads[0]?.cont,
      });
      pages.push(ip);
    });
  });
  // The book closes on its back cover, which must be a right-hand page (odd number):
  // a blank page goes before the last page when needed so the two finish the book as one spread.
  if (pages.length % 2 === 1) pages.push({ type: 'back' });
  pages.push({ type: 'end' }, { type: 'backcover' });
  pages.forEach((p, i) => { p.no = i; });

  // Phones show one page at a time: no inside cover, no separate picture pages (the picture goes under the list).
  const mobilePages = pages.filter((p) => !['inside', 'picture', 'back'].includes(p.type));
  const mobileStart = chapterStart.map((i) => mobilePages.indexOf(pages[i + 1]));
  return { pages, chapterStart, mobilePages, mobileStart };
}

/* ---------- Decorative SVGs: Flourish, Brass Corner, Topographic Lines ---------- */
function Flourish({ className = '' }) {
  return (
    <svg viewBox="0 0 120 12" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden className={className}>
      <path d="M2 6h42M76 6h42" />
      <path d="M60 1.2l4.8 4.8-4.8 4.8L55.2 6Z" fill="currentColor" />
      <circle cx="48" cy="6" r="1.3" fill="currentColor" />
      <circle cx="72" cy="6" r="1.3" fill="currentColor" />
    </svg>
  );
}

function BrassCorner({ className = '' }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden className={`pointer-events-none absolute size-10 text-gold/80 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 42V6a4 4 0 0 1 4-4h36" />
      <path d="M7 38V9a2 2 0 0 1 2-2h29" strokeOpacity="0.45" strokeWidth="0.9" />
      <circle cx="11" cy="11" r="1.8" fill="currentColor" />
      <path d="M16 11h10M11 16v10" strokeOpacity="0.55" strokeWidth="1" />
    </svg>
  );
}

function TopoPattern({ className = 'opacity-[0.12] text-gold' }) {
  return (
    <svg aria-hidden viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}>
      <g fill="none" stroke="currentColor" strokeWidth="0.9">
        <path d="M-40 90 C 60 40, 140 130, 260 70 S 420 110, 460 60" />
        <path d="M-40 120 C 70 65, 150 155, 270 95 S 420 140, 460 88" />
        <path d="M-40 152 C 80 95, 160 185, 280 122 S 420 172, 460 118" />
        <path d="M-40 430 C 90 360, 180 480, 310 410 S 430 460, 470 405" />
        <path d="M-40 465 C 100 395, 190 510, 320 440 S 430 495, 470 438" />
        <path d="M-40 500 C 110 430, 200 545, 330 472 S 430 530, 470 470" />
        <ellipse cx="320" cy="195" rx="75" ry="42" transform="rotate(-14 320 195)" />
        <ellipse cx="320" cy="195" rx="50" ry="26" transform="rotate(-14 320 195)" />
        <ellipse cx="320" cy="195" rx="24" ry="12" transform="rotate(-14 320 195)" />
        <ellipse cx="90" cy="325" rx="68" ry="38" transform="rotate(18 90 325)" />
        <ellipse cx="90" cy="325" rx="40" ry="21" transform="rotate(18 90 325)" />
      </g>
    </svg>
  );
}

/* ---------- The list on a page: shrinks a little if it is taller than the page ---------- */
function FitList({ fixed, children }) {
  const box = useRef(null);
  const list = useRef(null);
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    if (!fixed || !box.current || !list.current) return;
    // offsetHeight ignores the transform: need * scale is how tall the list looks.
    const fit = () => {
      const room = box.current.clientHeight;
      const need = list.current.offsetHeight;
      if (!room || !need) return;
      // Only ever shrink, so it can't bounce between two sizes.
      setScale((cur) => (need * cur > room + 1 ? Math.max(0.68, Math.min(cur - 0.01, room / need)) : cur));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current);
    ro.observe(list.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [fixed]);
  if (!fixed) return <ul className="relative mt-1 flex flex-col">{children}</ul>;
  return (
    <div ref={box} className="relative mt-1 min-h-0 flex-1 overflow-hidden">
      <ul ref={list} className="flex flex-col"
        style={scale < 1 ? { width: `${100 / scale}%`, transform: `scale(${scale})`, transformOrigin: 'top left' } : undefined}>
        {children}
      </ul>
    </div>
  );
}

/* ---------- Veg / non-veg mark: a green or red dot in a square, as on Indian menus ---------- */
function VegMark({ veg }) {
  return (
    <span role="img" aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'}
      className={`grid size-3.5 shrink-0 place-items-center border-[1.5px] ${veg ? 'border-green-700' : 'border-red-700'}`}>
      <span className={`size-1.5 rounded-full ${veg ? 'bg-green-700' : 'bg-red-700'}`} />
    </span>
  );
}

/* ---------- One menu line ---------- */
function ItemRow({ item, cat, i, animate, dense }) {
  const cols = priceColumns(cat);
  return (
    <li style={{ '--d': `${i * 55}ms` }}
      className={`group/row ${dense ? 'py-[0.12rem]' : 'py-[0.3rem]'} ${animate ? s.itemIn : ''}`}>
      <div className="flex items-end gap-2">
        <span className="min-w-0 overflow-hidden">
          <span className={`block font-heading text-[1.02rem] leading-[1.35rem] text-pine transition-colors group-hover/row:text-gold-dark ${animate ? s.nameRise : ''}`}>
            {item.name}
          </span>
        </span>
        <span aria-hidden className="mb-[0.3rem] min-w-4 flex-1 border-b border-dotted border-pine/30" />
        {cols.map(([key]) => (key === 'price' && item.prices ? (
          // Several prices (Half / Full, Veg / Egg / Chicken...), in the order the name lists them
          <span key={key} className="shrink-0 whitespace-nowrap text-right font-display text-lg font-semibold leading-[1.35rem] text-gold-dark tabular-nums">
            {item.prices.map(rupees).join(' / ')}
          </span>
        ) : (
          <span key={key} className="w-[4rem] shrink-0 text-right font-display text-lg font-semibold leading-[1.35rem] text-gold-dark tabular-nums">
            {item[key] != null ? rupees(item[key]) : <span className="text-pine/25">—</span>}
          </span>
        )))}
      </div>
      {item.desc && <p className={`${dense ? 'line-clamp-2' : 'line-clamp-3'} pr-2 text-[0.72rem] italic leading-[1.05rem] text-pine/60`}>{item.desc}</p>}
    </li>
  );
}

/* ---------- Page illustration / photo ---------- */
function PagePicture({ picture, animate }) {
  // Phones only: the category picture under the list.
  return (
    <div className={`relative mt-4 h-64 w-full ${animate ? s.pictureIn : ''}`}>
      {picture.image ? (
        <Image src={picture.image} alt={picture.label} fill sizes="(min-width: 1024px) 420px, 90vw"
          className={pictureClass(picture.photo)} />
      ) : (
        <Art kind={picture.kind} className="mx-auto h-full text-gold-dark" />
      )}
    </div>
  );
}

/* ---------- One page of the book ---------- */
function Page({ page, number, side, animate, onJump, chapterStart, fixed = true }) {
  const menu = useMenu();
  const gutter = side === 'left'
    ? 'after:absolute after:inset-y-0 after:right-0 after:w-12 after:bg-linear-to-l after:from-black/18 after:via-black/5 after:to-transparent rounded-l-xl'
    : 'after:absolute after:inset-y-0 after:left-0 after:w-12 after:bg-linear-to-r after:from-black/18 after:via-black/5 after:to-transparent rounded-r-xl';

  const frame = `${s.paper} relative overflow-hidden text-pine after:pointer-events-none ${fixed ? 'h-full' : 'min-h-[34rem] rounded-xl'} ${fixed ? gutter : ''}`;

  // Subtle double hairline folio border inside every page
  const pageBorder = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-3 rounded-lg border border-gold-dark/25" />
      <span aria-hidden className="pointer-events-none absolute inset-[15px] rounded-md border border-pine/8" />
    </>
  );

  // Inside of the front cover: green endpaper
  if (page.type === 'inside') {
    return (
      <div className={`relative h-full overflow-hidden rounded-l-xl bg-[radial-gradient(circle_at_60%_35%,#1a5039,#0d2e20_60%,#081d14)] text-gold ${fixed ? '' : 'min-h-[34rem]'}`}>
        <TopoPattern />
        <span aria-hidden className="absolute inset-y-0 right-0 w-12 bg-linear-to-l from-black/45 to-transparent" />
        <span aria-hidden className="absolute inset-5 rounded-lg border border-gold/25" />
        <div className="relative flex h-full flex-col items-center justify-center px-10 text-center">
          <Art kind="whisky" className="size-14 text-gold/80" />
          <p className="mt-5 font-script text-4xl text-gold/90">Welcome</p>
          <Flourish className="mt-3 w-32 text-gold/50" />
          <p className="mt-4 max-w-[15rem] font-display text-lg italic leading-snug text-[#f6ecd6]/75">
            {menu.welcome}
          </p>
          <p className="mt-6 text-[0.55rem] uppercase tracking-[0.4em] text-gold/55">The Uttrayan · Chakrata</p>
        </div>
      </div>
    );
  }

  // Outside of the back cover: soft blush card, like the printed menu's cover, with the original logo
  if (page.type === 'backcover') {
    return (
      <div className={`relative h-full overflow-hidden rounded-r-xl bg-[radial-gradient(circle_at_50%_30%,#fff7f6,#fdecec_70%,#f6dede_100%)] text-[#3a2a2a] ${fixed ? '' : 'min-h-[34rem] rounded-xl'}`}>
        <TopoPattern className="opacity-[0.1] text-[#d6336c]" />
        <span aria-hidden className="absolute inset-y-0 left-0 w-10 bg-linear-to-r from-black/15 to-transparent" />
        <span aria-hidden className="absolute inset-4 rounded-lg border border-[#d6336c]/35" />
        <div className="relative flex h-full flex-col items-center justify-center px-14 text-center">
          <Image src="/images/logo-original.png" alt="The Uttrayan, Luxury Meets Tranquility" width={398} height={356} className="h-auto w-44" />
          <Flourish className="mt-6 w-40 text-[#d6336c]/60" />
          <p className="mt-5 text-[0.62rem] font-semibold uppercase tracking-[0.42em] text-[#c2255c]">{menu.backCover.title}</p>
          <p className="mt-4 max-w-sm font-display text-lg italic leading-relaxed text-[#3a2a2a]/85">{menu.backCover.text}</p>
          <Flourish className="mt-6 w-28 text-[#d6336c]/45" />
          <p className="mt-5 max-w-xs text-[0.62rem] uppercase leading-5 tracking-[0.22em] text-[#3a2a2a]/65">{contact.address}</p>
          <p className="mt-2 text-[0.68rem] font-semibold tracking-[0.2em] text-[#c2255c]">{contact.phone}</p>
        </div>
      </div>
    );
  }

  if (page.type === 'intro') {
    return (
      <div className={`${frame} flex flex-col items-center px-10 py-9 text-center`}>
        {pageBorder}
        <p className="relative text-[0.6rem] font-semibold uppercase tracking-[0.42em] text-gold-dark">
          The Uttrayan · Chakrata
        </p>

        <span className="relative mt-4 grid size-20 place-items-center rounded-full border border-gold-dark/45 bg-pine/[0.03] text-gold-dark">
          <span aria-hidden className="absolute inset-1.5 rounded-full border border-dashed border-gold-dark/30" />
          <Art kind="cocktail" className="size-11" />
        </span>

        <h3 className="relative mt-4 font-display text-5xl font-medium leading-none tracking-tight text-pine">
          {menu.name}
        </h3>
        <p className="relative mt-2 font-script text-3xl text-gold-dark">{menu.tagline}</p>
        <Flourish className="relative mt-4 w-40 text-gold-dark/65" />

        <div className="relative mt-3 space-y-0.5">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.26em] text-pine/85">{menu.hours}</p>
          <p className="text-[0.65rem] uppercase tracking-[0.22em] text-pine/55">{menu.note}</p>
        </div>

        <p className="relative mt-7 flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.38em] text-gold-dark">
          <span aria-hidden className="h-px w-6 bg-gold-dark/40" />
          Index
          <span aria-hidden className="h-px w-6 bg-gold-dark/40" />
        </p>

        <ol className="relative mt-3.5 w-full max-w-xs space-y-2 text-left">
          {menu.chapters.map((ch, ci) => (
            <li key={ch.title}>
              <button
                type="button"
                onClick={onJump ? (e) => { e.stopPropagation(); onJump(ci); } : undefined}
                tabIndex={onJump ? 0 : -1}
                className="group flex w-full items-center gap-2.5 text-pine transition hover:text-gold-dark"
              >
                <span className="grid size-5 shrink-0 place-items-center rounded-full border border-gold-dark/35 font-display text-[0.7rem] text-gold-dark transition group-hover:bg-pine group-hover:text-gold">
                  {ci + 1}
                </span>
                <span className="font-heading text-sm tracking-wide">{ch.title}</span>
                <span aria-hidden className="mt-1 flex-1 border-b border-dotted border-pine/25" />
                <span className="font-display text-base font-medium tabular-nums text-gold-dark">{chapterStart[ci]}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (page.type === 'end' || page.type === 'back') {
    return (
      <div className={`${frame} flex flex-col items-center justify-center px-10 py-10 text-center`}>
        {pageBorder}
        {page.type === 'end' ? (
          <div className="relative flex flex-col items-center">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.42em] text-pine/50">The Uttrayan · {menu.name}</p>
            <p className="mt-3 font-script text-6xl text-gold-dark">{menu.farewell.word}</p>
            <p className="mt-4 max-w-xs text-base leading-7 text-pine/75">{menu.farewell.text}</p>
            <Flourish className="mt-6 w-40 text-gold-dark/60" />
            <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-pine/80">{menu.hours}</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-pine/55">{menu.note}</p>
            {menu.farewell.sign && <p className="mt-8 font-display text-lg italic text-pine/55">{menu.farewell.sign}</p>}
          </div>
        ) : (
          <div className="relative flex flex-col items-center">
            <span className="grid size-28 place-items-center rounded-full border border-gold-dark/35 bg-pine/[0.02] text-gold-dark/75">
              <span aria-hidden className="absolute size-24 rounded-full border border-dashed border-gold-dark/25" />
              <Art kind="whisky" className="size-14" />
            </span>
            <p className="mt-6 font-display text-2xl tracking-wide text-pine">The Uttrayan</p>
            <Flourish className="mt-2 w-28 text-gold-dark/50" />
            <p className="mt-2 text-[0.62rem] uppercase tracking-[0.38em] text-pine/55">Chakrata · 2,118 m</p>
          </div>
        )}
      </div>
    );
  }

  const folio = (
    <div className={`relative mt-2 flex items-center gap-3 text-pine/45 ${side === 'left' ? 'flex-row' : 'flex-row-reverse'}`}>
      <span className="font-display text-base italic tabular-nums">{String(page.no ?? number).padStart(2, '0')}</span>
      <span aria-hidden className="h-px w-8 bg-gold-dark/30" />
      <span className="text-[0.55rem] uppercase tracking-[0.3em]">{menu.name}</span>
    </div>
  );

  // Left page of a category spread: the picture fills the page
  if (page.type === 'picture') {
    return (
      <div className={`${frame} flex flex-col px-7 pb-5 pt-6 sm:px-9`}>
        {pageBorder}
        <p className="relative flex items-center gap-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gold-dark">
          <span aria-hidden className="size-1.5 rotate-45 bg-gold-dark/70" />
          {page.chapter}
        </p>
        <div className={`relative mt-4 min-h-0 flex-1 ${animate ? s.pictureIn : ''}`}>
          <span aria-hidden className="absolute inset-x-10 bottom-0 h-6 rounded-[50%] bg-pine/15 blur-md" />
          {page.picture.image ? (
            <Image src={page.picture.image} alt={page.picture.label} fill sizes="(min-width: 1024px) 460px, 90vw"
              className={pictureClass(page.picture.photo)} />
          ) : (
            <Art kind={page.picture.kind} className="mx-auto h-full text-gold-dark" />
          )}
        </div>
        <div className="relative mt-5 text-center">
          <h3 className="font-display text-[2rem] font-medium leading-tight text-pine">
            {page.title}
            {page.cont && <span className="ml-2 text-lg italic text-pine/50">continued</span>}
          </h3>
          {page.tagline && <p className="mt-1 font-script text-2xl text-gold-dark">{page.tagline}</p>}
          {page.names && (
            <p className="mx-auto mt-2 max-w-sm text-[0.6rem] font-semibold uppercase leading-5 tracking-[0.24em] text-gold-dark">
              {page.names.join('  ·  ')}
            </p>
          )}
          <Flourish className="mx-auto mt-2 w-32 text-gold-dark/55" />
        </div>
        {folio}
      </div>
    );
  }

  let rowIndex = 0;
  return (
    <div className={`${frame} flex flex-col px-7 pb-5 pt-6 sm:px-9`}>
      {pageBorder}

      {/* Running header */}
      <div className="relative flex items-center justify-between gap-2 pb-1">
        <p className="flex items-center gap-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gold-dark">
          <span aria-hidden className="size-1.5 rotate-45 bg-gold-dark/70" />
          {page.chapter}
        </p>
        <span className="text-[0.55rem] uppercase tracking-[0.28em] text-pine/40">The Uttrayan</span>
      </div>

      <FitList fixed={fixed}>
        {page.blocks.map((b) => b.type === 'heading' ? (
          <li key={`h-${b.cat.title}`} className={`flex flex-col justify-end pb-1 ${!fixed ? 'pt-4' : page.dense ? 'pt-3 first:pt-1' : 'h-[3.1rem]'}`}>
            <h3 className="flex items-center gap-2 truncate font-heading text-[1.08rem] uppercase leading-tight tracking-[0.1em] text-pine">
              {b.cat.veg != null && <VegMark veg={b.cat.veg} />}
              {b.cat.title}
              {b.cont && <span className="ml-2 font-display text-sm normal-case italic tracking-normal text-pine/50">continued</span>}
            </h3>
            <span className="flex items-center justify-end gap-2">
              <span aria-hidden className="mr-1 h-px flex-1 bg-gold-dark/30" />
              {priceColumns(b.cat).map(([key, label]) => label && (
                <span key={key} className="w-[4rem] shrink-0 text-right text-[0.56rem] font-semibold uppercase leading-4 tracking-[0.2em] text-gold-dark">
                  {label}
                </span>
              ))}
            </span>
          </li>
        ) : (
          <ItemRow key={`i-${b.cat.title}-${b.item.name}`} item={b.item} cat={b.cat} i={rowIndex++} animate={animate} dense={fixed && page.dense} />
        ))}
      </FitList>

      {fixed
        ? !page.dense && <Flourish className="relative mx-auto mb-1 mt-2 w-28 shrink-0 text-gold-dark/45" />
        : <PagePicture picture={page.picture} animate={animate} />}

      {folio}
    </div>
  );
}

/* The bright "Open the Menu" button on a closed cover: gold, with rings spreading out and a tapping hand.
   Only the visible cue: the whole cover is the button. */
function OpenHint({ className = '' }) {
  return (
    <span className={`${s.hint} ${s.hintRing} flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-white bg-gold px-6 py-3 text-sm font-bold uppercase tracking-[0.12em] text-night transition-colors group-hover:bg-white ${className}`}>
      <BookOpen className="size-5" aria-hidden /> Open the Menu
      <span aria-hidden className={`${s.tap} absolute -bottom-5 -right-2 grid size-9 place-items-center rounded-full bg-night text-gold shadow-lg`}>
        <Pointer className="size-5" />
      </span>
    </span>
  );
}

/* ---------- The Uttrayan Leather & Brass Cover ---------- */
export function Cover({ onOpen, className = '' }) {
  const menu = useMenu();
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open the ${menu.name} menu`}
      className={`group absolute inset-0 overflow-hidden rounded-xl rounded-l-md bg-[radial-gradient(circle_at_35%_16%,#1f5e45,#0d2e20_62%,#071b13_100%)] text-gold shadow-[0_28px_60px_-12px_rgba(0,0,0,0.65)] ${className}`}
    >
      {menu.coverImage ? (
        // The menu's own printed cover, edge to edge
        <>
          <Image src={menu.coverImage} alt="" fill sizes="(min-width: 1024px) 500px, 90vw" className="object-cover" />
          <span aria-hidden className="absolute inset-y-0 left-0 w-9 bg-linear-to-r from-black/35 via-black/10 to-transparent" />
          <span aria-hidden className="absolute inset-0 rounded-xl rounded-l-md shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" />
          <OpenHint className="absolute bottom-9 left-1/2 -translate-x-1/2" />
        </>
      ) : (<>
      {/* Topographic contour motif */}
      <TopoPattern />

      {/* Leather spine crease & brass stitching */}
      <span aria-hidden className="absolute inset-y-0 left-0 w-9 bg-linear-to-r from-black/55 via-black/20 to-transparent" />
      <span aria-hidden className="absolute inset-y-0 left-9 w-px bg-gold/25" />
      <span aria-hidden className="absolute inset-y-6 left-[18px] border-l border-dashed border-gold/30" />

      {/* Stitched inner cover frames */}
      <span aria-hidden className="absolute inset-4 rounded-lg border border-gold/55" />
      <span aria-hidden className="absolute inset-6 rounded-md border border-dashed border-gold/30" />

      {/* Antique brass corner brackets */}
      <BrassCorner className="left-7 top-7" />
      <BrassCorner className="right-7 top-7 rotate-90" />
      <BrassCorner className="right-7 bottom-7 rotate-180" />
      <BrassCorner className="left-7 bottom-7 -rotate-90" />

      <span className="relative flex h-full flex-col items-center justify-center px-12 pb-5 text-center">
        {/* Hotel Crest Header */}
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.52em] text-gold/85">
          The Uttrayan
        </span>
        <span className="mt-1 text-[0.52rem] uppercase tracking-[0.38em] text-[#f6ecd6]/55">
          Chakrata · Uttarakhand
        </span>

        {/* Center Medallion */}
        <span className="relative mt-3 grid size-14 place-items-center sm:mt-4 sm:size-16 rounded-full border border-gold/65 bg-[#0a2419]/60 shadow-[0_0_55px_rgba(253,203,69,0.22)] transition duration-700 group-hover:scale-105 group-hover:rotate-6">
          <span aria-hidden className="absolute inset-2 rounded-full border border-dashed border-gold/35" />
          <Art kind="cocktail" className="size-8 text-gold" />
        </span>

        {/* Bar Title */}
        <span className="mt-3 font-display text-5xl font-medium leading-none tracking-tight text-[#f6ecd6] sm:mt-4 sm:text-6xl">
          {menu.cover.title}
        </span>
        <span className="mt-2.5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.7em] text-gold">
          <span aria-hidden className="h-px w-5 bg-gold/50" />
          {menu.cover.subtitle}
          <span aria-hidden className="h-px w-5 bg-gold/50" />
        </span>

        <Flourish className="mt-3 w-44 text-gold/70" />
        <span className="mt-2 font-script text-2xl leading-tight text-gold/90">{menu.tagline}</span>

        <OpenHint className="relative mt-4" />
      </span>
      </>)}
    </button>
  );
}

/* ---------- The book ---------- */
export default function MenuBook({ menu = barMenu, autoOpen = false }) {
  return <MenuCtx.Provider value={menu}><Book menu={menu} autoOpen={autoOpen} /></MenuCtx.Provider>;
}

/* A cover that knows which menu it belongs to, for use outside the book (the closed book on the page) */
export function MenuCover({ menu = barMenu, ...props }) {
  return <MenuCtx.Provider value={menu}><Cover {...props} /></MenuCtx.Provider>;
}

function Book({ menu, autoOpen }) {
  const book = useMemo(() => paginate(menu), [menu]);
  const [phase, setPhase] = useState('closed');
  const [wide, setWide] = useState(true);
  const [at, setAt] = useState(0);
  const [flip, setFlip] = useState(null);
  const [dir, setDir] = useState('next');
  const timer = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const apply = () => { setWide(mq.matches); setAt(0); setFlip(null); };
    apply();
    mq.addEventListener('change', apply);
    return () => { mq.removeEventListener('change', apply); clearTimeout(timer.current); };
  }, []);

  // Phones show one page at a time and skip the inside cover and the blank back page.
  const pages = wide ? book.pages : book.mobilePages;
  const chapterStart = book.chapterStart; // page numbers, as printed in the index
  const first = 0;
  const last = wide ? pages.length / 2 - 1 : pages.length - 1;

  const goTo = useCallback((to) => {
    if (phase !== 'open' || flip || to === at || to < first || to > last) return;
    const d = to > at ? 'next' : 'prev';
    if (wide) setFlip({ dir: d, to });
    else { setDir(d); setAt(to); }
  }, [phase, flip, at, first, last, wide]);

  const jumpToChapter = (ci) => goTo(wide ? Math.floor(chapterStart[ci] / 2) : book.mobileStart[ci]);

  const open = () => {
    if (phase !== 'closed') return;
    setAt(0); setPhase('opening');
    timer.current = setTimeout(() => setPhase('open'), OPEN_MS);
  };

  // Opened from the full-page menu: swing the cover open by itself once the page is in place.
  const openRef = useRef(open);
  openRef.current = open;
  useEffect(() => {
    if (!autoOpen) return undefined;
    const id = setTimeout(() => openRef.current(), 500);
    return () => clearTimeout(id);
  }, [autoOpen]);
  const close = () => {
    if (phase !== 'open' || flip) return;
    setAt(0);
    if (!wide) { setPhase('closed'); return; }
    setPhase('closing');
    requestAnimationFrame(() => requestAnimationFrame(() => setPhase('closed')));
  };

  useEffect(() => {
    if (phase !== 'open') return;
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea')) return;
      if (e.key === 'ArrowRight') goTo(at + 1);
      if (e.key === 'ArrowLeft') goTo(at - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, at, goTo]);

  const finishFlip = (e) => {
    if (e.target !== e.currentTarget) return;
    setAt(flip.to); setFlip(null);
  };

  const leftIdx = flip?.dir === 'prev' ? flip.to * 2 : at * 2;
  const rightIdx = flip?.dir === 'next' ? flip.to * 2 + 1 : at * 2 + 1;
  const leafFront = flip ? (flip.dir === 'next' ? at * 2 + 1 : at * 2) : null;
  const leafBack = flip ? (flip.dir === 'next' ? flip.to * 2 : flip.to * 2 + 1) : null;
  const shownPages = wide ? [leftIdx, rightIdx] : [at];
  const activeChapter = [...shownPages].reverse().map((p) => pages[p]?.chapter).find(Boolean);

  const pageProps = { chapterStart, onJump: jumpToChapter };
  const isOpen = phase === 'open';

  // Turning pages: tap the right page to go forward, the left page to go back.
  // On the first spread, tapping the inside cover closes the book.
  const onLeftPage = () => (at === 0 ? close() : goTo(at - 1));
  const onRightPage = () => goTo(at + 1);
  const onPhonePage = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    goTo(e.clientX < r.left + r.width / 3 ? at - 1 : at + 1);
  };

  const controls = isOpen && (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-pine">
      <p className="text-[0.66rem] uppercase tracking-[0.24em] text-pine/55">
        {wide ? 'Tap the right page to turn forward, the left page to go back' : 'Tap the page to turn · tap its left edge to go back'}
      </p>
      <button type="button" onClick={close}
        className="flex items-center gap-2 rounded-full border border-pine/25 bg-white/60 px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] shadow-sm transition hover:border-pine hover:bg-pine hover:text-gold">
        <X className="size-3.5" aria-hidden /> Close Book
      </button>
    </div>
  );

  // Silk bookmark tabs along the top edge
  const ribbons = (
    <ul className={`mb-5 flex flex-wrap justify-center gap-2 transition-opacity duration-500 ${isOpen ? 'opacity-100' : wide ? 'invisible opacity-0' : 'hidden'}`}>
      {menu.chapters.map((ch, ci) => {
        const active = ch.title === activeChapter;
        return (
          <li key={ch.title}>
            <button
              type="button"
              onClick={() => jumpToChapter(ci)}
              className={`rounded-t-md border-b-2 px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] transition ${
                active
                  ? 'border-gold bg-pine text-gold shadow-md'
                  : 'border-pine/20 bg-pine/[0.04] text-pine/75 hover:border-gold-dark hover:bg-pine/10 hover:text-pine'
              }`}
            >
              {ch.title}
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (!wide) {
    return (
      <div className="mx-auto max-w-md">
        {ribbons}
        <div className="relative" style={{ perspective: '1600px' }}>
          {isOpen ? (
            <div key={at} onClick={onPhonePage} className={`cursor-pointer ${dir === 'prev' ? s.turnPrev : s.turnNext}`}>
              <Page page={pages[at]} number={at} side="right" animate fixed={false} {...pageProps} />
            </div>
          ) : (
            <div className="relative h-[34rem]">
              <Cover onOpen={open} className={phase === 'opening' ? s.coverOut : ''} />
            </div>
          )}
        </div>
        {controls}
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-[62rem]" style={{ perspective: '2600px' }}>
      {ribbons}
      <div className="relative mx-auto h-[42rem] w-full transition-transform ease-[cubic-bezier(.6,.05,.25,1)]"
        style={{ transform: `translateX(${phase === 'closed' ? '-25%' : '0'})`, transitionDuration: `${OPEN_MS}ms`, transformStyle: 'preserve-3d' }}>

        {/* Page edges under the spread for physical book thickness */}
        <div aria-hidden className="absolute inset-y-2 right-[-7px] w-1/2 rounded-r-xl bg-[#e4d7bd] shadow-[5px_5px_0_#d6c6a6,8px_8px_18px_rgba(0,0,0,0.28)] transition-opacity duration-500" />
        <div aria-hidden className={`absolute inset-y-2 left-[-7px] w-1/2 rounded-l-xl bg-[#e4d7bd] shadow-[-5px_5px_0_#d6c6a6,-8px_8px_18px_rgba(0,0,0,0.28)] transition-opacity duration-500 ${isOpen || phase === 'closing' ? 'opacity-100' : 'opacity-0'}`} />

        <div className="absolute inset-0 grid grid-cols-2 grid-rows-1">
          <div onClick={isOpen ? onLeftPage : undefined} title={isOpen ? (at === 0 ? 'Close the book' : 'Previous page') : undefined}
            className={`${s.turnable} relative rounded-l-xl shadow-2xl shadow-black/40 ${isOpen ? 'cursor-pointer' : ''}`}
            style={{ visibility: isOpen || phase === 'closing' ? 'visible' : 'hidden' }}>
            <Page key={`l-${leftIdx}`} page={pages[leftIdx]} number={leftIdx} side="left" animate {...pageProps} />
            {isOpen && <span aria-hidden className={`${s.curl} ${s.curlLeft}`} />}
          </div>
          <div onClick={isOpen ? onRightPage : undefined} title={isOpen && at < last ? 'Next page' : undefined}
            className={`${s.turnable} relative rounded-r-xl shadow-2xl shadow-black/40 ${isOpen && at < last ? 'cursor-pointer' : ''}`}>
            <Page key={`r-${rightIdx}-${phase === 'closed' ? 'c' : 'o'}`} page={pages[rightIdx]} number={rightIdx} side="right" animate={phase !== 'closed'} {...pageProps} />
            {isOpen && at < last && <span aria-hidden className={`${s.curl} ${s.curlRight}`} />}
          </div>
        </div>

        {/* Turning leaf */}
        {flip && (
          <div key={`${at}-${flip.to}`} onAnimationEnd={finishFlip}
            className={`absolute top-0 z-10 h-full w-1/2 ${flip.dir === 'next' ? `right-0 ${s.leafNext}` : `left-0 ${s.leafPrev}`}`}
            style={{ transformStyle: 'preserve-3d' }}>
            <div className={s.face}>
              <Page page={pages[leafFront]} number={leafFront} side={flip.dir === 'next' ? 'right' : 'left'} {...pageProps} onJump={undefined} />
              <span aria-hidden className={`${s.shadeFront} pointer-events-none absolute inset-0 rounded-xl bg-black`} />
            </div>
            <div className={`${s.face} ${s.back}`}>
              <Page page={pages[leafBack]} number={leafBack} side={flip.dir === 'next' ? 'left' : 'right'} {...pageProps} onJump={undefined} />
              <span aria-hidden className={`${s.shadeBack} pointer-events-none absolute inset-0 rounded-xl bg-black`} />
            </div>
          </div>
        )}

        {/* Hinged cover */}
        {!isOpen && (
          <div className="absolute right-0 top-0 z-20 h-full w-1/2"
            style={{
              transformOrigin: 'left center', transformStyle: 'preserve-3d',
              transform: `rotateY(${phase === 'closed' ? 0 : -180}deg)`,
              transition: phase === 'closing' ? 'none' : `transform ${OPEN_MS}ms cubic-bezier(.6,.05,.25,1)`,
            }}>
            <div className={s.face}><Cover onOpen={open} /></div>
            <div className={`${s.face} ${s.back}`}><Page page={pages[0]} number={0} side="left" {...pageProps} onJump={undefined} /></div>
          </div>
        )}
      </div>
      {controls}
    </div>
  );
}