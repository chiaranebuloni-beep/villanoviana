'use client';
import { useEffect, useRef, useState } from 'react';
import { useLingua } from './Lingua';
import Titolo from './Titolo';

/** Foto in una sola riga che si sfoglia con le frecce; un clic le apre a tutto schermo. */
export default function Galleria({ foto }) {
  const [, t] = useLingua();
  const g = t.galleria;
  const lista = foto.filter((f) => f.src);
  const [aperta, setAperta] = useState(null);
  const finestra = useRef(null);
  const riga = useRef(null);
  const [capi, setCapi] = useState({ inizio: true, fine: false });

  useEffect(() => {
    const el = riga.current;
    const f = () => setCapi({ inizio: el.scrollLeft < 5, fine: el.scrollLeft + el.clientWidth > el.scrollWidth - 5 });
    f();
    el.addEventListener('scroll', f, { passive: true });
    window.addEventListener('resize', f);
    return () => { el.removeEventListener('scroll', f); window.removeEventListener('resize', f); };
  }, []);
  const sfoglia = (n) => riga.current.scrollBy({ left: n * riga.current.clientWidth * 0.75, behavior: 'smooth' });

  useEffect(() => {
    const d = finestra.current;
    if (aperta !== null && !d.open) d.showModal();
    if (aperta === null && d.open) d.close();
  }, [aperta]);

  const passa = (n) => setAperta((i) => (i + n + lista.length) % lista.length);
  const tasti = (e) => {
    if (e.key === 'ArrowRight') passa(1);
    if (e.key === 'ArrowLeft') passa(-1);
  };

  return (
    <section className="galleria">
      <header>
        <Titolo righe={g.titolo} />
        <div className="frecce">
          <button type="button" onClick={() => sfoglia(-1)} disabled={capi.inizio} aria-label={g.prima}>←</button>
          <button type="button" onClick={() => sfoglia(1)} disabled={capi.fine} aria-label={g.dopo}>→</button>
        </div>
      </header>
      <ul ref={riga} data-lenis-prevent-horizontal>
        {lista.map((f, i) => (
          <li key={f.chiave} className={f.forma}>
            <button type="button" onClick={() => setAperta(i)} aria-label={`${g.apri}: ${g.foto[f.chiave]}`}>
              <img src={f.src} alt={g.foto[f.chiave]} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={finestra} className="visore" onClose={() => setAperta(null)} onKeyDown={tasti}
        onClick={(e) => { if (e.target === e.currentTarget) setAperta(null); }} data-lenis-prevent>
        {aperta !== null && (
          <figure>
            <img key={lista[aperta].src} src={lista[aperta].src} alt={g.foto[lista[aperta].chiave]} />
            <figcaption>{g.foto[lista[aperta].chiave]}<span>{aperta + 1} / {lista.length}</span></figcaption>
          </figure>
        )}
        <button type="button" className="chiudi" onClick={() => setAperta(null)} aria-label={g.chiudi}>×</button>
        <button type="button" className="prima" onClick={() => passa(-1)} aria-label={g.prima}>←</button>
        <button type="button" className="dopo" onClick={() => passa(1)} aria-label={g.dopo}>→</button>
      </dialog>
    </section>
  );
}
