import Image from 'next/image';
import { contact } from '@/lib/data';

// Full-screen photo with the page title set large across the bottom, shared by every inner page.
// title: two lines; the second is indented and gold. actions: optional buttons (defaults to booking + call).
export default function PageHero({ image, alt, position = 'center', crumb, title: [first, second], intro, actions, short = false }) {
  return (
    <section
      className={`relative isolate flex items-end overflow-hidden bg-night text-white ${short ? 'min-h-[30rem] h-[78svh]' : 'min-h-[36rem] h-svh'}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="hero-zoom -z-10 object-cover"
        style={{ objectPosition: position }}
      />
      {/* Darken the lower half so the title stays readable on any photo */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/50 to-night/15" />

      <div className="wrap w-full pb-14 md:pb-20">
        <nav aria-label="Breadcrumb" className="rise mb-8 text-sm text-white/70">
          <a href="/" className="transition hover:text-gold">Home</a>
          <span aria-hidden className="mx-3 text-gold">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>

        <h1 className="font-display font-medium leading-[0.86] tracking-[-0.01em]">
          <span className="rise block text-[clamp(3.25rem,10vw,9.5rem)]">{first}</span>
          <span className="rise block pl-[12vw] text-[clamp(3.25rem,10vw,9.5rem)] text-gold [animation-delay:.15s]">
            {second}
          </span>
        </h1>

        <div className="rise mt-10 flex flex-col gap-8 [animation-delay:.3s] md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-8 text-white/80">{intro}</p>
          {actions ?? (
            <div className="flex flex-wrap items-center gap-4">
              <a href="/contact#book" className="fill-btn rounded-full bg-gold px-8 py-4 font-semibold text-night [--fill:white]">
                Check availability
              </a>
              <a href={`tel:${contact.tel}`} className="rounded-full border border-white/40 px-7 py-4 transition hover:border-gold hover:text-gold">
                Call {contact.phone}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
