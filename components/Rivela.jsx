'use client';
import { useEffect, useRef, useState } from 'react';

export function useVisto(soglia = 0.2) {
  const ref = useRef(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisto(true); o.disconnect(); }
    }, { threshold: soglia });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [soglia]);
  return [ref, visto];
}

export default function Rivela({ children, className = '', ritardo = 0 }) {
  const [ref, visto] = useVisto(0.15);
  return (
    <div ref={ref} className={`rivela ${visto ? 'visto' : ''} ${className}`} style={{ transitionDelay: `${ritardo}ms` }}>
      {children}
    </div>
  );
}
