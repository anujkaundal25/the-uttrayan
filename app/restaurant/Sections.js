// Sections of the Restaurant page (/restaurant), top to bottom:
// Hero, About, Experience ("More Than a Meal"), Kitchens, MenuTeaser and Occasions.
// The words and photos are in ./content.js.
import Image from 'next/image';
import {
  ArrowDown, ChefHat, ConciergeBell, HandHeart, LampCeiling, Mountain, Play, Sparkles, Users,
} from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { ArchCards, Eyebrow, GoldSwirl } from '@/components/venue/Venue';
import { restaurantMenu } from '@/lib/restaurantdata';
import { MenuTeaserBook, OpenMenuButton } from '../bar/MenuOverlay';
import { about, cuisines, experience, hero, menuTeaser, occasions } from './content';
import s from '../bar/menuBook.module.css';

const CREAM = '#f7f0e1';
const icons = {
  cloche: ConciergeBell, mountain: Mountain, people: Users,
  chef: ChefHat, lamp: LampCeiling, hands: HandHeart, sparkles: Sparkles,
};

/* A wavy edge at the bottom of a section, in the colour of the section below, with a thin gold line along it */
function Wave({ fill, flip = false, className = '' }) {
  const line = flip
    ? 'M0 70 C 240 10, 520 10, 760 52 S 1200 110, 1440 30'
    : 'M0 40 C 260 120, 560 120, 820 62 S 1240 0, 1440 56';
  return (
    <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 ${className}`}>
      <path d={`${line} V120 H0Z`} fill={fill} />
      <path d={line} fill="none" stroke="#c9a24a" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* A sprig of leaves for the corners of the cream sections */
function Sprig({ className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 160 220" className={`pointer-events-none absolute ${className}`}>
      <path d="M20 210 C 60 150, 90 90, 140 10" fill="none" stroke="#3f6b3a" strokeWidth="2" />
      <g fill="#4f7d43">
        <path d="M44 168 C 10 160, 0 130, 8 112 C 34 118, 48 140, 44 168Z" />
        <path d="M52 156 C 84 160, 100 136, 98 116 C 72 120, 54 136, 52 156Z" opacity=".9" />
        <path d="M74 118 C 42 106, 38 76, 48 60 C 72 70, 82 92, 74 118Z" />
        <path d="M84 106 C 114 106, 128 80, 124 62 C 100 68, 86 86, 84 106Z" opacity=".85" />
        <path d="M104 68 C 82 54, 84 28, 96 16 C 114 30, 116 50, 104 68Z" opacity=".95" />
        <path d="M112 58 C 136 54, 146 30, 140 14 C 120 22, 112 40, 112 58Z" opacity=".8" />
      </g>
    </svg>
  );
}

/* 1. Hero: words on the dark left, the dining hall on the right, a wavy cream edge and a down arrow */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-night pb-28 text-white">
      <div aria-hidden className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[64%]">
        <Image src={hero.image} alt="" fill priority sizes="(min-width: 1024px) 64vw, 100vw" className="hero-zoom object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-night via-night/45 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-night/80 to-transparent" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/55 lg:hidden" />
      {/* Thin gold arc sweeping down through the photo */}
      <svg aria-hidden viewBox="0 0 400 800" fill="none" preserveAspectRatio="none"
        className="pointer-events-none absolute left-[45%] top-28 -z-10 hidden h-[90%] w-[20rem] text-gold/60 lg:block">
        <path d="M380 0 C 120 160, 40 420, 160 800" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="wrap flex min-h-[44rem] items-center pb-16 pt-36">
        <div className="max-w-xl">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-[clamp(3.25rem,6.5vw,5.75rem)] font-medium leading-[0.98]">
            <span className="rise block">{hero.title[0]}</span>
            <span className="rise block [animation-delay:.1s]">{hero.title[1]}</span>
            <span className="rise block text-[#f3d27a] [animation-delay:.2s]">{hero.title[2]}</span>
          </h1>
          <p className="mt-7 max-w-md text-lg leading-8 text-white/85">{hero.text}</p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <OpenMenuButton menuId="restaurant">Explore Menu</OpenMenuButton>
            <a href={hero.tour.href} className="group flex items-center gap-3 text-sm font-semibold text-white/90 transition hover:text-gold">
              <span className="grid size-11 place-items-center rounded-full border border-white/70 transition group-hover:border-gold">
                <Play className="ml-0.5 size-4 fill-current" aria-hidden />
              </span>
              {hero.tour.label}
            </a>
          </div>
        </div>
      </div>

      <Wave fill={CREAM} />
      <a href="#about" aria-label="Scroll to the next section"
        className="absolute bottom-6 left-1/2 z-10 grid size-14 -translate-x-1/2 place-items-center rounded-full border border-gold/70 bg-night/70 text-gold backdrop-blur transition hover:bg-gold hover:text-night sm:bottom-10">
        <ArrowDown className="size-5" aria-hidden />
      </a>
    </section>
  );
}

/* 2. About: words and three features on cream, the photo in a gold-edged arch on the right */
export function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden pb-32 pt-16 text-pine" style={{ background: CREAM }}>
      <Sprig className="-left-6 top-6 w-28 rotate-[200deg] -scale-x-100 opacity-30" />
      <Sprig className="-right-4 bottom-20 w-32 opacity-90" />
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <Eyebrow light>{about.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,3.9rem)] font-medium leading-[1.05]">{about.title}</h2>
          <p className="mt-6 max-w-md leading-8 text-pine/75">{about.text}</p>
          <ul className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-gold-dark/30">
            {about.features.map((f) => {
              const Icon = icons[f.icon];
              return (
                <li key={f.label} className="px-3 text-center first:pl-0">
                  <Icon className="mx-auto size-8 text-gold-dark" strokeWidth={1.3} aria-hidden />
                  <p className="mt-3 text-sm leading-5 text-pine/85">{f.label}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal className="relative mx-auto w-full max-w-xl">
          <span aria-hidden className="absolute -inset-3 rounded-[48%_52%_1.5rem_40%/42%_46%_1.5rem_30%] border border-gold/70" />
          <div className="relative aspect-[5/4] overflow-hidden rounded-[48%_52%_1.5rem_40%/42%_46%_1.5rem_30%] shadow-[0_30px_60px_-30px_rgba(11,42,29,0.6)]">
            <Image src={about.image} alt={about.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
      <Wave fill="#123d2a" flip />
    </section>
  );
}

/* 3. "More Than a Meal": a dish photo fading into green on the left, words and four icons on the right */
export function Experience() {
  return (
    <section className="relative isolate overflow-hidden bg-pine text-white">
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-full lg:w-[48%]">
        <Image src={experience.image} alt="" fill sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-pine/50 to-pine" />
        <div className="absolute inset-0 bg-pine/40 lg:hidden" />
      </div>
      <GoldSwirl className="absolute -right-20 top-0 -z-10 w-[40rem] text-gold/15" />
      <div className="wrap grid py-24 lg:grid-cols-[0.9fr_1.1fr]">
        <div aria-hidden />
        <Reveal className="text-center">
          <Eyebrow center>{experience.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2.5rem,4.6vw,3.9rem)] font-medium text-[#f6ecd6]">{experience.title}</h2>
          <p className="mx-auto mt-4 max-w-md leading-7 text-white/80">{experience.text}</p>
          <ul className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {experience.points.map((p) => {
              const Icon = icons[p.icon];
              return (
                <li key={p.label.join(' ')} className="flex flex-col items-center">
                  <span className="grid size-16 place-items-center rounded-full border border-gold/70 text-gold">
                    <Icon className="size-7" strokeWidth={1.3} aria-hidden />
                  </span>
                  <p className="mt-4 text-sm leading-5 text-white/90">{p.label[0]}<br />{p.label[1]}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gold/40" />
    </section>
  );
}

/* 4. Dark section: one white arched card per cuisine */
export function Kitchens() {
  return (
    <ArchCards
      eyebrow="The Dining Experience"
      title="Four Kitchens, One Table"
      cards={cuisines.map((c) => ({ title: c.name, text: c.tag, dish: c.dish, imageAlt: c.name, list: c.dishes }))}
    />
  );
}

/* 5. The menu book: words on the left, the closed book beside a candle on the right, a wavy cream edge */
export function MenuTeaser() {
  return (
    <section id="menu" className="relative isolate overflow-hidden bg-[#140f08] pb-16 text-white">
      <div aria-hidden className="absolute inset-0 -z-20">
        <Image src="/gallery/1.webp" alt="" fill sizes="100vw" className="object-cover opacity-35 blur-[3px] sepia-[.35]" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0b1a12] via-[#0b1a12]/80 to-[#1a1208]/30" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#1b140b] to-transparent" />
      </div>
      <GoldSwirl className="absolute -left-24 bottom-0 -z-10 w-[44rem] text-gold/20" />

      <div className="wrap grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Our Menu</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.75rem,5vw,4rem)] font-medium leading-[1.02]">
            {menuTeaser.title[0]}<br />{menuTeaser.title[1]}
          </h2>
          <p className="mt-6 max-w-sm leading-8 text-white/80">{menuTeaser.text}</p>
          <OpenMenuButton menuId="restaurant" className="mt-9">View Menu</OpenMenuButton>
        </Reveal>

        <Reveal className="relative flex items-end justify-center gap-6 pb-6">
          <div aria-hidden className="relative mb-2 hidden h-28 w-20 sm:block">
            <span className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,180,80,0.45),transparent_65%)]" />
            <span className="absolute inset-x-0 bottom-0 h-20 rounded-md border border-white/25 bg-linear-to-b from-amber-200/30 to-amber-700/40" />
            <span className={`absolute bottom-[4.2rem] left-1/2 h-7 w-3.5 -translate-x-1/2 rounded-[50%_50%_45%_45%/65%_65%_35%_35%] bg-linear-to-t from-orange-400 via-amber-200 to-white shadow-[0_0_24px_8px_rgba(255,190,90,0.7)] ${s.flame}`} />
          </div>
          <MenuTeaserBook menu={restaurantMenu} menuId="restaurant" />
        </Reveal>
      </div>
      <Wave fill={CREAM} />
    </section>
  );
}

/* 6. Occasions: four photo cards with a title and a line under each, on cream, with a green wave into the footer */
export function Occasions() {
  return (
    <section className="relative isolate overflow-hidden pb-36 pt-12 text-pine" style={{ background: CREAM }}>
      <Sprig className="-left-4 top-24 w-28 -scale-x-100" />
      <Sprig className="-right-4 top-10 w-28" />
      <div className="wrap">
        <Reveal className="text-center">
          <Eyebrow center light>{occasions.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium">{occasions.title}</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {occasions.items.map((o) => (
            <Reveal key={o.title} className="group text-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_20px_40px_-24px_rgba(11,42,29,0.7)]">
                <Image src={o.src} alt={o.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium">{o.title}</h3>
              <p className="mt-1 text-sm text-pine/70">{o.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
      <Wave fill="#08251a" flip />
    </section>
  );
}
