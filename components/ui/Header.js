'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { links, linkHref, contact } from '@/lib/data';
import { startScroll, stopScroll } from '@/lib/lenis';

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

  // Restart smooth scroll before the drawer closes so a clicked #section link can scroll right away.
  const closeMenu = () => { startScroll(); setOpen(false); };

  // Lock page scroll, close on Escape and move focus while the drawer is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    stopScroll();
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; startScroll(); window.removeEventListener('keydown', onKey); menuBtnRef.current?.focus(); };
  }, [open]);

  const tel = `tel:${contact.tel}`;
  // Home and Rooms open their own pages; the other items jump to home page sections.
  const pathname = usePathname();
  const onHome = pathname === '/';
  const to = (id) => linkHref(id, onHome);
  // Book Now: the booking form on this page if it has one, otherwise the one on the contact page.
  const hasForm = pathname === '/contact';
  const bookHref = onHome ? '#contact' : hasForm ? '#book' : '/contact#book';

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${solid ? 'bg-pine/95 shadow-lg' : 'bg-linear-to-b from-black/60 to-transparent'}`}>
        <div className={`wrap grid w-full grid-cols-3 items-center transition-all duration-500 ${solid ? 'py-2' : 'py-4'}`}>
          <button ref={menuBtnRef} onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="site-menu"
            className={`inline-flex w-fit items-center gap-3 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] fill-btn ${
              solid
                ? 'bg-gold text-night [--fill:white]'
                : 'bg-pine/90 text-white [--fill:var(--color-gold)] hover:text-night'
            }`}>
            <Menu className="size-5" aria-hidden />
            <span>Menu</span>
          </button>

          <a href="/" className="justify-self-center" aria-label="The Uttrayan home page">
            <Image src="/images/logo.png" alt="The Uttrayan" width={200} height={162} priority
              className="h-auto w-24 object-contain transition-all duration-500 md:w-36" />
          </a>

          <a href={bookHref}
            className={`justify-self-end rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] fill-btn sm:px-6 sm:text-sm ${
              solid
                ? 'bg-gold text-night [--fill:white]'
                : 'bg-pine/90 text-white [--fill:var(--color-gold)] hover:text-night'
            }`}>
            Book Now
          </a>
        </div>
      </header>

      {/* Dark tint over the page */}
      <div onClick={closeMenu} aria-hidden
        className={`fixed inset-0 z-50 bg-night/85 transition-opacity duration-500 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />

      {/* Slide-in drawer */}
      <aside id="site-menu" data-lenis-prevent role="dialog" aria-modal="true" aria-label="Site menu" inert={!open}
        className={`fixed inset-0 left-0 z-50 grid w-full grid-cols-1 overflow-y-auto text-pine shadow-2xl transition-transform duration-500 ease-out md:grid-cols-[minmax(360px,32rem)_1fr] ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="relative flex min-h-full flex-col overflow-y-auto bg-white px-8 py-10 sm:px-10">
          <button ref={closeRef} onClick={closeMenu} aria-label="Close menu"
            className="absolute right-6 top-6 cursor-pointer p-1 text-pine transition hover:rotate-90 hover:text-gold">
            <X className="size-7" strokeWidth={2.5} />
          </button>

          <div className="pr-10">
            <div className="inline-block rounded-lg bg-pine p-3"><Image src="/Uttrayan-logo.png" alt="The Uttrayan" width={150} height={162} className="h-auto w-44 sm:w-52" /></div>
          </div>

          <p className="mt-8 leading-relaxed text-pine/70">Wood-warmed rooms, unhurried meals and open views from your balcony, high in the hills.</p>

          <hr className="my-8 border-pine/15" />

          {/* Two columns let every page and home-section link share the menu. */}
          <nav className="grid grid-cols-2 gap-x-6">
            {links.map(([n, id], i) => (
              <a key={id} href={to(id)} onClick={closeMenu}
                style={{ transitionDelay: open ? `${150 + i * 50}ms` : '0ms' }}
                className={`group flex items-center gap-3 py-3 text-sm uppercase tracking-[0.15em] sm:tracking-[0.25em] transition-all duration-500 hover:text-gold ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />{n}
              </a>
            ))}
          </nav>

          <a href={onHome ? '#rooms' : bookHref} onClick={closeMenu} className="fill-btn mt-8 rounded-full bg-gold px-7 py-3.5 text-center font-semibold text-night [--fill:var(--color-pine)] hover:text-gold">Book Now</a>
          {/* <a href={tel} className="mt-4 text-center text-sm tracking-widest text-pine/70 hover:text-gold">{contact.phone}</a> */}
        </div>

        <div className="relative hidden overflow-hidden bg-pine md:block">
          <Image src="/images/hero-hotel.webp" alt="The Uttrayan hotel" fill sizes="100vw" priority={open} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-pine/20 via-transparent to-night/30" />
        </div>
      </aside>
    </>
  );
}
