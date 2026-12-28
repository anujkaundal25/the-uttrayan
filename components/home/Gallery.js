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

// The row is three identical sets. It glides from the second set to the third (gallerySlide in
// globals.css) and restarts there unseen, so the last photo always runs on into the first.
const slides = [0, 1, 2].flatMap((set) =>
  photos.map((photo, index) => ({ ...photo, set, lift: index % 2 === 0 ? '-translate-y-2' : 'translate-y-2' }))
);

export default function Gallery() {
  return (
    <section id="gallery" className="overflow-hidden bg-mist py-20 md:py-28">
      <Reveal className="wrap">
        <SectionHeading eyebrow="A glimpse of The Uttrayan" title="Moments to remember" />
      </Reveal>

      {/* Never stops for the mouse; pauses only when reached with the keyboard */}
      <div
        role="region"
        aria-label="Hotel photo gallery"
        tabIndex={0}
        className="group/gallery mt-4 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
      >
        <Reveal className="overflow-hidden px-6 py-8 motion-reduce:overflow-x-auto md:px-[max(calc((100vw-80rem)/2),2rem)]">
          <div
            className="flex animate-[gallerySlide_40s_linear_infinite] gap-3 [--set:calc(9*13.75rem)] group-focus-visible/gallery:[animation-play-state:paused] motion-reduce:animate-none md:gap-2 md:[--set:calc(9*(100%+0.5rem)/5)]"
          >
            {slides.map((photo) => (
              <figure
                key={`${photo.set}-${photo.src}`}
                aria-hidden={photo.set === 1 ? undefined : true}
                className={`group relative h-64 w-52 shrink-0 border-[5px] border-white bg-white p-1 shadow-xl transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105 md:h-72 md:w-[calc((100%-2rem)/5)] ${photo.tilt} ${photo.lift}`}
              >
                <div className="relative size-full overflow-hidden">
                  <Image
                    src={`/gallery/${photo.src}`}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 20vw, 13rem"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
