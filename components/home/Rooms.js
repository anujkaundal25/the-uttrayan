'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Star, StarHalf } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Modal from '@/components/ui/Modal';
import SectionHeading, { TextLink } from '@/components/ui/SectionHeading';
import { rooms, mail } from '@/lib/data';

function Stars({ value = 5 }) {
  return (
    <div className="flex gap-1 text-gold" role="img" aria-label={`Rated ${value} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = value - i;
        if (fill >= 1) return <Star key={i} className="size-4 fill-current" aria-hidden />;
        if (fill >= 0.5) return (
          <span key={i} className="relative size-4" aria-hidden>
            <Star className="absolute inset-0 size-4 text-white/30" />
            <StarHalf className="absolute inset-0 size-4 fill-current" />
          </span>
        );
        return <Star key={i} className="size-4 text-white/30" aria-hidden />;
      })}
    </div>
  );
}

export default function Rooms() {
  const [pick, setPick] = useState(null);
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    window.location.href = mail(`Booking request: ${pick.room.name}`, `Name: ${d.get('name')}\nCheck in: ${d.get('in')}\nCheck out: ${d.get('out')}`);
  };
  return (
    <section id="rooms" className="sec bg-white"><Reveal className="wrap">
      <SectionHeading eyebrow="Stay with us" title="Our finest rooms" action={<TextLink href="#contact">Ask about more rooms</TextLink>} />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <article key={room.name}
            className="group flex flex-col overflow-hidden rounded-3xl bg-pine text-white shadow-lg shadow-pine/10 transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-pine/30">
            <div className="relative aspect-3/2 overflow-hidden">
              <Image src={`/images/${room.img}.jpg`} alt={room.name} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="zoom" />
              <span className="absolute left-5 top-5 rounded-full bg-mist/90 px-4 py-1.5 text-sm text-pine backdrop-blur">Available on request</span>
            </div>
            <div className="flex grow flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm tracking-wide text-white/80">{room.type}</p>
                <Stars value={room.rating} />
              </div>
              <h3 className="mt-2 text-3xl">{room.name}</h3>
              <p className="mt-3 grow leading-7 text-white/70">{room.text}</p>
              <div className="mt-8 flex items-center justify-between gap-4">
                <button onClick={() => setPick({ room })}
                  className="cursor-pointer rounded-full border border-white/80 px-8 py-3 text-sm uppercase tracking-[0.25em] transition hover:border-gold hover:bg-gold hover:text-night">
                  Details
                </button>
                <button onClick={() => setPick({ room, book: true })}
                  className="cursor-pointer text-sm uppercase tracking-[0.25em] underline underline-offset-8 transition hover:text-gold">
                  Book
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
    {pick && <Modal title={pick.room.name} onClose={() => setPick(null)}>
      {pick.book ? (
        <form onSubmit={send} className="grid gap-3">
          <label>Your name<input name="name" required className="mt-1 w-full border p-2" /></label>
          <label>Check in<input name="in" type="date" required className="mt-1 w-full border p-2" /></label>
          <label>Check out<input name="out" type="date" required className="mt-1 w-full border p-2" /></label>
          <button className="btn-dark">Open booking email</button>
          <p className="text-sm">This prepares an email in your mail app. Your stay is confirmed only when the hotel replies.</p>
        </form>
      ) : (<><p className="leading-7">{pick.room.text}</p><button className="btn-dark mt-5" onClick={() => setPick({ ...pick, book: true })}>Book Now</button></>)}
    </Modal>}
    </section>
  );
}
