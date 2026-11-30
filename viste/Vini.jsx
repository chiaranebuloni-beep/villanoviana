import Link from 'next/link';
import Intestazione from '@/components/Intestazione';
import Rivela from '@/components/Rivela';
import Invito from '@/components/Invito';
import { TESTI } from '@/lib/testi';
import { vini } from '@/lib/vini';
import { percorsoVino } from '@/lib/rotte';
import { fotoSrc } from '@/lib/foto';

export default function Vini({ l }) {
  const t = TESTI[l];
  return (
    <>
      <Intestazione classe="bassa" foto={fotoSrc('paesaggio')} alt={t.vino.cielo} righe={t.pagine.vini[2]} />
      <ul className="vetrina">
        {vini(l).map((v, i) => {
          return (
            <li key={v.slug} style={{ '--vino-testo': v.testoColore || v.colore }}>
              <Rivela ritardo={(i % 3) * 120}>
                <Link href={percorsoVino(l, v.slug)}>
                  <div className="vetrina-foto">
                    <img src={fotoSrc(`vino-${v.slug}`)} alt={`${t.vini.bottiglia} ${v.nome}`} loading={i < 3 ? 'eager' : 'lazy'} />
                  </div>
                  <p className="occhiello">{v.denominazione}</p>
                  <h2>{v.nome}</h2>
                  <p>{v.frase}</p>
                  <span className="legame">{t.vini.scopri} {v.nome}</span>
                </Link>
              </Rivela>
            </li>
          );
        })}
      </ul>
      <Invito l={l} />
    </>
  );
}
