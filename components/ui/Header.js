'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, Briefcase, Cake, ChevronDown, ChevronRight, Heart, Menu, PartyPopper, UtensilsCrossed, Wine, X } from 'lucide-react';
import { links, linkHref, contact, serviceMenu } from '@/lib/data';
import { startScroll, stopScroll } from '@/lib/lenis';

// Icons for the Services submenu cards, by the icon key in serviceMenu (lib/data.js).
const icons = { events: PartyPopper, restaurant: UtensilsCrossed, bar: Wine, weddings: Heart, corporate: Briefcase, birthday: Cake };

// One Services submenu card: picture on top, round icon badge on its edge, name and arrow below.
// Renders a link when href is given, otherwise a button (used by Events to open its own submenu).
// Hovering the toggle opens its submenu and leaving it does not close it; a click opens or closes it.
// If the pointer has just opened it by hovering, the first click keeps it open
// (on touch screens a tap fires both, so one tap opens it).
function useHoverOpen(isOpen, setOpen) {
  const openedByHover = useRef(false);
  return {
    onMouseEnter: () => { if (!isOpen) { openedByHover.current = true; setOpen(true); } },
    onMouseLeave: () => { openedByHover.current = false; },
    onClick: () => {
      if (openedByHover.current) { openedByHover.current = false; return; }
      setOpen(!isOpen);
    },
  };
}

function ServiceCard({ item, href, onClick, onMouseEnter, onMouseLeave, expanded, small, controls }) {
  const Icon = icons[item.icon];
  const img = small ? 'h-24' : 'h-32';
  const Tag = href ? 'a' : 'button';
  const props = href ? { href } : { type: 'button', 'aria-expanded': expanded, 'aria-controls': controls };
  const Arrow = href ? ArrowRight : ChevronDown;
  return (
    <Tag {...props} onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
      className={`group block w-full cursor-pointer overflow-hidden rounded-xl bg-[#fbf6ee] text-left shadow-xl ring-1 transition duration-300 hover:-translate-y-1 ${expanded ? 'ring-gold' : 'ring-black/5'}`}>
      <span className={`relative block ${img}`}>
        <span className="absolute inset-0 overflow-hidden">
          <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 18vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
        </span>
        <span className={`absolute bottom-0 left-1/2 grid -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border-2 border-white bg-pine text-white ${small ? 'size-10' : 'size-12'}`}>
          {Icon && <Icon className={small ? 'size-4' : 'size-5'} aria-hidden />}
        </span>
      </span>
      <span className={`flex items-center justify-between gap-2 px-4 ${small ? 'pb-3 pt-7' : 'pb-4 pt-9'}`}>
        <span className={`font-heading text-pine ${small ? 'text-base' : 'text-xl'}`}>{item.label}</span>
        <Arrow className={`size-5 shrink-0 text-pine transition duration-300 group-hover:text-gold ${href ? 'group-hover:translate-x-1' : expanded ? 'rotate-180' : ''}`} aria-hidden />
      </span>
    </Tag>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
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
  const closeMenu = () => { startScroll(); setOpen(false); setSubOpen(false); setEventsOpen(false); };
  // Closing the Services submenu also closes the Events one inside it.
  useEffect(() => { if (!subOpen) setEventsOpen(false); }, [subOpen]);
  const servicesToggle = useHoverOpen(subOpen, setSubOpen);
  const eventsToggle = useHoverOpen(eventsOpen, setEventsOpen);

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
  const serviceHref = (slug) => (pathname === '/services' ? `#${slug}` : `/services#${slug}`);
  const itemHref = (item) => item.href ?? serviceHref(item.slug);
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

          {/* Two columns filled row by row: Home - About, Rooms - Services, Gallery - FAQ, Contact - Book Now. */}
          <nav className="grid grid-cols-2 content-start gap-x-6">
            {links.map(([n, id], i) => {
              const style = { transitionDelay: open ? `${150 + i * 50}ms` : '0ms' };
              const className = `group flex items-center gap-3 py-3 text-sm uppercase tracking-[0.15em] sm:tracking-[0.25em] transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'} hover:text-gold`;
              const isServices = /services$/.test(id);

              const link = (
                <a key={id} href={to(id)} onClick={closeMenu} style={style} className={className}>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />{n}
                </a>
              );
              if (!isServices) return link;

              // Services: the link plus a toggle. Hovering opens the submenu, clicking the arrow opens or closes it:
              // over the image on the right on wider screens, as a row below on phones.
              return [
                <div key={id} className="flex items-center justify-between gap-2"
                  onMouseEnter={servicesToggle.onMouseEnter} onMouseLeave={servicesToggle.onMouseLeave}>
                  {link}
                  <button type="button" onClick={servicesToggle.onClick}
                    aria-expanded={subOpen} aria-controls="services-submenu services-panel"
                    aria-label={subOpen ? 'Hide services' : 'Show services'}
                    className="cursor-pointer rounded-full p-1.5 text-pine transition hover:bg-pine/5 hover:text-gold">
                    <ChevronDown className={`size-4 transition-transform duration-300 lg:hidden ${subOpen ? 'rotate-180' : ''}`} aria-hidden />
                    <ChevronRight className={`hidden size-4 transition-transform duration-300 lg:block ${subOpen ? 'translate-x-0.5 text-gold' : ''}`} aria-hidden />
                  </button>
                </div>,
                // Smaller screens: a list under Rooms and Services, with Events opening its own list.
                <div key={`${id}-sub`} id="services-submenu" inert={!subOpen}
                  className={`col-span-2 grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${subOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <ul className="ml-2 overflow-hidden border-l border-gold/60 pl-4">
                    {serviceMenu.map((item) => (
                      <li key={item.label}>
                        {item.items ? (
                          <>
                            <button type="button" {...eventsToggle} aria-expanded={eventsOpen} aria-controls="events-submenu"
                              className="flex w-full cursor-pointer items-center justify-between py-1.5 text-sm text-pine/75 transition hover:text-gold">
                              {item.label}
                              <ChevronDown className={`size-4 transition-transform duration-300 ${eventsOpen ? 'rotate-180' : ''}`} aria-hidden />
                            </button>
                            <ul id="events-submenu" hidden={!eventsOpen} className="ml-2 border-l border-gold/40 pl-4">
                              {item.items.map((sub) => (
                                <li key={sub.label}>
                                  <a href={itemHref(sub)} onClick={closeMenu}
                                    className="block py-1.5 text-sm text-pine/65 transition hover:translate-x-1 hover:text-gold">
                                    {sub.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </>
                        ) : (
                          <a href={itemHref(item)} onClick={closeMenu} onMouseEnter={() => setEventsOpen(false)}
                            className="block py-1.5 text-sm text-pine/75 transition hover:translate-x-1 hover:text-gold">
                            {item.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>,
              ];
            })}

            {/* Book Now sits in the right column, beside Contact. */}
            {/* The wrapper slides in with the menu; the button keeps its own quick hover colour change. */}
            <div style={{ transitionDelay: open ? `${150 + links.length * 50}ms` : '0ms' }}
              className={`col-start-2 self-center transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}>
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

          {/* Services submenu: image cards across the top of the picture, opened by hovering Services, opened or closed with its arrow. */}
          {/* Hovering Events opens, and clicking it opens or closes, a second row with its three cards. Hovering Restaurant or Bars hides that row. */}
          <div id="services-panel" inert={!subOpen}
            className={`absolute inset-x-0 top-0 hidden px-10 pt-10 transition-all duration-300 ease-out lg:block ${subOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'}`}>
            <ul className="grid max-w-3xl grid-cols-3 gap-5">
              {serviceMenu.map((item) => (
                <li key={item.label}>
                  {item.items ? (
                    <ServiceCard item={item} expanded={eventsOpen} controls="events-panel"
                      {...eventsToggle} />
                  ) : (
                    <ServiceCard item={item} href={itemHref(item)} onClick={closeMenu} onMouseEnter={() => setEventsOpen(false)} />
                  )}
                </li>
              ))}
            </ul>

            {serviceMenu.filter((item) => item.items).map((item) => (
              <div key={item.label} id="events-panel" inert={!eventsOpen}
                className={`grid max-w-3xl transition-[grid-template-rows,opacity] duration-300 ease-out ${eventsOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-white drop-shadow">{item.label}</p>
                  <ul className="mt-3 grid grid-cols-3 gap-5 pb-2">
                    {item.items.map((sub) => (
                      <li key={sub.label}>
                        <ServiceCard item={sub} href={itemHref(sub)} onClick={closeMenu} small />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
