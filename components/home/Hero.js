'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import HeroTypingText from './HeroTypingText';
import HeroBookingBar from './HeroBookingBar';

// Scroll effect: the hero stays pinned while the full-screen video shrinks
// into a smaller centred frame, then the page carries on to the next section.
const SHRINK_END = 0.85; // share of the pinned scroll used for shrinking (the rest is a short hold)
const FADE_END = 0.2; // title + booking bar are gone by this point
const FRAME_HEIGHT = 0.6; // final frame height, as a share of the screen height
const FRAME_RATIO = 0.76; // final frame width / height (portrait, like the reference)
const FRAME_MAX_WIDTH = 0.8; // never wider than 80% of the screen (matters on phones)
const FRAME_DROP = 40; // nudge the final frame down a little so it sits below the header

const clamp = (n) => Math.min(Math.max(n, 0), 1);
const ease = (t) => 1 - Math.pow(1 - t, 3); // easeOutCubic

export default function Hero() {
  const section = useRef(null);
  const media = useRef(null);
  const fade = useRef([]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const el = section.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - vh;
      const p = travel > 0 ? clamp(-rect.top / travel) : 0;
      // Shrink the video frame with a clip-path (the video itself keeps its size, so it is cropped, not squashed).
      const t = ease(clamp(p / SHRINK_END));
      const h = vh * FRAME_HEIGHT;
      const w = Math.min(h * FRAME_RATIO, vw * FRAME_MAX_WIDTH);
      const x = ((vw - w) / 2) * t;
      const top = ((vh - h) / 2 + FRAME_DROP) * t;
      const bottom = ((vh - h) / 2 - FRAME_DROP) * t;
      media.current.style.clipPath = `inset(${top}px ${x}px ${bottom}px ${x}px)`;

      // Fade the title and booking bar out early in the scroll.
      const o = 1 - clamp(p / FADE_END);
      fade.current.forEach((node) => {
        if (!node) return;
        node.style.opacity = o;
        node.style.transform = `translateY(${(1 - o) * -40}px)`;
        node.style.visibility = o === 0 ? 'hidden' : '';
      });
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, []);

  return (
    // Tall section = scroll distance for the effect; the inner stage sticks to the screen meanwhile.
    <section id="home" ref={section} className="relative h-svh bg-[#173b29]/50 motion-safe:h-[250svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div ref={media} className="absolute inset-0 z-10 bg-night will-change-[clip-path]">
          <Image
            src="/images/hero-hotel.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/hero-hotel.webp"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source
              src="https://res.cloudinary.com/vy0ccmly/video/upload/v1797918839/Untitled_design_1_ormdd3.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        <div
          ref={(n) => (fade.current[0] = n)}
          className="relative z-20 flex h-full items-center justify-center px-5 text-center text-white"
        >
          <div className="rise">
            <HeroTypingText />
          </div>
        </div>

        {/* Zero-height strip along the bottom: the booking bar positions itself from here */}
        <div ref={(n) => (fade.current[1] = n)} className="absolute inset-x-0 bottom-0 z-20">
          <HeroBookingBar />
        </div>
      </div>
    </section>
  );
}
