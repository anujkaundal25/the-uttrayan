import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { contact, mail } from '@/lib/data';

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;
const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(contact.address)}&z=13&output=embed`;

const ways = [
  [Phone, 'Call the front desk', contact.phone, `tel:${contact.tel}`],
  [MessageCircle, 'Message us on WhatsApp', contact.phone, `https://wa.me/${contact.tel.replace(/\D/g, '')}`],
  [Mail, 'Email us', contact.email, mail('Enquiry')],
];

// Ways to reach the hotel, beside a map of where it is.
export default function ContactDetails() {
  return (
    <section aria-labelledby="reach-title" className="sec bg-mist">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <h2 id="reach-title" className="h2">Talk to us</h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-pine/70">
            Questions about rooms, dates, events or getting here? We usually reply the same day.
          </p>

          <ul className="mt-10 border-t border-pine/15">
            {ways.map(([Icon, label, value, href]) => (
              <li key={label} className="border-b border-pine/15">
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center gap-5 py-6"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-gold-dark/30 text-gold-dark transition group-hover:border-gold group-hover:bg-gold group-hover:text-night">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-pine/60">{label}</span>
                    <span className="block break-all text-lg text-pine transition group-hover:text-gold-dark">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <address className="mt-10 flex gap-4 not-italic leading-7 text-pine">
            <MapPin className="mt-1 size-5 shrink-0 text-gold-dark" aria-hidden />
            <span>
              {contact.address}
              <a href={directions} target="_blank" rel="noreferrer" className="mt-2 block text-pine underline decoration-pine/30 underline-offset-4 hover:text-gold-dark">
                Get directions
              </a>
            </span>
          </address>
        </div>

        <div className="relative min-h-[24rem] overflow-hidden rounded-t-[12rem] rounded-b-3xl bg-pine/10 lg:min-h-0">
          <iframe
            title="Map showing The Uttrayan in Purodi New, Chakrata"
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0 grayscale-[35%]"
          />
        </div>
      </div>
    </section>
  );
}
