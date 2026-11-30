'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { CATEGORIE, esperienze } from '@/lib/esperienze';
import { ROTTE, urlPrenota } from '@/lib/rotte';
import { useLingua } from './Lingua';
import Foto from './Foto';
import Titolo from './Titolo';
import Icona from './Icona';

/** In home scorrono di lato; nella loro pagina (griglia) si vedono tutte. */
export default function Esperienze({ foto, griglia = false }) {
  const [l, t] = useLingua();
  const [cat, setCat] = useState('tutte');
  const binario = useRef(null);
  const lista = esperienze(l).filter((e) => cat === 'tutte' || e.cat === cat);
  const scorri = (v) => binario.current.scrollBy({ left: v * binario.current.clientWidth * 0.8, behavior: 'smooth' });

  return (
    <section className={`esperienze ${griglia ? 'a-griglia' : ''}`}>
      {!griglia && (
        <header>
          <Titolo righe={t.esperienze.titolo} />
        </header>
      )}
      <div className="barra-filtri">
        <div className="filtri" role="group" aria-label={t.esperienze.filtra}>
          {CATEGORIE.map((c) => (
            <button key={c} aria-pressed={c === cat} onClick={() => { setCat(c); binario.current.scrollTo({ left: 0 }); }}>{t.esperienze.categorie[c]}</button>
          ))}
        </div>
        {!griglia && (
          <div className="frecce">
            <button onClick={() => scorri(-1)} aria-label={t.esperienze.prima}>←</button>
            <button onClick={() => scorri(1)} aria-label={t.esperienze.dopo}>→</button>
          </div>
        )}
      </div>
      <ul ref={binario} className="schede" data-lenis-prevent-horizontal={griglia ? undefined : true}>
        {lista.map((e, i) => (
          <li key={`${cat}-${e.id}`} style={{ '--n': Math.min(i, 5) }}>
            <Link className="scheda-foto" href={urlPrenota(l, { esperienza: e.id })} aria-label={`${t.esperienze.prenota} ${e.nome}`}>
              <Foto src={foto[e.foto]} scena={e.scena} />
              <span className="durata"><Icona nome="orologio" />{e.durata}</span>
            </Link>
            <h3>{e.nome}</h3>
            <p>{e.testo}</p>
            <Link className="scheda-prezzo" href={urlPrenota(l, { esperienza: e.id })} aria-label={`${t.esperienze.prenota} ${e.nome}, ${e.prezzo}${e.euro ? ` ${t.esperienze.persona}` : ''}`}>
              <span><b>{e.prezzo}</b>{e.euro ? <small> {t.esperienze.persona}</small> : null}</span>
              <i aria-hidden="true">→</i>
            </Link>
          </li>
        ))}
      </ul>
      {!griglia && <p className="seguito centrato"><Link className="bottone" href={ROTTE.esperienze[l]}>{t.esperienze.tutte}</Link></p>}
    </section>
  );
}
