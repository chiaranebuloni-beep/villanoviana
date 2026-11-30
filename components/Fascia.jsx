'use client';
import Foto from './Foto';
import Titolo from './Titolo';
import { useLingua } from './Lingua';

export default function Fascia({ foto }) {
  const [, t] = useLingua();
  return (
    <section className="fascia" data-scuro>
      <Foto src={foto} scena="giorno" alt={t.fascia.alt} parallasse />
      <div>
        <img src="/brand/logo-bianco.png" alt="" />
        <Titolo righe={t.fascia.righe} />
      </div>
    </section>
  );
}
