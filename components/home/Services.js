'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Eyebrow } from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const services = [
  {
    title: 'Luxury Stay',
    fullName: 'Luxury Accommodation & Private Villas',
    image: '/images/room-deluxe.jpg',
    alt: 'Warm, wood-lined guest room at The Uttrayan',
  },
  {
    title: 'Paakuyi Dining',
    fullName: 'Multi-Cuisine Restaurant & Paakuyi Bar',
    image: '/images/restaurant.jpg',
    alt: 'Restaurant dining room with warm wooden details',
  },
  {
    title: 'Nature Experiences',
    fullName: 'Adventure Activities & Nature Experiences',
    image: '/images/about-secondary.jpg',
    alt: 'Sunset over the mountain ranges near the hotel',
  },
  {
    title: 'Outdoor Dining',
    fullName: 'Bonfire & Outdoor Dining Experiences',
    image: '/images/terrace.jpg',
    alt: 'Outdoor dining terrace overlooking the mountains',
  },
  {
    title: 'Wedding Celebrations',
    fullName: 'Destination Weddings & Event Celebrations',
    image: '/gallery/10.webp',
    alt: 'Flower-decorated venue prepared for a wedding celebration',
  },
  {
    title: 'Indoor Games',
    fullName: 'Indoor Games & Recreational Activities',
    image: '/images/lounge.jpg',
    alt: 'Indoor games lounge with a pool table and seating',
  },
];

const spreadConfig = [
  { y: 8, rotate: -1.6 },
  { y: -5, rotate: -1 },
  { y: 4, rotate: -0.4 },
  { y: -4, rotate: 0.4 },
  { y: 5, rotate: 1 },
  { y: -8, rotate: 1.6 },
];

const stackedConfig = [
  { x: 0, y: 0, rotate: -4 },
  { x: 0, y: -2, rotate: 3 },
  { x: 0, y: 2, rotate: -2 },
  { x: 0, y: -1, rotate: 4 },
  { x: 0, y: 1, rotate: -3 },
  { x: 0, y: 0, rotate: 1 },
];

export default function Services() {
  const sectionRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);

  useEffect(() => {
    let rafId;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const availableWidth = Math.min(window.innerWidth, 1400) - 48;
      const nextCardWidth = Math.max(
        0,
        Math.min(208, (availableWidth - 16 * (services.length - 1)) / services.length),
      );
      setCardWidth((current) => current === nextCardWidth ? current : nextCardWidth);

      if (scrollableDistance <= 0) {
        setProgress(1);
        return;
      }

      // Smoothly map scroll position from 0 (stacked) to 1 (fully spread)
      const raw = -rect.top / scrollableDistance;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    handleScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Ease-out curve so the opening feels snappy and settles smoothly
  const eased = 1 - Math.pow(1 - progress, 3);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-[#f7f7f0]"
    >
      {/* Desktop: Tall scroll track with sticky viewport */}
      <div className="hidden motion-safe:xl:block motion-safe:xl:h-[200svh]">
        <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-6">
          <div className="mb-12 flex flex-col items-center text-center">
            <Eyebrow>Experiences at The Uttrayan</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] text-pine md:text-6xl">
              More to experience
            </h2>
          </div>

          <div className="relative flex h-[26rem] w-full max-w-[1400px] items-center justify-center">
            {services.map((service, index) => {
              const from = stackedConfig[index];
              const to = spreadConfig[index];

              const spreadX = (index - (services.length - 1) / 2) * (cardWidth + 16);
              const currentX = from.x + (spreadX - from.x) * eased;
              const currentY = from.y + (to.y - from.y) * eased;
              const currentRotate = from.rotate + (to.rotate - from.rotate) * eased;

              return (
                <div
                  key={service.title}
                  style={{
                    width: 'min(13rem, calc((100vw - 8rem) / 6))',
                    transform: `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px)) rotate(${currentRotate}deg)`,
                    zIndex: index + 1,
                  }}
                  className="open-card group absolute left-1/2 top-1/2 transition-shadow duration-300 will-change-transform hover:!z-50"
                >
                  <article aria-label={service.fullName} className="overflow-hidden rounded-[1.35rem] border-[5px] border-white bg-white shadow-xl transition-transform duration-300 group-hover:-translate-y-3 group-hover:scale-105 group-hover:shadow-2xl">
                    <div className="relative h-60 lg:h-64">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        sizes="(min-width: 1024px) 17rem, 15rem"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex min-h-28 items-center justify-between gap-2 px-4 py-4">
                      <h3 className="text-lg leading-tight text-night xl:text-xl">
                        {service.title}
                      </h3>
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-full border border-pine/15 text-pine transition-colors group-hover:bg-pine group-hover:text-white"
                        aria-hidden="true"
                      >
                        <ArrowRight className="size-4" />
                      </span>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="px-5 py-20 md:px-8 motion-safe:xl:hidden">
        <div className="mb-10 flex flex-col items-center text-center">
          <Eyebrow>Experiences at The Uttrayan</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] text-pine">
            More to experience
          </h2>
        </div>

        <Reveal className="grid gap-6 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              aria-label={service.fullName}
              className="open-card overflow-hidden rounded-[1.35rem] border-[5px] border-white bg-white shadow-xl"
            >
              <div className="relative h-60">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex min-h-24 items-center justify-between gap-2 px-4 py-4">
                <h3 className="text-lg leading-tight text-night">{service.title}</h3>
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-pine/15 text-pine"
                  aria-hidden="true"
                >
                  <ArrowRight className="size-4" />
                </span>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}