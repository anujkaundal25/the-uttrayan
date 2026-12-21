// Small gold label with a mountain mark, used above every section title.
export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] ${light ? 'text-gold' : 'text-gold-dark'} ${className}`}>
      <svg viewBox="0 0 28 14" className="h-3.5 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
        <path d="M1 13 9 3l4 5 3-3 11 8" /><circle cx="21" cy="3" r="2" fill="currentColor" stroke="none" />
      </svg>
      {children}
    </p>
  );
}

// Eyebrow + large serif title, with an optional link or button on the right.
export default function SectionHeading({ eyebrow, title, light = false, center = false, action, className = '' }) {
  return (
    <div className={`mb-12 flex flex-wrap items-end gap-6 md:mb-16 ${center ? 'flex-col items-center text-center' : 'justify-between'} ${className}`}>
      <div className={center ? 'flex flex-col items-center' : ''}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <h2 className={`mt-4 max-w-2xl text-4xl leading-[1.05] md:text-6xl ${light ? 'text-white' : 'text-pine'}`}>{title}</h2>
      </div>
      {action}
    </div>
  );
}

// Underlined, letter-spaced text link used for secondary actions.
export function TextLink({ href, children, light = false, className = '', ...rest }) {
  return (
    <a href={href} {...rest}
      className={`group inline-flex items-center gap-3 text-sm uppercase tracking-[0.25em] underline decoration-1 underline-offset-8 transition hover:text-gold ${light ? 'text-white decoration-white/40' : 'text-pine decoration-pine/30'} ${className}`}>
      {children}
      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
    </a>
  );
}
