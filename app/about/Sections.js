import Image from 'next/image';
import {
  ArrowRight, Award, BedDouble, Users, Star, Mountain, Utensils, Flower2, ChefHat, HeartHandshake, Quote, CircleCheck,
} from 'lucide-react';
import { stats, reviews, roomTypes, services, slugify } from '@/lib/data';
import { Sprig, Pine, Contours, Ridges } from './Decor';
import VideoCard from './VideoCard';

const CREAM = 'bg-[#f6f0e4]';
const stat = (re) => stats.find(([, l]) => re.test(l))?.[0];
const years = stat(/year/i) ?? 5;

// FOUNDER: replace the name and photo with the real ones (photo file goes in public/images).
const FOUNDER = { name: 'The Founder', role: 'Founder, The Uttrayan', photo: '/images/about-main.jpg' };

// Small gold label followed by a short rule.
function Kicker({ children, light = false }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? 'text-gold' : 'text-gold-dark'}`}>
      {children}
      <span aria-hidden className={`h-px w-10 ${light ? 'bg-gold' : 'bg-gold-dark'}`} />
    </p>
  );
}

// A round icon chip beside a short label.
function IconItem({ icon: Icon, children }) {
  return (
    <li className="flex items-center gap-4">
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#efe3c8] text-gold-dark">
        <Icon className="size-5" strokeWidth={1.6} aria-hidden />
      </span>
      <span className="leading-snug text-pine">{children}</span>
    </li>
  );
}

// Wavy edge between sections. fill: the colour of the section below.
function Wave({ fill, gold = false, className = '' }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className={`block h-16 w-full md:h-24 ${className}`}>
      <path fill={fill} d="M0 70C180 120 360 20 620 50S1080 120 1440 30V120H0Z" />
      {gold && <path fill="none" stroke="#fdcb45" strokeOpacity="0.7" strokeWidth="2" d="M0 90C240 130 420 40 640 66S1100 124 1440 46" />}
    </svg>
  );
}

// A photo cropped to a circle with a white frame.
function Circle({ src, alt, className, sizes, priority }) {
  return (
    <div className={`absolute aspect-square overflow-hidden rounded-full border-[6px] border-white shadow-2xl shadow-black/40 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

/* 1. Hero: about the hotel and its numbers on the left, three circle photos on the right. */
export function AboutHero() {
  const items = [
    [Award, `${years}+`, 'Years of hospitality'],
    [BedDouble, `${roomTypes.length}`, 'Room types'],
    [Users, `${stat(/staff/i) ?? 25}+`, 'Team members'],
    [Star, `${(stat(/guest/i) ?? 1000).toLocaleString('en-IN')}+`, 'Happy guests'],
  ];
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <Ridges className="pointer-events-none absolute inset-0 h-full w-full opacity-60" />
      <div className="wrap relative grid items-center gap-16 pb-32 pt-36 md:pb-40 md:pt-44 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="hero-open-left"><Kicker light>About our hotel</Kicker></div>
          <h1 className="hero-open-left mt-5 font-display text-5xl font-medium leading-[1] md:text-7xl [animation-delay:.1s]">
            A mountain home in
            <span className="block text-gold">Purodi New, Chakrata</span>
          </h1>
          <p className="hero-open-left mt-6 max-w-lg text-lg leading-8 text-white/80 [animation-delay:.2s]">
            The Uttrayan is a wood-warmed hotel high in the hills of Uttarakhand, with rooms and villas that open onto
            the valley, home-style cooking and a team that looks after you like family.
          </p>

          {/* Numbers */}
          <ul className="hero-open-left mt-10 grid grid-cols-2 gap-y-6 border-y border-white/15 py-6 sm:grid-cols-4 sm:divide-x sm:divide-white/15 [animation-delay:.3s]">
            {items.map(([Icon, value, label]) => (
              <li key={label} className="sm:px-4 sm:first:pl-0">
                <Icon className="size-5 text-gold" strokeWidth={1.5} aria-hidden />
                <span className="mt-2 block font-display text-4xl leading-none text-gold">{value}</span>
                <span className="mt-1 block text-sm text-white/75">{label}</span>
              </li>
            ))}
          </ul>

          <div className="hero-open-left mt-9 flex flex-wrap gap-4 [animation-delay:.4s]">
            <a href="/contact#book" className="fill-btn inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-night [--fill:white]">
              Book your stay <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#our-story" className="fill-btn inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-white [--fill:var(--color-gold)] hover:text-night">
              Our story
            </a>
          </div>
        </div>

        {/* Three circles: the hotel large, a wedding and the bar overlapping its lower left */}
        <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <div aria-hidden className="absolute right-[-4%] top-[-4%] aspect-square w-[86%] rounded-full border border-dashed border-gold/50" />
          <Circle src="/images/hero-hotel.webp" alt="The Uttrayan hotel building and entrance" priority
            sizes="(min-width:1024px) 30rem, 80vw" className="right-0 top-0 w-[78%]" />
          <Circle src="/images/weddings.webp" alt="A wedding celebration at The Uttrayan"
            sizes="(min-width:1024px) 13rem, 36vw" className="left-[2%] top-[40%] w-[36%]" />
          <Circle src="/images/bar.webp" alt="The Paakuyi Bar at The Uttrayan"
            sizes="(min-width:1024px) 12rem, 32vw" className="bottom-[2%] left-[30%] w-[32%]" />
        </div>
      </div>
      <Wave fill="#f6f0e4" gold className="absolute inset-x-0 bottom-0" />
    </section>
  );
}

/* 2. Our story and the founder. */
export function StoryFounder() {
  const since = new Date().getFullYear() - years;
  return (
    <section id="our-story" className={`relative scroll-mt-24 overflow-hidden ${CREAM} py-16 md:py-24`}>
      <Contours className="pointer-events-none absolute -right-10 top-0 h-80 w-80 text-gold-dark/15" />
      <Sprig className="pointer-events-none absolute -left-2 bottom-10 hidden h-56 w-32 text-[#6f7b4f] lg:block" />

      <div className="wrap relative grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <figure className="relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute -inset-4 rounded-t-full rounded-b-2xl border border-gold-dark/50" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl shadow-2xl shadow-pine/20">
            <Image src={FOUNDER.photo} alt={FOUNDER.name} fill sizes="(min-width:1024px) 24rem, 90vw" className="object-cover" />
          </div>
          <figcaption className="absolute -bottom-8 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl bg-pine px-6 py-4 text-center text-white shadow-xl">
            <span className="block font-script text-3xl leading-none text-gold">{FOUNDER.name}</span>
            <span className="mt-1 block text-sm text-white/80">{FOUNDER.role}</span>
          </figcaption>
        </figure>

        <div className="pt-6 lg:pt-0">
          <Kicker>Our story &amp; founder</Kicker>
          <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">
            Built for slow mornings in the hills
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-pine/80">
            The Uttrayan was started with one idea: give travellers a warm, comfortable home among the deodars of
            Chakrata, where the view does the talking and the service feels personal.
          </p>
          <p className="mt-4 max-w-xl leading-7 text-pine/75">
            Since {since}, our founder and team have grown the house room by room, from cosy Deluxe Rooms to two- and
            three-level villas, while keeping the things guests love: home-style food, open balconies and a team that
            knows you by name.
          </p>
          <blockquote className="relative mt-8 max-w-xl rounded-2xl border-l-4 border-gold bg-white/70 p-6 text-pine">
            <Quote className="absolute right-5 top-5 size-8 text-gold/40" aria-hidden />
            <p className="font-display text-2xl leading-snug">Every guest should leave feeling rested and looked after.</p>
            <footer className="mt-3 text-sm text-pine/70">Our promise to every guest</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

// Room groups for section 3, each with its lowest starting price.
const roomGroups = [
  { title: 'Rooms', re: /deluxe|premium|corporate/i, img: '/images/room-deluxe.jpg', text: 'Comfortable rooms for couples, friends and business stays.' },
  { title: 'Family stays', re: /family|bunk|interconnected/i, img: '/images/room-family.jpg', text: 'More beds and more space, so the whole family stays together.' },
  { title: 'Villas', re: /villa/i, img: '/images/room-suite.jpg', text: 'Two- and three-level villas, some with a jacuzzi and Himalayan views.' },
].map((g) => {
  const list = roomTypes.filter((r) => g.re.test(r.name));
  const prices = list.map((r) => r.price).filter(Boolean);
  return { ...g, list, from: prices.length ? Math.min(...prices) : null };
});

/* 3. Rooms and accommodation, grouped. */
export function RoomsAccommodation() {
  return (
    <section className={`relative overflow-hidden ${CREAM} pb-24 pt-20 md:pb-32`}>
      <Pine className="pointer-events-none absolute bottom-16 right-10 hidden h-40 w-20 text-pine/60 lg:block" />
      <div className="wrap relative">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Kicker>Rooms &amp; accommodation</Kicker>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">
              {roomTypes.length} ways to stay
            </h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-pine/75 lg:justify-self-end">
            Every room has mountain air and warm wood; choose the size that fits your trip.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {roomGroups.map((g) => (
            <article key={g.title} className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-pine/10">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={g.img} alt={`${g.title} at The Uttrayan`} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                {g.from && (
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-sm text-pine backdrop-blur">
                    From ₹{g.from.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              <div className="flex grow flex-col p-7">
                <h3 className="text-3xl text-pine">{g.title}</h3>
                <p className="mt-2 leading-7 text-pine/70">{g.text}</p>
                <ul className="mt-5 grow space-y-2 border-t border-pine/10 pt-5">
                  {g.list.map((r) => (
                    <li key={r.name} className="flex items-center gap-2 text-pine">
                      <CircleCheck className="size-4 shrink-0 text-gold-dark" aria-hidden />{r.name}
                    </li>
                  ))}
                </ul>
                <a href="/rooms" className="mt-6 inline-flex items-center gap-2 font-semibold text-gold-dark transition hover:gap-3">
                  See rates <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4. Services and experiences on a dark band. */
export function ServicesExperiences() {
  return (
    <section className="relative bg-night text-white">
      <Wave fill="#0b2a1d" className="absolute inset-x-0 -top-16 md:-top-24" />
      <Ridges className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="wrap relative py-16 md:py-20">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Kicker light>Services &amp; experiences</Kicker>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] md:text-6xl">More than a place to sleep</h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-white/75 lg:justify-self-end">
            Dining, celebrations, bonfires and days out in the forest: tell us what you would like and we will arrange it.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.title}>
              <a href={`/services#${slugify(s.title)}`}
                className="group block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-gold/60">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="flex items-center justify-between gap-3 text-2xl">
                    {s.title}
                    <ArrowRight className="size-5 shrink-0 text-gold transition group-hover:translate-x-1" aria-hidden />
                  </h3>
                  <p className="mt-2 line-clamp-3 leading-7 text-white/70">{s.text}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Wave fill="#f6f0e4" gold className="relative" />
    </section>
  );
}

/* 5. Hospitality and guest experience: what guests can expect, the video tour and guest words. */
export function Hospitality() {
  return (
    <section className={`relative overflow-hidden ${CREAM} pb-24 pt-10`}>
      <Image src="/bg/2.webp" alt="" fill sizes="100vw" className="pointer-events-none object-cover opacity-30" />
      <div className="wrap relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <Kicker>Our hospitality &amp; guest experience</Kicker>
            <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">Looked after, like family</h2>
            <p className="mt-6 max-w-md text-lg leading-8 text-pine/80">
              From the welcome at the gate to the bonfire at night, our team is here to make your stay easy.
            </p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              <IconItem icon={HeartHandshake}>Warm, personal service</IconItem>
              <IconItem icon={ChefHat}>Fresh, home-style food</IconItem>
              <IconItem icon={Mountain}>Valley views from your room</IconItem>
              <IconItem icon={Flower2}>A calm, quiet setting</IconItem>
              <IconItem icon={Utensils}>Dining and the Paakuyi Bar</IconItem>
              <IconItem icon={Users}>Help planning your days</IconItem>
            </ul>
          </div>
          <VideoCard />
        </div>

        <ul className="mt-20 grid gap-10 md:grid-cols-3 md:gap-6">
          {reviews.slice(0, 3).map((r) => (
            <li key={r.name} className="relative rounded-2xl bg-white/90 p-7 pt-10 shadow-lg shadow-pine/10">
              <span className="absolute -top-5 left-6 grid size-11 place-items-center rounded-full border border-gold/60 bg-[#f6f0e4] text-gold-dark">
                <Quote className="size-5 fill-current" aria-hidden />
              </span>
              <blockquote className="line-clamp-4 leading-7 text-night">&ldquo;{r.text}&rdquo;</blockquote>
              <p className="mt-5 flex items-center gap-3 font-semibold text-night">
                <span className="relative size-10 overflow-hidden rounded-full">
                  <Image src={`/images/${r.img}.jpg`} alt="" fill sizes="40px" className="object-cover" />
                </span>
                {r.name}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <a href="/contact#book" className="fill-btn inline-flex items-center gap-2 rounded-full bg-pine px-7 py-3.5 font-semibold text-white [--fill:var(--color-gold)] hover:text-night">
            Book your stay <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
