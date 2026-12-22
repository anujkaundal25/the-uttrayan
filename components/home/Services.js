import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/SectionHeading';

const services = [
  {
    title: 'Luxury Accommodation & Private Villas',
    image: '/images/room-deluxe.jpg',
    alt: 'Warm, wood-lined guest room at The Uttrayan',
    tilt: '-rotate-6 -translate-y-2',
  },
  {
    title: 'Multi-Cuisine Restaurant & Paakuyi Bar',
    image: '/images/restaurant.jpg',
    alt: 'Restaurant dining room with warm wooden details',
    tilt: '-rotate-3 translate-y-1',
  },
  {
    title: 'Adventure Activities & Nature Experiences',
    image: '/images/about-secondary.jpg',
    alt: 'Sunset over the mountain ranges near the hotel',
    tilt: 'rotate-2 -translate-y-1',
  },
  {
    title: 'Bonfire & Outdoor Dining Experiences',
    image: '/images/terrace.jpg',
    alt: 'Outdoor dining terrace overlooking the mountains',
    tilt: '-rotate-1 translate-y-2',
  },
  {
    title: 'Destination Weddings & Event Celebrations',
    image: '/gallery/10.webp',
    alt: 'Flower-decorated venue prepared for a wedding celebration',
    tilt: 'rotate-3 -translate-y-1',
  },
  {
    title: 'Indoor Games & Recreational Activities',
    image: '/images/lounge.jpg',
    alt: 'Indoor games lounge with a pool table and seating',
    tilt: 'rotate-6 translate-y-2',
  },
];

export default function Services() {
  return (
    <section id="services" className="overflow-hidden bg-[#f7f7f0] py-20 md:py-28">
      <Reveal className="wrap">
        <div className="mb-12 flex flex-col items-center text-center md:mb-14">
          <Eyebrow>Experiences at The Uttrayan</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] text-pine md:text-6xl">
            More to experience
          </h2>
        </div>

        <div className="-mx-5 overflow-x-auto px-6 pb-12 pt-8 md:mx-0 md:overflow-visible md:px-0">
          <ul className="flex w-max items-center md:mx-auto">
            {services.map((service, index) => (
              <li
                key={service.title}
                style={{ zIndex: index < 3 ? index + 1 : services.length - index }}
                className={`group relative -ml-10 w-[min(74vw,16rem)] shrink-0 first:ml-0 sm:w-64 md:-ml-12 md:w-56 lg:w-60 ${service.tilt} transition duration-500 hover:z-20 hover:rotate-0 hover:scale-105`}
              >
                <article className="overflow-hidden rounded-[1.35rem] border-[5px] border-white bg-white shadow-xl">
                  <div className="relative h-56 sm:h-64">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(min-width: 768px) 15rem, 74vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex min-h-28 items-center justify-between gap-2 px-4 py-4">
                    <h3 className="text-lg leading-tight text-night sm:text-xl">{service.title}</h3>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-pine/15 text-pine" aria-hidden="true">
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
