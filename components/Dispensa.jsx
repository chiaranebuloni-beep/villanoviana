'use client';
import Link from 'next/link';
import { ROTTE } from '@/lib/rotte';
import { useLingua } from './Lingua';
import Foto from './Foto';
import Titolo from './Titolo';
import Rivela from './Rivela';

export default function Dispensa({ olio, aceto }) {
  const [l, t] = useLingua();
  return (
    <section className="dispensa">
      <Titolo righe={t.dispensa.titolo} />
      <div>
        {[['olio', olio, 'giorno'], ['aceto', aceto, 'cantina']].map(([k, src, scena], i) => (
          <Rivela key={k} ritardo={i * 150}>
            <div className="quadro"><Foto src={src} scena={scena} alt={t.dispensa[k].alt} /></div>
            <h3>{t.dispensa[k].nome}</h3>
            <p>{t.dispensa[k].testo}</p>
          </Rivela>
        ))}
      </div>
      <p className="seguito centrato"><Link className="bottone" href={ROTTE.dispensa[l]}>{t.dispensa.scopri}</Link></p>
    </section>
  );
}
