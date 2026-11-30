'use client';
import { useEffect, useRef } from 'react';
import Foto from './Foto';
import Titolo from './Titolo';
import BarraPrenota from './BarraPrenota';
import { useLingua } from './Lingua';

const STRETTO = '(max-width: 860px) and (orientation: portrait)';

/** Video muto in ciclo. Il primo fotogramma resta sotto, anche per chi riduce le animazioni. */
function Filmato({ video, alt }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const forma = window.matchMedia(STRETTO);
    let visibile = true;
    const parti = () => { if (visibile) v.play().catch(() => {}); };
    const carica = () => {
      v.muted = true;
      v.src = (forma.matches ? video.stretto : video.largo).src;
      parti();
    };
    carica();
    forma.addEventListener('change', carica);
    // fuori dallo schermo si ferma
    const o = new IntersectionObserver(([e]) => { visibile = e.isIntersecting; visibile ? parti() : v.pause(); });
    o.observe(v);
    return () => { forma.removeEventListener('change', carica); o.disconnect(); };
  }, [video]);
  return (
    <div className="foto">
      <div className="foto-dentro">
        <picture>
          <source media={STRETTO} srcSet={video.stretto.poster} />
          <img src={video.largo.poster} alt={alt} />
        </picture>
        <video ref={ref} muted loop playsInline preload="auto" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function Hero({ foto, video }) {
  const [, t] = useLingua();
  return (
    <section className={video ? 'hero con-video' : 'hero'} data-scuro>
      {video
        ? <Filmato video={video} alt={t.hero.alt} />
        : <Foto src={foto} scena="tramonto" alt={t.hero.alt} parallasse priorita />}
      <div className="hero-testo">
        <Titolo come="h1" righe={t.hero.righe} subito />
        {!video && <p>{t.hero.testo}</p>}
      </div>
      <BarraPrenota />
    </section>
  );
}
