// Birthday Parties page layout: a light hero with a stack of polaroid photos, a mixed-size card grid,
// three numbered steps, a choice of two settings and a gold enquiry banner.
// The words and photos are in lib/eventsdata.js (birthdays).
import Image from 'next/image';
import { Cake, Mail, Phone } from 'lucide-react';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Reveal from '@/components/ui/Reveal';
import { contact, mail } from '@/lib/data';
import { Eyebrow, GoldLink } from './Venue';
import { icons } from './icons';

// Little dots of colour scattered behind the hero
const confetti = [
  ['8%', '22%', 'bg-gold', 'size-3'], ['18%', '70%', 'bg-[#e8a5b4]', 'size-2'], ['33%', '12%', 'bg-pine/40', 'size-2'],
  ['46%', '82%', 'bg-gold', 'size-2'], ['52%', '30%', 'bg-[#e8a5b4]', 'size-3'], ['64%', '8%', 'bg-gold/70', 'size-2'],
  ['78%', '88%', 'bg-pine/40', 'size-3'], ['90%', '40%', 'bg-[#e8a5b4]', 'size-2'], ['4%', '90%', 'bg-gold/70', 'size-2'],
];
const tilts = ['-rotate-6', 'rotate-3', '-rotate-2'];
const spots = ['left-0 top-10 w-[58%]', 'right-0 top-0 w-[52%]', 'left-[22%] bottom-0 w-[54%]'];

export default function BirthdayPage({ page }) {
  const { hero, ways, steps, settings, enquiry } = page;
  return (
    <>
      <Header />
      <main>
        {/* 1. Light hero: heading on the left, polaroid photos on the right */}
        <section className="relative isolate overflow-hidden bg-[#f7efe2] text-pine">
          <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-48 bg-linear-to-b from-night from-40% via-night/60 to-transparent" />
          {confetti.map(([left, top, color, size]) => (
            <span key={left + top} aria-hidden className={`absolute -z-10 rounded-full ${color} ${size}`} style={{ left, top }} />
          ))}
          <div className="wrap grid items-center gap-14 pb-24 pt-40 md:pt-48 lg:grid-cols-2">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-pine/70">
                <a href="/" className="transition hover:text-gold-dark">Home</a>
                <span aria-hidden className="mx-3 text-gold-dark">/</span>
                <span aria-current="page">{hero.crumb}</span>
              </nav>
              <div className="mt-8"><Eyebrow light>{hero.eyebrow}</Eyebrow></div>
              <h1 className="mt-4 font-display text-[clamp(3.5rem,8vw,7rem)] font-medium leading-[0.9]">
                <span className="rise block">{hero.title}</span>
                <span className="rise block font-script text-[0.85em] font-normal text-gold-dark [animation-delay:.15s]">{hero.accent}</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg text-pine/75">{hero.text}</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <GoldLink href="#enquire">Plan the Party</GoldLink>
                <a href={`tel:${contact.tel}`} className="flex items-center gap-2 rounded-full border border-pine/25 px-5 py-3 text-sm font-semibold transition hover:border-pine">
                  <Phone className="size-4" aria-hidden /> {contact.phone}
                </a>
              </div>
            </div>
            <div className="relative mx-auto h-[26rem] w-full max-w-lg sm:h-[30rem]">
              {hero.photos.map((p, i) => (
                <figure key={p.src} className={`absolute ${spots[i]} ${tilts[i]} bg-white p-3 pb-12 shadow-[0_24px_50px_-20px_rgba(11,42,29,0.55)] transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105`}>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={p.src} alt={p.alt} fill priority={i === 0} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-3 text-center font-script text-2xl text-pine">{p.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Ways to celebrate: a grid of photo cards and colour cards of different sizes */}
        <section className="bg-white py-24 text-pine">
          <div className="wrap text-center">
            <Eyebrow center light>{ways.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium">{ways.title}</h2>
          </div>
          <div className="wrap mt-12 grid auto-rows-[15rem] gap-5 md:grid-cols-3">
            {ways.items.map((w, i) => {
              const Icon = icons[w.icon];
              const big = i === 0 || i === 3; // the photo cards take two columns
              if (w.image) {
                return (
                  <Reveal key={w.title} className={`group relative overflow-hidden rounded-3xl ${big ? 'md:col-span-2' : ''}`}>
                    <Image src={w.image} alt={w.imageAlt} fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-night/85 via-night/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                      <Icon className="size-6 text-gold" aria-hidden />
                      <h3 className="mt-3 font-display text-3xl">{w.title}</h3>
                      <p className="mt-1 max-w-md text-white/80">{w.text}</p>
                    </div>
                  </Reveal>
                );
              }
              const tone = i === 1 ? 'bg-gold text-night' : 'bg-pine text-white';
              return (
                <Reveal key={w.title} className={`flex flex-col justify-between rounded-3xl p-7 ${tone}`}>
                  <span className={`grid size-14 place-items-center rounded-2xl ${i === 1 ? 'bg-night/10' : 'bg-white/10 text-gold'}`}>
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-3xl">{w.title}</h3>
                    <p className="mt-1 opacity-80">{w.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 3. How it works: three numbered steps joined by a dashed line */}
        <section className="bg-[#f7efe2] py-24 text-pine">
          <div className="wrap text-center">
            <Eyebrow center light>{steps.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium">{steps.title}</h2>
          </div>
          <ol className="wrap relative mt-14 grid gap-12 md:grid-cols-3 md:before:absolute md:before:left-[16%] md:before:right-[16%] md:before:top-10 md:before:border-t-2 md:before:border-dashed md:before:border-gold-dark/40">
            {steps.items.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto grid size-20 place-items-center rounded-full border-4 border-[#f7efe2] bg-pine font-display text-3xl text-gold shadow-lg">{i + 1}</span>
                <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-pine/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. Choose the setting: two large photo cards side by side */}
        <section className="bg-white py-24 text-pine">
          <div className="wrap text-center">
            <Eyebrow center light>{settings.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium">{settings.title}</h2>
          </div>
          <div className="wrap mt-12 grid gap-6 md:grid-cols-2">
            {settings.items.map((s) => (
              <figure key={s.title} className="group relative aspect-[5/4] overflow-hidden rounded-[2.5rem]">
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <figcaption className="absolute inset-x-5 bottom-5 rounded-3xl bg-white/90 p-6 backdrop-blur">
                  <span className="block font-display text-3xl">{s.title}</span>
                  <span className="text-pine/70">{s.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 5. Gold enquiry banner */}
        <section id="enquire" className="bg-white pb-24">
          <div className="wrap">
            <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-linear-to-br from-[#f6d77e] to-[#d9ab3f] p-10 text-night sm:p-14">
              <Cake aria-hidden className="absolute -right-6 -top-6 -z-10 size-56 text-night/10" />
              <div className="flex flex-wrap items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h2 className="font-display text-4xl font-medium sm:text-5xl">{enquiry.title}</h2>
                  <p className="mt-3 text-night/75">{enquiry.text}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={mail(enquiry.subject)} className="flex items-center gap-2 rounded-full bg-night px-6 py-3 text-sm font-semibold text-gold transition hover:bg-pine">
                    <Mail className="size-4" aria-hidden /> Email Us
                  </a>
                  <a href={`tel:${contact.tel}`} className="flex items-center gap-2 rounded-full border border-night/30 px-6 py-3 text-sm font-semibold transition hover:border-night">
                    <Phone className="size-4" aria-hidden /> Call Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
