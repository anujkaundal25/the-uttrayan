'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { stopScroll, startScroll } from '@/lib/lenis';

// Every photo on the site, grouped so visitors can filter by what they want to see.
const photos = [
  { src: '/gallery/9.webp', alt: 'Sunset over the Himalayan ridges', group: 'Views' },
  { src: '/images/room-deluxe.jpg', alt: 'Deluxe Room with a balcony door', group: 'Rooms' },
  { src: '/gallery/1.webp', alt: 'Warmly lit restaurant dining room', group: 'Dining and lounge' },
  { src: '/images/about-main.jpg', alt: 'Balcony with seating facing the hills', group: 'Views' },
  { src: '/gallery/5.webp', alt: 'Guest room with a king bed', group: 'Rooms' },
  { src: '/gallery/3.webp', alt: 'Lounge with a bar, billiards table and seating', group: 'Dining and lounge' },
  { src: '/images/room-suite.jpg', alt: 'Suite with a tall gabled window', group: 'Rooms' },
  { src: '/gallery/10.webp', alt: 'Flower-decorated venue ready for a celebration', group: 'Celebrations' },
  { src: '/images/terrace.jpg', alt: 'Open-air terrace in front of the ridgelines', group: 'Views' },
  { src: '/gallery/6.webp', alt: 'Private bathtub in a marble bathroom', group: 'Rooms' },
  { src: '/gallery/2.webp', alt: 'Spacious restaurant with wooden ceilings', group: 'Dining and lounge' },
  { src: '/images/room-family.jpg', alt: 'Attic family room under a timber roof', group: 'Rooms' },
  { src: '/images/hero-banner.jpg', alt: 'The Uttrayan building and entrance', group: 'Views' },
  { src: '/gallery/8.webp', alt: 'Stone feature wall in the restaurant', group: 'Dining and lounge' },
  { src: '/images/weddings.webp', alt: 'Wedding celebration venue', group: 'Celebrations' },
  { src: '/gallery/7.webp', alt: 'Restaurant seating beneath warm pendant lights', group: 'Dining and lounge' },
  { src: '/images/about-secondary.jpg', alt: 'Balcony table looking out over the valley', group: 'Views' },
  { src: '/images/sports.webp', alt: 'Pool table in the games lounge', group: 'Dining and lounge' },
];
const groups = ['All', ...new Set(photos.map((p) => p.group))];

// Grid cell for photo i of n. Full blocks of five: one large 2x2 square plus four small squares,
// the large photo on the left, then the right, and so on. A last block with fewer photos is
// laid out to fill its row without gaps.
function cellClass(i, n) {
  const start = i - (i % 5);          // first photo of this block
  const inBlock = Math.min(5, n - start);
  const k = i - start;                // position inside the block
  if (inBlock === 5) {
    if (k > 0) return 'aspect-square';
    return `aspect-square col-span-2 row-span-2 ${start % 10 === 5 ? 'md:col-start-3' : ''}`;
  }
  if (inBlock === 4) return 'aspect-square';                                   // one row of four
  if (inBlock === 3) return k === 0 ? 'col-span-2 aspect-[2/1] md:aspect-auto' : 'aspect-square'; // wide + two small
  if (inBlock === 2) return 'col-span-2 aspect-[2/1]';                         // two wide halves
  return 'col-span-2 aspect-[2/1] md:col-span-4 md:aspect-[4/1]';              // one full-width photo
}

export default function PhotoGrid() {
  const [group, setGroup] = useState('All');
  const [open, setOpen] = useState(null); // index into `shown`
  const closeRef = useRef(null);
  const shown = group === 'All' ? photos : photos.filter((p) => p.group === group);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((n) => setOpen((i) => (i + n + shown.length) % shown.length), [shown.length]);

  // While a photo is open: lock scrolling, and let Escape and the arrow keys work.
  useEffect(() => {
    if (open === null) return;
    stopScroll();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => { startScroll(); document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, close, step]);

  const current = open !== null ? shown[open] : null;

  return (
    <section aria-labelledby="photos-title" className="sec bg-mist">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
          <h2 id="photos-title" className="h2 scroll-mt-32">The hotel in pictures</h2>
          <div role="group" aria-label="Show photos of" className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={group === g}
                onClick={() => setGroup(g)}
                className={`rounded-full border px-5 py-2 text-sm transition ${group === g ? 'border-pine bg-pine text-gold' : 'border-pine/25 text-pine hover:border-pine'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Blocks of five: one large square and four small ones beside it, the large photo switching sides each block */}
        <ul key={group} className="grid grid-flow-dense grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {shown.map((p, i) => {
            const cell = cellClass(i, shown.length);
            return (
              <li key={p.src} style={{ animationDelay: `${Math.min(i, 10) * 50}ms` }}
                className={`rise [animation-duration:.7s] ${cell}`}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block size-full overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  <Image src={p.src} alt={p.alt} fill
                    sizes={cell.includes('col-span') ? '(min-width:768px) 50vw, 100vw' : '(min-width:768px) 25vw, 50vw'}
                    className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/80 to-transparent p-4 text-left text-sm text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    {p.alt}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {current && (
        <div role="dialog" aria-modal="true" aria-label={current.alt} className="fixed inset-0 z-50 flex flex-col bg-night/95 backdrop-blur-sm" onClick={close}>
          <div className="flex items-center justify-between p-5 text-white/80 sm:p-8">
            <p className="text-sm">{open + 1} of {shown.length}</p>
            <button ref={closeRef} type="button" onClick={close} aria-label="Close photo" className="grid size-11 place-items-center rounded-full border border-white/30 transition hover:rotate-90 hover:border-gold hover:text-gold">
              <X className="size-5" />
            </button>
          </div>
          <div className="relative mx-auto w-full max-w-6xl flex-1 px-5 sm:px-20" onClick={(e) => e.stopPropagation()}>
            <div key={current.src} className="card-modal relative h-full">
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-night sm:left-4">
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-gold hover:text-night sm:right-4">
              <ChevronRight className="size-6" />
            </button>
          </div>
          <p className="p-5 text-center text-white/80 sm:p-8">{current.alt}</p>
        </div>
      )}
    </section>
  );
}
