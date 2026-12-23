'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { links, linkHref, contact, serviceMenu } from '@/lib/data';
import { startScroll, stopScroll } from '@/lib/lenis';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const closeRef = useRef(null);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    // Hide the header while scrolling down, bring it back on any scroll up.
    let last = window.scrollY;
    const f = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (y < 120) setHidden(false);
      else if (Math.abs(y - last) > 6) setHidden(y > last);
      if (Math.abs(y - last) > 6 || y < 120) last = y;
    };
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
      <header onFocusCapture={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${hidden && !open ? '-translate-y-full' : 'translate-y-0'} ${solid ? 'bg-pine/95 shadow-lg' : 'bg-linear-to-b from-black/60 to-transparent'}`}>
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

          {/* Show only the main site pages and keep FAQ as a label until its page is available. */}
          {/* Two columns filled top to bottom (4 + 3), so the Services submenu opens without leaving a gap beside it. */}
          <nav className="grid grid-flow-col grid-cols-2 grid-rows-[repeat(4,auto)] content-start gap-x-6">
            {links.map(([n, id], i) => {
              const style = { transitionDelay: open ? `${150 + i * 50}ms` : '0ms' };
              const className = `group flex items-center gap-3 py-3 text-sm uppercase tracking-[0.15em] sm:tracking-[0.25em] transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'} hover:text-gold`;

              const link = (
                <a key={id} href={to(id)} onClick={closeMenu} style={style} className={className}>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />{n}
                </a>
              );
              if (!/services$/.test(id)) return link;

              // Services: the link plus a toggle that opens its submenu.
              return (
                <div key={id}>
                  <div className="flex items-center justify-between gap-2">
                    {link}
                    <button type="button" onClick={() => setSubOpen((v) => !v)} aria-expanded={subOpen} aria-controls="services-submenu"
                      aria-label={subOpen ? 'Hide services' : 'Show services'}
                      className="cursor-pointer rounded-full p-1.5 text-pine transition hover:bg-pine/5 hover:text-gold">
                      <ChevronDown className={`size-4 transition-transform duration-300 ${subOpen ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                  </div>
                  <div id="services-submenu" inert={!subOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${subOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <ul className="overflow-hidden border-l border-gold/60 pl-4 ml-2">
                      {serviceMenu.map(([label, slug]) => (
                        <li key={slug}>
                          <a href={pathname === '/services' ? `#${slug}` : `/services#${slug}`} onClick={closeMenu}
                            className="block py-1.5 text-sm text-pine/75 transition hover:translate-x-1 hover:text-gold">
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}

            {/* Book Now sits in the right column, under Contact. */}
            {/* The wrapper slides in with the menu; the button keeps its own quick hover colour change. */}
            <div style={{ transitionDelay: open ? `${150 + links.length * 50}ms` : '0ms' }}
              className={`col-start-2 row-start-4 mt-2 self-start transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}>
              <a href={onHome ? '#rooms' : bookHref} onClick={closeMenu}
                className="fill-btn inline-block rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-night [--fill:var(--color-pine)] hover:text-gold">
                Book Now
              </a>
            </div>
          </nav>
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
