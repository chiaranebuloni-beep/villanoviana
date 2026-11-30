'use client';
import { TERROIR } from '@/lib/vini';
import { useLingua } from './Lingua';
import Icona from './Icona';

const SENSI = ['occhio', 'fiore', 'calice'];
const TERRA = ['monte', 'sole', 'terra']; // altitudine, esposizione, terreno

const Voce = ({ icona, nome, children }) => (
  <div><dt><Icona nome={icona} />{nome}</dt><dd>{children}</dd></div>
);

/** Degustazione, cantina e terroir in tre riquadri, tutti visibili, e un solo PDF. */
export default function SchedaVino({ v }) {
  const [l, t] = useLingua();
  const x = t.vino;
  const lingua = { it: 'italiano', en: 'english' };
  const [calice, cantina, terroir] = x.linguette;

  return (
    <section className="scheda-vino">
      <div className="riquadri">
        <article className="riquadro">
          <h2>{calice}</h2>
          <dl>
            {[v.occhio, v.naso, v.bocca].map((testo, i) => <Voce key={i} icona={SENSI[i]} nome={x.sensi[i]}>{testo}</Voce>)}
            {v.abbinamento && <Voce icona="posate" nome={`${x.tavola} · ${v.servizio}`}>{v.abbinamento}</Voce>}
          </dl>
        </article>

        <article className="riquadro">
          <h2>{cantina}</h2>
          <dl>
            <Voce icona="uva" nome={x.uve}>
              <ul>
                {v.uve.map(([nome, perc]) => <li key={nome}><span>{nome}</span>{perc ? <b>{perc}%</b> : null}</li>)}
              </ul>
            </Voce>
            <Voce icona="vasca" nome={x.cantina}>{v.vinificazione}</Voce>
            <Voce icona="botte" nome={x.affinamento}>{v.affinamento}</Voce>
          </dl>
        </article>

        <article className="riquadro">
          <h2>{terroir}</h2>
          <dl>
            <Voce icona="calendario" nome={x.prima}>{v.primaAnnata}</Voce>
            {TERROIR[l].map(([k, valore], i) => <Voce key={k} icona={TERRA[i]} nome={k}>{valore}</Voce>)}
            <Voce icona="foglia" nome={x.allevamento}>{v.allevamento}</Voce>
            {v.tiratura && <Voce icona="bottiglia" nome={x.tiratura}>{v.tiratura}</Voce>}
          </dl>
        </article>
      </div>
      <p className="scarica">
        <a className="bottone" href={`/schede/${v.slug}-${lingua[l]}.pdf`} hrefLang={l} target="_blank" rel="noreferrer">{x.pdf} · {v.scheda}</a>
      </p>
    </section>
  );
}
