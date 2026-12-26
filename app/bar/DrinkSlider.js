'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { heroDrinks } from './content';
import s from './menuBook.module.css';

const EVERY = 4000; // ms each drink stays on screen

/* The drinks in the bar page hero, sliding from one to the next.
   Waits while the mouse is on it, and can be swiped on touch screens; stays still for visitors who turned animations off. */
export default function DrinkSlider() {
  const [{ active, prev, dir }, setSlide] = useState({ active: 0, prev: null, dir: 1 });
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const n = heroDrinks.length;

  const step = useCallback((d) => setSlide((c) => ({ active: (c.active + d + n) % n, prev: c.active, dir: d })), [n]);

  // "active" is listed so the wait starts again after a swipe.
  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => step(1), EVERY);
    return () => clearTimeout(timer);
  }, [active, paused, n, step]);

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Drinks at the bar"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 40) step(moved < 0 ? 1 : -1);
      }}
      className="rise relative mx-auto aspect-square w-full max-w-[34rem] touch-pan-y [animation-delay:.25s]">
      {/* Smoke curling up from the whisky glass */}
      <svg aria-hidden viewBox="0 0 200 160" className={`absolute left-[44%] top-[-4%] w-[38%] text-white/70 transition-opacity duration-500 ${heroDrinks[active].smoke ? '' : 'opacity-0'}`}>
        <defs><filter id="smoke-blur"><feGaussianBlur stdDeviation="4" /></filter></defs>
        <path className={s.smoke} d="M100 160 C 80 130, 125 110, 100 80 S 85 35, 110 5" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".5" filter="url(#smoke-blur)" />
        <path className={s.smoke2} d="M110 160 C 135 128, 90 105, 118 75 S 130 30, 96 2" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity=".4" filter="url(#smoke-blur)" />
      </svg>

      {heroDrinks.map((d, i) => (
        <div key={d.name} aria-hidden={i !== active} style={{ '--dir': dir }}
          className={`absolute inset-x-[8%] bottom-[10%] top-[6%] ${i === active ? (prev === null ? '' : s.drinkIn) : `opacity-0 ${i === prev ? s.drinkOut : ''}`}`}>
          <Image src={d.image} alt={d.alt} fill priority={i === 0} sizes="(min-width:1024px) 29rem, 80vw"
            className={`object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)] ${d.softEdges ? 'mask-radial-from-55% mask-radial-to-72%' : ''}`} />
        </div>
      ))}
    </div>
  );
}
