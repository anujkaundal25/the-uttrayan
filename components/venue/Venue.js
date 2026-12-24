// Sections shared by the Restaurant, Weddings, Corporate Events and Birthday Parties pages,
// in the same dark-green, white and gold style as the Bar page.
// Dark sections and white sections alternate down each page.
import Image from 'next/image';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { contact, mail } from '@/lib/data';

/* Thin gold curves that sweep across the dark sections */
export function GoldSwirl({ className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 800 300" fill="none" className={`pointer-events-none ${className}`}>
      <path d="M0 260 C 180 120, 360 300, 560 150 S 760 40, 800 20" stroke="currentColor" strokeWidth="1.2" />
      <path d="M0 280 C 200 150, 380 320, 580 170 S 770 70, 800 50" stroke="currentColor" strokeWidth="0.8" opacity=".7" />
      <path d="M0 300 C 220 180, 400 340, 600 195 S 780 100, 800 85" stroke="currentColor" strokeWidth="0.6" opacity=".45" />
    </svg>
  );
}

/* Small gold label with lines: "— OUR MENU —". light: for white sections. */
export function Eyebrow({ children, center = false, light = false }) {
  const line = light ? 'bg-gold-dark/50' : 'bg-gold/60';
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] ${light ? 'text-gold-dark' : 'text-gold'} ${center ? 'justify-center' : ''}`}>
      {center && <span aria-hidden className={`h-px w-8 ${line}`} />}
      {children}
      <span aria-hidden className={`h-px w-8 ${line}`} />
    </p>
  );
}

/* Leaves in the corner of a white section */
export function Leaves({ className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 200 300" className={`pointer-events-none ${className}`}>
      <g fill="currentColor">
        <path d="M190 20 C 120 40, 90 100, 120 150 C 160 120, 190 80, 190 20Z" />
        <path d="M200 140 C 130 150, 100 200, 125 250 C 170 230, 200 190, 200 140Z" />
        <path d="M150 90 C 90 80, 40 110, 30 160 C 85 165, 130 135, 150 90Z" opacity=".8" />
        <path d="M170 210 C 110 210, 70 245, 65 295 C 120 290, 160 260, 170 210Z" opacity=".7" />
      </g>
    </svg>
  );
}

/* Gold pill link, the twin of the Bar page's "Explore Menu" button */
export function GoldLink({ href, children, className = '' }) {
  return (
    <a href={href}
      className={`group inline-flex items-center gap-2 rounded-full bg-linear-to-b from-[#f3d27a] to-[#c9a24a] px-6 py-3 text-sm font-semibold text-night shadow-[0_8px_24px_-8px_rgba(253,203,69,0.6)] transition hover:brightness-110 ${className}`}>
      {children}
      <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
    </a>
  );
}

/* Outline link beside the gold one */
export function GhostLink({ href, Icon, children }) {
  return (
    <a href={href} className="group flex items-center gap-3 text-sm text-white/90 transition hover:text-gold">
      <span className="grid size-11 place-items-center rounded-full border border-white/60 transition group-hover:border-gold">
        <Icon className="size-4" aria-hidden />
      </span>
      {children}
    </a>
  );
}

/* 1. Dark hero: words on the left, an arched photo with a gold outline and badge on the right.
   actions: the buttons under the text. */
export function VenueHero({ crumb, eyebrow, title, accent, tagline, text, image, imageAlt, badge, actions }) {
  const BadgeIcon = badge?.Icon;
  return (
    <section className="relative isolate overflow-hidden bg-[#071a12] text-white">
      <div aria-hidden className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[62%]">
        <Image src={image} alt="" fill priority sizes="62vw" className="object-cover opacity-25 blur-[3px]" />
        <div className="absolute inset-0 bg-linear-to-r from-[#071a12] via-[#071a12]/80 to-[#071a12]/30" />
        <div className="absolute inset-0 bg-linear-to-t from-[#071a12] via-transparent to-[#071a12]/70" />
      </div>
      <div aria-hidden className="absolute right-[10%] top-[16%] -z-10 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(242,170,70,0.22),transparent_65%)]" />
      <GoldSwirl className="absolute -bottom-10 -left-24 -z-10 w-[46rem] text-gold/25" />

      <div className="wrap grid items-center gap-14 pb-20 pt-36 lg:grid-cols-[1fr_1fr] lg:pt-40">
        <div>
          <nav aria-label="Breadcrumb" className="rise text-sm text-white/60">
            <a href="/" className="transition hover:text-gold">Home</a>
            <span aria-hidden className="mx-3 text-gold">/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
          <div className="rise mt-6 [animation-delay:.05s]"><Eyebrow>{eyebrow}</Eyebrow></div>
          <h1 className="mt-5 font-display text-[clamp(3.25rem,7.5vw,6.25rem)] font-medium leading-[0.92]">
            <span className="rise block [animation-delay:.1s]">{title}</span>
            <span className="rise block bg-linear-to-b from-[#f6dc8f] to-[#c9a24a] bg-clip-text text-transparent [animation-delay:.2s]">{accent}</span>
          </h1>
          <p className="rise mt-7 text-2xl text-white [animation-delay:.3s]">{tagline}</p>
          <p className="rise mt-4 max-w-md leading-7 text-white/75 [animation-delay:.35s]">{text}</p>
          <div className="rise mt-9 flex flex-wrap items-center gap-6 [animation-delay:.45s]">{actions}</div>
        </div>

        <div className="rise relative mx-auto w-full max-w-md [animation-delay:.25s]">
          <span aria-hidden className="absolute -right-5 -top-5 bottom-5 left-5 rounded-t-full border border-gold/45" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-gold/60 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width:1024px) 28rem, 90vw" className="hero-zoom object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
          </div>
          {badge && (
            <div className="absolute -left-6 bottom-[14%] grid size-32 place-items-center rounded-full bg-linear-to-br from-[#f3d27a] to-[#b98f36] p-4 text-center text-night shadow-[0_18px_40px_-10px_rgba(0,0,0,0.8)] ring-4 ring-[#071a12]">
              <span>
                <BadgeIcon className="mx-auto size-7" strokeWidth={1.4} aria-hidden />
                <span className="mt-1 block text-xs font-semibold leading-tight">{badge.label}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* 2. White section: arched photo with a gold badge, the story and a list of features with icons.
   features: [{ Icon, label }] */
export function AboutSplit({ id, image, imageAlt, badge, eyebrow, title, paragraphs, features }) {
  const BadgeIcon = badge?.Icon;
  return (
    <section id={id} className="relative isolate overflow-hidden bg-[#fbfaf5] py-24 text-pine lg:py-28">
      <Leaves className="absolute -right-6 top-10 -z-10 w-52 text-pine/10" />
      <div className="wrap grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-md">
          <span aria-hidden className="absolute -left-5 -top-5 bottom-5 right-5 rounded-t-full border border-gold-dark/40" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full border border-gold/50 shadow-[0_30px_60px_-24px_rgba(18,61,42,0.55)]">
            <Image src={image} alt={imageAlt} fill sizes="(min-width:1024px) 28rem, 90vw" className="object-cover" />
          </div>
          {badge && (
            <div className="absolute -right-8 bottom-[22%] grid size-36 place-items-center rounded-full bg-linear-to-br from-[#f3d27a] to-[#b98f36] p-4 text-center text-night shadow-[0_18px_40px_-10px_rgba(18,61,42,0.6)] ring-4 ring-[#fbfaf5]">
              <span>
                <BadgeIcon className="mx-auto size-8" strokeWidth={1.4} aria-hidden />
                <span className="mt-1 block text-sm font-semibold leading-tight">{badge.label}</span>
              </span>
            </div>
          )}
        </Reveal>

        <Reveal>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-md font-display text-[clamp(2.5rem,4.5vw,3.5rem)] font-medium leading-[1.05]">{title}</h2>
          {paragraphs.map((p) => <p key={p.slice(0, 24)} className="mt-6 max-w-md leading-8 text-pine/75">{p}</p>)}
          <ul className="mt-9 space-y-4">
            {features.map(({ Icon, label, text }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-dark/50 bg-pine text-gold">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-pine">{label}</span>
                  {text && <span className="block text-sm text-pine/65">{text}</span>}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* 3. Dark section: white arched cards with a gold edge and a green inner line.
   cards: [{ title, text, Icon?, image?, list?: [..], foot? }] */
export function ArchCards({ id, eyebrow, title, intro, cards }) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-[#0b2318] py-24 text-white">
      <GoldSwirl className="absolute -left-20 -top-16 -z-10 w-[60rem] text-gold/20" />
      <div className="wrap">
        <Reveal className="text-center">
          <Eyebrow center>{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium text-[#f3d27a]">{title}</h2>
          {intro && <p className="mx-auto mt-4 max-w-xl leading-7 text-white/70">{intro}</p>}
        </Reveal>
        <div className={`mt-14 grid gap-6 sm:grid-cols-2 ${cards.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
          {cards.map(({ title: t, text, Icon, image, imageAlt, dish, list, foot }) => (
            <Reveal key={t}
              className="group relative flex flex-col items-center rounded-t-[9rem] rounded-b-3xl border-2 border-gold/60 bg-[#fbfaf5] px-7 pb-8 pt-9 text-center text-pine shadow-[0_24px_50px_-20px_rgba(0,0,0,0.9)] transition hover:-translate-y-1.5 hover:border-gold">
              <span aria-hidden className="pointer-events-none absolute inset-2 rounded-t-[8.5rem] rounded-b-[1.1rem] border-2 border-pine/80" />
              {dish ? (
                // A round dish photo with a transparent background
                <span className="relative mt-1 block size-36">
                  <Image src={dish} alt={imageAlt ?? ''} fill sizes="9rem"
                    className="object-contain drop-shadow-[0_14px_18px_rgba(18,61,42,0.35)]" />
                </span>
              ) : image ? (
                <div className="relative h-40 w-full overflow-hidden rounded-t-full">
                  <Image src={image} alt={imageAlt ?? ''} fill sizes="18rem" className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
              ) : (
                <span className="relative mt-4 grid size-24 place-items-center rounded-full border border-gold-dark/45 bg-pine text-gold shadow-[0_12px_24px_-10px_rgba(18,61,42,0.7)]">
                  <span aria-hidden className="absolute inset-1.5 rounded-full border border-dashed border-gold/35" />
                  <Icon className="size-10" strokeWidth={1.2} aria-hidden />
                </span>
              )}
              <h3 className="relative mt-6 font-display text-2xl font-medium">{t}</h3>
              {text && <p className="relative mt-2 max-w-[15rem] text-sm leading-6 text-pine/70">{text}</p>}
              {list && (
                <ul className="relative mt-4 w-full space-y-1.5 text-sm text-pine/80">
                  {list.map((d) => (
                    <li key={d} className="flex items-center justify-center gap-2">
                      <span aria-hidden className="size-1 rotate-45 bg-gold-dark" />{d}
                    </li>
                  ))}
                </ul>
              )}
              {foot && <p className="relative mt-5 font-display text-lg font-semibold text-gold-dark">{foot}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. White section: a row of photos, each with an optional label and line of text.
   photos: [{ src, alt, label?, title?, text? }] */
export function PhotoRow({ id, eyebrow, title, text, photos }) {
  const captioned = photos.some((p) => p.title);
  return (
    <section id={id} className="relative isolate overflow-hidden bg-[#fbfaf5] py-24 text-pine">
      <div className="wrap">
        <Reveal className="text-center">
          <Eyebrow center light>{eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.25rem)] font-medium">{title}</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p) => (
            <Reveal key={p.src + (p.title ?? '')} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-white shadow-[0_20px_40px_-20px_rgba(18,61,42,0.6)] lg:aspect-[4/5]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                {p.label && (
                  <span className="absolute left-3 top-3 rounded-full bg-pine/85 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur">
                    {p.label}
                  </span>
                )}
              </div>
              {captioned && (
                <div className="mt-4 px-1">
                  <h3 className="font-display text-2xl font-medium">{p.title}</h3>
                  {p.text && <p className="mt-1 text-sm leading-6 text-pine/70">{p.text}</p>}
                </div>
              )}
            </Reveal>
          ))}
        </div>
        {text && <p className="mx-auto mt-10 max-w-md text-center leading-7 text-pine/75">{text}</p>}
      </div>
    </section>
  );
}

/* 5. Dark band that asks guests to get in touch: email and phone */
export function EnquiryBand({ id = 'enquire', eyebrow, title, text, subject, image }) {
  return (
    <section id={id} className="relative isolate overflow-hidden bg-[#140f08] text-white">
      <div aria-hidden className="absolute inset-0 -z-20">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-30 blur-[2px]" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0b1a12] via-[#0b1a12]/85 to-[#0b1a12]/50" />
      </div>
      <GoldSwirl className="absolute -left-24 bottom-0 -z-10 w-[44rem] text-gold/20" />
      <div className="wrap grid items-center gap-10 py-24 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-lg font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-medium leading-[1.05]">{title}</h2>
          <p className="mt-6 max-w-md leading-8 text-white/80">{text}</p>
        </Reveal>
        <Reveal className="flex flex-col gap-4 sm:flex-row lg:flex-col lg:items-start">
          <GoldLink href={mail(subject)}>Send an Enquiry</GoldLink>
          <a href={`tel:${contact.tel}`} className="group inline-flex items-center gap-3 text-white/90 transition hover:text-gold">
            <span className="grid size-11 place-items-center rounded-full border border-white/50 transition group-hover:border-gold">
              <Phone className="size-4" aria-hidden />
            </span>
            {contact.phone}
          </a>
          <a href={mail(subject)} className="group inline-flex items-center gap-3 break-all text-white/90 transition hover:text-gold">
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/50 transition group-hover:border-gold">
              <Mail className="size-4" aria-hidden />
            </span>
            {contact.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
