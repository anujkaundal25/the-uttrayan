'use client';
import { createContext, useContext, useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

// Holds which question is open, so opening one closes the others.
const OpenContext = createContext(null);

export function FaqGroup({ className, children }) {
  const [openNumber, setOpenNumber] = useState(null);
  return (
    <OpenContext.Provider value={{ openNumber, setOpenNumber }}>
      <ol className={className}>{children}</ol>
    </OpenContext.Provider>
  );
}

// Green inverted commas for the top-right corner of each answer card.
function Quote({ className }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden fill="currentColor">
      <path d="M0 48V28C0 12.5 8.4 3.2 25.2 0l2.4 6.4C19 9 14.6 14 14 21.2h12V48H0Zm36 0V28C36 12.5 44.4 3.2 61.2 0l2.4 6.4C55 9 50.6 14 50 21.2h12V48H36Z" />
    </svg>
  );
}

// One question: the pill is a button; clicking it slides the answer card open beneath it.
export default function FaqItem({ number, question, children }) {
  const { openNumber, setOpenNumber } = useContext(OpenContext);
  const open = openNumber === number;
  const id = useId();
  return (
    <li className="relative">
      <h3 className="relative z-10 w-fit max-w-[92%]">
        <button type="button" onClick={() => setOpenNumber(open ? null : number)} aria-expanded={open} aria-controls={id}
          className={`flex cursor-pointer items-center gap-4 rounded-2xl border border-gold/50 bg-linear-to-r from-pine to-night px-6 py-4 text-left font-body text-lg font-semibold text-white shadow-xl shadow-pine/30 transition hover:border-gold md:text-xl ${open ? '' : 'hover:-translate-y-0.5'}`}>
          <span>{number}. {question}</span>
          <ChevronDown className={`size-5 shrink-0 text-gold transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden />
        </button>
      </h3>
      <div id={id} inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="relative -mt-5 ml-6 mb-1 rounded-3xl border border-pine/15 bg-white/75 px-6 pb-7 pt-10 text-lg leading-8 text-pine/85 shadow-lg shadow-pine/10 backdrop-blur-md sm:ml-16 md:ml-40 md:px-8">
            <Quote className="absolute right-5 top-8 w-10 rotate-180 text-pine/80 md:right-7 md:w-12" />
            <div className="pr-12 md:pr-16">{children}</div>
          </div>
        </div>
      </div>
    </li>
  );
}
