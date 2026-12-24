import Image from 'next/image';
import { Martini, Music, Sofa, Wine } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { barMenu, rupees } from '@/lib/bardata';
import { MenuTeaserBook, OpenMenuButton } from './MenuOverlay';
import { about, experience, menuTeaser, signatures } from './content';
import s from './menuBook.module.css';

const icons = { cocktail: Martini, spirits: Wine, music: Music, lounge: Sofa };
const allDrinks = barMenu.chapters.flatMap((ch) => ch.categories.flatMap((c) => c.items));

/* Thin gold curves that sweep across the dark sections */
export function GoldSwirl({ className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 800 300" fill="none" className={`pointer-events-none ${className}`}>
      <path d="M0 260 C 180 120, 360 300, 560 150 S 760 40, 800 20" stroke="currentColor" strokeWidth="1.2" />
      <path d="M0 280 C 200 150, 380 320, 580 170 S 770 70, 800 50" stroke="currentColor" strokeWidth="0.8" opacity=".7" />
      <path d="M0 300 C 220 180, 400 340, 600 195 S 780 100, 800 85" stroke="currentColor" strokeWidth="0.6" opacity=".45" />
    </svg>
  );
}

/* Small gold label with lines: "— OUR SIGNATURE DRINKS —" */
function Eyebrow({ children, center = false, light = false }) {
  const line = light ? 'bg-gold-dark/50' : 'bg-gold/60';
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] ${light ? 'text-gold-dark' : 'text-gold'} ${center ? 'justify-center' : ''}`}>
      {center && <span aria-hidden className={`h-px w-8 ${line}`} />}
      {children}
      <span aria-hidden className={`h-px w-8 ${line}`} />
    </p>
  );
}

/* Leaves in the corner, like the plants beside the bar */
function Leaves({ className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 200 300" className={`pointer-events-none ${className}`}>
      <g fill="currentColor">
        <path d="M190 20 C 120 40, 90 100, 120 150 C 160 120, 190 80, 190 20Z" />
        <path d="M200 140 C 130 150, 100 200, 125 250 C 170 230, 200 190, 200 140Z" />
        <path d="M150 90 C 90 80, 40 110, 30 160 C 85 165, 130 135, 150 90Z" opacity=".8" />
        <path d="M170 210 C 110 210, 70 245, 65 295 C 120 290, 160 260, 170 210Z" opacity=".7" />
      </g>
    </svg>
  );
}

/* 1. About: arched photo with a gold badge, the story and four features */
export function AboutBar() {
  return (
    <section className="relative isolate overflow-hidden bg-[#fbfaf5] py-24 text-pine lg:py-28">
      <Leaves className="absolute -right-6 top-10 -z-10 w-52 text-pine/10" />
      <div className="wrap grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-md">
          {/* Gold outline arch set behind the photo */}
          <span aria-hidden className="absolute -left-5 -top-5 bottom-5 right-5 rounded-t-full border border-gold-dark/40" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold/50 shadow-[0_30px_60px_-24px_rgba(18,61,42,0.55)]">
            <Image src="/images/bar.webp" alt="The Paakuyi Bar counter with bar stools and glowing bottle shelves" fill sizes="(min-width:1024px) 28rem, 90vw" className="object-cover object-[center_70%]" />
          </div>
          <div className="absolute -right-8 bottom-[22%] grid size-36 place-items-center rounded-full bg-linear-to-br from-[#f3d27a] to-[#b98f36] p-4 text-center text-night shadow-[0_18px_40px_-10px_rgba(0,0,0,0.7)] ring-4 ring-[#fbfaf5]">
            <span>
              <Martini className="mx-auto size-8" strokeWidth={1.4} aria-hidden />
              <span className="mt-1 block text-sm font-semibold leading-tight">Premium<br />Bar Experience</span>
            </span>
          </div>
        </Reveal>

        <Reveal>
          <Eyebrow light>About Paakuyi Bar</Eyebrow>
          <h2 className="mt-5 max-w-md font-display text-[clamp(2.5rem,4.5vw,3.5rem)] font-medium leading-[1.05]">{about.title}</h2>
          <p className="mt-6 max-w-md leading-8 text-pine/75">{about.text}</p>
          <ul className="mt-9 space-y-4">
            {about.features.map(({ icon, label }) => {
              const Icon = icons[icon];
              return (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-full border border-gold-dark/50 bg-pine text-gold">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="font-semibold text-pine">{label}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* 2. Signature drinks: four arched cards */
export function SignatureDrinks() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2318] py-24 text-white">
      <GoldSwirl className="absolute -left-20 -top-16 -z-10 w-[60rem] text-gold/20" />
      <div className="wrap">
        <Reveal className="text-center">
          <Eyebrow center>Our Signature Drinks</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium text-[#f3d27a]">Crafted for the Perfect Sip</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {signatures.map((d, i) => {
            const price = allDrinks.find((x) => x.name === d.name)?.price;
            return (
              <Reveal key={d.name}
                className="group relative flex flex-col items-center rounded-t-[9rem] rounded-b-3xl border-2 border-gold/60 bg-[#fbfaf5] px-6 pb-7 pt-8 text-center text-pine shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] transition hover:-translate-y-1.5 hover:border-gold">
                {/* Inner green arch, set just inside the gold edge */}
                <span aria-hidden className="pointer-events-none absolute inset-2 rounded-t-[8.5rem] rounded-b-[1.1rem] border-2 border-pine/80" />
                <div className="relative h-44 w-full">
                  <span aria-hidden className="absolute inset-x-8 bottom-1 h-5 rounded-[50%] bg-pine/25 blur-md" />
                  <Image src={d.image} alt={d.name} fill sizes="14rem" className="object-contain object-bottom transition duration-500 group-hover:scale-105" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium">{d.name}</h3>
                <p className="mt-2 max-w-[12rem] text-sm leading-6 text-pine/70">{d.blurb}</p>
                {price != null && <p className="mt-4 font-display text-2xl font-semibold text-gold-dark">{rupees(price)}</p>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 3. The menu book: words on the left, the closed book on a candle-lit table on the right */
export function MenuTeaser() {
  return (
    <section id="menu" className="relative isolate overflow-hidden bg-[#140f08] text-white">
      <div aria-hidden className="absolute inset-0 -z-20">
        <Image src="/images/lounge.jpg" alt="" fill sizes="100vw" className="object-cover opacity-35 blur-[3px] sepia-[.35]" />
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
          <OpenMenuButton className="mt-9">View Menu</OpenMenuButton>
        </Reveal>

        <Reveal className="relative flex items-end justify-center gap-6 pb-6">
          {/* Candle in a glass, glowing on the table */}
          <div aria-hidden className="relative mb-2 hidden h-28 w-20 sm:block">
            <span className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,180,80,0.45),transparent_65%)]" />
            <span className="absolute inset-x-0 bottom-0 h-20 rounded-md border border-white/25 bg-linear-to-b from-amber-200/30 to-amber-700/40 backdrop-blur-[1px]" />
            <span className={`absolute bottom-[4.2rem] left-1/2 h-7 w-3.5 -translate-x-1/2 rounded-[50%_50%_45%_45%/65%_65%_35%_35%] bg-linear-to-t from-orange-400 via-amber-200 to-white shadow-[0_0_24px_8px_rgba(255,190,90,0.7)] ${s.flame}`} />
          </div>
          <MenuTeaserBook />
        </Reveal>
      </div>
    </section>
  );
}

/* 4. The experience: four photos in a row */
export function Experience() {
  return (
    <section id="experience" className="relative isolate overflow-hidden bg-[#fbfaf5] py-24 text-pine">
      <div className="wrap">
        <Reveal className="text-center">
          <Eyebrow center light>The Experience</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium">{experience.title}</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-[1fr_1.1fr_1.25fr_1fr]">
          {experience.photos.map((p, i) => (
            <Reveal key={p.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-[0_20px_40px_-20px_rgba(18,61,42,0.6)] lg:aspect-auto lg:h-56">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-md text-center leading-7 text-pine/75">{experience.text}</p>
      </div>
    </section>
  );
}
