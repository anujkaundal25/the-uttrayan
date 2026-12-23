import Image from 'next/image';
import {
  ArrowRight, Mountain, Utensils, Flower2, Award, BedDouble, Users, Star, ChefHat, HeartHandshake, CircleCheck, Quote,
} from 'lucide-react';
import { stats, reviews } from '@/lib/data';
import { Sprig, Pine, Contours, Ridges } from './Decor';
import VideoCard from './VideoCard';

const CREAM = 'bg-[#f6f0e4]';
const stat = (re) => stats.find(([, l]) => re.test(l))?.[0];
const years = stat(/year/i) ?? 5;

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
function Wave({ fill, flip = false, gold = false, className = '' }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className={`block h-16 w-full md:h-24 ${flip ? 'rotate-180' : ''} ${className}`}>
      <path fill={fill} d="M0 70C180 120 360 20 620 50S1080 120 1440 30V120H0Z" />
      {gold && <path fill="none" stroke="#fdcb45" strokeOpacity="0.7" strokeWidth="2" d="M0 90C240 130 420 40 640 66S1100 124 1440 46" />}
    </svg>
  );
}

/* 1. Hero: dark band, story text opening over a wedding photo. */
export function StoryHero() {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <div aria-hidden className="absolute inset-y-0 right-0 w-full md:w-[64%]">
        <Image src="/images/weddings.webp" alt="" fill priority sizes="(min-width:768px) 64vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-night via-night/55 to-transparent max-md:bg-night/70" />
      </div>
      <div className="wrap relative pb-36 pt-40 md:pb-44 md:pt-48">
        <div className="hero-open-left"><Kicker light>Our story</Kicker></div>
        <h1 className="hero-open-left mt-5 font-display text-6xl font-medium leading-[0.95] md:text-8xl [animation-delay:.1s]">
          Rooted in
          <span className="block text-gold">the hills</span>
        </h1>
        <p className="hero-open-left mt-6 max-w-sm text-lg leading-8 text-white/85 [animation-delay:.2s]">
          The Uttrayan is more than a hotel. It is a place where nature, comfort and warmth come together.
        </p>
        <a href="#our-story" className="hero-open-left fill-btn mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-night [--fill:white] [animation-delay:.3s]">
          Explore our story <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
      <Wave fill="#f6f0e4" gold className="absolute inset-x-0 bottom-0" />
    </section>
  );
}

/* 2. Arched photo with a "since" badge, beside the story and three highlights. */
export function QuietHouse() {
  const since = new Date().getFullYear() - years;
  return (
    <section id="our-story" className={`relative overflow-hidden ${CREAM} pb-10 pt-12 md:pt-16`}>
      <Contours className="pointer-events-none absolute -right-10 top-0 h-80 w-80 text-gold-dark/15" />
      <Sprig className="pointer-events-none absolute -left-2 top-40 hidden h-56 w-32 text-[#6f7b4f] lg:block" />
      <Pine className="pointer-events-none absolute bottom-24 right-10 hidden h-40 w-20 text-pine/70 lg:block" />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-md">
          {/* Thin gold outline offset behind the arch */}
          <div aria-hidden className="absolute -inset-4 rounded-t-full rounded-b-2xl border border-gold-dark/50" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-2xl shadow-2xl shadow-pine/20">
            <Image src="/bg/hero-hotel.webp" alt="The Uttrayan building and entrance" fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 grid size-28 place-items-center rounded-full border-4 border-[#f6f0e4] bg-pine text-center text-white shadow-xl">
            <span>
              <Flower2 className="mx-auto size-5 text-gold" aria-hidden />
              <span className="mt-1 block text-xs uppercase tracking-[0.2em]">Since</span>
              <span className="font-display text-2xl leading-none text-gold">{since}</span>
            </span>
          </div>
        </div>

        <div>
          <Kicker>About us</Kicker>
          <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">
            A quiet house <em className="text-gold-dark">above</em> the valley
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-pine/80">
            The Uttrayan pairs cosy rooms and suites with scenic balconies, where the hills meet the sky and every
            stay feels like home.
          </p>
          <ul className="mt-8 space-y-4">
            <IconItem icon={Mountain}>Breathtaking valley views</IconItem>
            <IconItem icon={Utensils}>Home-style and multi-cuisine dining</IconItem>
            <IconItem icon={Flower2}>A peaceful atmosphere</IconItem>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 3. Dark rounded bar of numbers. */
export function NumbersBar() {
  const items = [
    [Award, `${years}`, 'Years of excellence'],
    [BedDouble, `${stat(/room/i) ?? 3}`, 'Room types'],
    [Users, `${stat(/staff/i) ?? 25}+`, 'Team members'],
    [Star, `${(stat(/guest/i) ?? 1000).toLocaleString('en-IN')}+`, 'Happy guests'],
  ];
  return (
    <section aria-label="The Uttrayan in numbers" className={`${CREAM} px-5 pb-16 pt-12`}>
      <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 rounded-3xl bg-pine px-6 py-9 text-white shadow-xl shadow-pine/25 md:grid-cols-4 md:divide-x md:divide-white/15">
        {items.map(([Icon, value, label]) => (
          <li key={label} className="flex flex-col items-center text-center">
            <Icon className="size-8 text-gold" strokeWidth={1.4} aria-hidden />
            <span className="mt-3 font-display text-4xl leading-none text-gold">{value}</span>
            <span className="mt-2 text-sm text-white/85">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 4. What we care about: text, a soft-cornered balcony photo, and three values. */
export function CareAbout() {
  return (
    <section className={`relative overflow-hidden ${CREAM} pb-28 pt-12 md:pb-36`}>
      <Sprig className="pointer-events-none absolute -right-4 top-0 hidden h-56 w-32 rotate-12 text-[#8f8a3f] lg:block" />
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.1fr_0.8fr] lg:gap-12">
        <div>
          <Kicker>Why choose us</Kicker>
          <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">What we care about</h2>
          <p className="mt-6 max-w-sm leading-7 text-pine/80">
            At The Uttrayan, we believe in creating meaningful stays, where comfort, hospitality and nature blend
            together.
          </p>
          <a href="/services" className="fill-btn mt-8 inline-flex items-center gap-2 rounded-full border border-gold-dark px-6 py-3 text-pine [--fill:var(--color-pine)] hover:text-gold">
            Discover more <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
        <div className="relative aspect-[5/6] overflow-hidden rounded-[45%_55%_32px_32px/38%_40%_32px_32px] shadow-2xl shadow-pine/25">
          <Image src="/images/about-secondary.jpg" alt="Balcony table and chairs facing the mountains" fill sizes="(min-width:1024px) 35vw, 90vw" className="object-cover" />
        </div>
        <ul className="space-y-6">
          <IconItem icon={ChefHat}>Cooked like home</IconItem>
          <IconItem icon={HeartHandshake}>Looked after with care</IconItem>
          <IconItem icon={Flower2}>A peaceful getaway</IconItem>
        </ul>
      </div>
    </section>
  );
}

/* 5. Dark band with ridges: reservation question, video card and reassurances. */
export function PlanYourStay() {
  return (
    <section className="relative bg-night text-white">
      <Wave fill="#0b2a1d" className="absolute inset-x-0 -top-16 md:-top-24" />
      <Ridges className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="wrap relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.1fr_1fr_0.8fr]">
        <div>
          <Kicker light>Plan your stay</Kicker>
          <h2 className="mt-5 font-display text-4xl font-medium leading-[1.1] md:text-5xl">
            Want to ask about a reservation or anything else?
          </h2>
          <p className="mt-5 max-w-md leading-7 text-white/80">
            We are always here to help. Reach out for bookings, questions or special requests.
          </p>
          <a href="/contact" className="fill-btn mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-night [--fill:white]">
            Contact us <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
        <VideoCard />
        <ul className="space-y-5">
          {['Easy booking', 'Flexible stays', 'Personal service'].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <CircleCheck className="size-6 shrink-0 fill-gold text-night" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>
      <Wave fill="#f6f0e4" gold className="relative" />
    </section>
  );
}

/* 6. Three review cards. */
export function GuestStories() {
  return (
    <section aria-labelledby="stories-title" className={`relative overflow-hidden ${CREAM} pb-20 pt-10`}>
      <Image src="/bg/2.webp" alt="" fill sizes="100vw" className="pointer-events-none object-cover opacity-40" />
      <div className="wrap relative text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">Guest stories</p>
        <h2 id="stories-title" className="mt-3 font-display text-5xl font-medium text-night">What our guests say</h2>
        <p className="mt-2 text-pine/80">Real stays, real smiles.</p>

        <ul className="mt-14 grid gap-10 text-left md:grid-cols-3 md:gap-6">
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
      </div>
    </section>
  );
}

/* 7. Rounded dark card with mountains: book your stay. */
export function BookToday() {
  return (
    <section className={`${CREAM} px-5 pb-20`}>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-night text-white">
        <Image src="/gallery/9.webp" alt="" fill sizes="(min-width:1152px) 1152px, 100vw" className="object-cover object-[center_70%]" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-night via-night/80 to-night/20" />
        <div className="relative px-8 py-12 md:px-14 md:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Your mountain escape awaits</p>
          <h2 className="mt-3 font-display text-5xl font-medium">Book your stay today</h2>
          <p className="mt-3 text-white/80">Experience the charm of the hills at The Uttrayan.</p>
          <a href="/contact#book" className="fill-btn mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 font-semibold text-night [--fill:white]">
            Book now <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
