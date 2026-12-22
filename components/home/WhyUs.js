import Image from 'next/image';
import { ArrowRight, Check, BedDouble, Utensils, Mountain, Wine, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { Eyebrow, TextLink } from '@/components/ui/SectionHeading';
import { stats } from '@/lib/data';

const reasons = [
  'Wood-lined rooms with balcony and valley views',
  'Fresh, home-style meals at our restaurant and terrace',
  'Quiet mountain setting, easy to reach by road',
];
const perks = [[BedDouble, 'Cosy rooms'], [Utensils, 'Dining'], [Mountain, 'Valley views'], [Wine, 'Bar and lounge']];

// Text set around a circle, turning slowly.
function Badge() {
  const text = 'Premium service • Best facilities • ';
  return (
    <div className="relative size-32 md:size-36">
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full text-white" aria-hidden>
        <defs><path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text fontSize="10.5" fill="currentColor" className="uppercase"><textPath href="#badge-circle" textLength="286" lengthAdjust="spacing">{text}</textPath></text>
      </svg>
      <Sparkles className="absolute inset-0 m-auto size-10 fill-gold text-gold" aria-hidden />
      <span className="sr-only">Premium service, best facilities</span>
    </div>
  );
}

// Flowing lines, like contour lines on a hill map.
function Contours() {
  return (
    <svg viewBox="0 0 220 200" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden
      className="pointer-events-none absolute -bottom-2 right-0 h-full w-auto text-gold/40">
      {[0, 14, 28, 42].map((o) => (
        <path key={o} d={`M${220} ${20 + o} C ${160} ${40 + o}, ${130 - o / 2} ${10 + o}, ${110 - o / 2} ${60 + o} S ${60 + o} ${120}, ${90 - o / 3} ${200}`} />
      ))}
    </svg>
  );
}

export default function WhyUs() {
  const guests = stats.find(([, label]) => /guest/i.test(label))?.[0] ?? 1000;
  return (
    <section id="why-us" className="sec bg-mist">
      <Reveal className="wrap grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Photo card */}
        <div className="group relative min-h-[28rem] overflow-hidden rounded-[2.5rem] md:min-h-[36rem]">
          <Image src="/images/terrace.jpg" alt="Open-air terrace with tables facing the mountains" fill sizes="(min-width:1024px) 50vw, 100vw" className="zoom" />
          <div className="absolute inset-0 bg-linear-to-t from-night/85 via-night/20 to-transparent" />
          <div className="absolute left-8 top-1/2 -translate-y-1/2 md:left-12"><Badge /></div>
          <h3 className="absolute inset-x-8 bottom-10 text-4xl text-white md:inset-x-12 md:bottom-14 md:text-5xl">
            Exclusive mountain stay,<br />service at its best
          </h3>
        </div>

        {/* Text and visitor card */}
        <div className="flex flex-col justify-between gap-10">
          <div>
            <Eyebrow>Why choose us</Eyebrow>
            <h2 className="mt-4 text-4xl leading-[1.05] text-pine md:text-5xl">Want to ask about a reservation or anything else?</h2>
            <p className="mt-5 max-w-xl leading-7 text-pine/70">
              We are a small mountain hotel, so you speak to the same people who look after your room, your meals and your plans for the day.
            </p>
            <ul className="mt-6 space-y-3">
              {reasons.map((r) => (
                <li key={r} className="flex items-start gap-3 text-pine">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold text-night"><Check className="size-3.5" strokeWidth={3} aria-hidden /></span>{r}
                </li>
              ))}
            </ul>
            <TextLink href="#contact" className="mt-8">Contact us</TextLink>
          </div>

          <a href="#contact" className="open-card group/card relative block overflow-hidden rounded-[2.5rem] bg-pine p-8 text-white transition duration-500 hover:shadow-2xl hover:shadow-pine/30 md:p-12">
            <Contours />
            <p className="relative text-sm uppercase tracking-[0.3em] text-white/80">Has been visited by</p>
            <p className="relative mt-3 font-display text-5xl md:text-6xl">{guests.toLocaleString('en-IN')}+ <span className="text-gold">guests</span></p>
            <p className="relative mt-3 text-white/80">Families, couples and travellers who came for the views and stayed for the calm.</p>
            <div className="relative mt-10 flex items-center justify-between gap-4">
              <ul className="flex -space-x-3">
                {perks.map(([Icon, label]) => (
                  <li key={label} title={label} className="grid size-14 place-items-center rounded-full border-2 border-white bg-night text-gold">
                    <Icon className="size-6" aria-hidden /><span className="sr-only">{label}</span>
                  </li>
                ))}
              </ul>
              <span className="grid size-14 place-items-center rounded-full border border-white/40 transition duration-300 group-hover/card:border-gold group-hover/card:bg-gold group-hover/card:text-night">
                <ArrowRight className="size-6 transition group-hover/card:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
