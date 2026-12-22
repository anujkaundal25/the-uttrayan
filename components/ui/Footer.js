'use client';
import Image from 'next/image';
import { ArrowUp } from 'lucide-react';
import Contours from './Contours';
import { links, contact, mail, social } from '@/lib/data';

export default function Footer() {
  const tel = `tel:${contact.tel}`;
  return (
    <footer className="relative overflow-hidden bg-[#08251a] text-white">
      <Contours className="-right-20 top-0 h-72 w-2/3 text-gold/10" lines={8} />

      <div className="wrap relative pt-16 md:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.25fr_0.8fr_0.8fr] md:gap-10">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <Image src="/Uttrayan-logo.png" alt="" width={72} height={72} className="h-14 w-14 object-contain" />
              <h2 className="font-display text-2xl md:text-3xl">The Uttrayan</h2>
            </div>
            <p className="max-w-md leading-7 text-white/65">
              Luxury, comfort and genuine hospitality in the peaceful hills of Chakrata.
              A warm mountain retreat, made for slow days and memorable stays.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="mb-6 text-xs uppercase tracking-[0.28em] text-gold">Explore</h3>
            <ul className="space-y-3">
              {links.filter(([, id]) => ['about', 'rooms', 'gallery', 'contact'].includes(id)).map(([name, id]) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-white/75 transition hover:text-gold">{name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.28em] text-gold">Contact</h3>
            <address className="not-italic leading-7 text-white/75">
              {contact.address}<br />
              <a href={tel} className="mt-3 block hover:text-gold">{contact.phone}</a>
              <a href={mail('Enquiry')} className="block break-all hover:text-gold">{contact.email}</a>
            </address>
          </div>
        </div>

        <div className="pointer-events-none relative h-24 overflow-hidden md:h-36 lg:h-40" aria-hidden>
          <p className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-heading text-[clamp(2rem,9vw,8rem)] leading-none tracking-[0.04em] text-white/[0.1]">
            THE UTTRAYAN
          </p>
        </div>

        <div className="grid items-center gap-4 border-t border-white/10 py-6 text-center text-xs uppercase tracking-[0.18em] text-white/50 sm:grid-cols-3">
          <p className="sm:text-left">© {new Date().getFullYear()} The Uttrayan</p>
          <a href={social.instagram} target="_blank" rel="noreferrer" className="transition hover:text-gold">Instagram</a>
          <a href="#home" className="group flex items-center justify-center gap-3 transition hover:text-gold sm:justify-end">
            All rights reserved
            <span className="grid size-9 place-items-center rounded-full border border-white/20 transition group-hover:-translate-y-1 group-hover:border-gold">
              <ArrowUp className="size-4" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
