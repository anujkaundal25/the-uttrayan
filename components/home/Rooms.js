'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, BedDouble, Briefcase, Castle, Crown, DoorOpen, Mountain, Users, Baby } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading, { TextLink } from '@/components/ui/SectionHeading';
import { roomTypes } from '@/lib/data';

// Badge icon on each card, picked from the room name.
const badgeRules = [
  [/royal|king/i, Crown], [/villa/i, Castle], [/corporate/i, Briefcase], [/bunk/i, Baby],
  [/suite/i, Users], [/interconnected/i, DoorOpen], [/premium/i, Mountain],
];
const badgeFor = (name) => badgeRules.find(([re]) => re.test(name))?.[1] ?? BedDouble;

// "King-size bed, mountain views, smart TV and mini-fridge, and private bathroom."
const describe = (features) => {
  const list = features.slice(0, -1).map((t, i) => (i ? t[0].toLowerCase() + t.slice(1) : t));
  return `${list.slice(0, -1).join(', ')}, and ${list.at(-1)}.`;
};

// The room's "Ideal for ..." line, shown as the label on its photo.
const idealFor = (features) => features.at(-1);

const AUTOPLAY_MS = 5000;

function RoomCard({ room }) {
  const Badge = badgeFor(room.name);
  return (
    <article className="flex h-full flex-col rounded-[2rem] bg-white p-3 text-pine shadow-2xl shadow-night/25">
      <div className="relative">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem]">
          <Image src={room.img} alt={room.name} fill sizes="(min-width:768px) 34rem, 86vw" className="object-cover" />
          <span className="absolute left-4 top-4 max-w-[80%] rounded-full bg-white/90 px-4 py-2 text-sm text-pine shadow-md backdrop-blur">
            {idealFor(room.features)}
          </span>
        </div>
        <span className="absolute -bottom-7 right-6 grid size-16 place-items-center rounded-full border-4 border-white bg-pine text-gold shadow-lg" aria-hidden>
          <Badge className="size-7" strokeWidth={1.6} />
        </span>
      </div>

      <div className="flex grow flex-col px-4 pb-4 pt-6 sm:px-5">
        <h3 className="pr-16 text-3xl">{room.name}</h3>
        <p className="mt-3 line-clamp-3 grow leading-7 text-pine/70">{describe(room.features)}</p>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-pine/10 pt-5">
          <p className="leading-none">
            <span className="block text-sm text-pine/60">Starts at</span>
            <span className="mt-1 block font-display text-4xl font-semibold text-pine">
              {room.price ? `₹${room.price.toLocaleString('en-IN')}` : 'On request'}
            </span>
          </p>
          <a href={`/contact?room=${encodeURIComponent(room.name)}#book`}
            className="fill-btn inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3 font-semibold text-white [--fill:var(--color-gold)] hover:text-night">
            Book now <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Rooms() {
  const n = roomTypes.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);

  const go = (i) => setActive(((i % n) + n) % n);
  const next = () => go(active + 1);
  const prev = () => go(active - 1);

  // Turn to the next room every few seconds, unless the visitor is using the carousel or prefers less motion.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, paused]);

  // Signed distance from the front card, the short way round the ring (-4 … 4).
  const offset = (i) => {
    let d = (((i - active) % n) + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  return (
    <section id="rooms" className="sec overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'url("/bg/2.webp")' }}>
      <Reveal className="wrap">
        <SectionHeading eyebrow="Stay with us" title="Our finest rooms" action={<TextLink href="/rooms">See all {n} room types</TextLink>} />
      </Reveal>

      <div
        role="region" aria-roledescription="carousel" aria-label="Rooms" tabIndex={0}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); }}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current == null) return;
          const dx = e.clientX - startX.current; startX.current = null;
          if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        }}
        className="relative mt-4 select-none outline-none [--step:72%] [perspective:1800px] md:[--step:68%] lg:[--step:74%]">

        {/* The floor the cards stand on */}
        <div aria-hidden className="pointer-events-none absolute inset-x-[4%] bottom-0 h-40 rounded-[50%] border border-pine/15 md:inset-x-[12%]">
          <div className="absolute inset-6 rounded-[50%] border border-dashed border-gold/50" />
        </div>

        <div className="relative mx-auto grid w-[min(86vw,34rem)] place-items-stretch pb-14 pt-6 [transform-style:preserve-3d]">
          {roomTypes.map((room, i) => {
            const d = offset(i);
            const a = Math.abs(d);
            const front = d === 0;
            return (
              <div key={room.name}
                className="relative [grid-area:1/1] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(.2,.75,.25,1)]"
                style={{
                  transform: `translateX(calc(${d} * var(--step))) translateZ(${-a * 160}px) rotateY(${-Math.sign(d) * Math.min(a, 2) * 22}deg) scale(${1 - Math.min(a, 2) * 0.08})`,
                  opacity: a > 2 ? 0 : 1 - a * 0.22,
                  filter: front ? 'none' : `blur(${a * 0.6}px)`,
                  zIndex: 10 - a,
                  pointerEvents: a > 2 ? 'none' : undefined,
                }}
                aria-hidden={!front}>
                <div inert={!front} className="h-full"><RoomCard room={room} /></div>
                {!front && a <= 2 && (
                  <button type="button" tabIndex={-1} onClick={() => go(i)} aria-label={`Show ${room.name}`}
                    className="absolute inset-0 cursor-pointer rounded-[2rem] bg-white/10" />
                )}
              </div>
            );
          })}
        </div>

        <div className="relative z-20 mt-6 flex items-center justify-center gap-5">
          <button type="button" onClick={prev} aria-label="Previous room"
            className="fill-btn grid size-12 place-items-center rounded-full border border-pine/20 bg-white text-pine shadow-md [--fill:var(--color-pine)] hover:text-gold">
            <ArrowLeft className="size-5" aria-hidden />
          </button>
          <div className="flex items-center gap-2">
            {roomTypes.map((room, i) => (
              <button key={room.name} type="button" onClick={() => go(i)} aria-label={`Show ${room.name}`} aria-current={i === active}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-pine' : 'w-2.5 bg-pine/25 hover:bg-pine/50'}`} />
            ))}
          </div>
          <button type="button" onClick={next} aria-label="Next room"
            className="fill-btn grid size-12 place-items-center rounded-full border border-pine/20 bg-white text-pine shadow-md [--fill:var(--color-pine)] hover:text-gold">
            <ArrowRight className="size-5" aria-hidden />
          </button>
        </div>
        <p className="sr-only" aria-live="polite">{`${roomTypes[active].name}, room ${active + 1} of ${n}`}</p>
      </div>
    </section>
  );
}
