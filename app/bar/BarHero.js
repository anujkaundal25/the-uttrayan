import Image from 'next/image';
import { ArrowDown, Flame, Mountain, Wine } from 'lucide-react';
import { Ridges } from '../about/Decor';
import { barName } from './content';

// Short facts under the intro text.
const facts = [
  { Icon: Wine, text: 'Cocktails & mocktails' },
  { Icon: Mountain, text: 'Valley views' },
  { Icon: Flame, text: 'Bonfire evenings' },
];

export default function BarHero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" />
      {/* Warm amber glow behind the glass, like bar light on a dark evening */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/4 -z-10 size-[44rem] rounded-full bg-[radial-gradient(circle,rgba(253,203,69,0.22),transparent_65%)]" />

      <div className="wrap grid items-center gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
        <div>
          <nav aria-label="Breadcrumb" className="rise text-sm text-white/70">
            <a href="/" className="transition hover:text-gold">Home</a>
            <span aria-hidden className="mx-3 text-gold">/</span>
            <span aria-current="page">Bar</span>
          </nav>
          <p className="rise mt-6 font-script text-4xl text-gold [animation-delay:.05s]">Raise a glass to the hills</p>
          <h1 className="mt-2 font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.9]">
            <span className="rise block [animation-delay:.1s]">Paakuyi</span>
            <span className="rise block text-gold [animation-delay:.2s]">Bar</span>
          </h1>
          <p className="rise mt-8 max-w-md text-lg leading-8 text-white/80 [animation-delay:.3s]">
            Hand-mixed cocktails, chilled mocktails and old favourites, poured in a warm timber lounge as the sun
            goes down over Chakrata.
          </p>

          <ul className="rise mt-9 flex flex-wrap gap-x-8 gap-y-4 border-y border-white/15 py-5 [animation-delay:.35s]">
            {facts.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-white/80">
                <Icon className="size-5 text-gold" strokeWidth={1.5} aria-hidden />{text}
              </li>
            ))}
          </ul>

          <div className="rise mt-9 flex flex-wrap gap-4 [animation-delay:.45s]">
            <a href="#menu" className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-night [--fill:white]">
              See the menu <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="/contact#book" className="fill-btn rounded-full border border-white/40 px-7 py-3.5 text-white [--fill:var(--color-gold)] hover:text-night">
              Book Your Stay
            </a>
          </div>
        </div>

        {/* The glass, in a white disc (its photo has a white background) inside a slowly turning gold ring */}
        <div className="rise relative mx-auto aspect-square w-full max-w-[30rem] [animation-delay:.25s]">
          <div aria-hidden className="spin-slow absolute inset-0 rounded-full border border-dashed border-gold/50" />
          <div aria-hidden className="absolute inset-[5%] rounded-full border border-gold/25" />
          <div className="absolute inset-[10%] overflow-hidden rounded-full bg-white shadow-[0_0_80px_rgba(253,203,69,0.35)]">
            <Image src="/images/bar-hero.webp" alt={`A signature cocktail at ${barName}, garnished with orange`} fill priority
              sizes="(min-width:1024px) 24rem, 80vw" className="object-contain p-[6%] transition duration-700 hover:scale-105" />
          </div>

          {/* Small labels resting on the ring */}
          <span className="absolute left-0 top-[14%] rounded-full bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-night shadow-lg">
            Signature pours
          </span>
          <span className="absolute bottom-[12%] right-0 flex items-center gap-2 rounded-full border border-white/20 bg-night/80 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white shadow-lg backdrop-blur">
            <span className="size-2 rounded-full bg-gold" aria-hidden /> Open 11 AM – 11 PM
          </span>
        </div>
      </div>
    </section>
  );
}
