import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { Ridges } from '../about/Decor';

// Three overlapping rounded photos: a large one at the back left, a smaller one top right,
// and one in front across the bottom. Hovering a photo brings it to the front.
const stack = [
  { src: '/gallery/9.webp', alt: 'Sunset over the Himalayan ridges', className: 'left-0 top-[4%] w-[62%] aspect-[5/4] z-[1]', sizes: '(min-width:1024px) 22rem, 55vw', delay: '.15s' },
  { src: '/images/room-deluxe.jpg', alt: 'Deluxe Room with a balcony door', className: 'right-0 top-0 w-[44%] aspect-square z-[2]', sizes: '(min-width:1024px) 16rem, 40vw', delay: '.3s' },
  { src: '/gallery/10.webp', alt: 'Flower-decorated venue lit up at dusk', className: 'bottom-0 left-[24%] w-[58%] aspect-[6/5] z-[3]', sizes: '(min-width:1024px) 21rem, 52vw', delay: '.45s' },
];

export default function GalleryHero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" />
      <div className="wrap grid items-center gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div>
          <nav aria-label="Breadcrumb" className="rise text-sm text-white/70">
            <a href="/" className="transition hover:text-gold">Home</a>
            <span aria-hidden className="mx-3 text-gold">/</span>
            <span aria-current="page">Gallery</span>
          </nav>
          <h1 className="mt-6 font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.9]">
            <span className="rise block">Moments</span>
            <span className="rise block text-gold [animation-delay:.15s]">to remember</span>
          </h1>
          <p className="rise mt-8 max-w-md text-lg leading-8 text-white/80 [animation-delay:.3s]">
            Rooms, dining, celebrations and the views from the hill. Choose any photo to see it larger.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-4 [animation-delay:.4s]">
            <a href="#photos-title" className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-night [--fill:white]">
              See the photos <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="/contact#book" className="fill-btn rounded-full border border-white/40 px-7 py-3.5 text-white [--fill:var(--color-gold)] hover:text-night">
              Book your stay
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[10/9] w-full max-w-[34rem]">
          {stack.map((p) => (
            <figure key={p.src} style={{ animationDelay: p.delay }}
              className={`rise group absolute overflow-hidden rounded-[1.75rem] border-[6px] border-white shadow-2xl shadow-black/50 transition-[scale] duration-500 hover:z-10 hover:scale-105 ${p.className}`}>
              <Image src={p.src} alt={p.alt} fill priority sizes={p.sizes} className="object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
