'use client';
import { useEffect, useRef, useState } from 'react';
export default function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); o.disconnect(); } }, { threshold: 0.1 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${show ? 'in' : ''} ${className}`}>{children}</div>;
}
