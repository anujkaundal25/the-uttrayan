'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Trees, UtensilsCrossed, Sunrise } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { Eyebrow, TextLink } from '@/components/ui/SectionHeading';
import { stats } from '@/lib/data';

const highlights = [
  [Trees, 'Carved wood and timber roofs'],
  [UtensilsCrossed, 'Home-style mountain cooking'],
  [Sunrise, 'Sunrise views from the balcony'],
];

export default function About() {
  const years = stats.find(([, l]) => /year/i.test(l))?.[0];
  const videoContainerRef = useRef(null);
  const [curtainOpen, setCurtainOpen] = useState(false);

  useEffect(() => {
    const el = videoContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCurtainOpen(true);
          observer.unobserve(el); // Trigger once when scrolled into view
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="sec relative overflow-hidden">
      <Reveal className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Arch photo/video with a round inset */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            ref={videoContainerRef}
            className="group relative aspect-4/5 overflow-hidden rounded-t-full rounded-b-[2.5rem] shadow-2xl shadow-pine/20"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/images/about-main.jpg"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
            >
              <source
                src="https://res.cloudinary.com/vy0ccmly/video/upload/v1797937939/utt_v_k15auw.mp4"
                type="video/mp4"
              />
            </video>

            {/* Auditorium Curtains */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 border-r border-gold/40 bg-pine transition-transform duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
                curtainOpen ? '-translate-x-full' : 'translate-x-0'
              }`}
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, rgba(0,0,0,0.18) 0px, transparent 18px, rgba(255,255,255,0.05) 36px)',
              }}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2 border-l border-gold/40 bg-pine transition-transform duration-[1400ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
                curtainOpen ? 'translate-x-full' : 'translate-x-0'
              }`}
              style={{
                backgroundImage:
                  'repeating-linear-gradient(-90deg, rgba(0,0,0,0.18) 0px, transparent 18px, rgba(255,255,255,0.05) 36px)',
              }}
            />
          </div>

          <div className="absolute -bottom-6 -right-2 z-20 size-44 overflow-hidden rounded-full border-[6px] border-mist shadow-xl sm:size-52 md:-right-8">
            <Image
              src="/images/about-secondary.jpg"
              alt="Balcony table facing blue ridges"
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>
          {years && (
            <div className="absolute left-5 top-10 z-20 rounded-3xl bg-pine px-6 py-5 text-white shadow-xl">
              <p className="font-display text-5xl leading-none text-gold">{years}+</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em]">
                Years of
                <br />
                hospitality
              </p>
            </div>
          )}
        </div>

        {/* Story */}
        <div>
          <Eyebrow>About us</Eyebrow>
          <h2 className="mt-4 text-4xl leading-[1.05] text-pine md:text-6xl">
            A quiet house <em className="text-gold-dark">above</em> the valley
          </h2>
          <p className="mt-6 text-lg leading-8 text-pine/75">
            The Uttrayan pairs carved wood and timber roofs with wide balconies, so the hills are never far from view.
            Settle in, eat well and let the day slow down.
          </p>
          <blockquote className="relative my-10 rounded-3xl bg-white p-7 pl-16 shadow-sm">
            <span aria-hidden className="absolute left-5 top-2 font-display text-7xl leading-none text-gold">
              “
            </span>
            <p className="font-display text-2xl text-pine">Your comfort is our main focus.</p>
          </blockquote>
          <ul className="grid gap-4 sm:grid-cols-3">
            {highlights.map(([Icon, label]) => (
              <li key={label} className="flex items-center gap-3 sm:flex-col sm:items-start">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold-dark/30 text-gold-dark">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="text-sm leading-6 text-pine">{label}</span>
              </li>
            ))}
          </ul>
          <TextLink href="#facilities" className="mt-10">
            Explore the hotel
          </TextLink>
        </div>
      </Reveal>
    </section>
  );
}