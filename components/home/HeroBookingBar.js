'use client';

import { useEffect, useState } from 'react';
import { CalendarDays, ChevronDown, Diamond, Users } from 'lucide-react';
import { mail } from '@/lib/data';

function dateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function nextDate(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  date.setDate(date.getDate() + 1);
  return dateValue(date);
}

// Thin vertical line with a small diamond in the middle, between the fields.
function Divider() {
  return (
    <span aria-hidden className="hidden h-11 shrink-0 flex-col items-center md:flex">
      <span className="w-px flex-1 bg-linear-to-b from-transparent to-pine/30" />
      <Diamond className="my-1 size-3.5 text-gold-dark" strokeWidth={1.6} />
      <span className="w-px flex-1 bg-linear-to-t from-transparent to-pine/30" />
    </span>
  );
}

export default function HeroBookingBar() {
  const [minDate, setMinDate] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState('1');
  const [children, setChildren] = useState('0');
  const [show, setShow] = useState(false); // slide the bar up once the intro loader starts fading out

  useEffect(() => {
    const loaderGone = () => {
      const l = document.querySelector('[data-loader]');
      return !l || l.classList.contains('opacity-0');
    };
    if (loaderGone()) { setShow(true); return; }
    const observer = new MutationObserver(() => { if (loaderGone()) { setShow(true); observer.disconnect(); } });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const today = new Date();
    const todayValue = dateValue(today);
    setMinDate(todayValue);
    setCheckIn(todayValue);
    setCheckOut(nextDate(todayValue));
  }, []);

  const submitBooking = (event) => {
    event.preventDefault();
    const body = [
      `Check in: ${checkIn}`,
      `Check out: ${checkOut}`,
      `Adults: ${adults}`,
      `Children: ${children}`,
    ].join('\n');
    window.location.href = mail('Booking request: The Uttrayan', body);
  };

  return (
    <form
      onSubmit={submitBooking}
      className={`${show ? 'slide-up-in' : 'opacity-0'} absolute bottom-24 left-1/2 z-20 grid w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 grid-cols-2 items-center gap-2 rounded-[1.75rem] bg-white p-3 text-night shadow-xl sm:p-4 md:flex md:gap-1 md:rounded-full md:py-2 md:pl-5 md:pr-2`}
    >
      <div className="flex min-w-0 items-center gap-2 px-1 sm:gap-3 sm:px-2 md:flex-1">
        <CalendarDays className="size-5 shrink-0 text-pine" aria-hidden />
        <div className="min-w-0 flex-1">
          <label htmlFor="hero-check-in" className="block text-[11px] leading-4 text-gold-dark sm:text-xs">
            Check-in Date
          </label>
          <input
            id="hero-check-in"
            name="checkIn"
            type="date"
            required
            min={minDate}
            value={checkIn}
            onChange={(event) => {
              const value = event.target.value;
              setCheckIn(value);
              if (checkOut <= value) setCheckOut(nextDate(value));
            }}
            className="block w-full min-w-0 border-0 bg-transparent p-0 text-xs text-night focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <Divider />

      <div className="flex min-w-0 items-center gap-2 px-1 sm:gap-3 sm:px-2 md:flex-1">
        <CalendarDays className="size-5 shrink-0 text-pine" aria-hidden />
        <div className="min-w-0 flex-1">
          <label htmlFor="hero-check-out" className="block text-[11px] leading-4 text-gold-dark sm:text-xs">
            Check-out Date
          </label>
          <input
            id="hero-check-out"
            name="checkOut"
            type="date"
            required
            min={nextDate(checkIn) || minDate}
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            className="block w-full min-w-0 border-0 bg-transparent p-0 text-xs text-night focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      <Divider />

      <details className="group relative col-span-2 min-w-0 md:flex-[1.15]">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-1 sm:gap-3 sm:px-2 [&::-webkit-details-marker]:hidden">
          <Users className="size-5 shrink-0 text-pine" aria-hidden />
          <span className="min-w-0 flex-1">
            <span className="block text-[11px] leading-4 text-gold-dark sm:text-xs">Rooms/Guests</span>
            <span className="block truncate text-xs sm:text-sm">
              {adults} Adult{adults === '1' ? '' : 's'}, {children} Child{children === '1' ? '' : 'ren'}
            </span>
          </span>
          <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="absolute bottom-full left-0 z-30 mb-3 grid w-full min-w-56 gap-3 rounded-2xl bg-white p-4 text-sm shadow-xl md:w-64">
          <label className="flex items-center justify-between gap-4">
            Adults
            <select name="adults" value={adults} onChange={(event) => setAdults(event.target.value)} className="rounded border border-pine/20 bg-white px-2 py-1">
              {Array.from({ length: 10 }, (_, index) => String(index + 1)).map((count) => (
                <option key={count} value={count}>{count}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center justify-between gap-4">
            Children
            <select name="children" value={children} onChange={(event) => setChildren(event.target.value)} className="rounded border border-pine/20 bg-white px-2 py-1">
              {Array.from({ length: 11 }, (_, index) => String(index)).map((count) => (
                <option key={count} value={count}>{count}</option>
              ))}
            </select>
          </label>
        </div>
      </details>

      <button
        type="submit"
        className="col-span-2 whitespace-nowrap fill-btn rounded-full bg-[#173b29] px-5 py-3 text-sm font-semibold text-white [--fill:var(--color-gold)] hover:text-night md:ml-2 md:shrink-0 md:px-6"
      >
        Book Your Stay
      </button>
    </form>
  );
}
