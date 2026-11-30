'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { esperienze } from '@/lib/esperienze';
import { urlPrenota } from '@/lib/rotte';
import { useLingua } from './Lingua';

export default function BarraPrenota() {
  const [l, t] = useLingua();
  const vai = useRouter();
  const [esperienza, setEsperienza] = useState('');
  const [data, setData] = useState('');
  const [ospiti, setOspiti] = useState(2);
  return (
    <form className="barra" onSubmit={(e) => { e.preventDefault(); vai.push(urlPrenota(l, { esperienza, data, ospiti })); }}>
      <label className="campo largo">
        <span>{t.barra.esperienza}</span>
        <select value={esperienza} onChange={(e) => setEsperienza(e.target.value)}>
          <option value="">{t.barra.scegli}</option>
          {esperienze(l).map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
        </select>
      </label>
      <label className="campo">
        <span>{t.barra.quando}</span>
        <input type="date" className={data ? undefined : 'senza-data'} value={data} onChange={(e) => setData(e.target.value)} />
        {!data && <em className="data-vuota" aria-hidden="true">{t.barra.data}</em>}
      </label>
      <div className="campo">
        <span>{t.barra.ospiti}</span>
        <div className="conta">
          <button type="button" onClick={() => setOspiti(Math.max(1, ospiti - 1))} aria-label={t.barra.meno}>−</button>
          <output>{ospiti}</output>
          <button type="button" onClick={() => setOspiti(Math.min(30, ospiti + 1))} aria-label={t.barra.piu}>+</button>
        </div>
      </div>
      <button className="bottone">{t.barra.bottone}<span className="lungo">{t.barra.lungo}</span></button>
    </form>
  );
}
