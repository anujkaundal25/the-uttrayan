import Image from 'next/image';
import { Utensils, Martini, Gamepad2, Mountain, ArrowRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Contours from '@/components/ui/Contours';
import { facilities } from '@/lib/data';

const icons = {
  Utensils,
  Wine: Martini,
  Martini,
  CircleDot: Gamepad2,
  Gamepad2,
  Mountain,
};

function MountainMark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 44 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 18L12 7L20 15L29 5L42 18"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="29" cy="2.8" r="1.8" fill="currentColor" />
    </svg>
  );
}

export default function Facilities() {
  return (
    <section
      id="facilities"
      className="sec relative overflow-hidden bg-[#faf9f4] py-16 md:py-24"
    >
      {/* Subtle misty mountain layers on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[340px] w-[72%] opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at 85% 20%, rgba(205,214,210,0.45) 0%, rgba(250,249,244,0) 70%)',
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 320"
        className="pointer-events-none absolute right-0 top-0 h-[280px] w-full max-w-[1100px] text-[#dfe5e1]/65"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M420 320L560 220L650 250L780 140L900 185L1030 75L1140 120L1200 65V320H420Z"
        />
        <path
          fill="#edf1ee"
          fillOpacity="0.85"
          d="M260 320L470 250L610 275L760 190L890 225L1040 155L1200 190V320H260Z"
        />
      </svg>

      {/* Top-right botanical branch accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 220"
        fill="none"
        className="pointer-events-none absolute -right-4 top-0 h-44 w-36 text-[#b39f72]/70 md:h-52 md:w-44"
      >
        <path
          d="M165 210C140 150 100 85 45 18"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M84 68C60 66 42 52 38 35C58 37 76 50 84 68Z"
          fill="currentColor"
          fillOpacity="0.8"
        />
        <path
          d="M110 106C84 104 65 89 60 72C82 74 100 88 110 106Z"
          fill="currentColor"
          fillOpacity="0.8"
        />
        <path
          d="M135 144C110 142 93 128 89 112C110 114 127 127 135 144Z"
          fill="currentColor"
          fillOpacity="0.75"
        />
        <path
          d="M108 86C116 64 134 49 152 47C147 67 130 82 108 86Z"
          fill="currentColor"
          fillOpacity="0.75"
        />
        <path
          d="M130 124C138 102 156 87 174 85C169 105 152 120 130 124Z"
          fill="currentColor"
          fillOpacity="0.75"
        />
      </svg>

      {/* Bottom-right flowing gold contour lines */}
      <Contours
        className="-bottom-14 -right-12 h-44 w-[52%] text-[#b59457]/35"
        lines={6}
      />

      <Reveal className="wrap relative z-10">
        {/* Header Row */}
        <div className="mb-10 grid items-center gap-7 md:mb-12 lg:grid-cols-[1.45fr_0.95fr_auto]">
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3.5 text-[#132920]">
              <MountainMark className="h-5 w-11 shrink-0" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#1d2d26]">
                Services and Facilities
              </span>
              <span className="h-px w-24 bg-[#1d2d26]/45 sm:w-32" />
            </div>

            {/* Heading */}
            <h2 className="mt-5 font-display text-5xl font-normal leading-[1.02] tracking-[-0.02em] text-[#0b2319] md:text-[3.75rem]">
              Everything you need,
              <br />
              <em className="font-display italic text-[#6d4c1c]">
                nothing you don’t
              </em>
            </h2>
          </div>

          {/* Middle description with vertical divider */}
          <p className="border-l border-[#1d2d26]/35 pl-6 text-[15px] leading-7 text-[#1f3128]/85 lg:mt-6">
            Places to eat, unwind and take in the hills, all a few steps from
            your room.
          </p>

          {/* CTA Pill Button */}
          <a
            href="#services"
            className="group inline-flex w-fit items-center gap-3.5 rounded-full bg-[#0d241b] py-2 pl-6 pr-2 text-xs font-medium tracking-wide text-white shadow-sm transition duration-300 hover:bg-[#19382b] lg:mt-6"
          >
            <span>View All Services</span>
            <span className="grid size-8 place-items-center rounded-full bg-[#faf8f0] text-[#0d241b] transition duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="size-4" aria-hidden />
            </span>
          </a>
        </div>

        {/* Bento Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.08fr_1fr_1fr] lg:grid-rows-[16.25rem_16.25rem]">
          {facilities.map(([name, img, icon, text], i) => {
            const Icon = icons[icon] ?? Mountain;
            const isPrimary = i === 0;
            const layout = [
              'sm:col-span-2 lg:col-span-1 lg:row-span-2',
              'sm:col-span-2 lg:col-span-2',
              '',
              '',
            ];

            return (
              <article
                key={name}
                className={`open-card group relative min-h-[17rem] overflow-hidden rounded-[1.5rem] bg-[#16221c] text-white shadow-sm ${
                  isPrimary ? 'ring-2 ring-[#b7893a]/90' : ''
                } ${layout[i] ?? ''}`}
              >
                <Image
                  src={`/images/${img}.jpg`}
                  alt={name}
                  fill
                  sizes={
                    isPrimary
                      ? '(min-width:1024px) 36vw, 100vw'
                      : i === 1
                        ? '(min-width:1024px) 64vw, 100vw'
                        : '(min-width:1024px) 32vw, (min-width:640px) 50vw, 100vw'
                  }
                  className="zoom object-cover"
                />

                {/* Dark botanical-tinted bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#091c14]/92 via-[#091c14]/30 to-transparent transition duration-500 group-hover:from-[#091c14]/95 group-hover:via-[#091c14]/45" />

                {/* Top-left cream icon circle */}
                <span className="absolute left-5 top-5 grid size-[3.25rem] place-items-center rounded-full bg-[#fbf7e8] text-[#0d241b] shadow-md transition duration-500 group-hover:scale-105 group-hover:bg-[#f2e8c9]">
                  <Icon className="size-6 stroke-[1.8]" aria-hidden />
                </span>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-[1.9rem] font-normal leading-tight text-white md:text-[2.15rem]">
                      {name}
                    </h3>
                    <p className="mt-1 text-sm text-white/90">{text}</p>
                    {/* Subtle gold underline */}
                    <span className="mt-3 block h-[1.5px] w-16 bg-[#c59a4a]/80" />
                  </div>

                  {/* Bottom-right cream arrow button */}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fbf7e8] text-[#0d241b] shadow-md transition duration-300 group-hover:translate-x-0.5 group-hover:bg-[#f2e8c9]">
                    <ArrowRight className="size-4 stroke-[2]" aria-hidden />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom-left minimal mountain mark & line */}
        <div className="mt-10 flex items-center gap-4 text-[#9a7b44]/85">
          <MountainMark className="h-4 w-10 shrink-0" />
          <span className="h-px w-full max-w-[18rem] bg-[#9a7b44]/55" />
        </div>
      </Reveal>
    </section>
  );
}