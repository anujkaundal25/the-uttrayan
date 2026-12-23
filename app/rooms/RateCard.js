import Image from 'next/image';
import {
  BedDouble, BedSingle, Mountain, Tv, Refrigerator, Bath, Layers, DoorOpen, Sofa, Maximize, Lock, Fence, Users, Check,
} from 'lucide-react';
import { roomTypes, rate } from '@/lib/data';

// Pick an icon for a feature from the words in it.
const iconRules = [
  [/jacuzzi|bathroom/i, Bath], [/tv/i, Tv], [/fridge/i, Refrigerator], [/bunk|individual/i, BedSingle],
  [/bed/i, BedDouble], [/balcony/i, Fence], [/view/i, Mountain], [/level|villa|decker/i, Layers],
  [/connect|door/i, DoorOpen], [/sitting/i, Sofa], [/spacious|separate/i, Maximize], [/privacy/i, Lock],
  [/room/i, Users],
];
const iconFor = (text) => iconRules.find(([re]) => re.test(text))?.[1] ?? Check;

// Three photos in white-framed diamonds, overlapping: a large one, then two smaller ones.
function DiamondTrio({ photos, name, flip, light }) {
  const sizes = ['size-40 sm:size-52 lg:size-56', 'size-32 sm:size-40 lg:size-44', 'size-28 sm:size-32 lg:size-36'];
  return (
    <div className={`flex items-center ${flip ? 'flex-row-reverse' : ''}`}>
      {photos.map((src, i) => (
        <div
          key={src + i}
          // Stacked largest-on-top; hovering any photo lifts it to the front and enlarges it slightly.
          className={`relative shrink-0 rotate-45 overflow-hidden rounded-[1.6rem] border-[5px] border-white shadow-2xl transition-[scale,box-shadow] duration-500 ease-out hover:z-10 hover:scale-110 ${light ? 'shadow-night/30' : 'shadow-black/50'} ${sizes[i]} ${['z-[3]', 'z-[2]', 'z-[1]'][i]} ${i ? (flip ? '-mr-10 sm:-mr-12' : '-ml-10 sm:-ml-12') : ''}`}
        >
          {/* Counter-rotate and enlarge the photo so it fills the diamond upright */}
          <div className="absolute inset-[-22%] -rotate-45">
            <Image src={src} alt={i === 0 ? name : ''} fill sizes="320px" className="object-cover" />
          </div>
        </div>
      ))}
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
              </div>

              {/* Photos and price */}
              <div className={`flex flex-col ${flip ? 'items-start' : 'items-end'} max-md:items-center`}>
                <div className="py-8">
                  <DiamondTrio photos={[room.img, ...room.more]} name={room.name} flip={flip} light={light} />
                </div>
                <div className={`mt-4 flex flex-wrap items-center gap-5 ${flip ? '' : 'flex-row-reverse'} max-md:justify-center`}>
                  <p className="font-heading text-2xl tracking-wide">{rate(room.price)}</p>
                  {/* Opens the booking form on the contact page with this room already chosen */}
                  <a
                    href={`/contact?room=${encodeURIComponent(room.name)}#book`}
                    className={`fill-btn rounded-full border px-5 py-2 text-sm ${light ? 'border-pine text-pine [--fill:var(--color-pine)] hover:text-gold' : 'border-gold text-gold [--fill:var(--color-gold)] hover:text-night'}`}
                  >
                    Book this room
                  </a>
                </div>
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
