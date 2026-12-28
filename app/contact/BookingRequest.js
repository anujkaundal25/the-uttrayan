'use client';
import { useEffect, useState } from 'react';
import { Clock, X } from 'lucide-react';
import { roomTypes, contact } from '@/lib/data';
import { PICK_ROOM_EVENT } from '@/lib/pickRoom';

// Google Maps embed pinned on The Uttrayan (from Google Maps > Share > Embed a map).
const mapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d970.8421160051279!2d77.89466366962196!3d30.661513452025503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f350043c72efd%3A0xbf2d959372286130!2sThe%20Uttrayan!5e1!3m2!1sen!2sin!4v1798023979657!5m2!1sen!2sin';

// Web3Forms emails each submission to the inbox this key was created for. The key is meant to be public.
const WEB3FORMS_KEY = 'c0f88309-88b6-4f94-a8cf-a240b39fb095';

// HOURS: placeholder times, replace with the hotel's real ones. closed: true shows a cross instead of a clock.
const hours = [
  { label: 'Front desk: open every day, 24 hours' },
  { label: 'Check-in: from 12:00 PM' },
  { label: 'Check-out: by 11:00 AM' },
];

const field =
  'mt-2 w-full rounded-xl border border-dashed border-pine/40 bg-[#f6f0e4] px-4 py-3 text-pine placeholder:text-pine/40 focus:border-solid focus:border-pine focus:outline-none';
const label = 'block text-sm font-semibold text-pine';

// Working hours and map on the left; the "Get in touch" form (also the booking request) on the right.
export default function BookingRequest() {
  const [room, setRoom] = useState('');
  const [today, setToday] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    // Links like /contact?room=Deluxe%20Room#book arrive with that room already chosen.
    const fromLink = new URLSearchParams(window.location.search).get('room');
    if (fromLink) setRoom(fromLink);
    const onPick = (e) => setRoom(e.detail);
    window.addEventListener(PICK_ROOM_EVENT, onPick);
    return () => window.removeEventListener(PICK_ROOM_EVENT, onPick);
  }, []);

  const send = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const d = new FormData(form);
    const picked = d.get('room');

    const data = new FormData();
    data.append('access_key', WEB3FORMS_KEY);
    data.append('subject', picked ? `Booking request: ${picked}` : 'Enquiry from the website');
    data.append('from_name', 'The Uttrayan website');
    data.append('name', d.get('name'));
    data.append('email', d.get('email'));
    data.append('Room', picked || 'Not sure yet');
    if (d.get('in')) data.append('Check in', d.get('in'));
    if (d.get('out')) data.append('Check out', d.get('out'));
    if (d.get('message')) data.append('message', d.get('message'));
    if (d.get('botcheck')) data.append('botcheck', d.get('botcheck'));

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setRoom('');
      setStatus('sent');
    } catch {
      setStatus('error'); // the visitor's details stay in the form so they can try again
    }
  };

  return (
    <section aria-label="Working hours, location and contact form" className="bg-mist pb-24 pt-14 md:pb-32">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="font-heading text-3xl text-pine">Our working time</h2>
          <p className="mt-4 max-w-md leading-7 text-pine/70">
            We are here every day of the year. Call, write or drop in, and we will help with anything you need.
          </p>
          <ul className="mt-6 space-y-3">
            {hours.map(({ label: l, closed }) => (
              <li key={l} className="flex items-center gap-3 text-pine">
                {closed ? <X className="size-5 text-pine" aria-hidden /> : <Clock className="size-5 text-gold-dark" aria-hidden />}
                {l}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-heading text-3xl text-pine">Location :</h2>
          <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[1.75rem] border-2 border-dashed border-pine/35 bg-pine/10 sm:aspect-[16/10]">
            <iframe
              title="Map showing The Uttrayan in Purodi New, Chakrata"
              src={mapEmbed}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>

        <div id="book" className="scroll-mt-28">
          {/* <span className="inline-block rounded-full border border-pine px-5 py-1.5 text-sm text-pine">Contact us</span> */}
          <h2 className="mt-4 font-heading text-5xl text-pine md:text-6xl">Get in touch !</h2>

          <form onSubmit={send} className="mt-8 grid gap-5 rounded-[1.75rem] bg-white p-6 shadow-2xl shadow-pine/15 sm:grid-cols-2 sm:p-8">
            <label className={`${label} sm:col-span-2`}>
              Email
              <input name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
            </label>
            <label className={`${label} sm:col-span-2`}>
              Name
              <input name="name" required autoComplete="name" placeholder="Name" className={field} />
            </label>
            <label className={`${label} sm:col-span-2`}>
              Room <span className="font-normal text-pine/50">(optional)</span>
              <select name="room" value={room} onChange={(e) => setRoom(e.target.value)} className={field}>
                <option value="">Not sure yet, please suggest one</option>
                {roomTypes.map((r) => <option key={r.name} value={r.name}>{r.name}</option>)}
              </select>
            </label>
            <label className={label}>
              Check in <span className="font-normal text-pine/50">(optional)</span>
              <input name="in" type="date" min={today} className={field} />
            </label>
            <label className={label}>
              Check out <span className="font-normal text-pine/50">(optional)</span>
              <input name="out" type="date" min={today} className={field} />
            </label>
            <label className={`${label} sm:col-span-2`}>
              Message
              <textarea name="message" rows={5} placeholder="Message" className={`${field} resize-y`} />
            </label>
            {/* Hidden from people; bots tick it and Web3Forms drops the message */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <div className="sm:col-span-2">
              <button type="submit" disabled={status === 'sending'} className="disabled:opacity-60 fill-btn rounded-full bg-pine px-8 py-3.5 font-semibold text-white [--fill:var(--color-gold)] hover:text-night">
                {status === 'sending' ? 'Sending...' : 'Submit'}
              </button>
              <p className="mt-3 text-sm leading-6 text-pine/55">
                Your stay is confirmed once the hotel replies.
              </p>
              <div role="status">
                {status === 'sent' && (
                  <p className="mt-3 font-semibold leading-6 text-pine">Thank you! Your message has been sent. We will reply soon.</p>
                )}
                {status === 'error' && (
                  <p className="mt-3 font-semibold leading-6 text-red-700">
                    Sorry, your message could not be sent. Please try again, or call us on{' '}
                    <a href={`tel:${contact.tel}`} className="underline">{contact.phone}</a>.
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
