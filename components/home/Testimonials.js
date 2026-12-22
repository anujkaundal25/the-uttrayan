'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Contours from '@/components/ui/Contours';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { reviews } from '@/lib/data';

const pad = (n) => String(n).padStart(2, '0');

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reviewExpanded, setReviewExpanded] = useState(false);
  const go = (n) => {
    setReviewExpanded(false);
    setI((c) => (c + n + reviews.length) % reviews.length);
  };

  useEffect(() => {
    if (paused || reviews.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [paused]);

  const r = reviews[i];
  return (
    <section id="reviews" className="sec relative overflow-hidden bg-pine text-white"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Contours className="-right-20 top-0 h-full w-2/3 text-gold/10" lines={9} />
      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative aspect-3/4 overflow-hidden rounded-t-full rounded-b-[2.5rem] border border-gold/30 p-3">
            <div className="relative size-full overflow-hidden rounded-t-full rounded-b-4xl">
              {/* All photos are stacked; the active one fades and settles into place */}
              {reviews.map((rv, k) => (
                <Image key={rv.img + k} src={`/images/${rv.img ?? 'lounge'}.jpg`} alt={k === i ? (rv.alt ?? '') : ''} aria-hidden={k !== i}
                  fill sizes="(min-width:1024px) 30vw, 80vw"
                  className={`object-cover transition-all duration-1000 ease-out ${k === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`} />
              ))}
            </div>
          </div>
          <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-white px-5 py-3 text-gold shadow-lg" aria-hidden>
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="size-4 fill-current" />)}
          </div>
        </div>

        <div>
          <Eyebrow light>Guest stories</Eyebrow>
          <h2 className="mt-4 text-4xl leading-[1.05] md:text-6xl">What our guests say</h2>

          <figure aria-live="polite" className="relative mt-10 min-h-56">
            <span aria-hidden className="absolute -left-2 -top-10 font-display text-[9rem] leading-none text-gold/25">“</span>
            <div key={i} className="rise">
              <blockquote
                className={`relative font-display text-2xl leading-snug md:text-3xl ${
                  reviewExpanded ? '' : 'line-clamp-4'
                }`}
              >
                {r.text}
              </blockquote>
              <button
                type="button"
                onClick={() => setReviewExpanded((expanded) => !expanded)}
                className="mt-3 text-sm font-semibold text-gold underline underline-offset-4 transition hover:text-white"
                aria-expanded={reviewExpanded}
              >
                {reviewExpanded ? 'See less' : 'See more'}
              </button>
              <figcaption className="mt-6 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-gold font-display text-xl text-night">{r.name.charAt(0)}</span>
                <span><span className="block text-gold">{r.name}</span><span className="text-sm text-white/60">Stayed at The Uttrayan</span></span>
              </figcaption>
            </div>
          </figure>

          <div className="mt-10 flex items-center gap-6">
            <button onClick={() => go(-1)} aria-label="Previous review"
              className="grid size-12 place-items-center rounded-full border border-white/30 transition hover:border-gold hover:bg-gold hover:text-night"><ChevronLeft /></button>
            <button onClick={() => go(1)} aria-label="Next review"
              className="grid size-12 place-items-center rounded-full border border-white/30 transition hover:border-gold hover:bg-gold hover:text-night"><ChevronRight /></button>
            <div className="flex flex-1 items-center gap-4">
              <span className="font-display text-xl text-gold">{pad(i + 1)}</span>
              <span className="relative h-px flex-1 bg-white/20">
                <span className="absolute inset-y-0 left-0 bg-gold transition-all duration-500" style={{ width: `${((i + 1) / reviews.length) * 100}%` }} />
              </span>
              <span className="font-display text-xl text-white/50">{pad(reviews.length)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
