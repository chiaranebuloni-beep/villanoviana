'use client';
import { useEffect, useRef, useState } from 'react';
import { esperienze, soldi, ID_ESPERIENZE } from '@/lib/esperienze';
import { CONTATTI } from '@/lib/contatti';
import { useLingua } from './Lingua';
import Titolo from './Titolo';
import Foto from './Foto';
import Calendario from './Calendario';

const VUOTO = { esperienza: '', data: '', fascia: -1, ospiti: 2, nome: '', telefono: '', email: '', note: '', consenso: false };

export default function Richiesta({ foto = {} }) {
  const [l, t] = useLingua();
  const m = t.modulo;
  const lista = esperienze(l);
  const [d, setD] = useState(VUOTO);
  const [tappa, setTappa] = useState(0);
  const modulo = useRef(null);
  const giorno = (x) => new Date(`${x}T00:00:00`).toLocaleDateString(t.locale, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

  // scelte gia' fatte altrove, passate nell'indirizzo
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const nuovi = {};
    if (ID_ESPERIENZE.includes(q.get('esperienza'))) nuovi.esperienza = q.get('esperienza');
    if (/^\d{4}-\d{2}-\d{2}$/.test(q.get('data') || '') && q.get('data') >= new Date().toLocaleDateString('sv-SE')) nuovi.data = q.get('data');
    const n = parseInt(q.get('ospiti'), 10);
    if (n >= 1 && n <= 60) nuovi.ospiti = n;
    setD((x) => ({ ...x, ...nuovi }));
    if (nuovi.esperienza) setTappa(1);
  }, []);

  const scelta = lista.find((x) => x.id === d.esperienza);
  const metti = (k, v) => setD((x) => ({ ...x, [k]: v }));
  const campo = (k) => ({ name: k, value: d[k], onChange: (e) => metti(k, e.target.value) });
  const pronta = [!!scelta, !!(scelta && d.data && d.fascia >= 0)];
  const totale = scelta?.euro ? soldi(l, scelta.euro * d.ospiti) : null;

  const vai = (n) => {
    setTappa(n);
    const y = modulo.current.getBoundingClientRect().top;
    if (y < 70) window.scrollBy({ top: y - 90, behavior: 'smooth' });
  };

  const messaggio = () => [
    m.saluto,
    `${t.barra.esperienza}: ${scelta.nome}`,
    `${m.data}: ${giorno(d.data)} (${m.fasce[d.fascia].toLowerCase()})`,
    `${m.ospiti}: ${d.ospiti}`,
    totale && `${m.indicativo}: ${scelta.daPrezzo ? m.apartire : ''}${totale}`,
    `${m.nome}: ${d.nome}`,
    `${m.telefono}: ${d.telefono}`,
    `${m.email}: ${d.email}`,
    d.note && `${m.note}: ${d.note}`,
  ].filter(Boolean).join('\n');

  const invia = (via) => {
    if (!modulo.current.reportValidity()) return;
    const testo = encodeURIComponent(messaggio());
    if (via === 'wa') window.open(`https://wa.me/${CONTATTI.whatsapp}?text=${testo}`, '_blank', 'noopener');
    else window.location.href = `mailto:${CONTATTI.email}?subject=${encodeURIComponent(m.oggetto)}&body=${testo}`;
  };

  return (
    <section className="richiesta">
      <div className="richiesta-testa">
        <Titolo come="h1" righe={m.titolo} subito />
        <p className="orari"><b>{m.aperti}</b>{CONTATTI.orari[l]}</p>
      </div>

      <form ref={modulo} className="modulo" onSubmit={(e) => { e.preventDefault(); if (tappa === 2) invia('wa'); }}>
        <div className="passi-modulo">
          <ol className="tappe">
            {m.tappe.map((x, i) => (
              <li key={x} className={i === tappa ? 'ora' : pronta[i] ? 'fatta' : ''}>
                <button type="button" disabled={i > 0 && !pronta[i - 1]} aria-current={i === tappa ? 'step' : undefined} onClick={() => vai(i)}>{i + 1}. {x}</button>
              </li>
            ))}
          </ol>

          {tappa === 0 && (
            <div className="fase">
              <h2>{m.domande[0]}</h2>
              <ul className="scelte">
                {lista.map((x) => (
                  <li key={x.id}>
                    <button type="button" aria-pressed={x.id === d.esperienza} onClick={() => { metti('esperienza', x.id); vai(1); }}>
                      <span className="mini"><Foto src={foto[x.foto]} scena={x.scena} /></span>
                      <span><strong>{x.nome}</strong><em>{x.durata} · {x.prezzo}</em></span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tappa === 1 && (
            <div className="fase">
              <h2>{m.domande[1]}</h2>
              <div className="quando">
                <Calendario valore={d.data} scegli={(v) => metti('data', v)} />
                <div>
                  <span className="etichetta-campo">{m.momento}</span>
                  <div className="fasce">
                    {m.fasce.map((f, i) => <button type="button" key={f} aria-pressed={i === d.fascia} onClick={() => metti('fascia', i)}>{f}</button>)}
                  </div>
                  <span className="etichetta-campo">{m.quanti}</span>
                  <div className="quanti">
                    <button type="button" onClick={() => metti('ospiti', Math.max(1, d.ospiti - 1))} aria-label={t.barra.meno}>−</button>
                    <output aria-live="polite">{d.ospiti}</output>
                    <button type="button" onClick={() => metti('ospiti', Math.min(60, d.ospiti + 1))} aria-label={t.barra.piu}>+</button>
                  </div>
                </div>
              </div>
              <div className="avanti">
                <button type="button" className="bottone vuoto" onClick={() => vai(0)}>{m.indietro}</button>
                <button type="button" className="bottone" disabled={!pronta[1]} onClick={() => vai(2)}>{m.continua}</button>
              </div>
            </div>
          )}

          {tappa === 2 && (
            <div className="fase">
              <h2>{m.domande[2]}</h2>
              <div className="dati">
                <label className="tutto">{m.nome}<input required autoComplete="name" {...campo('nome')} /></label>
                <label>{m.telefono}<input required type="tel" autoComplete="tel" {...campo('telefono')} /></label>
                <label>{m.email}<input required type="email" autoComplete="email" {...campo('email')} /></label>
                <label className="tutto">{m.note}<textarea rows="3" {...campo('note')} /></label>
                <label className="consenso tutto">
                  <input type="checkbox" required checked={d.consenso} onChange={(e) => metti('consenso', e.target.checked)} />
                  <span>{m.consenso[0]}<a href={CONTATTI.privacy} target="_blank" rel="noreferrer">{m.consenso[1]}</a>{m.consenso[2]}</span>
                </label>
              </div>
              <div className="avanti">
                <button type="button" className="bottone vuoto" onClick={() => vai(1)}>{m.indietro}</button>
                <button type="button" className="bottone vuoto" onClick={() => invia('mail')}>{m.mail}</button>
                <button className="bottone">{m.whatsapp}</button>
              </div>
            </div>
          )}
        </div>

        <aside className="riepilogo" aria-label={m.riepilogo}>
          {scelta && <div className="foto-scelta"><Foto key={scelta.id} src={foto[scelta.foto]} scena={scelta.scena} /></div>}
          <h3>{scelta ? scelta.nome : m.vuoto}</h3>
          <dl>
            <div><dt>{m.durata}</dt><dd>{scelta?.durata || '—'}</dd></div>
            <div><dt>{m.data}</dt><dd>{d.data ? giorno(d.data) : '—'}</dd></div>
            <div><dt>{m.fascia}</dt><dd>{d.fascia >= 0 ? m.fasce[d.fascia] : '—'}</dd></div>
            <div><dt>{m.ospiti}</dt><dd>{d.ospiti}</dd></div>
          </dl>
          {scelta && (
            <p className="totale">
              <span>{totale ? (scelta.daPrezzo ? m.totaleDa : m.totale) : m.prezzo}</span>
              <b>{totale || scelta.prezzo}</b>
            </p>
          )}
          <p className="nota">{m.nota}</p>
        </aside>
      </form>
    </section>
  );
}
