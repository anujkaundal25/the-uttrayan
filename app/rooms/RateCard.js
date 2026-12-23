import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { roomTypes, rate, roomHref } from '@/lib/data';
import { iconFor } from './roomIcons';

// Art-deco corner (green on white bands, white on green bands): two parallel lines meeting at the corner, with a small stepped square inside.
// Drawn for the top-left corner; the other corners are mirrored copies.
function Corner({ className, light }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden
      className={`pointer-events-none absolute size-14 sm:size-16 ${light ? 'text-pine' : 'text-white'} ${className}`}>
      <path d="M2 62V2h60" />
      <path d="M8 62V8h54" />
      <path d="M14 14h8v8h-8z" />
      <path d="M2 30h6M30 2v6" />
    </svg>
  );
}

// One room photo framed by gold corners: price on the top edge, Book now on the bottom edge.
function RoomPhoto({ room, light }) {
  return (
    <div className="relative w-full max-w-lg p-4 sm:p-5">
      <Corner light={light} className="left-0 top-0" />
      <Corner light={light} className="right-0 top-0 -scale-x-100" />
      <Corner light={light} className="bottom-0 left-0 -scale-y-100" />
      <Corner light={light} className="bottom-0 right-0 -scale-100" />

      <div className={`group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ${light ? 'shadow-night/20' : 'shadow-black/40'}`}>
        <Image src={room.img} alt={room.name} fill sizes="(min-width:768px) 32rem, 92vw" className="object-cover transition duration-700 group-hover:scale-105" />
      </div>

      <p className="absolute left-1/2 top-4 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gold-dark/70 bg-[#fbf7ee] px-5 py-2 text-lg text-night shadow-md sm:top-5">
        {rate(room.price)}
      </p>
      {/* Opens the booking form on the contact page with this room already chosen */}
      {/* Wrapper does the positioning: .fill-btn sets position: relative on the link itself */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-1/2 sm:bottom-5">
        <a href={`/contact?room=${encodeURIComponent(room.name)}#book`}
          className="fill-btn inline-block whitespace-nowrap rounded-full border-2 border-night bg-gold px-7 py-2.5 font-semibold text-night shadow-lg [--fill:white]">
          Book now
        </a>
      </div>
    </div>
  );
}

function Amenity({ icon: Icon, label, light }) {
  return (
    <li className={`flex flex-col items-center gap-2 text-center text-sm ${light ? 'text-pine/80' : 'text-white/85'}`}>
      <Icon className={`size-6 ${light ? 'text-pine' : 'text-white'}`} strokeWidth={1.6} aria-hidden />
      {label}
    </li>
  );
}

export default function RateCard() {
  return (
    <section className="relative isolate overflow-hidden bg-night pt-36 text-white md:pt-44">
      {/* Faded room photo behind the title, like the top of a printed rate card */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[46rem]">
        <Image src="/images/room-deluxe.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-linear-to-b from-night/40 via-night/70 to-night" />
      </div>

      <header className="mx-auto max-w-6xl px-5 pb-14 text-center">
        <h1 className="mt-6 font-display text-[clamp(3.5rem,12vw,9rem)] font-medium uppercase leading-none tracking-[0.02em]">
          Our Room
        </h1>
      </header>

      {/* Rooms alternate between a white band and a green band, starting with white */}
      {roomTypes.map((room, i) => {
        const flip = i % 2 === 1;
        const light = !flip; // first room on white, then green, alternating
        const ideal = room.features.at(-1); // "Ideal for ..." is the description
        const amenities = room.features.slice(0, -1);
        return (
          <article
            key={room.name}
            // Green bands get a soft white glow along their top edge, where they meet the white band above.
            className={light ? 'bg-white text-night' : 'bg-night text-white shadow-[inset_0_28px_40px_-24px_rgba(255,255,255,0.45)]'}
          >
            <div className={`mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:gap-8 md:py-16 ${flip ? 'md:[&>*:first-child]:order-2' : ''}`}>
              {/* Text side */}
              <div className={flip ? 'md:pl-6' : ''}>
                <h2 className="font-display text-4xl font-medium uppercase leading-tight tracking-[0.03em] md:text-5xl">
                  {room.name}
                </h2>
                <p className={`mt-4 max-w-md text-lg leading-7 ${light ? 'text-pine/80' : 'text-white/85'}`}>{ideal}</p>
                <ul className="mt-7 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4">
                  {amenities.map((label) => <Amenity key={label} icon={iconFor(label)} label={label} light={light} />)}
                </ul>
                {/* Opens this room's own page: photos, everything it includes, and booking */}
                <a href={roomHref(room)}
                  className={`fill-btn mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold ${light ? 'bg-pine text-white [--fill:var(--color-gold)] hover:text-night' : 'bg-gold text-night [--fill:white]'}`}>
                  View room details <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>

              {/* Photo with price and Book now */}
              <div className={`flex ${flip ? 'md:justify-start' : 'md:justify-end'} justify-center px-3 pb-8 pt-4`}>
                <RoomPhoto room={room} light={light} />
              </div>
            </div>
          </article>
        );
      })}

      <footer className="border-t border-white/15 px-5 py-12 text-center border-b-[5px] border-white">
        <p className="text-sm uppercase tracking-[0.12em] text-white/75">
          Note: rates change with the season. Call us for today&apos;s rate.
        </p>
        <p className="mt-4 font-script text-4xl text-gold md:text-5xl">Enjoy your stay with us</p>
      </footer>
    </section>
  );
}
