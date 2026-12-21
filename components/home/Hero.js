import Image from 'next/image';
export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-night">
      {/* Photo fills the top and melts into solid theme green at the bottom */}
      <div className="absolute inset-x-0 top-0 h-[88%] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
        <Image src="/images/hero-banner.jpg" alt="The Uttrayan hotel at dusk" fill priority sizes="100vw" className="hero-zoom object-cover" />
        <div className="absolute inset-0 bg-night/30" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/50 to-transparent" />
      </div>

      <div className="rise relative px-5 pb-20 pt-[45svh] text-center text-white md:pb-24">
        <h1 className="mx-auto max-w-3xl text-5xl leading-[1.15] md:text-6xl lg:text-7xl">Enjoy a luxurious holiday in the mountains</h1>
        <p className="mx-auto mt-8 max-w-xl text-white/85">Wood-warmed rooms, unhurried meals and open views from your balcony.</p>
        <a href="#about"
          className="mt-10 inline-block rounded-full border border-white/90 px-9 py-3.5 text-sm uppercase tracking-[0.25em] transition hover:border-gold hover:bg-gold hover:text-night">
          Explore More
        </a>
      </div>
    </section>
  );
}
