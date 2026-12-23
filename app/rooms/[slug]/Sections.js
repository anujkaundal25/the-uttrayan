import Image from 'next/image';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { roomTypes, roomHref } from '@/lib/data';
import { iconFor } from '../roomIcons';

const CREAM = 'bg-[#f6f0e4]';
const bookHref = (room) => `/contact?room=${encodeURIComponent(room.name)}#book`;
const priceText = (room) => (room.price ? `₹${room.price.toLocaleString('en-IN')}` : 'On request');

function Kicker({ children, light = false }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? 'text-gold' : 'text-gold-dark'}`}>
      {children}
      <span aria-hidden className={`h-px w-10 ${light ? 'bg-gold' : 'bg-gold-dark'}`} />
    </p>
  );
}

/* 1. Full-screen room photo; the room name slides up into view. */
export function RoomHero({ room }) {
  return (
    <section className="relative isolate flex min-h-[88svh] items-center overflow-hidden bg-night text-white">
      <Image src={room.img} alt={room.name} fill priority sizes="100vw" className="hero-zoom -z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/45 to-night/30" />

      <div className="wrap w-full pb-24 pt-36 text-center">
        {/* Room name, then price: each sits in a mask and slides up from below when the page opens */}
        <h1 className="overflow-hidden pb-2 font-display text-[clamp(3.2rem,10vw,8rem)] font-medium uppercase leading-[0.95]">
          <span className="rise-mask block [animation-delay:.15s]">{room.name}</span>
        </h1>
        <div className="overflow-hidden pb-1">
          <p className="rise-mask mt-2 text-xl text-white/85 [animation-delay:.4s]">
            Starts at <strong className="font-display text-4xl font-semibold text-gold md:text-5xl">{priceText(room)}</strong>
          </p>
        </div>
      </div>

      <a href="#facilities" aria-label="See what this room includes"
        className="absolute bottom-6 left-1/2 grid size-11 -translate-x-1/2 place-items-center rounded-full border border-white/40 text-white transition hover:border-gold hover:text-gold">
        <ChevronDown className="size-5" aria-hidden />
      </a>
    </section>
  );
}

/* 2. Everything the room includes, one card per feature. */
export function RoomFacilities({ room }) {
  const features = room.features.slice(0, -1);
  return (
    <section id="facilities" className={`scroll-mt-20 ${CREAM} py-20 md:py-28`}>
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Kicker>Room facilities</Kicker>
          <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">What your room includes</h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-pine/75">
            The {room.name} at The Uttrayan. {room.features.at(-1)}.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {features.map((f) => {
            const Icon = iconFor(f);
            return (
              <li key={f} className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-lg shadow-pine/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-pine text-gold">
                  <Icon className="size-6" strokeWidth={1.6} aria-hidden />
                </span>
                <span className="text-lg leading-snug text-pine">{f}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* 3. The room's photos (its main photo plus every photo in "more"). */
export function RoomGallery({ room }) {
  const photos = [room.img, ...(room.more ?? [])];
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="wrap">
        <Kicker>Gallery</Kicker>
        <h2 className="mt-5 font-display text-5xl font-medium leading-[1.05] text-night md:text-6xl">Take a look inside</h2>

        {/* Two photos per row; with an odd number of photos the first one runs full width */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {photos.map((src, i) => {
            const wide = i === 0 && photos.length % 2 === 1;
            return (
              <figure key={src + i} className={`group relative overflow-hidden rounded-[2rem] ${wide ? 'aspect-[4/3] sm:col-span-2 sm:aspect-[21/9]' : 'aspect-[4/3]'}`}>
                <Image src={src} alt={i ? `${room.name}, photo ${i + 1}` : `${room.name} at The Uttrayan`} fill
                  sizes={wide ? '100vw' : '(min-width:640px) 50vw, 100vw'} className="object-cover transition duration-700 group-hover:scale-105" />
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 4. Price and Book now, with links to the rooms either side. */
export function RoomBook({ room }) {
  const i = roomTypes.indexOf(room);
  const prev = roomTypes[(i - 1 + roomTypes.length) % roomTypes.length];
  const next = roomTypes[(i + 1) % roomTypes.length];
  return (
    <section className={`${CREAM} px-5 pb-20`}>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-night text-white">
        <Image src={room.more[0] ?? room.img} alt="" fill sizes="(min-width:1152px) 1152px, 100vw" className="object-cover opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-r from-night via-night/85 to-night/40" />
        <div className="relative flex flex-col gap-8 px-8 py-12 md:flex-row md:items-center md:justify-between md:px-14 md:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Book the {room.name}</p>
            <p className="mt-4 text-white/75">Starts at</p>
            <p className="font-display text-6xl font-medium leading-none text-gold md:text-7xl">{priceText(room)}</p>
            <p className="mt-3 text-sm text-white/65">Rates change with the season. Call us for today&apos;s rate.</p>
          </div>
          <a href={bookHref(room)}
            className="fill-btn inline-flex w-fit items-center gap-2 rounded-full bg-gold px-8 py-4 text-lg font-semibold text-night [--fill:white]">
            Book now <ArrowRight className="size-5" aria-hidden />
          </a>
        </div>
      </div>

      <nav aria-label="Other rooms" className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-4 text-pine">
        <a href={roomHref(prev)} className="group inline-flex items-center gap-3 hover:text-gold-dark">
          <ArrowLeft className="size-5 transition group-hover:-translate-x-1" aria-hidden />
          <span><span className="block text-xs uppercase tracking-[0.2em] text-pine/60">Previous room</span>{prev.name}</span>
        </a>
        <a href="/rooms" className="text-sm uppercase tracking-[0.2em] hover:text-gold-dark">All rooms</a>
        <a href={roomHref(next)} className="group inline-flex items-center gap-3 text-right hover:text-gold-dark">
          <span><span className="block text-xs uppercase tracking-[0.2em] text-pine/60">Next room</span>{next.name}</span>
          <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
        </a>
      </nav>
    </section>
  );
}
