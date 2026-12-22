'use client';
import { useEffect, useRef, useState } from 'react';
import Contours from '@/components/ui/Contours';
import { stats } from '@/lib/data';

export default function Statistics() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let frame;
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      let start;
      const ease = (x) => 1 - Math.pow(1 - x, 3);
      const run = (t) => { start ??= t; const x = Math.min((t - start) / 1800, 1); setP(ease(x)); if (x < 1) frame = requestAnimationFrame(run); };
      frame = requestAnimationFrame(run);
    }, { threshold: 0.4 });
    o.observe(ref.current);
    return () => { o.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section ref={ref} aria-label="The Uttrayan in numbers" className="px-4 pb-8">
      <div className="relative mx-auto max-w-[86rem] overflow-hidden rounded-[2.5rem] bg-pine py-14 text-white md:py-16">
        <Contours className="inset-0 size-full text-gold/15" lines={7} />
        <dl className="wrap relative grid grid-cols-2 gap-y-10 md:grid-cols-5 md:divide-x md:divide-gold/25">
          {stats.map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse items-center px-4 text-center">
              <dt className="mt-3 text-xs uppercase tracking-[0.25em] text-white/75">{label}</dt>
              <dd className="font-display text-5xl tabular-nums text-gold md:text-6xl">
                {Math.round(n * p).toLocaleString('en-IN')}{n > 10 && <span className="text-white/60">+</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
