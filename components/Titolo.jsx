'use client';
import { Fragment } from 'react';
import { useVisto } from './Rivela';

/**
 * Titolo nello stile dei post: Cormorant, righe strette, parole in evidenza.
 * *parole* = grassetto corsivo, **parole** = grassetto.
 */
function parole(riga) {
  const pezzi = riga.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).filter(Boolean);
  return pezzi.flatMap((p) => {
    const tipo = p.startsWith('**') ? 'b' : p.startsWith('*') ? 'bi' : '';
    const testo = p.replace(/\*/g, '');
    return testo.split(/(\s+)/).filter(Boolean).map((t) => ({ t, tipo, spazio: /^\s+$/.test(t) }));
  });
}

export default function Titolo({ righe, come: Tag = 'h2', subito = false, className = '' }) {
  const [ref, visto] = useVisto(0.3);
  let n = 0;
  return (
    <Tag ref={ref} className={`titolo ${visto ? 'visto' : ''} ${subito ? 'subito' : ''} ${className}`}>
      {righe.map((riga) => (
        <span className="riga" key={riga}>
          {parole(riga).map((w, i) => w.spazio
            ? <Fragment key={i}> </Fragment>
            : <span className="parola" key={i}><span className={w.tipo} style={{ '--n': n++ }}>{w.t}</span></span>)}
          {' '}
        </span>
      ))}
    </Tag>
  );
}
