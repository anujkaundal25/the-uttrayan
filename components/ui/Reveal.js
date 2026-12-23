'use client';
import { useEffect, useRef, useState } from 'react';

const CARD_STAGGER = 120; // ms between cards that come into view together

export default function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); o.disconnect(); } }, { threshold: 0.1 });
    o.observe(el);

    // Each card inside opens on its own when it scrolls into view, so cards lower on the page
    // aren't already finished by the time the visitor reaches them.
    const cards = el.querySelectorAll('.open-card');
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            entry.target.style.setProperty('--card-delay', `${i * CARD_STAGGER}ms`);
            // A data attribute, not a class: React rewrites className on re-render and would drop it.
            entry.target.setAttribute('data-card-in', '');
            cardObserver.unobserve(entry.target);
          });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    cards.forEach((card) => cardObserver.observe(card));

    return () => { o.disconnect(); cardObserver.disconnect(); };
  }, []);

  return <div ref={ref} className={`reveal ${show ? 'in' : ''} ${className}`}>{children}</div>;
}
