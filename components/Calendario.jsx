'use client';
import { useEffect, useState } from 'react';
import { useLingua } from './Lingua';

const due = (n) => String(n).padStart(2, '0');
export const iso = (d) => `${d.getFullYear()}-${due(d.getMonth() + 1)}-${due(d.getDate())}`;

/** Mese a griglia, settimana da lunedi'. I giorni passati non si scelgono. */
export default function Calendario({ valore, scegli }) {
  const [, t] = useLingua();
  const [oggi, setOggi] = useState(null); // calcolato nel browser, non in compilazione
  const [mese, setMese] = useState(null);

  useEffect(() => {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    setOggi(d);
  }, []);
  useEffect(() => {
    if (!oggi) return;
    // a fine mese si parte gia' dal mese dopo
    const base = valore ? new Date(`${valore}T00:00:00`) : new Date(oggi.getFullYear(), oggi.getMonth(), oggi.getDate() + 3);
    setMese(new Date(base.getFullYear(), base.getMonth(), 1));
  }, [oggi, valore]);

  if (!mese) return <div className="calendario-vuoto" />;
  const vuoti = (mese.getDay() + 6) % 7;
  const giorni = new Date(mese.getFullYear(), mese.getMonth() + 1, 0).getDate();
  const sposta = (n) => setMese(new Date(mese.getFullYear(), mese.getMonth() + n, 1));

  return (
    <div>
      <div className="mese">
        <button type="button" onClick={() => sposta(-1)} disabled={mese <= new Date(oggi.getFullYear(), oggi.getMonth(), 1)} aria-label={t.modulo.mesePrima}>←</button>
        <strong aria-live="polite">{mese.toLocaleDateString(t.locale, { month: 'long', year: 'numeric' })}</strong>
        <button type="button" onClick={() => sposta(1)} aria-label={t.modulo.meseDopo}>→</button>
      </div>
      <div className="calendario">
        {t.modulo.giorni.map((g) => <span key={g}>{g}</span>)}
        {Array.from({ length: vuoti }, (_, i) => <i key={`v${i}`} />)}
        {Array.from({ length: giorni }, (_, i) => {
          const d = new Date(mese.getFullYear(), mese.getMonth(), i + 1);
          const k = iso(d);
          return (
            <button type="button" key={k} disabled={d < oggi} aria-pressed={k === valore} onClick={() => scegli(k)}
              aria-label={d.toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long' })}>{i + 1}</button>
          );
        })}
      </div>
    </div>
  );
}
