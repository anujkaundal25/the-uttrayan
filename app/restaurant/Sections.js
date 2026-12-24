import Image from 'next/image';
import { CookingPot, Flame, Salad, Soup } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { ArchCards, Eyebrow, GoldSwirl } from '@/components/venue/Venue';
import { restaurantMenu } from '@/lib/restaurantdata';
import { MenuTeaserBook, OpenMenuButton } from '../bar/MenuOverlay';
import { cuisines, menuTeaser } from './content';
import s from '../bar/menuBook.module.css';

const cuisineIcons = { pahadi: CookingPot, tandoor: Flame, wok: Soup, plate: Salad };

/* Dark section: one white arched card per cuisine */
export function Kitchens() {
  return (
    <ArchCards
      eyebrow="Our Kitchens"
      title="Four Kitchens, One Table"
      cards={cuisines.map((c) => ({ title: c.name, text: c.tag, Icon: cuisineIcons[c.icon], list: c.dishes }))}
    />
  );
}

/* The menu book: words on the left, the closed book beside a candle on the right */
export function MenuTeaser() {
  return (
    <section id="menu" className="relative isolate overflow-hidden bg-[#140f08] text-white">
      <div aria-hidden className="absolute inset-0 -z-20">
        <Image src="/gallery/1.webp" alt="" fill sizes="100vw" className="object-cover opacity-35 blur-[3px] sepia-[.35]" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0b1a12] via-[#0b1a12]/80 to-[#1a1208]/30" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#1b140b] to-transparent" />
      </div>
      <GoldSwirl className="absolute -left-24 bottom-0 -z-10 w-[44rem] text-gold/20" />

      <div className="wrap grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal>
          <Eyebrow>Our Menu</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.75rem,5vw,4rem)] font-medium leading-[1.02]">
            {menuTeaser.title[0]}<br />{menuTeaser.title[1]}
          </h2>
          <p className="mt-6 max-w-sm leading-8 text-white/80">{menuTeaser.text}</p>
          <OpenMenuButton menuId="restaurant" className="mt-9">View Menu</OpenMenuButton>
        </Reveal>

        <Reveal className="relative flex items-end justify-center gap-6 pb-6">
          <div aria-hidden className="relative mb-2 hidden h-28 w-20 sm:block">
            <span className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,180,80,0.45),transparent_65%)]" />
            <span className="absolute inset-x-0 bottom-0 h-20 rounded-md border border-white/25 bg-linear-to-b from-amber-200/30 to-amber-700/40" />
            <span className={`absolute bottom-[4.2rem] left-1/2 h-7 w-3.5 -translate-x-1/2 rounded-[50%_50%_45%_45%/65%_65%_35%_35%] bg-linear-to-t from-orange-400 via-amber-200 to-white shadow-[0_0_24px_8px_rgba(255,190,90,0.7)] ${s.flame}`} />
          </div>
          <MenuTeaserBook menu={restaurantMenu} menuId="restaurant" />
        </Reveal>
      </div>
    </section>
  );
}
