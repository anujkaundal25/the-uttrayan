// Weddings page layout: full-screen photo hero, a centred welcome, a timeline of the ceremonies,
// image-and-text rows of what we arrange, a photo mosaic and an enquiry card over a photo.
// The words and photos are in lib/eventsdata.js (weddings).
import Image from 'next/image';
import { Check, Heart, Mail, Phone } from 'lucide-react';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Reveal from '@/components/ui/Reveal';
import { contact, mail } from '@/lib/data';
import { Eyebrow, GoldLink, GoldSwirl } from './Venue';
import { icons } from './icons';

export default function WeddingPage({ page }) {
  const { hero, intro, ceremonies, services, gallery, enquiry } = page;
  return (
    <>
      <Header />
      <main>
        {/* 1. Full-screen photo with the title centred over it */}
        <section className="relative isolate flex min-h-[92vh] items-end overflow-hidden bg-night text-white">
          <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="100vw" className="hero-zoom -z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-night/80 via-night/35 to-night" />
          <div className="wrap flex w-full flex-col items-center pb-20 pt-44 text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-white/75">
              <a href="/" className="transition hover:text-gold">Home</a>
              <span aria-hidden className="mx-3 text-gold">/</span>
              <span aria-current="page">{hero.crumb}</span>
            </nav>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.4em] text-gold">{hero.eyebrow}</p>
            <h1 className="mt-4 font-display text-[clamp(3.5rem,9vw,8rem)] font-medium leading-[0.85]">
              <span className="rise block">{hero.title}</span>
              <span className="rise block font-script text-[0.8em] font-normal text-gold [animation-delay:.15s]">{hero.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">{hero.text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <GoldLink href="#enquire">Plan Your Wedding</GoldLink>
              <a href="#ceremonies" className="rounded-full border border-white/50 px-6 py-3 text-sm font-semibold transition hover:border-gold hover:text-gold">
                See the Ceremonies
              </a>
            </div>
          </div>
        </section>

        {/* 2. Centred welcome with three features */}
        <section className="bg-[#fbfaf5] py-24 text-pine">
          <Reveal className="wrap max-w-4xl text-center">
            <Heart className="mx-auto size-7 text-gold-dark" aria-hidden />
            <div className="mt-5"><Eyebrow center light>{intro.eyebrow}</Eyebrow></div>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight">{intro.title}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pine/75">{intro.text}</p>
          </Reveal>
          <ul className="wrap mt-16 grid gap-10 sm:grid-cols-3 sm:divide-x sm:divide-pine/15">
            {intro.features.map((f) => {
              const Icon = icons[f.icon];
              return (
                <li key={f.label} className="px-6 text-center">
                  <span className="mx-auto grid size-16 place-items-center rounded-full border border-gold/60 text-gold-dark">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-2xl">{f.label}</h3>
                  <p className="mt-2 text-sm text-pine/70">{f.text}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3. Ceremonies on a timeline, alternating left and right */}
        <section id="ceremonies" className="relative isolate overflow-hidden bg-night py-24 text-white">
          <GoldSwirl className="absolute -left-20 top-10 -z-10 w-[50rem] text-gold/15" />
          <div className="wrap text-center">
            <Eyebrow center>{ceremonies.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium">{ceremonies.title}</h2>
          </div>
          <ol className="wrap relative mt-16 max-w-4xl before:absolute before:inset-y-0 before:left-[1.4rem] before:w-px before:bg-gold/35 md:before:left-1/2">
            {ceremonies.items.map((c, i) => (
              <li key={c.name} className="relative grid pb-12 pl-16 last:pb-0 md:grid-cols-2 md:pl-0">
                <span aria-hidden className="absolute left-0 top-0 grid size-11 place-items-center rounded-full border border-gold bg-night font-display text-lg text-gold md:left-1/2 md:-translate-x-1/2">
                  {i + 1}
                </span>
                <Reveal className={i % 2 ? 'md:col-start-2 md:pl-14' : 'md:pr-14 md:text-right'}>
                  <h3 className="font-script text-4xl text-gold">{c.name}</h3>
                  <p className="mt-2 leading-relaxed text-white/75">{c.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. What we arrange: photo and text rows, alternating sides */}
        <section className="bg-white py-24 text-pine">
          <div className="wrap text-center">
            <Eyebrow center light>{services.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium">{services.title}</h2>
          </div>
          <div className="wrap mt-16 space-y-20">
            {services.rows.map((r, i) => (
              <Reveal key={r.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                <div className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] ${i % 2 ? 'md:order-2' : ''}`}>
                  <Image src={r.image} alt={r.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
                  <span aria-hidden className="absolute inset-3 rounded-[1.5rem] border border-white/60" />
                </div>
                <div>
                  <span className="font-display text-5xl text-gold-dark/40">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">{r.title}</h3>
                  <p className="mt-4 leading-relaxed text-pine/75">{r.text}</p>
                  <ul className="mt-6 space-y-3">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-pine/85">
                        <span className="grid size-6 place-items-center rounded-full bg-pine text-gold"><Check className="size-3.5" aria-hidden /></span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5. Photo mosaic: one large photo and four smaller ones */}
        <section className="bg-[#fbfaf5] pb-24 text-pine">
          <div className="wrap text-center">
            <Eyebrow center light>{gallery.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium">{gallery.title}</h2>
          </div>
          <div className="wrap mt-12 grid auto-rows-[12rem] grid-cols-2 gap-4 md:auto-rows-[15rem] md:grid-cols-4">
            {gallery.items.map((p, i) => (
              <div key={p.src} className={`relative overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <Image src={p.src} alt={p.alt} fill sizes={i === 0 ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'} className="object-cover transition duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        </section>

        {/* 6. Enquiry: a white card over a photo */}
        <section id="enquire" className="relative isolate overflow-hidden py-28">
          <Image src={enquiry.image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-night/70" />
          <Reveal className="wrap">
            <div className="mx-auto max-w-2xl rounded-[2rem] border border-gold/50 bg-[#fbfaf5] p-10 text-center text-pine shadow-2xl sm:p-14">
              <Eyebrow center light>{enquiry.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-4xl font-medium sm:text-5xl">{enquiry.title}</h2>
              <p className="mt-4 text-pine/75">{enquiry.text}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a href={mail(enquiry.subject)} className="flex items-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-gold transition hover:bg-night">
                  <Mail className="size-4" aria-hidden /> Email Us
                </a>
                <a href={`tel:${contact.tel}`} className="flex items-center gap-2 rounded-full border border-pine/30 px-6 py-3 text-sm font-semibold transition hover:border-pine">
                  <Phone className="size-4" aria-hidden /> {contact.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}
