// Flowing lines like contour lines on a hill map. Decorative only.
export default function Contours({ className = '', lines = 5 }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden
      className={`pointer-events-none absolute ${className}`}>
      {Array.from({ length: lines }, (_, i) => i * 16).map((o) => (
        <path key={o} d={`M-10 ${210 - o} C 70 ${150 - o}, 120 ${260 - o}, 200 ${190 - o} S 330 ${90 - o}, 410 ${130 - o}`} />
      ))}
    </svg>
  );
}
