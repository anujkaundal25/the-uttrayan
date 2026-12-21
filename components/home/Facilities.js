import Image from 'next/image';
import { Utensils, Wine, CircleDot, Mountain, ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { facilities } from '@/lib/data';

const icons = { Utensils, Wine, CircleDot, Mountain };
// Grid placement for each tile on large screens: tall, wide, square, square.
const layout = ['lg:row-span-2', 'lg:col-span-2', '', ''];

export default function Facilities() {
  return (
    <section id="facilities" className="sec bg-white">
      <span id="services" className="block" />
      <Reveal className="wrap">
        <SectionHeading eyebrow="Services and facilities" title="Everything you need, nothing you don’t"
          action={<p className="max-w-sm leading-7 text-pine/70">Places to eat, unwind and take in the hills, all a few steps from your room.</p>} />

        <div className="grid auto-rows-[18rem] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[19rem]">
          {facilities.map(([name, img, icon, text], i) => {
            const Icon = icons[icon];
            return (
              <article key={name} className={`group relative overflow-hidden rounded-4xl text-white ${layout[i] ?? ''}`}>
                <Image src={`/images/${img}.jpg`} alt={name} fill sizes="(min-width:1024px) 40vw, (min-width:640px) 50vw, 100vw" className="zoom" />
                <div className="absolute inset-0 bg-linear-to-t from-night/90 via-night/30 to-transparent transition duration-500 group-hover:from-night/95 group-hover:via-night/50" />
                <span className="absolute left-6 top-6 font-display text-lg text-white/80">{String(i + 1).padStart(2, '0')}</span>
                <span className="absolute right-6 top-6 grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-gold group-hover:text-night">
                  <ArrowUpRight className="size-5" aria-hidden />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <span className="grid size-12 place-items-center rounded-full bg-gold text-night"><Icon className="size-5" aria-hidden /></span>
                  <h3 className="mt-4 text-3xl md:text-4xl">{name}</h3>
                  <p className="grid grid-rows-[1fr] text-white/85 transition-all duration-500 lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100">
                    <span className="overflow-hidden pt-2">{text}</span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
