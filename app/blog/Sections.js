'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowDown, Mountain, Utensils, Luggage, Mail, Phone, MapPin } from 'lucide-react';
import { posts, contact, mail } from '@/lib/data';
import { Sprig } from '../about/Decor';

const CREAM = 'bg-[#f6f0e4]';
const tagIcons = { Views: Mountain, Dining: Utensils, Travel: Luggage };

// Small gold label followed by a short rule.
function Kicker({ children, light = false }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? 'text-gold' : 'text-gold-dark'}`}>
      {children}
      <span aria-hidden className={`h-px w-10 ${light ? 'bg-gold' : 'bg-gold-dark'}`} />
    </p>
  );
}

// A title whose last word is set in gold italics, like "An evening on the balcony".
function SplitTitle({ text, light = false, className = '' }) {
  const words = text.split(' ');
  const last = words.pop();
  return (
    <h2 className={`font-display font-medium leading-[1.05] ${light ? 'text-white' : 'text-night'} ${className}`}>
      {words.join(' ')} <em className={light ? 'text-gold' : 'text-gold-dark'}>{last}</em>
    </h2>
  );
}

// The rest of a post, opened in place by its "Read more" button.
function ReadMore({ post, id }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div id={id} className={`grid transition-[grid-template-rows] duration-500 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden" inert={!open}>
          <p className="pt-3 leading-7 text-pine/80">{post.more}</p>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="fill-btn mt-5 inline-flex items-center gap-2 rounded-full border border-gold-dark/60 px-5 py-2 text-sm text-pine [--fill:var(--color-pine)] hover:text-gold"
      >
        {open ? 'Show less' : 'Read more'} <ArrowRight className={`size-4 transition-transform ${open ? '-rotate-90' : ''}`} aria-hidden />
      </button>
    </>
  );
}

// Wavy cream edge with a thin gold line, along the bottom of a dark section.
function Wave() {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 bottom-0 block h-16 w-full md:h-24">
      <path fill="#f6f0e4" d="M0 70C180 120 360 20 620 50S1080 120 1440 30V120H0Z" />
      <path fill="none" stroke="#fdcb45" strokeOpacity="0.7" strokeWidth="2" d="M0 90C240 130 420 40 640 66S1100 124 1440 46" />
    </svg>
  );
}

/* 1. Hero: "Notes from the hills" on dark green, balcony at dusk on the right. */
export function BlogHero() {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <div aria-hidden className="absolute inset-y-0 right-0 w-full md:w-[64%]">
        <Image src="/images/about-main.jpg" alt="" fill priority sizes="(min-width:768px) 64vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-night via-night/55 to-transparent max-md:bg-night/70" />
      </div>
      <div className="wrap relative pb-36 pt-40 md:pb-44 md:pt-48">
        <Kicker light>Our blog</Kicker>
        <h1 className="rise mt-5 font-display text-6xl font-medium leading-[0.95] md:text-8xl">
          Notes from
          <em className="block text-gold">the hills</em>
        </h1>
        <p className="rise mt-6 max-w-sm text-lg leading-8 text-white/85 [animation-delay:.15s]">
          Travel tips, slow mornings and small stories from our corner of Chakrata.
        </p>
        <a href="#stories" className="rise group mt-8 inline-flex items-center gap-3 [animation-delay:.3s]">
          <span className="grid size-11 place-items-center rounded-full bg-gold text-night transition group-hover:translate-y-1">
            <ArrowDown className="size-4" aria-hidden />
          </span>
          Explore stories
        </a>
      </div>
      <Wave />
    </section>
  );
}

/* 2. Featured story beside a large photo with a round badge. */
export function FeaturedStory() {
  const [post] = posts;
  if (!post) return null;
  return (
    <section id="stories" className={`relative overflow-hidden ${CREAM} pb-12 pt-12 md:pt-16`}>
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Kicker>Stay inspired</Kicker>
          <SplitTitle text={post.title} className="mt-5 text-5xl md:text-6xl" />
          <p className="mt-5 max-w-md text-lg leading-8 text-pine/80">{post.text}</p>
          <div className="max-w-md"><ReadMore post={post} id="featured-more" /></div>
        </div>
        <div className="relative">
          <Sprig className="pointer-events-none absolute -left-10 -top-6 z-10 hidden h-48 w-28 text-[#6f7b4f] lg:block" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem_7rem_2.5rem_2.5rem] shadow-2xl shadow-pine/25">
            <Image src={`/images/${post.img}.jpg`} alt={post.title} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <span className="absolute -right-3 -top-6 grid size-24 place-items-center rounded-full border-4 border-[#f6f0e4] bg-pine text-center text-xs uppercase leading-tight tracking-[0.15em] text-gold shadow-xl">
            <span><Mountain className="mx-auto mb-1 size-5" aria-hidden />{post.tag}</span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* 3. The other posts as cards with a category chip. */
export function StoryCards() {
  const [, ...rest] = posts;
  return (
    <section aria-label="More stories" className={`${CREAM} pb-20 pt-6`}>
      <ul className="wrap grid gap-8 md:grid-cols-2">
        {rest.map((post) => {
          const Icon = tagIcons[post.tag] ?? Mountain;
          return (
            <li key={post.title} className="relative overflow-hidden rounded-3xl border border-gold-dark/20 bg-white/70 shadow-lg shadow-pine/10">
              <div className="relative aspect-[16/9]">
                <Image src={`/images/${post.img}.jpg`} alt={post.title} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-sm text-pine shadow">
                  <Icon className="size-4 text-gold-dark" aria-hidden />{post.tag}
                </span>
              </div>
              <div className="relative p-7">
                {/* Faint mountain line drawing in the corner */}
                <svg viewBox="0 0 120 50" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden className="absolute bottom-5 right-6 h-10 w-24 text-gold-dark/40">
                  <path d="M2 48 34 14 52 32 74 6 118 48" strokeLinejoin="round" />
                </svg>
                <h3 className="font-display text-3xl font-medium text-night">{post.title}</h3>
                <p className="mt-2 text-pine/80">{post.text}</p>
                <ReadMore post={post} id={`more-${post.img}`} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* 4. Rounded dark panel over the forest: plan your stay, with contact details. */
export function PlanYourStay() {
  const rows = [
    [MapPin, 'Address', contact.address, null],
    [Phone, 'Phone', contact.phone, `tel:${contact.tel}`],
    [Mail, 'Email', contact.email, mail('Enquiry')],
  ];
  return (
    <section className={`${CREAM} px-5 pb-20`}>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-night text-white">
        <Image src="/gallery/9.webp" alt="" fill sizes="(min-width:1152px) 1152px, 100vw" className="object-cover object-[center_70%]" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-night via-night/85 to-night/40" />
        <div className="relative grid items-center gap-10 px-8 py-12 md:px-14 md:py-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Kicker light>Plan your stay</Kicker>
            <SplitTitle text="Your mountain escape awaits" light className="mt-4 text-5xl md:text-6xl" />
            <p className="mt-4 max-w-md text-white/80">Ask us about rooms, dates or anything else before you travel. We usually reply the same day.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={mail('Enquiry')} className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-night [--fill:white]">
                Send an enquiry <ArrowRight className="size-4" aria-hidden />
              </a>
              <a href={`tel:${contact.tel}`} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 transition hover:border-gold hover:text-gold">
                <Phone className="size-4" aria-hidden /> Call us
              </a>
            </div>
          </div>
          <address className="not-italic rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md md:p-8">
            <ul className="divide-y divide-white/15">
              {rows.map(([Icon, label, value, href]) => (
                <li key={label} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-night"><Icon className="size-5" aria-hidden /></span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.2em] text-white/60">{label}</span>
                    {href ? <a href={href} className="break-all hover:text-gold">{value}</a> : <span>{value}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </div>
    </section>
  );
}
