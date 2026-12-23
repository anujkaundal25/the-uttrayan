import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { contact, mail } from '@/lib/data';

export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

const cards = [
  { icon: Phone, title: contact.phone, text: 'Call or WhatsApp the front desk about rooms, dates, events or getting here.', link: 'Call now', href: `tel:${contact.tel}` },
  { icon: Mail, title: contact.email, text: 'Write to us with your dates and the room you like, and we will reply with availability.', link: 'Send an email', href: mail('Enquiry'), featured: true },
  { icon: MapPin, title: 'Purodi New, Chakrata', text: contact.address, link: 'Get directions', href: directions, external: true },
];

// Three ways to reach the hotel: phone, email (highlighted) and location.
export default function ContactDetails() {
  return (
    <section aria-label="Ways to reach us" className="bg-mist pb-10 pt-24 md:pt-28">
      <ul className="wrap grid gap-14 md:grid-cols-3 md:gap-8">
        {cards.map(({ icon: Icon, title, text, link, href, external, featured }) => (
          <li key={link}
            className={`relative flex flex-col rounded-[1.75rem] border-2 border-dashed px-7 pb-7 pt-12 transition duration-300 hover:-translate-y-1 ${
              featured ? 'border-gold/60 bg-pine text-white shadow-xl shadow-pine/25' : 'border-pine/35 bg-[#f6f0e4] text-pine'
            }`}>
            <span className={`absolute -top-8 left-7 grid size-16 place-items-center rounded-full border-4 border-mist shadow-md ${featured ? 'bg-gold text-night' : 'bg-pine text-gold'}`}>
              <Icon className="size-6" strokeWidth={1.7} aria-hidden />
            </span>
            <h2 className="break-words font-heading text-2xl">{title}</h2>
            <p className={`mt-3 grow leading-7 ${featured ? 'text-white/80' : 'text-pine/70'}`}>{text}</p>
            <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}
              className={`group mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold ${featured ? 'text-gold' : 'text-pine hover:text-gold-dark'}`}>
              <span className={`grid size-6 place-items-center rounded-full ${featured ? 'bg-gold text-night' : 'bg-pine text-white'}`}>
                <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden />
              </span>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
