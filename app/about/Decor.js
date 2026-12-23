// Small line drawings used as decoration on the About page. All are hidden from screen readers.

// A leafy sprig, drawn in thin olive lines.
export function Sprig({ className = '' }) {
  return (
    <svg viewBox="0 0 120 220" fill="none" aria-hidden className={className}>
      <path d="M60 215C58 160 62 100 80 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {[
        [62, 190, -1], [64, 160, 1], [66, 130, -1], [70, 100, 1], [74, 70, -1], [78, 42, 1],
      ].map(([x, y, side], i) => (
        <path
          key={i}
          d={side < 0
            ? `M${x} ${y}C${x - 40} ${y - 6} ${x - 52} ${y - 34} ${x - 44} ${y - 46}C${x - 20} ${y - 40} ${x - 6} ${y - 22} ${x} ${y}Z`
            : `M${x} ${y}C${x + 40} ${y - 6} ${x + 52} ${y - 34} ${x + 44} ${y - 46}C${x + 20} ${y - 40} ${x + 6} ${y - 22} ${x} ${y}Z`}
          fill="currentColor"
          fillOpacity="0.55"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

// A small pine tree.
export function Pine({ className = '' }) {
  return (
    <svg viewBox="0 0 80 160" aria-hidden className={className}>
      <path fill="currentColor" d="M40 0 58 34H48L66 64H52L74 100H56L80 136H44V160H36V136H0L24 100H6L28 64H14L32 34H22Z" />
    </svg>
  );
}

// Soft contour lines, like a hill map.
export function Contours({ className = '' }) {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden className={className}>
      {[0, 18, 36, 54, 72, 90].map((o) => (
        <path key={o} d={`M${300} ${30 + o}C${220 - o} ${20 + o} ${160 - o} ${90 + o} ${190 - o / 2} ${160 + o / 2}S${260} ${280 - o} ${300} ${260 - o / 2}`} />
      ))}
    </svg>
  );
}

// Layered mountain ridges for dark bands.
export function Ridges({ className = '' }) {
  return (
    <svg viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden className={className}>
      <path fill="#ffffff" fillOpacity="0.05" d="M0 210 160 130 300 190 470 90 640 180 800 110 980 200 1140 100 1300 170 1440 120V400H0Z" />
      <path fill="#ffffff" fillOpacity="0.06" d="M0 280 180 200 340 260 520 170 700 250 880 180 1060 260 1240 190 1440 250V400H0Z" />
      <path fill="#000000" fillOpacity="0.15" d="M0 340 220 280 420 330 640 270 860 330 1080 280 1300 330 1440 300V400H0Z" />
    </svg>
  );
}
