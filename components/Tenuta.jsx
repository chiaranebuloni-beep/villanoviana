'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ROTTE } from '@/lib/rotte';
import { useLingua } from './Lingua';
import Foto from './Foto';
import Titolo from './Titolo';
import Rivela, { useVisto } from './Rivela';

function Numero({ a, da = 0, testo }) {
  const [ref, visto] = useVisto(0.6);
  const [n, setN] = useState(a);
  useEffect(() => {
    if (!visto) return;
    let id; const t0 = performance.now();
    const f = (t) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(da + (a - da) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) id = requestAnimationFrame(f);
    };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }, [visto, a, da]);
  return <div ref={ref}><dt>{n}</dt><dd>{testo}</dd></div>;
}

export function Numeri() {
  const [, t] = useLingua();
  return (
    <dl className="numeri">
        <Numero a={2006} da={1980} testo={t.tenuta.numeri[0]} />
        <Numero a={6} testo={t.tenuta.numeri[1]} />
        <Numero a={6} testo={t.tenuta.numeri[2]} />
    </dl>
  );
}

export default function Tenuta({ foto }) {
  const [l, t] = useLingua();
  return (
    <section className="tenuta">
      <div className="tenuta-foto">
        <Foto src={foto} scena="vigna" alt={t.tenuta.persone} />
      </div>
      <div className="tenuta-testo">
        <Titolo righe={t.tenuta.titolo} />
        <Rivela>
          {t.tenuta.testo.map((p) => <p key={p}>{p}</p>)}
        </Rivela>
        <Numeri />
        <p className="seguito"><Link className="legame" href={ROTTE.tenuta[l]}>{t.tenuta.scopri}</Link></p>
      </div>
    </section>
  );
}
