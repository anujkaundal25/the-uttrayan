'use client';
import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { roomTypes, contact, mail } from '@/lib/data';
import { PICK_ROOM_EVENT } from '@/lib/pickRoom';

const field =
  'mt-2 w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none [color-scheme:dark]';

export default function BookingRequest() {
  const [room, setRoom] = useState('');
  const [today, setToday] = useState('');

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    // Links like /contact?room=Deluxe%20Room#book arrive with that room already chosen.
    const fromLink = new URLSearchParams(window.location.search).get('room');
    if (fromLink) setRoom(fromLink);
    const onPick = (e) => setRoom(e.detail);
    window.addEventListener(PICK_ROOM_EVENT, onPick);
    return () => window.removeEventListener(PICK_ROOM_EVENT, onPick);
  }, []);

  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get('name')}`,
      `Room: ${d.get('room') || 'Not sure yet'}`,
      `Check in: ${d.get('in')}`,
      `Check out: ${d.get('out')}`,
      `Guests: ${d.get('guests')}`,
      d.get('note') ? `\n${d.get('note')}` : '',
    ].join('\n');
    window.location.href = mail(`Booking request: ${d.get('room') || 'a room'}`, body);
  };

  return (
    <section id="book" aria-labelledby="book-title" className="sec bg-night text-white">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <div>
          <h2 id="book-title" className="text-4xl leading-[1.05] md:text-6xl">Tell us your dates</h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/70">
            Send your dates and the room you like, and the front desk will reply with availability and the best
            rate for your stay.
          </p>
          <a href={`tel:${contact.tel}`} className="mt-10 inline-flex items-center gap-4 transition hover:text-gold">
            <span className="grid size-12 place-items-center rounded-full border border-gold/50 text-gold"><Phone className="size-5" aria-hidden /></span>
            <span>
              <span className="block text-sm text-white/60">Prefer to talk?</span>
              <span className="text-xl">{contact.phone}</span>
            </span>
          </a>
        </div>

        <form onSubmit={send} className="grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:grid-cols-2 sm:p-10">
          <label className="text-sm text-white/70 sm:col-span-2">
            Your name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="text-sm text-white/70 sm:col-span-2">
            Room
            <select name="room" value={room} onChange={(e) => setRoom(e.target.value)} className={`${field} [&>option]:text-night`}>
              <option value="">Not sure yet, please suggest one</option>
              {roomTypes.map((r) => <option key={r.name} value={r.name}>{r.name}</option>)}
            </select>
          </label>
          <label className="text-sm text-white/70">
            Check in
            <input name="in" type="date" required min={today} className={field} />
          </label>
          <label className="text-sm text-white/70">
            Check out
            <input name="out" type="date" required min={today} className={field} />
          </label>
          <label className="text-sm text-white/70 sm:col-span-2">
            Guests
            <select name="guests" defaultValue="2 adults" className={`${field} [&>option]:text-night`}>
              {['1 adult', '2 adults', '2 adults, 1 child', '3 adults', '2 adults, 2 children', 'More than 4 guests'].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label className="text-sm text-white/70 sm:col-span-2">
            Anything we should know? <span className="text-white/40">(optional)</span>
            <textarea name="note" rows={3} className={`${field} resize-none`} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="fill-btn w-full rounded-full bg-gold px-8 py-4 font-semibold text-night [--fill:white] sm:w-auto">
              Email my booking request
            </button>
            <p className="mt-4 text-sm leading-6 text-white/50">
              This opens your email app with the details filled in. Your stay is confirmed once the hotel replies.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
