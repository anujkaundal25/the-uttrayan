'use client';

import { useEffect, useState } from 'react';

const welcome = 'Welcome to The Uttrayan';
const tagline = 'Luxury Meets Tranquility';
const fullText = `${welcome}\n${tagline}`;

export default function HeroTypingText() {
  const [visibleCharacters, setVisibleCharacters] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCharacters(fullText.length);
      setIsTyping(false);
      return;
    }

    let timer;
    let observer;
    const startTyping = () => {
      observer?.disconnect();
      let visible = 0;
      timer = window.setInterval(() => {
        visible += 1;
        setVisibleCharacters(visible);
        if (visible >= fullText.length) {
          window.clearInterval(timer);
          setIsTyping(false);
        }
      }, 75);
    };

    if (document.querySelector('[data-loader]')) {
      observer = new MutationObserver(() => {
        if (!document.querySelector('[data-loader]')) startTyping();
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    } else {
      startTyping();
    }

    return () => {
      observer?.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const typedText = fullText.slice(0, visibleCharacters);
  const [typedWelcome, typedTagline = ''] = typedText.split('\n');

  return (
    <h1
      aria-label={`${welcome}. ${tagline}`}
      className="max-w-5xl text-4xl font-semibold leading-tight sm:text-6xl md:text-7xl lg:text-8xl"
    >
      <span aria-hidden="true" className="block min-h-[1.2em] text-lg font-normal tracking-[0.16em] sm:text-2xl md:text-3xl lg:text-5xl">
        {typedWelcome}
        {isTyping && visibleCharacters <= welcome.length && <span className="ml-1 animate-pulse">|</span>}
      </span>
      <span aria-hidden="true" className="mt-3 block min-h-[1.2em] text-gold">
        {typedTagline}
        {isTyping && visibleCharacters > welcome.length && <span className="ml-1 animate-pulse">|</span>}
      </span>
    </h1>
  );
}
