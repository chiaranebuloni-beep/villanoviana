import Link from 'next/link';
import { notFound } from 'next/navigation';
import { vini } from '@/lib/vini';
import { TESTI } from '@/lib/testi';
import { ROTTE, percorsoVino, bottigliaSrc, macchiaSrc } from '@/lib/rotte';
import { fotoSrc } from '@/lib/foto';
import Foto from '@/components/Foto';
import Titolo from '@/components/Titolo';
import Rivela from '@/components/Rivela';
import SchedaVino from '@/components/SchedaVino';

export default function Vino({ l, slug }) {
  const t = TESTI[l];
  const lista = vini(l);
  const i = lista.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const v = lista[i];
  const prima = lista[(i + lista.length - 1) % lista.length];
  const dopo = lista[(i + 1) % lista.length];
  const altra = l === 'it' ? 'en' : 'it';

  return (
    <article className="vino" style={{ '--vino': v.colore, '--vino-testo': v.testoColore || v.colore }}>
      <div className="vino-cielo" data-scuro>
        <Foto src={fotoSrc('paesaggio')} scena="vigna" alt={t.vino.cielo} parallasse />
      </div>

      <div className="vino-testa">
        <div className="vino-bottiglia">
          <img key={`macchia-${v.slug}`} className="macchia" src={macchiaSrc(v.slug)} alt="" />
          <img key={v.slug} src={bottigliaSrc(v.slug)} alt={`${t.vini.bottiglia} ${v.nome}`} />
        </div>
        <div className="vino-intro">
          <p className="occhiello">{v.denominazione}</p>
          <Titolo come="h1" righe={[`*${v.nome}*`]} subito />
          <p className="vino-tipo">{v.tipo}</p>
          <p className="vino-frase">{v.frase}</p>
          <div className="azioni">
            <Link className="bottone" href={ROTTE.prenota[l]}>{t.vino.assaggia}</Link>
          </div>
        </div>
      </div>

      <SchedaVino v={v} />

      {v.punteggi.length > 0 && (
        <section className="voti">
          <Titolo come="h2" righe={t.vino.voti} />
          <ol style={{ '--n': v.punteggi.length }}>
            {v.punteggi.map(([annata, voci], n) => (
              <li key={annata}>
                <Rivela ritardo={(n % 4) * 100}>
                  <h3>{t.vino.annata} {annata}</h3>
                  <ul>
                    {voci.map(([chi, voto]) => (
                      <li key={chi}><b>{voto}<small>/100</small></b><span>{chi}</span></li>
                    ))}
                  </ul>
                </Rivela>
              </li>
            ))}
          </ol>
        </section>
      )}

      <nav className="altri" aria-label={t.vino.altri}>
        <Link href={percorsoVino(l, prima.slug)} className="freccia"><span aria-hidden="true">←</span>{prima.nome}</Link>
        <Link href={percorsoVino(l, dopo.slug)} className="freccia">{dopo.nome}<span aria-hidden="true">→</span></Link>
      </nav>
    </article>
  );
}
