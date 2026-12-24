import Image from 'next/image';
import { Check, Martini } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading, { Eyebrow } from '@/components/ui/SectionHeading';
import { Ridges } from '../about/Decor';
import { barMenu, rupees } from '@/lib/bardata';
import DrinkArt from './DrinkArt';
import MenuBook from './MenuBook';
import { about, ambience, barName } from './content';

// Signature drinks: the house cocktails from the "Midnight Paakuyi" page of the menu (lib/bardata.js).
const signatures = barMenu.chapters.flatMap((ch) => ch.categories).find((c) => c.title === 'Midnight Paakuyi').items
  .filter((d) => ['Paakuyi Elixir', 'Saven Youth', 'Blood Line Bianco', 'Leaf & London'].includes(d.name));

/* 1. About the bar: two overlapping photos on the left, the story on the right. */
export function AboutBar() {
  return (
    <section className="sec overflow-hidden">
      <div className="wrap grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-xl pb-16 pr-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] shadow-2xl shadow-pine/20">
            <Image src="/images/bar.webp" alt="Bar counter lit from below, with arched bottle shelves" fill sizes="(min-width:1024px) 32rem, 90vw" className="object-cover object-[center_75%]" />
          </div>
          <div className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-[1.5rem] border-[6px] border-mist shadow-xl">
            <div className="relative aspect-[4/3]">
              <Image src="/images/bar.jpg" alt="Lounge with green sofas and a pool table" fill sizes="(min-width:1024px) 16rem, 45vw" className="object-cover" />
            </div>
          </div>
          {/* Round gold seal */}
          <div className="absolute left-[-0.5rem] top-[42%] grid size-28 place-items-center rounded-full bg-gold text-center text-night shadow-xl">
            <span>
              <Martini className="mx-auto size-6" strokeWidth={1.5} aria-hidden />
              <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.2em]">Since<br />sundown</span>
            </span>
          </div>
        </Reveal>

        <Reveal>
          <Eyebrow>About the bar</Eyebrow>
          <h2 className="mt-4 text-4xl leading-[1.05] text-pine md:text-6xl">{about.title}</h2>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mt-6 max-w-xl text-lg leading-8 text-pine/75">{p}</p>
          ))}
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {about.points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-pine">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-pine text-gold"><Check className="size-4" aria-hidden /></span>
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* 2. Signature drinks: numbered cards on a dark band. */
export function SignatureDrinks() {
  return (
    <section className="sec relative isolate overflow-hidden bg-pine text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-50" />
      <div className="wrap">
        <Reveal>
          <SectionHeading light eyebrow="Signature drinks" title={`Poured only at ${barName}`} />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {signatures.map((drink, i) => (
              <li key={drink.name} className="open-card group relative flex flex-col overflow-hidden rounded-t-[10rem] rounded-b-3xl border border-white/15 bg-night/60 px-7 pb-8 pt-14 text-center transition duration-500 hover:-translate-y-2 hover:border-gold/60">
                <span aria-hidden className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_50%_0%,rgba(253,203,69,0.18),transparent_70%)] opacity-0 transition duration-500 group-hover:opacity-100" />
                <span className="font-display text-5xl text-gold/40">{String(i + 1).padStart(2, '0')}</span>
                <span className="mx-auto mt-4 grid size-16 place-items-center rounded-full border border-gold/40 text-gold">
                  <DrinkArt kind={drink.kind ?? 'cocktail'} className="size-10" />
                </span>
                <span className="mt-5 text-xs uppercase tracking-[0.3em] text-gold">Signature cocktail</span>
                <h3 className="mt-3 text-2xl">{drink.name}</h3>
                <p className="mt-4 flex-1 leading-7 text-white/70">{drink.desc}</p>
                <p className="mt-6 font-display text-3xl text-gold">{rupees(drink.price)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* 3. Beverage menu: the menu as a book that opens and turns its pages (app/bar/MenuBook.js). */
export function BeverageMenu() {
  return (
    <section id="menu" className="sec scroll-mt-24 overflow-hidden">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-center text-center">
          <Eyebrow>Beverage menu</Eyebrow>
          <h2 className="mt-4 text-4xl leading-[1.05] text-pine md:text-6xl">The Paakuyi menu book</h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-pine/70">Open the book and turn the pages: coffee and tea, mocktails, cocktails, whiskey, spirits, wine and beer.</p>
        </div>
        <MenuBook />
      </div>
    </section>
  );
}

/* 4. Bar ambience gallery: a photo grid with captions that rise on hover. */
export function AmbienceGallery() {
  return (
    <section className="sec bg-night text-white">
      <div className="wrap">
        <Reveal>
          <SectionHeading light eyebrow="Bar ambience" title="Glow, timber and open sky" />
          <ul className="grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ambience.map((photo) => (
              <li key={photo.src} className={`open-card group relative overflow-hidden rounded-3xl ${photo.wide ? 'lg:col-span-2' : ''}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes={photo.wide ? '(min-width:1024px) 50vw, 100vw' : '(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw'} className="zoom" />
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-night/85 via-night/10 to-transparent" />
                <span className="absolute bottom-5 left-6 flex items-center gap-3 text-sm uppercase tracking-[0.25em] transition duration-500 group-hover:-translate-y-1 group-hover:text-gold">
                  <span aria-hidden className="h-px w-8 bg-gold" />{photo.caption}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
