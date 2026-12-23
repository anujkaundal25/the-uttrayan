import Image from 'next/image';
import { Phone, MessageCircle, Clock } from 'lucide-react';
import { contact } from '@/lib/data';
import { Ridges } from '../about/Decor';

// Large rounded terrace photo, a round photo of the hotel overlapping its lower left,
// and a small "we reply the same day" card on its top right.
export default function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Ridges className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60" />
      <div className="wrap grid items-center gap-14 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
        <div>
          <nav aria-label="Breadcrumb" className="rise text-sm text-white/70">
            <a href="/" className="transition hover:text-gold">Home</a>
            <span aria-hidden className="mx-3 text-gold">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1 className="mt-6 font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.9]">
            <span className="rise block">Plan Your</span>
            <span className="rise block text-gold [animation-delay:.15s]">Stay With Us</span>
          </h1>
          <p className="rise mt-8 max-w-md text-lg leading-8 text-white/80 [animation-delay:.3s]">
            Call, message or email the front desk, or send us a note below and we will reply the same day.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-4 [animation-delay:.4s]">
            <a href="#book" className="fill-btn rounded-full bg-gold px-7 py-3.5 font-semibold text-night [--fill:white]">
              Get in touch
            </a>
            <a href={`tel:${contact.tel}`} className="fill-btn inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-white [--fill:var(--color-gold)] hover:text-night">
              <Phone className="size-4" aria-hidden /> {contact.phone}
            </a>
            <a href={`https://wa.me/${contact.tel.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" aria-label="Message us on WhatsApp"
              className="fill-btn grid size-[3.4rem] place-items-center rounded-full border border-white/40 text-white [--fill:var(--color-gold)] hover:text-night">
              <MessageCircle className="size-5" aria-hidden />
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[10/9] w-full max-w-[34rem]">
          <figure style={{ animationDelay: '.15s' }}
            className="rise absolute right-0 top-0 h-[82%] w-[86%] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-2xl shadow-black/50">
            <Image src="/images/terrace.jpg" alt="Open-air terrace in front of the ridgelines" fill priority sizes="(min-width:1024px) 30rem, 80vw" className="object-cover" />
          </figure>
          <figure style={{ animationDelay: '.35s' }}
            className="rise absolute bottom-0 left-0 aspect-square w-[42%] overflow-hidden rounded-full border-[6px] border-white shadow-2xl shadow-black/50">
            <Image src="/images/hero-hotel.webp" alt="The Uttrayan hotel building and entrance" fill priority sizes="(min-width:1024px) 15rem, 40vw" className="object-cover" />
          </figure>
          <p style={{ animationDelay: '.55s' }}
            className="rise absolute -top-4 right-[4%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-pine shadow-xl sm:right-[-2%]">
            <span className="grid size-10 place-items-center rounded-full bg-pine text-gold"><Clock className="size-5" aria-hidden /></span>
            <span className="text-sm leading-tight"><strong className="block font-semibold">We reply</strong>the same day</span>
          </p>
        </div>
      </div>
    </section>
  );
}
