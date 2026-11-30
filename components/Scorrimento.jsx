'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

/** Scorrimento morbido e parallasse leggera sugli elementi [data-par]. */
export default function Scorrimento() {
  const pagina = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ lerp: 0.16, anchors: { offset: -70 } });
    let id;
    let ultimo = null;
    const giro = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(giro);
      const h = window.innerHeight;
      // a pagina ferma non si ricalcola nulla
      const stato = `${window.scrollY}x${h}`;
      if (stato === ultimo) return;
      ultimo = stato;
      document.querySelectorAll('[data-par]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > h) return;
        const p = (r.top + r.height / 2 - h / 2) / h;
        el.style.transform = `translate3d(0, ${(-p * Number(el.dataset.par)).toFixed(2)}px, 0)`;
      });
    };
    id = requestAnimationFrame(giro);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, [pagina]);
  return null;
}
