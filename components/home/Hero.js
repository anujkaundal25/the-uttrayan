import Image from 'next/image';
import HeroTypingText from './HeroTypingText';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden bg-night">
      <Image src="/images/hero-hotel.png" alt="The Uttrayan hotel lit up at dusk" fill priority sizes="100vw"
        className="hero-zoom object-cover object-[60%_center]" />
      <div className="absolute inset-0 bg-night/50" />
      <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-night/70 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-night/90 via-night/40 to-transparent" />

      <div className="rise absolute inset-0 flex items-center justify-center px-5 text-center text-white">
        <HeroTypingText />
      </div>

      {/* Scroll hint */}
      <a href="#about" aria-label="Scroll to next section"
        className="absolute bottom-8 left-1/2 flex h-14 w-8 -translate-x-1/2 justify-center rounded-full border-2 border-white/60 pt-2.5 transition hover:border-gold">
        <span className="scroll-dot block size-1.5 rounded-full bg-white" />
      </a>
    </section>
  );
}
