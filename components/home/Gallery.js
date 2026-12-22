'use client';

import { useState } from 'react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const photos = [
  { src: '1.webp', alt: 'Warmly lit restaurant dining room', tilt: '-rotate-2' },
  { src: '2.webp', alt: 'Spacious restaurant with wooden ceilings', tilt: 'rotate-1' },
  { src: '3.webp', alt: 'Lounge with a bar, billiards table and seating', tilt: '-rotate-1' },
  { src: '5.webp', alt: 'Guest room with a spacious king bed', tilt: '-rotate-1' },
  { src: '6.webp', alt: 'Private bathtub in a marble bathroom', tilt: 'rotate-1' },
  { src: '7.webp', alt: 'Restaurant seating beneath warm pendant lights', tilt: '-rotate-2' },
  { src: '8.webp', alt: 'Stone feature wall in the restaurant', tilt: 'rotate-1' },
  { src: '9.webp', alt: 'Sunset over the Himalayan mountains', tilt: '-rotate-1' },
  { src: '10.webp', alt: 'Flower-decorated venue ready for a celebration', tilt: 'rotate-2' },
];

const VISIBLE_COUNT = 5;

export default function Gallery() {
  const [startIndex, setStartIndex] = useState(0);
  const maxStart = Math.max(0, photos.length - VISIBLE_COUNT);

  return (
    <section id="gallery" className="overflow-hidden bg-mist py-20 md:py-28">
      <Reveal className="wrap">
        <SectionHeading eyebrow="A glimpse of The Uttrayan" title="Moments to remember" />
      </Reveal>

      <Reveal
        aria-label="Hotel photo gallery"
        className="mt-4 overflow-hidden px-6 pb-8 pt-8 md:px-[max(calc((100vw-80rem)/2),2rem)]"
      >
        <div
          className="flex gap-3 transition-transform duration-500 ease-out md:gap-2"
          style={{
            transform: `translateX(calc(-${startIndex} * (20% + 0.5rem)))`,
          }}
        >
          {photos.map((photo, index) => (
            <figure
              key={photo.src}
              tabIndex={0}
              className={`open-card group relative h-64 w-52 shrink-0 border-[5px] border-white bg-white p-1 shadow-xl transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105 focus-visible:z-10 focus-visible:rotate-0 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:h-72 md:w-1/5 ${photo.tilt} ${index % 2 === 0 ? '-translate-y-2' : 'translate-y-2'}`}
            >
              <div className="relative size-full overflow-hidden">
                <Image
                  src={`/gallery/${photo.src}`}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 20vw, 13rem"
                  className="object-cover transition duration-700 group-hover:scale-110 group-focus-visible:scale-110"
                />
              </div>
            </figure>
          ))}
        </div>
      </Reveal>

      {/* Pagination Dots (1 step per dot) */}
      <div className="mt-2 flex justify-center gap-2.5">
        {Array.from({ length: maxStart + 1 }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setStartIndex(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-current={startIndex === index ? 'true' : undefined}
            className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
              startIndex === index ? 'w-8 bg-gold' : 'w-2.5 bg-night/25 hover:bg-night/45'
            }`}
          />
        ))}
      </div>
    </section>
  );
}