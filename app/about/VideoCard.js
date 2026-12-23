'use client';
import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

const VIDEO = 'https://res.cloudinary.com/vy0ccmly/video/upload/v1797936820/utt_h_khd8kz.mp4';

// Play the hotel video directly in the Plan your stay section.
export default function VideoCard() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playError, setPlayError] = useState('');

  const playVideo = () => {
    setPlayError('');
    videoRef.current?.play().catch(() => {
      setPlayError('Unable to play the video. Please try again using the video controls.');
    });
  };

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-2 border-gold/80 bg-black shadow-2xl shadow-black/40">
      <video
        ref={videoRef}
        src={VIDEO}
        controls
        playsInline
        preload="none"
        poster="/images/room.webp"
        aria-label="Video tour of The Uttrayan"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="block size-full object-cover"
      />
      {!isPlaying && (
        <button
          type="button"
          onClick={playVideo}
          aria-label="Play video tour of The Uttrayan"
          className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold/95 text-night shadow-xl ring-8 ring-white/25 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <Play className="ml-1 size-6 fill-current" aria-hidden />
        </button>
      )}
      {playError && (
        <p role="alert" className="absolute inset-x-3 bottom-14 rounded-lg bg-night/90 px-3 py-2 text-center text-sm text-white">
          {playError}
        </p>
      )}
    </div>
  );
}
