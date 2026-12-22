'use client';
import { useEffect } from 'react';
import { X } from 'lucide-react';
export default function Modal({ title, onClose, children }) {
  useEffect(() => {
    const f = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-night/80 p-5 backdrop-blur-sm" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="card-modal max-h-[90vh] w-full max-w-md overflow-y-auto rounded-4xl bg-white p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex justify-between gap-4"><h3 className="text-3xl text-pine">{title}</h3><button autoFocus onClick={onClose} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full border border-pine/20 text-pine transition hover:rotate-90 hover:border-gold hover:bg-gold"><X className="size-5" /></button></div>
        {children}
      </div>
    </div>
  );
}
