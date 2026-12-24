// Corporate Events page layout: a split hero with a framed photo, a strip of quick facts,
// numbered reasons beside a photo, an example day on a timeline, three space cards
// and an enquiry with a checklist of what to send.
// The words and photos are in lib/eventsdata.js (corporate).
import Image from 'next/image';
import { Briefcase, CheckCircle2, Mail, Phone } from 'lucide-react';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Reveal from '@/components/ui/Reveal';
import { contact, mail } from '@/lib/data';
import { Eyebrow, GoldLink, GoldSwirl } from './Venue';
import { icons } from './icons';

export default function CorporatePage({ page }) {
  const { hero, facts, why, agenda, spaces, enquiry } = page;
  return (
    <>
      <Header />
      <main>
        {/* 1. Split hero: words on the left, a photo with an offset gold frame on the right */}
        <section className="relative isolate overflow-hidden bg-pine pb-32 text-white">
          <GoldSwirl className="absolute -right-24 bottom-0 -z-10 w-[56rem] text-gold/15" />
          <div className="wrap grid items-center gap-14 pt-36 md:pt-44 lg:grid-cols-2">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-white/70">
                <a href="/" className="transition hover:text-gold">Home</a>
                <span aria-hidden className="mx-3 text-gold">/</span>
                <span aria-current="page">{hero.crumb}</span>
              </nav>
              <div className="mt-8"><Eyebrow>{hero.eyebrow}</Eyebrow></div>
              <h1 className="mt-5 font-display text-[clamp(3rem,6.5vw,5.5rem)] font-medium leading-[0.95]">
                <span className="rise block">{hero.title}</span>
                <span className="rise block italic text-gold [animation-delay:.15s]">{hero.accent}</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-white/80">{hero.text}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {hero.tags.map((t) => (
                  <li key={t} className="rounded-md border border-white/20 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-white/80">{t}</li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <GoldLink href="#enquire">Plan Your Offsite</GoldLink>
                <a href={`tel:${contact.tel}`} className="flex items-center gap-2 text-sm font-semibold text-white/85 transition hover:text-gold">
                  <Phone className="size-4" aria-hidden /> {contact.phone}
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-xl">
              <span aria-hidden className="absolute -right-4 -top-4 h-full w-full rounded-md border-2 border-gold/70" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-md shadow-2xl">
                <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="absolute -bottom-8 left-6 flex items-center gap-4 rounded-md bg-white px-5 py-4 text-pine shadow-xl">
                <span className="grid size-11 place-items-center rounded-md bg-pine text-gold"><Briefcase className="size-5" aria-hidden /></span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-pine/60">Offsites & Retreats</span>
                  <span className="font-display text-xl">Planned around your agenda</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quick facts in a white strip that overlaps the hero */}
        <section className="relative z-10 -mt-16 text-pine">
          <ul className="wrap grid gap-px overflow-hidden rounded-xl bg-pine/10 shadow-[0_20px_50px_-20px_rgba(11,42,29,0.45)] sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => {
              const Icon = icons[f.icon];
              return (
                <li key={f.label} className="flex items-center gap-4 bg-white p-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[#fbf3dc] text-gold-dark"><Icon className="size-5" aria-hidden /></span>
                  <span>
                    <span className="block font-semibold">{f.label}</span>
                    <span className="text-sm text-pine/65">{f.text}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3. Why the hills: photo on the left, numbered reasons on the right */}
        <section className="bg-white py-24 text-pine">
          <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <Image src={why.image} alt={why.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </Reveal>
            <div>
              <Eyebrow light>{why.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium leading-tight">{why.title}</h2>
              <p className="mt-5 leading-relaxed text-pine/75">{why.text}</p>
              <ol className="mt-10 space-y-6">
                {why.reasons.map((r, i) => (
                  <li key={r.title} className="flex gap-6 border-t border-pine/10 pt-6">
                    <span className="font-display text-4xl leading-none text-gold-dark">0{i + 1}</span>
                    <span>
                      <span className="block text-lg font-semibold">{r.title}</span>
                      <span className="mt-1 block text-pine/70">{r.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 4. An example day, step by step across the page */}
        <section className="bg-night py-24 text-white">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>{agenda.eyebrow}</Eyebrow>
                <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium">{agenda.title}</h2>
              </div>
              <p className="max-w-xs text-sm text-white/60">{agenda.note}</p>
            </div>
            <ol className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:before:absolute lg:before:left-0 lg:before:right-0 lg:before:top-[1.6rem] lg:before:h-px lg:before:bg-gold/30">
              {agenda.items.map((a) => {
                const Icon = icons[a.icon];
                return (
                  <li key={a.time} className="relative">
                    <span className="relative grid size-13 place-items-center rounded-full border border-gold/60 bg-night text-gold"><Icon className="size-5" aria-hidden /></span>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">{a.time}</p>
                    <h3 className="mt-1 font-display text-2xl">{a.title}</h3>
                    <p className="mt-1 text-sm text-white/65">{a.text}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 5. The spaces: three photo cards with a caption bar */}
        <section className="bg-[#fbfaf5] py-24 text-pine">
          <div className="wrap">
            <Eyebrow light>{spaces.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium">{spaces.title}</h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {spaces.items.map((s) => (
                <figure key={s.title} className="group overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_-24px_rgba(11,42,29,0.5)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <figcaption className="flex items-center justify-between gap-4 border-t-4 border-gold p-5">
                    <span>
                      <span className="block font-display text-2xl">{s.title}</span>
                      <span className="text-sm text-pine/65">{s.text}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Enquiry: what to send us, and how */}
        <section id="enquire" className="bg-white py-24 text-pine">
          <div className="wrap grid overflow-hidden rounded-2xl border border-pine/10 lg:grid-cols-2">
            <div className="p-10 sm:p-14">
              <Eyebrow light>{enquiry.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-medium sm:text-5xl">{enquiry.title}</h2>
              <p className="mt-4 text-pine/75">{enquiry.text}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {enquiry.checklist.map((c) => (
                  <li key={c} className="flex items-center gap-3"><CheckCircle2 className="size-5 shrink-0 text-gold-dark" aria-hidden /> {c}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center gap-4 bg-pine p-10 text-white sm:p-14">
              <p className="font-display text-3xl">Talk to our events team</p>
              <a href={mail(enquiry.subject)} className="flex items-center gap-4 rounded-lg bg-white/5 p-4 transition hover:bg-white/10">
                <span className="grid size-11 place-items-center rounded-md bg-gold text-night"><Mail className="size-5" aria-hidden /></span>
                <span><span className="block text-xs uppercase tracking-[0.2em] text-white/60">Email</span>{contact.email}</span>
              </a>
              <a href={`tel:${contact.tel}`} className="flex items-center gap-4 rounded-lg bg-white/5 p-4 transition hover:bg-white/10">
                <span className="grid size-11 place-items-center rounded-md bg-gold text-night"><Phone className="size-5" aria-hidden /></span>
                <span><span className="block text-xs uppercase tracking-[0.2em] text-white/60">Call</span>{contact.phone}</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
