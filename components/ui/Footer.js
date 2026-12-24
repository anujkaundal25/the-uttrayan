'use client';
import Image from 'next/image';
import { ArrowUp } from 'lucide-react';
import { FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import Contours from './Contours';
import { pages, contact, mail, social, serviceMenu } from '@/lib/data';

// Policy pages, listed after the services.
const legalLinks = [
  { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
];
import { lenisRef } from '@/lib/lenis';

// Social icons in the footer's bottom line. (YouTube is left out until the hotel's channel link is set in lib/data.js.)
const socials = [
  { label: 'Facebook', href: social.facebook, Icon: FaFacebookF },
  { label: 'Instagram', href: social.instagram, Icon: FaInstagram },
  { label: 'WhatsApp', href: `https://wa.me/${contact.tel.replace(/\D/g, '')}`, Icon: FaWhatsapp },
];

// Every page of the site, in menu order, for the footer's Explore list.
const footerOrder = ['home', 'about', 'rooms', 'gallery', 'blog', 'faq', 'contact'];

const TOP_SCROLL_SECONDS = 2.5; // how long the glide back to the top takes
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Glide slowly back to the top instead of jumping there.
function scrollToTop(e) {
  e.preventDefault();
  const lenis = lenisRef.current;
  if (lenis) lenis.scrollTo(0, { duration: TOP_SCROLL_SECONDS, easing: easeInOutCubic, force: true });
  else window.scrollTo({ top: 0, behavior: 'smooth' }); // reduced motion: Lenis is off
}

export default function Footer() {
  const tel = `tel:${contact.tel}`;
  return (
    <footer className="relative overflow-hidden bg-[#08251a] text-white">
      <Contours className="-right-20 top-0 h-72 w-2/3 text-gold/10" lines={8} />

      <div className="wrap relative pt-16 md:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.6fr_0.7fr_1fr] lg:gap-10">
          <div>
            <div className="mb-6">
              <Image src="/images/logo.png" alt="The Uttrayan" width={200} height={162} className="h-auto w-36 object-contain md:w-44" />
            </div>
            <p className="max-w-md leading-7 text-white/65">
              Luxury, comfort and genuine hospitality in the peaceful hills of Chakrata.
              A warm mountain retreat, made for slow days and memorable stays.
            </p>
          </div>

          <nav aria-label="Footer pages">
            <h3 className="mb-6 text-xs uppercase tracking-[0.28em] text-gold">Explore</h3>
            <ul className="space-y-3">
              {footerOrder.filter((id) => pages[id]).map((id) => [id, pages[id]]).map(([id, href]) => (
                <li key={id}>
                  <a href={href} className="capitalize text-white/75 transition hover:text-gold">{id === 'faq' ? 'FAQ' : id}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* The header's Services submenu as one flat list: Events is left out and its items are listed directly. */}
          <nav aria-label="Footer services">
            <h3 className="mb-6 text-xs uppercase tracking-[0.28em] text-gold">Services</h3>
            <ul className="space-y-3">
              {serviceMenu.flatMap((item) => item.items ?? [item]).map((item) => (
                <li key={item.label}>
                  <a href={item.href ?? `/services#${item.slug}`} className="text-white/75 transition hover:text-gold">{item.label}</a>
                </li>
              ))}
              {legalLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-white/75 transition hover:text-gold">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-6 text-xs uppercase tracking-[0.28em] text-gold">Contact</h3>
            <address className="space-y-4 not-italic leading-7 text-white/75">
              <a href={contact.mapUrl} target="_blank" rel="noreferrer" className="flex gap-3 transition hover:text-gold">
                <FaMapMarkerAlt className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
                <span>{contact.address}</span>
              </a>
              <a href={tel} className="flex items-center gap-3 transition hover:text-gold">
                <FaPhoneAlt className="size-4 shrink-0 text-gold" aria-hidden />
                {contact.phone}
              </a>
              <a href={mail('Enquiry')} className="flex items-center gap-3 break-all transition hover:text-gold">
                <FaEnvelope className="size-4 shrink-0 text-gold" aria-hidden />
                {contact.email}
              </a>
            </address>
          </div>
        </div>

        <div className="pointer-events-none relative h-24 overflow-hidden md:h-36 lg:h-40" aria-hidden>
          <p className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-heading text-[clamp(2rem,9vw,8rem)] leading-none tracking-[0.04em] text-white/[0.1]">
            THE UTTRAYAN
          </p>
        </div>

        {/* Copyright on the left, back-to-top button in the centre, social links on the right. */}
        <div className="grid items-center justify-items-center gap-4 border-t border-white/10 py-6 text-xs uppercase tracking-[0.18em] text-white/50 md:grid-cols-[1fr_auto_1fr]">
          <p className="text-center md:justify-self-start md:text-left">© {new Date().getFullYear()} The Uttrayan. All rights reserved.</p>
          <a href="#home" onClick={scrollToTop} aria-label="Back to top"
            className="order-last grid size-9 place-items-center rounded-full border border-white/20 text-white/70 transition hover:-translate-y-1 hover:border-gold hover:text-gold md:order-0">
            <ArrowUp className="size-4" aria-hidden />
          </a>
          <div className="md:justify-self-end">
            <ul className="flex items-center gap-3">
              {socials.slice(0, 2).map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={label}
                    className="grid size-9 place-items-center rounded-full border border-white/20 text-white/70 transition hover:-translate-y-1 hover:border-gold hover:text-gold">
                    <Icon className="size-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
