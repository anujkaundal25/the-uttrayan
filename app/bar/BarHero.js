import Image from 'next/image';
import { Play } from 'lucide-react';
import { OpenMenuButton } from './MenuOverlay';
import { GoldSwirl } from './Sections';
import { barName, hero } from './content';
import s from './menuBook.module.css';

export default function BarHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071a12] text-white">
      {/* Right half: the bar at night, dim and warm, fading into the dark green on the left */}
      <div aria-hidden className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[64%]">
        <Image src="/images/bar.webp" alt="" fill priority sizes="64vw" className="object-cover object-[center_40%] opacity-45 blur-[2px] saturate-[1.2]" />
        <div className="absolute inset-0 bg-linear-to-r from-[#071a12] via-[#071a12]/70 to-[#071a12]/10" />
        <div className="absolute inset-0 bg-linear-to-t from-[#071a12] via-transparent to-[#071a12]/60" />
      </div>
      {/* Amber light behind the glass */}
      <div aria-hidden className="absolute right-[8%] top-[18%] -z-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(242,170,70,0.28),transparent_65%)]" />
      <GoldSwirl className="absolute -bottom-10 -left-24 -z-10 w-[46rem] text-gold/25" />

      <div className="wrap grid min-h-[44rem] items-center gap-6 pb-16 pt-36 lg:grid-cols-[1fr_1.1fr] lg:pb-10 lg:pt-32">
        <div>
          <p className="rise flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            <span aria-hidden className="h-px w-6 bg-gold/70" /> The Uttrayan <span aria-hidden className="h-px w-6 bg-gold/70" />
          </p>
          <h1 className="mt-5 font-display text-[clamp(3.5rem,8vw,6.5rem)] font-medium leading-[0.92]">
            <span className="rise block [animation-delay:.1s]">Paakuyi</span>
            <span className="rise block bg-linear-to-b from-[#f6dc8f] to-[#c9a24a] bg-clip-text text-transparent [animation-delay:.2s]">Bar</span>
          </h1>
          <p className="rise mt-7 text-2xl text-white [animation-delay:.3s]">{hero.tagline}</p>
          <p className="rise mt-4 max-w-sm leading-7 text-white/75 [animation-delay:.35s]">{hero.text}</p>

          <div className="rise mt-9 flex flex-wrap items-center gap-6 [animation-delay:.45s]">
            <OpenMenuButton>Explore Menu</OpenMenuButton>
            <a href="#experience" className="group flex items-center gap-3 text-sm text-white/90 transition hover:text-gold">
              <span className="grid size-11 place-items-center rounded-full border border-white/60 transition group-hover:border-gold">
                <Play className="ml-0.5 size-4 fill-current" aria-hidden />
              </span>
              Watch Vibe
            </a>
          </div>
        </div>

        {/* The glass on a dark marble coaster, with smoke curling up */}
        <div className="rise relative mx-auto aspect-square w-full max-w-[34rem] [animation-delay:.25s]">
          <svg aria-hidden viewBox="0 0 200 160" className="absolute left-[44%] top-[-4%] w-[38%] text-white/70">
            <defs><filter id="smoke-blur"><feGaussianBlur stdDeviation="4" /></filter></defs>
            <path className={s.smoke} d="M100 160 C 80 130, 125 110, 100 80 S 85 35, 110 5" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".5" filter="url(#smoke-blur)" />
            <path className={s.smoke2} d="M110 160 C 135 128, 90 105, 118 75 S 130 30, 96 2" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".4" filter="url(#smoke-blur)" />
          </svg>
          <Image src="/images/bar-hero-cut.webp" alt={`A signature cocktail at ${barName}, garnished with orange`} fill priority
            sizes="(min-width:1024px) 34rem, 90vw" className="object-contain object-bottom p-[8%] pb-[10%] drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]" />
        </div>
      </div>
    </section>
  );
}
