import Image from 'next/image';
import { Leaf } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading, { Eyebrow } from '@/components/ui/SectionHeading';
import { Ridges, Sprig } from '../about/Decor';
import { about, ambience, cuisines, experiences, restaurantName } from './content';

/* 1. About the restaurant: the story on the left, a photo pair on the right, highlights below. */
export function AboutRestaurant() {
  return (
    <section className="sec relative overflow-hidden">
      <Sprig className="pointer-events-none absolute -left-6 top-10 hidden h-64 text-pine/10 lg:block" />
      <div className="wrap">
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Eyebrow>About the restaurant</Eyebrow>
            <h2 className="mt-4 text-4xl leading-[1.05] text-pine md:text-6xl">{about.title}</h2>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="mt-6 max-w-xl text-lg leading-8 text-pine/75">{p}</p>
            ))}
          </Reveal>

          <Reveal className="grid grid-cols-[1.2fr_1fr] gap-4">
            <div className="relative row-span-2 min-h-[26rem] overflow-hidden rounded-[2rem] shadow-xl shadow-pine/15">
              <Image src="/gallery/2.webp" alt="Long dining hall with a lit ceiling strip" fill sizes="(min-width:1024px) 20rem, 55vw" className="object-cover" />
            </div>
            <div className="relative min-h-48 overflow-hidden rounded-t-full rounded-b-[2rem] shadow-xl shadow-pine/15">
              <Image src="/gallery/8.webp" alt="Stone wall with hanging greenery" fill sizes="(min-width:1024px) 16rem, 45vw" className="object-cover" />
            </div>
            <div className="grid place-items-center rounded-[2rem] bg-pine p-6 text-center text-white">
              <span>
                <span className="block font-display text-5xl leading-none text-gold">4</span>
                <span className="mt-2 block text-xs uppercase tracking-[0.25em] text-white/75">Cuisines,<br />one table</span>
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-pine/10 bg-pine/10 sm:grid-cols-3">
            {about.highlights.map((h) => (
              <li key={h.title} className="bg-mist px-8 py-7">
                <span className="flex items-center gap-3 text-xl text-pine font-heading">
                  <Leaf className="size-5 text-gold-dark" strokeWidth={1.5} aria-hidden />{h.title}
                </span>
                <span className="mt-2 block text-pine/65">{h.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* 2. Dining experience: the day at the table, as alternating photo and text rows on a timeline. */
export function DiningExperience() {
  return (
    <section className="sec bg-[#fbf6ee]">
      <div className="wrap">
        <Reveal>
          <SectionHeading eyebrow="Dining experience" title="A day at our table" />
        </Reveal>
        <ol className="relative space-y-14 before:absolute before:inset-y-0 before:left-5 before:w-px before:bg-gold-dark/30 md:space-y-20 md:before:left-1/2">
          {experiences.map((e, i) => (
            <li key={e.moment} className="relative">
              <Reveal className="grid items-center gap-8 pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
                {/* Dot on the timeline */}
                <span aria-hidden className="absolute left-5 top-8 grid size-10 -translate-x-1/2 place-items-center rounded-full border border-gold-dark/40 bg-[#fbf6ee] font-display text-lg text-gold-dark md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                  {i + 1}
                </span>
                <div className={`open-card group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-pine/10 ${i % 2 ? 'md:order-2' : ''}`}>
                  <Image src={e.image} alt={e.alt} fill sizes="(min-width:768px) 40vw, 90vw" className="zoom" />
                </div>
                <div className={i % 2 ? 'md:text-right' : ''}>
                  <span className="font-script text-3xl text-gold-dark">{e.moment}</span>
                  <h3 className="mt-2 text-3xl text-pine md:text-4xl">{e.title}</h3>
                  <p className={`mt-4 max-w-md text-lg leading-8 text-pine/70 ${i % 2 ? 'md:ml-auto' : ''}`}>{e.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 3. Food menu / cuisine highlights: one card per cuisine on a dark band. */
export function CuisineHighlights() {
  return (
    <section id="cuisine" className="sec relative isolate scroll-mt-24 overflow-hidden bg-pine text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-50" />
      <div className="wrap">
        <Reveal>
          <SectionHeading light eyebrow="Food menu" title="Cuisine highlights" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cuisines.map((c, i) => (
              <li key={c.name}
                className={`open-card flex flex-col rounded-[2rem] p-8 transition duration-500 hover:-translate-y-2 ${i === 0 ? 'bg-gold text-night' : 'border border-white/15 bg-night/50'}`}>
                <span className={`text-xs font-semibold uppercase tracking-[0.3em] ${i === 0 ? 'text-pine' : 'text-gold'}`}>{c.tag}</span>
                <h3 className="mt-3 text-3xl">{c.name}</h3>
                <span aria-hidden className={`my-6 h-px w-12 ${i === 0 ? 'bg-night/40' : 'bg-gold/60'}`} />
                <ul className="space-y-3">
                  {c.dishes.map((d) => (
                    <li key={d} className={`leading-6 ${i === 0 ? 'text-night/80' : 'text-white/75'}`}>{d}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-center font-display text-xl italic text-white/70">
            The menu changes with the season. Ask our team about today&apos;s specials and any dietary needs.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* 4. Restaurant ambience gallery: staggered columns of photos with captions. */
export function AmbienceGallery() {
  return (
    <section className="sec">
      <div className="wrap">
        <Reveal>
          <SectionHeading eyebrow="Restaurant ambience" title={`Inside ${restaurantName}`} />
          {/* Three columns, photos dealt across them in turn; tall and short photos stagger the rows. */}
          <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((col) => (
              <ul key={col} className="grid gap-5">
                {ambience.filter((_, i) => i % 3 === col).map((photo) => (
                  <li key={photo.src} className="open-card group relative overflow-hidden rounded-[2rem]">
                    <div className={`relative ${photo.tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                      <Image src={photo.src} alt={photo.alt} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className="zoom" />
                    </div>
                    <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-pine shadow transition duration-500 group-hover:bg-gold group-hover:text-night">
                      {photo.caption}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
