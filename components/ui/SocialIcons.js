import { social } from '@/lib/data';

// lucide-react v1 removed brand icons, so these are inline SVGs.
const svg = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const icons = {
  facebook: <svg {...svg}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
  instagram: <svg {...svg}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>,
  youtube: <svg {...svg}><path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></svg>,
};

export default function SocialIcons({ className = '' }) {
  return (
    <ul className={`flex gap-3 ${className}`}>
      {Object.entries(social).map(([name, url]) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noreferrer" aria-label={name}
            className="grid size-11 place-items-center rounded-full border border-white/25 text-gold transition hover:border-gold hover:bg-gold hover:text-night">
            {icons[name]}
          </a>
        </li>
      ))}
    </ul>
  );
}
