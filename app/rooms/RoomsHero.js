import Image from 'next/image';
import { ArrowDown, BedDouble, IndianRupee } from 'lucide-react';
import { roomTypes } from '@/lib/data';
import { Ridges } from '../about/Decor';

const lowest = Math.min(...roomTypes.map((r) => r.price).filter(Boolean));

// Three arch-topped room photos, staggered: the middle one tallest and in front.
const arches = [
  { src: '/images/room-family.jpg', alt: 'Family room under a timber roof', className: 'left-0 top-[14%] w-[34%] h-[72%] z-[1]', delay: '.15s' },
  { src: '/images/room-deluxe.jpg', alt: 'Deluxe Room with a balcony door', className: 'left-[31%] top-0 w-[38%] h-full z-[2]', delay: '.3s' },
  { src: '/images/room-suite.jpg', alt: 'Villa with a tall gabled window', className: 'right-0 top-[20%] w-[34%] h-[72%] z-[1]', delay: '.45s' },
];

export default function RoomsHero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" />
      <div className="wrap grid items-center gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
        <div>
          <nav aria-label="Breadcrumb" className="rise text-sm text-white/70">
            <a href="/" className="transition hover:text-gold">Home</a>
            <span aria-hidden className="mx-3 text-gold">/</span>
            <span aria-current="page">Rooms</span>
          </nav>
          <h1 className="mt-6 font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.9]">
            <span className="rise block">Rooms &amp;</span>
            <span className="rise block text-gold [animation-delay:.15s]">villas</span>
          </h1>
          <p className="rise mt-8 max-w-md text-lg leading-8 text-white/80 [animation-delay:.3s]">
            From cosy Deluxe Rooms for two to three-level villas for the whole family, every stay comes with warm
            wood, mountain air and valley views.
          </p>

          <ul className="rise mt-9 flex flex-wrap gap-x-10 gap-y-5 border-y border-white/15 py-5 [animation-delay:.35s]">
            <li className="flex items-center gap-3">
              <BedDouble className="size-6 text-gold" strokeWidth={1.5} aria-hidden />
              <span><span className="block font-display text-3xl leading-none text-gold">{roomTypes.length}</span><span className="text-sm text-white/70">Room types</span></span>
            </li>
            <li className="flex items-center gap-3">
              <IndianRupee className="size-6 text-gold" strokeWidth={1.5} aria-hidden />
              <span><span className="block font-display text-3xl leading-none text-gold">{lowest.toLocaleString('en-IN')}</span><span className="text-sm text-white/70">Starting price</span></span>
            </li>
          </ul>

          <div className="rise mt-9 flex flex-wrap gap-4 [animation-delay:.45s]">
            <a href="#room-list" className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-night [--fill:white]">
              See all rooms <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="/contact#book" className="fill-btn rounded-full border border-white/40 px-7 py-3.5 text-white [--fill:var(--color-gold)] hover:text-night">
              Book your stay
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[10/9] w-full max-w-[34rem]">
          <div aria-hidden className="absolute inset-x-[6%] bottom-[-4%] h-[30%] rounded-[50%] border border-dashed border-gold/40" />
          {arches.map((p) => (
            <figure key={p.src} style={{ animationDelay: p.delay }}
              className={`rise absolute overflow-hidden rounded-t-full rounded-b-3xl border-[6px] border-white shadow-2xl shadow-black/50 transition-[scale] duration-500 hover:z-10 hover:scale-105 ${p.className}`}>
              <Image src={p.src} alt={p.alt} fill priority sizes="(min-width:1024px) 14rem, 36vw" className="object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
