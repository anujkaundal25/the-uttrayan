'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { FaWhatsapp, FaInstagram, FaFacebookF, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { IoChatbubbleEllipsesOutline, IoClose } from 'react-icons/io5';
import { contact, mail, social } from '@/lib/data';

const links = [
  {
    label: 'WhatsApp',
    href: `https://wa.me/${contact.tel.replace(/\D/g, '')}`,
    external: true,
    icon: <FaWhatsapp className="size-5" aria-hidden="true" />,
  },
  {
    label: 'Instagram',
    href: social.instagram,
    external: true,
    icon: <FaInstagram className="size-5" aria-hidden="true" />,
  },
  {
    label: 'Facebook',
    href: social.facebook,
    external: true,
    icon: <FaFacebookF className="size-4" aria-hidden="true" />,
  },
  {
    label: 'Call',
    href: `tel:${contact.tel}`,
    external: false,
    icon: <FaPhoneAlt className="size-4" aria-hidden="true" />,
  },
  {
    label: 'Email',
    href: mail('Hello from your website'),
    external: false,
    icon: <FaEnvelope className="size-4" aria-hidden="true" />,
  },
];

// Fine dust/pin specks that drift gently upward and sideways as the icon dissolves
function createDustSpecks(count = 18) {
  return Array.from({ length: count }, (_, i) => {
    const spreadX = (Math.random() - 0.5) * 34;
    const driftY = -12 - Math.random() * 28;
    const startX = (Math.random() - 0.5) * 26;
    const startY = (Math.random() - 0.5) * 26;
    return {
      id: `${i}-${Math.random().toString(36).slice(2, 7)}`,
      startX,
      startY,
      dx: spreadX,
      dy: driftY,
      size: 1.5 + Math.random() * 2.2,
      delay: Math.random() * 140,
      duration: 420 + Math.random() * 240,
    };
  });
}

export default function FloatingContactLinks() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosingSequence, setIsClosingSequence] = useState(false);
  const [closingIndices, setClosingIndices] = useState([]);
  const [dustByIndex, setDustByIndex] = useState({});
  const timersRef = useRef([]);

  // Start open: the links slide in just after the page loads and stay out until the visitor closes them.
  useEffect(() => {
    const t = setTimeout(() => setIsOpen(true), 400);
    return () => clearTimeout(t);
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const handleToggle = useCallback(() => {
    clearTimers();

    if (isClosingSequence) {
      setIsOpen(false);
      setIsClosingSequence(false);
      setDustByIndex({});
      setClosingIndices([]);
      return;
    }

    if (isOpen) {
      setIsClosingSequence(true);
      setDustByIndex({});
      setClosingIndices([]);

      // Dissolve in visual order, starting with WhatsApp at the top.
      const stepMs = 180;
      links.forEach((_, idx) => {
        const startAt = idx * stepMs;

        const tStart = setTimeout(() => {
          setDustByIndex((prev) => ({ ...prev, [idx]: createDustSpecks(18) }));
          setClosingIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
        }, startAt);

        const tClear = setTimeout(() => {
          setDustByIndex((prev) => {
            const next = { ...prev };
            delete next[idx];
            return next;
          });
        }, startAt + 720);

        timersRef.current.push(tStart, tClear);
      });
      const tFinish = setTimeout(() => {
        setIsOpen(false);
        setIsClosingSequence(false);
        setClosingIndices([]);
        setDustByIndex({});
        timersRef.current = [];
      }, (links.length - 1) * stepMs + 720);
      timersRef.current.push(tFinish);
    } else {
      setClosingIndices([]);
      setDustByIndex({});
      setIsOpen(true);
    }
  }, [clearTimers, isClosingSequence, isOpen]);

  const hasActiveIcons = isOpen || closingIndices.length > 0;

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:bottom-7 sm:right-6">
      <nav
        aria-label="Contact and social links"
        aria-hidden={!isOpen}
        className={`flex flex-col gap-3 ${
          hasActiveIcons ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {links.map(({ label, href, external, icon }, index) => {
          const isClosing = closingIndices.includes(index);
          const specks = dustByIndex[index] ?? [];
          const openDelayMs = isOpen && !isClosingSequence ? (links.length - 1 - index) * 50 : 0;

          return (
            <div key={label} className="relative flex items-center justify-center">
              {/* Dust / pin particles */}
              {isClosing &&
                specks.map((s) => (
                  <span
                    key={s.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full bg-gold/90"
                    style={{
                      width: `${s.size}px`,
                      height: `${s.size}px`,
                      '--sx': `${s.startX}px`,
                      '--sy': `${s.startY}px`,
                      '--dx': `${s.dx}px`,
                      '--dy': `${s.dy}px`,
                      animation: `dust-dissolve ${s.duration}ms ease-out ${s.delay}ms forwards`,
                    }}
                  />
                ))}

              <a
                aria-label={label}
                title={label}
                href={href}
                tabIndex={isOpen && !isClosingSequence ? 0 : -1}
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                style={{ transitionDelay: isOpen ? `${openDelayMs}ms` : '0ms' }}
                className={`grid size-11 place-items-center rounded-full border border-gold/60 bg-night text-gold shadow-lg transition-all ease-out hover:scale-110 hover:bg-gold hover:text-night focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isClosing
                    ? 'pointer-events-none scale-50 opacity-0 blur-[2px] duration-300'
                    : isOpen
                    ? 'translate-y-0 scale-100 opacity-100 duration-300'
                    : 'pointer-events-none translate-y-5 scale-75 opacity-0 duration-200'
                }`}
              >
                {icon}
              </a>
            </div>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isOpen ? 'Close contact links' : 'Open contact links'}
        aria-expanded={isOpen}
        className="grid size-12 place-items-center rounded-full border border-gold bg-gold text-night shadow-xl transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <span
          className={`transition-transform duration-300 ${
            isOpen ? 'rotate-90' : 'rotate-0'
          }`}
        >
          {isOpen ? (
            <IoClose className="size-6" aria-hidden="true" />
          ) : (
            <IoChatbubbleEllipsesOutline className="size-6" aria-hidden="true" />
          )}
        </span>
      </button>

      <style jsx>{`
        @keyframes dust-dissolve {
          0% {
            transform: translate(var(--sx), var(--sy)) scale(1);
            opacity: 0.95;
          }
          100% {
            transform: translate(calc(var(--sx) + var(--dx)), calc(var(--sy) + var(--dy)))
              scale(0);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}