import Image from 'next/image';
import { ArrowDown, MessageCircle, Phone } from 'lucide-react';
import { contact, roomTypes } from '@/lib/data';
import { Ridges } from '../about/Decor';

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;
const whatsapp = `https://wa.me/${contact.tel.replace(/\D/g, '')}`;
const lowest = Math.min(...roomTypes.map((r) => r.price).filter(Boolean));

// A highlighted link inside an answer.
function A({ href, children }) {
  const external = href.startsWith('http');
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}
      className="font-semibold text-gold-dark underline decoration-gold/50 underline-offset-4 transition hover:text-pine">
      {children}
    </a>
  );
}

// Questions and answers. Everything here comes from the rest of the site; edit freely.
const faqs = [
  {
    q: 'Where is The Uttrayan?',
    a: <>We are in Purodi New, Chakrata, high in the hills of Uttarakhand: {contact.address}. <A href={directions}>Get directions on Google Maps</A>.</>,
  },
  {
    q: 'What rooms do you have, and what do they cost?',
    a: <>We have {roomTypes.length} room types, from Deluxe Rooms for couples to three-level villas for families and groups. Rates start at ₹{lowest.toLocaleString('en-IN')} and change with the season. <A href="/rooms">See every room and its rate</A>.</>,
  },
  {
    q: 'How do I book my stay?',
    a: <>The easiest way is to send us your dates through the <A href="/contact#book">booking form</A>. You can also call the front desk on <A href={`tel:${contact.tel}`}>{contact.phone}</A> or message us on <A href={whatsapp}>WhatsApp</A>. Your stay is confirmed once we reply.</>,
  },
  {
    q: 'Is there a restaurant at the hotel?',
    a: <>Yes. Paakuyi is our multi-cuisine restaurant under a timber ceiling, with home-style mountain cooking, buffet and table service. The Paakuyi Bar is open for the evening.</>,
  },
  {
    q: 'Can you host weddings and family events?',
    a: <>Yes. We host destination weddings and family celebrations, with decor, catering and rooms for your guests in one place. <A href="/contact#book">Tell us your plans</A> and we will put the details together.</>,
  },
];

/* 1. Hero: question heading on the left, arched hotel photo with a help card on the right. */
export function FaqHero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" />
      <div className="wrap grid items-center gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div>
          <nav aria-label="Breadcrumb" className="rise text-sm text-white/70">
            <a href="/" className="transition hover:text-gold">Home</a>
            <span aria-hidden className="mx-3 text-gold">/</span>
            <span aria-current="page">FAQ</span>
          </nav>
          <h1 className="mt-6 font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.9]">
            <span className="rise block">Questions,</span>
            <span className="rise block text-gold [animation-delay:.15s]">answered</span>
          </h1>
          <p className="rise mt-8 max-w-md text-lg leading-8 text-white/80 [animation-delay:.3s]">
            Everything guests usually ask before they travel: where we are, the rooms, booking, dining and events.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-4 [animation-delay:.4s]">
            <a href="#questions" className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-night [--fill:white]">
              Read the answers <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href="/contact#book" className="fill-btn rounded-full border border-white/40 px-7 py-3.5 text-white [--fill:var(--color-gold)] hover:text-night">
              Book Your Stay
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <figure style={{ animationDelay: '.15s' }}
            className="rise relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border-[6px] border-white shadow-2xl shadow-black/50">
            <Image src="/images/hero-hotel.webp" alt="The Uttrayan hotel building and entrance" fill priority sizes="(min-width:1024px) 28rem, 90vw" className="object-cover" />
          </figure>
          <a href={`tel:${contact.tel}`} style={{ animationDelay: '.45s' }}
            className="rise absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-pine shadow-xl transition hover:-translate-y-1 sm:-left-10">
            <span className="grid size-11 place-items-center rounded-full bg-pine text-gold"><Phone className="size-5" aria-hidden /></span>
            <span className="text-sm leading-tight"><strong className="block font-semibold">Still have a question?</strong>Call {contact.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* 2. The questions: a numbered pill overlapping a frosted answer card, over soft arcs. */
export function FaqList() {
  return (
    <section id="questions" aria-labelledby="faq-title" className="relative isolate scroll-mt-20 overflow-hidden bg-[#eef1ea] py-20 md:py-28">
      {/* Dotted texture and large arcs behind the cards */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(18,61,42,0.18)_1px,transparent_1px)] [background-size:18px_18px]" />
      <svg aria-hidden viewBox="0 0 600 600" fill="none" className="absolute -right-40 top-16 -z-10 w-[46rem] max-w-none text-pine/10">
        <path d="M60 600V300a240 240 0 0 1 480 0v300" stroke="currentColor" strokeWidth="90" />
        <path d="M150 600V300a150 150 0 0 1 300 0v300" stroke="#fdcb45" strokeOpacity=".18" strokeWidth="40" />
      </svg>

      <div className="wrap">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
            Frequently asked <span aria-hidden className="h-px w-10 bg-gold-dark" />
          </p>
          <h2 id="faq-title" className="mt-4 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">Good to know before you go</h2>
        </div>

        <ol className="mt-16 max-w-4xl space-y-14 md:space-y-16">
          {faqs.map(({ q, a }, i) => (
            <li key={q} className="relative">
              <h3 className="relative z-10 w-fit max-w-[92%] rounded-2xl border border-gold/50 bg-linear-to-r from-pine to-night px-6 py-4 font-body text-lg font-semibold text-white shadow-xl shadow-pine/30 md:text-xl">
                {i + 1}. {q}
              </h3>
              <div className="-mt-5 ml-6 rounded-3xl border border-pine/15 bg-white/75 px-6 pb-7 pt-10 text-lg leading-8 text-pine/85 shadow-lg shadow-pine/10 backdrop-blur-md sm:ml-16 md:ml-40 md:px-8">
                {a}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex flex-wrap items-center gap-4 rounded-3xl bg-pine px-7 py-6 text-white md:max-w-4xl">
          <p className="mr-auto text-lg">Didn&apos;t find your answer?</p>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-night [--fill:white]">
            <MessageCircle className="size-4" aria-hidden /> Message us on WhatsApp
          </a>
          <a href="/contact" className="fill-btn rounded-full border border-white/40 px-6 py-3 [--fill:var(--color-gold)] hover:text-night">Contact us</a>
        </div>
      </div>
    </section>
  );
}
