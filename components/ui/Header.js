'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Phone, ArrowRight, X, Star } from 'lucide-react';
import { CgMenuRightAlt } from 'react-icons/cg';
import { links, contact } from '@/lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const closeRef = useRef(null);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); window.addEventListener('scroll', f);
    return () => window.removeEventListener('scroll', f);
  }, []);

  // Lock page scroll, close on Escape and move focus while the drawer is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); menuBtnRef.current?.focus(); };
  }, [open]);

  const tel = `tel:${contact.tel}`;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${solid ? 'bg-pine/95 shadow-lg backdrop-blur' : 'bg-linear-to-b from-black/50 to-transparent'}`}>
        <div className={`wrap grid grid-cols-3 items-center transition-all duration-500 ${solid ? 'py-2' : 'py-3'}`}>
          <a href={tel} className="flex items-center gap-2 justify-self-start text-sm uppercase tracking-[0.2em] text-white hover:text-gold">
            <Phone className="size-4 md:hidden" aria-hidden />
            <span className="hidden md:inline">Call:</span>
            <span className="hidden underline underline-offset-4 md:inline">{contact.phone}</span>
            <span className="sr-only md:hidden">Call {contact.phone}</span>
          </a>
          <a href="#home" className="justify-self-center" aria-label="The Uttrayan, back to top">
            <Image src="/images/logo.png" alt="The Uttrayan" width={150} height={162} priority
              className={`object-contain transition-all duration-500 ${solid ? 'size-16 md:size-20' : 'size-24 md:size-[130px]'}`} />
          </a>
          <button ref={menuBtnRef} onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="site-menu"
            className="group flex items-center gap-3 justify-self-end text-sm uppercase tracking-[0.2em] text-white hover:text-gold">
            {/* <span className="hidden sm:inline">Menus</span> */}
            <CgMenuRightAlt className="size-10 cursor-pointer transition-transform group-hover:scale-110" aria-hidden />
            <span className="sr-only sm:hidden">Open menu</span>
          </button>
        </div>
      </header>

      {/* Dark tint over the page */}
      <div onClick={() => setOpen(false)} aria-hidden
        className={`fixed inset-0 z-50 bg-night/85 transition-opacity duration-500 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />

      {/* Slide-in drawer */}
      <aside id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu" inert={!open}
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col overflow-y-auto bg-white px-8 py-10 text-pine shadow-2xl transition-transform duration-500 ease-out sm:px-10 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <button ref={closeRef} onClick={() => setOpen(false)} aria-label="Close menu"
          className="absolute right-6 top-6 cursor-pointer p-1 text-pine transition hover:rotate-90 hover:text-gold">
          <X className="size-7" strokeWidth={2.5} />
        </button>

        <div className="flex items-center gap-4">
          <div className="rounded bg-pine p-2"><Image src="/images/logo.png" alt="" width={150} height={162} className="h-auto w-16" /></div>
          <div>
            <div className="flex gap-0.5 text-gold" aria-label="Five-star stay">{[...Array(5)].map((_, i) => <Star key={i} className="size-3 fill-current" aria-hidden />)}</div>
            <p className="mt-1 font-display text-2xl uppercase tracking-[0.3em]">The<br />Uttrayan</p>
            <p className="text-xs uppercase tracking-[0.25em] text-pine/70">Luxury mountain hotel</p>
          </div>
        </div>

        <p className="mt-8 font-display text-xl">Luxury meets tranquility</p>
        <p className="mt-2 leading-relaxed text-pine/70">Wood-warmed rooms, unhurried meals and open views from your balcony, high in the hills.</p>

        <hr className="my-8 border-pine/15" />

        <nav className="flex flex-col">
          {links.map(([n, id], i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${150 + i * 50}ms` : '0ms' }}
              className={`group flex items-center gap-3 py-3 text-sm uppercase tracking-[0.25em] transition-all duration-500 hover:text-gold ${open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'}`}>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />{n}
            </a>
          ))}
        </nav>

        <a href="#rooms" onClick={() => setOpen(false)} className="btn mt-8">Book Now</a>
        <a href={tel} className="mt-4 text-center text-sm tracking-widest text-pine/70 hover:text-gold">{contact.phone}</a>
      </aside>
    </>
  );
}
