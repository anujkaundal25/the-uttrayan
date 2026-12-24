// Line drawings of drinks, used as item pictures in the bar menu book when an item has no photo.
// kind matches the kind field in lib/bardata.js. Drawn in currentColor; hidden from screen readers.

const art = {
  coffee: (
    <>
      <path d="M48 22c-5 6 5 10 0 16M60 18c-5 6 5 10 0 16M72 22c-5 6 5 10 0 16" />
      <path d="M30 46h56v14c0 18-12 30-28 30S30 78 30 60Z" />
      <path d="M34 54h48" opacity=".5" />
      <path d="M86 52h4a10 10 0 0 1 0 20h-6" />
      <path d="M18 96c12 8 72 8 84 0" />
    </>
  ),
  tea: (
    <>
      <path d="M26 54h62c0 20-13 32-31 32S26 74 26 54Z" />
      <path d="M88 58a9 9 0 0 1 0 18h-4" />
      <path d="M16 96c12 8 78 8 90 0" />
      <path d="M70 54 80 30" />
      <rect x="74" y="16" width="14" height="14" rx="2" />
      <path d="M44 40c-4 5 4 8 0 13M56 36c-4 5 4 8 0 13" />
    </>
  ),
  iced: (
    <>
      <path d="M36 26 44 104h32l8-78" />
      <path d="M39 46h42L76 104H44Z" fill="currentColor" fillOpacity=".14" />
      <rect x="46" y="52" width="14" height="14" rx="2" transform="rotate(-12 53 59)" />
      <rect x="61" y="68" width="13" height="13" rx="2" transform="rotate(10 67 74)" />
      <path d="M62 92 78 14l10-3" />
    </>
  ),
  mocktail: (
    <>
      <path d="M38 34l4 70h36l4-70" />
      <path d="M40 50h40l-3 54H43Z" fill="currentColor" fillOpacity=".14" />
      <circle cx="84" cy="32" r="12" />
      <path d="M84 20v24M72 32h24M76 24l16 16M92 24 76 40" opacity=".6" />
      <path d="M50 34c-8-8-4-18 4-22 3 8 0 16-4 22ZM56 34c2-10 10-14 18-12-3 8-10 12-18 12Z" />
    </>
  ),
  shake: (
    <>
      <path d="M34 46h52l-8 40H42Z" />
      <path d="M37 58h46l-5 28H42Z" fill="currentColor" fillOpacity=".14" />
      <path d="M60 86v14M44 104c4-5 28-5 32 0" />
      <path d="M38 46c0-10 10-15 22-15s22 5 22 15" />
      <path d="M46 33c2-8 8-11 14-11s12 3 14 11" />
      <circle cx="60" cy="16" r="5" />
      <path d="M72 42 84 8" />
    </>
  ),
  cocktail: (
    <>
      <path d="M28 30h64L60 66Z" />
      <path d="M36 38h48L60 62Z" fill="currentColor" fillOpacity=".14" />
      <path d="M60 66v34M42 104c6-5 30-5 36 0" />
      <circle cx="90" cy="28" r="10" />
      <path d="M90 18v20M80 28h20" opacity=".6" />
      <path d="M46 18l18 30" />
      <circle cx="61" cy="42" r="4" />
    </>
  ),
  shot: (
    <>
      <path d="M26 48l5 50h22l5-50" />
      <path d="M28 64h28l-3 34H31Z" fill="currentColor" fillOpacity=".14" />
      <path d="M62 40l5 58h22l5-58" />
      <path d="M64 58h28l-3 40H67Z" fill="currentColor" fillOpacity=".14" />
      <path d="M84 40c4-10 14-12 20-8-4 8-12 10-20 8Z" />
    </>
  ),
  whisky: (
    <>
      <path d="M28 40l6 58h52l6-58" />
      <path d="M30 58h60l-4 40H34Z" fill="currentColor" fillOpacity=".14" />
      <path d="M34 90h52" opacity=".6" />
      <rect x="46" y="44" width="22" height="22" rx="3" transform="rotate(-10 57 55)" />
      <path d="M72 48c8-7 18-5 22 2" />
    </>
  ),
  bottle: (
    <>
      <rect x="52" y="8" width="16" height="8" rx="2" />
      <path d="M53 16h14v14c0 6 15 10 15 26v48a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6V56c0-16 15-20 15-26Z" />
      <rect x="44" y="62" width="32" height="28" rx="2" />
      <path d="M50 72h20M52 80h16" opacity=".6" />
    </>
  ),
  wine: (
    <>
      <path d="M40 18h40c2 24-4 42-20 44-16-2-22-20-20-44Z" />
      <path d="M41 36h38c-1 14-7 23-19 25-12-2-18-11-19-25Z" fill="currentColor" fillOpacity=".14" />
      <path d="M60 62v36M44 102c6-5 26-5 32 0" />
    </>
  ),
  beer: (
    <>
      <path d="M34 38h44v58a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6Z" />
      <path d="M34 46h44v50a6 6 0 0 1-6 6H40a6 6 0 0 1-6-6Z" fill="currentColor" fillOpacity=".14" />
      <path d="M78 48h8a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-8" />
      <path d="M32 40c0-10 8-14 14-11 2-8 14-10 18-2 6-6 16-2 16 9" />
      <path d="M46 54v38M58 54v38M70 54v38" opacity=".45" />
    </>
  ),
  can: (
    <>
      <ellipse cx="60" cy="24" rx="20" ry="6" />
      <path d="M40 24v72c0 8 40 8 40 0V24" />
      <path d="M40 46c0 6 40 6 40 0M40 76c0 6 40 6 40 0" opacity=".6" />
      <path d="M55 22h10" />
      <path d="M60 52c-6 6-6 14 0 18 6-4 6-12 0-18Z" fill="currentColor" fillOpacity=".3" />
    </>
  ),
};

export default function DrinkArt({ kind, className = '' }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden className={className}>
      {art[kind] ?? art.cocktail}
    </svg>
  );
}
