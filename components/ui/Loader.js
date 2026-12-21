'use client';
import { useEffect, useRef, useState } from 'react';

// Full-screen intro: plays /loader.mp4 to the end, holds the last frame, then fades out.
// Plays once per browser session.
const HOLD_AFTER_END = 5000; // pause on the final frame before showing the site
const START_TIMEOUT = 8000;  // if the video hasn't started by then, skip the intro
const VIDEO_BG = '#113620';  // background colour inside loader.mp4

export default function Loader() {
  const [state, setState] = useState('show'); // show -> hide -> gone
  const [bg, setBg] = useState(VIDEO_BG);
  const video = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sessionStorage.getItem('loader-seen') || reduce) { setState('gone'); return; }
    document.documentElement.style.overflow = 'hidden';

    const v = video.current;
    const timers = [];
    const finish = () => setState((s) => (s === 'show' ? 'hide' : s));

    // Read the video's corner pixel so the backdrop matches it exactly.
    const sample = () => {
      try {
        const c = document.createElement('canvas'); c.width = c.height = 8;
        const ctx = c.getContext('2d'); ctx.drawImage(v, 0, 0, 8, 8);
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
        setBg(`rgb(${r},${g},${b})`);
      } catch {}
    };

    // Safety net only for a video that never starts; cleared once it plays.
    const startTimer = setTimeout(finish, START_TIMEOUT);
    const onPlaying = () => {
      clearTimeout(startTimer);
      // Backstop if 'ended' never fires (e.g. a stalled stream).
      if (v.duration) timers.push(setTimeout(onEnded, (v.duration * 1000) + 3000));
    };
    let ended = false;
    const onEnded = () => {
      if (ended) return; ended = true;
      timers.push(setTimeout(finish, HOLD_AFTER_END));
    };

    // The video autoplays straight from the HTML, before this code runs,
    // so pick up from whatever state it is already in.
    if (v.readyState >= 2) sample(); else v.addEventListener('loadeddata', sample, { once: true });
    v.addEventListener('ended', onEnded);
    v.addEventListener('error', finish);
    if (v.ended) onEnded();
    else if (!v.paused) onPlaying();
    else {
      v.addEventListener('playing', onPlaying, { once: true });
      v.play().catch(finish); // autoplay blocked: skip the intro
    }

    return () => {
      clearTimeout(startTimer);
      timers.forEach(clearTimeout);
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('ended', onEnded);
      v.removeEventListener('error', finish);
    };
  }, []);

  useEffect(() => {
    if (state === 'show') return;
    document.documentElement.style.overflow = '';
    if (state === 'hide') sessionStorage.setItem('loader-seen', '1');
    if (state === 'hide') { const t = setTimeout(() => setState('gone'), 800); return () => clearTimeout(t); }
  }, [state]);

  if (state === 'gone') return null;
  return (
    <div data-loader role="status" aria-label="Loading The Uttrayan" style={{ backgroundColor: bg }}
      className={`fixed inset-0 z-[100] grid place-items-center transition-opacity duration-700 ${state === 'hide' ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
      <video ref={video} src="/loader.mp4" muted playsInline autoPlay preload="auto" aria-hidden
        className="aspect-square w-[min(85vw,500px)]" />
    </div>
  );
}
