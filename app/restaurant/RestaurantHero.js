import Image from 'next/image';
import { ArrowDown, ChefHat, Soup, UtensilsCrossed } from 'lucide-react';
import { Ridges } from '../about/Decor';
import { restaurantName } from './content';

// Short facts under the intro text.
const facts = [
  { Icon: UtensilsCrossed, text: 'Multi-cuisine' },
  { Icon: Soup, text: 'Home-style Pahadi food' },
  { Icon: ChefHat, text: 'Buffet & table service' },
];

// Words that circle the round photo.
const RING_TEXT = 'Home-style mountain cooking • Fresh from the hills • ';

export default function RestaurantHero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" />

      <div className="wrap grid items-center gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1fr_1.05fr] lg:pb-24">
        <div>
          <nav aria-label="Breadcrumb" className="rise text-sm text-white/70">
            <a href="/" className="transition hover:text-gold">Home</a>
            <span aria-hidden className="mx-3 text-gold">/</span>
            <span aria-current="page">Restaurant</span>
          </nav>
          <p className="rise mt-6 font-script text-4xl text-gold [animation-delay:.05s]">Pull up a chair</p>
          <h1 className="mt-2 font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.9]">
            <span className="rise block [animation-delay:.1s]">Paakuyi</span>
            <span className="rise block text-gold [animation-delay:.2s]">Dining</span>
          </h1>
          <p className="rise mt-8 max-w-md text-lg leading-8 text-white/80 [animation-delay:.3s]">
            A warm timber dining hall with views of the ridges, serving Pahadi favourites, North Indian classics
            and comfort food from around the world.
          </p>

          <ul className="rise mt-9 flex flex-wrap gap-x-8 gap-y-4 border-y border-white/15 py-5 [animation-delay:.35s]">
            {facts.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-white/80">
                <Icon className="size-5 text-gold" strokeWidth={1.5} aria-hidden />{text}
              </li>
            ))}
          </ul>

          <div className="rise mt-9 flex flex-wrap gap-4 [animation-delay:.45s]">
            <a href="#cuisine" className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-night [--fill:white]">
              See the menu <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="/contact#book" className="fill-btn rounded-full border border-white/40 px-7 py-3.5 text-white [--fill:var(--color-gold)] hover:text-night">
              Book Your Stay
            </a>
          </div>
        </div>

        {/* A large photo of the hall, with a round "plate" photo in front, circled by turning text */}
        <div className="relative mx-auto aspect-[10/9] w-full max-w-[36rem]">
          <figure className="rise absolute right-0 top-0 h-[82%] w-[84%] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-2xl shadow-black/50 [animation-delay:.15s]">
            <Image src="/gallery/1.webp" alt={`${restaurantName}: the dining room under glowing pendant lamps`} fill priority
              sizes="(min-width:1024px) 30rem, 85vw" className="hero-zoom object-cover" />
          </figure>

          <div className="rise absolute bottom-0 left-0 aspect-square w-[46%] [animation-delay:.35s]">
            <svg viewBox="0 0 200 200" aria-hidden className="spin-slow absolute inset-0 size-full text-gold">
              <defs><path id="plate-ring" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" /></defs>
              <circle cx="100" cy="100" r="99" fill="var(--color-night)" />
              <text fill="currentColor" fontSize="11" style={{ textTransform: 'uppercase' }}>
                {/* textLength spreads the words evenly round the whole circle (2 x pi x 86), so the ends meet */}
                <textPath href="#plate-ring" textLength="538" lengthAdjust="spacing">{RING_TEXT}</textPath>
              </text>
            </svg>
            <div className="absolute inset-[16%] overflow-hidden rounded-full border-4 border-gold shadow-xl">
              <Image src="/gallery/8.webp" alt="Stone wall with hanging greenery beside the tables" fill priority
                sizes="(min-width:1024px) 12rem, 30vw" className="object-cover" />
            </div>
          </div>

          <span className="rise absolute right-4 top-[86%] rounded-full bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-night shadow-lg [animation-delay:.5s]">
            Breakfast · Lunch · Dinner
          </span>
        </div>
      </div>
    </section>
  );
}
