'use client';
import Image from 'next/image';
import { ArrowRight, ArrowUp } from 'lucide-react';
import Contours from './Contours';
import SocialIcons from './SocialIcons';
import { links, contact, mail } from '@/lib/data';

export default function Footer() {
  const join = (e) => { e.preventDefault(); window.location.href = mail('Newsletter sign-up', `Please add ${new FormData(e.target).get('email')}`); };
  const tel = `tel:${contact.tel}`;
  return (
    <footer className="relative overflow-hidden rounded-t-[2.5rem] bg-night text-white">
      <Contours className="-left-10 top-0 h-80 w-[140%] text-gold/10" lines={8} />

      <div className="wrap relative">
        {/* Top band */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-16 md:flex-row md:items-end">
          <div className="flex items-center gap-6">
            <Image src="/images/logo.png" alt="The Uttrayan" width={200} height={162} className="h-auto w-24 md:w-28" />
            <p className="max-w-md font-display text-3xl leading-tight md:text-5xl">Where luxury meets <em className="text-gold">tranquility</em></p>
          </div>
          <a href="#home" className="group flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/70 hover:text-gold">
            Back to top
            <span className="grid size-12 place-items-center rounded-full border border-white/25 transition group-hover:-translate-y-1 group-hover:border-gold">
              <ArrowUp className="size-5" aria-hidden />
            </span>
          </a>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr]">
          <nav aria-label="Footer">
            <h3 className="mb-5 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {links.map(([n, id]) => <li key={id}><a href={`#${id}`} className="text-white/80 transition hover:text-gold">{n}</a></li>)}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold">Visit</h3>
            <address className="not-italic leading-8 text-white/80">
              {contact.address}<br />
              <a href={tel} className="hover:text-gold">{contact.phone}</a><br />
              <a href={mail('Enquiry')} className="break-all hover:text-gold">{contact.email}</a>
            </address>
            <SocialIcons className="mt-6" />
          </div>

          <form onSubmit={join}>
            <h3 className="mb-5 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold">Newsletter</h3>
            <p className="mb-5 text-white/70">Seasonal offers and news from the hills, now and then.</p>
            <label className="flex items-center rounded-full border border-white/25 p-1.5 pl-6 transition focus-within:border-gold">
              <span className="sr-only">Email address</span>
              <input type="email" name="email" required placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-2 placeholder:text-white/40 focus:outline-none" />
              <button aria-label="Subscribe" className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-night transition hover:bg-white">
                <ArrowRight className="size-5" aria-hidden />
              </button>
            </label>
          </form>
        </div>
      </div>

      <p className="relative border-t border-white/10 py-6 text-center text-xs uppercase tracking-[0.25em] text-white/50">
        © {new Date().getFullYear()} The Uttrayan. All rights reserved.
      </p>
    </footer>
  );
}
