import HeroTypingText from './HeroTypingText';
import HeroBookingBar from './HeroBookingBar';

export default function Hero() {
  return (
    <section id="home" className="relative h-svh overflow-hidden bg-night">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source
          src="https://res.cloudinary.com/vy0ccmly/video/upload/v1798010787/Untitled_design_mplumk.mp4"
          type="video/mp4"
        />
      </video>

      <div className="relative z-20 flex h-full items-center justify-center px-5 text-center text-white">
        <div className="rise">
          <HeroTypingText />
        </div>
      </div>

      {/* Zero-height strip along the bottom: the booking bar positions itself from here */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <HeroBookingBar />
      </div>
    </section>
  );
}
