import { Mail, Phone, MapPin } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/SectionHeading';
import { contact, mail } from '@/lib/data';

export default function ContactCTA() {
  const tel = `tel:${contact.tel}`;
  const rows = [
    [MapPin, 'Address', contact.address, null],
    [Phone, 'Phone', contact.phone, tel],
    [Mail, 'Email', contact.email, mail('Enquiry')],
  ];
  return (
    <section id="contact" className="px-4 py-20 md:py-28">
      <Reveal className="relative mx-auto max-w-[86rem] overflow-hidden rounded-[2.5rem] text-white">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/terrace.jpg"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="https://res.cloudinary.com/vy0ccmly/video/upload/v1797937141/Untitled_design_ua0mcb.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-linear-to-r from-night/95 via-night/80 to-night/40" />

        <div className="wrap relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow light>Plan your stay</Eyebrow>
            <h2 className="mt-4 text-5xl leading-[1.02] md:text-7xl">Your mountain escape <em className="text-gold">awaits</em></h2>
            <p className="mt-6 max-w-lg text-lg text-white/80">Ask us about rooms, dates or anything else before you travel. We usually reply the same day.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={mail('Enquiry')} className="rounded-full bg-gold px-8 py-4 text-sm uppercase tracking-[0.2em] text-night transition hover:bg-white">Send an enquiry</a>
              <a href={tel} className="rounded-full border border-white/60 px-8 py-4 text-sm uppercase tracking-[0.2em] transition hover:border-gold hover:text-gold">Call us</a>
            </div>
          </div>

          <address className="open-card not-italic rounded-4xl border border-white/15 bg-white/10 p-7 backdrop-blur-md md:p-9">
            <ul className="divide-y divide-white/15">
              {rows.map(([Icon, label, value, href]) => (
                <li key={label} className="flex items-center gap-5 py-5 first:pt-0 last:pb-0">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-night"><Icon className="size-5" aria-hidden /></span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.25em] text-white/60">{label}</span>
                    {href ? <a href={href} className="break-all text-lg hover:text-gold">{value}</a> : <span className="text-lg">{value}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </Reveal>
    </section>
  );
}
