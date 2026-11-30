'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { vini, miglior } from '@/lib/vini';
import { ROTTE, percorsoVino, bottigliaSrc, macchiaSrc } from '@/lib/rotte';
import { useLingua } from './Lingua';
import Titolo from './Titolo';

/**
 * Un vino per volta, di lato: si scorre con il dito, il trackpad, il mouse o le frecce.
 * Lo scorrimento verticale resta libero, quindi si puo' proseguire quando si vuole.
 */
export default function Vini() {
  const [l, t] = useLingua();
  const lista = vini(l);
  const binario = useRef(null);
  const presa = useRef(null);
  const trascinato = useRef(false);
  const [attivo, setAttivo] = useState(0);

  useEffect(() => {
    const el = binario.current;
    const f = () => setAttivo(Math.round(el.scrollLeft / el.clientWidth));
    // dopo un ridimensionamento si resta sullo stesso vino
    const r = new ResizeObserver(() => el.scrollTo({ left: Math.round(el.scrollLeft / el.clientWidth) * el.clientWidth, behavior: 'instant' }));
    f();
    r.observe(el);
    el.addEventListener('scroll', f, { passive: true });
    return () => { r.disconnect(); el.removeEventListener('scroll', f); };
  }, []);

  const vai = (i) => {
    const el = binario.current;
    const n = Math.min(lista.length - 1, Math.max(0, i));
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
  };

  const tasti = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); vai(attivo + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); vai(attivo - 1); }
  };

  // trascinamento con il mouse (dito e trackpad scorrono gia' da soli)
  const afferra = (e) => {
    trascinato.current = false;
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    presa.current = { x: e.clientX, da: binario.current.scrollLeft, indice: attivo };
  };
  const trascina = (e) => {
    if (!presa.current) return;
    const dx = e.clientX - presa.current.x;
    if (!trascinato.current && Math.abs(dx) < 6) return;
    if (!trascinato.current) {
      trascinato.current = true;
      binario.current.setPointerCapture(e.pointerId);
      binario.current.classList.add('in-mano');
    }
    binario.current.scrollLeft = presa.current.da - dx;
  };
  const lascia = (e) => {
    const p0 = presa.current;
    presa.current = null;
    if (!p0 || !trascinato.current) return;
    binario.current.classList.remove('in-mano');
    const dx = e.clientX - p0.x;
    vai(Math.abs(dx) > 60 ? p0.indice - Math.sign(dx) : p0.indice);
  };

  return (
    <section className="vini">
      <div className="vini-apertura">
        <Titolo righe={t.vini.titolo} />
        <Link className="legame" href={ROTTE.vini[l]}>{t.vini.tutti}</Link>
      </div>
      <div className="giostra" onKeyDown={tasti}>
        <button className="lato prima" onClick={() => vai(attivo - 1)} disabled={attivo === 0} aria-label={t.vini.precedente}>←</button>
        <button className="lato dopo" onClick={() => vai(attivo + 1)} disabled={attivo === lista.length - 1} aria-label={t.vini.successivo}>→</button>
        <div ref={binario} className="binario" data-lenis-prevent-horizontal tabIndex={0} role="group" aria-label={t.nav.vini}
          onPointerDown={afferra} onPointerMove={trascina} onPointerUp={lascia} onPointerCancel={lascia}
          onClickCapture={(e) => { if (trascinato.current) { e.preventDefault(); e.stopPropagation(); trascinato.current = false; } }}
          onDragStart={(e) => e.preventDefault()}>
          {lista.map((v, i) => {
            const voto = miglior(v);
            return (
              <article key={v.slug} className={`passo ${i === attivo ? 'qui' : ''}`} style={{ '--vino': v.colore, '--vino-testo': v.testoColore || v.colore }} inert={i !== attivo}>
                <div className="passo-dati">
                  <ul>
                    {v.uve.map(([n, p]) => <li key={n}>{n}{p ? <b>{p}%</b> : null}</li>)}
                  </ul>
                  <dl>
                    {v.cifre.map(([n, x]) => <div key={x}><dt>{n}</dt><dd>{x}</dd></div>)}
                  </dl>
                </div>
                <div className="passo-bottiglia">
                  <img className="macchia" src={macchiaSrc(v.slug)} alt="" draggable={false} />
                  <Link href={percorsoVino(l, v.slug)} tabIndex={-1}><img src={bottigliaSrc(v.slug)} alt={`${t.vini.bottiglia} ${v.nome}`} /></Link>
                </div>
                <div className="passo-testo">
                  <p className="occhiello">{v.denominazione}</p>
                  <h3>{v.nome}</h3>
                  <p className="frase">{v.frase}</p>
                  <p className="profumo"><b>{t.vini.naso}</b>{v.naso}</p>
                  {voto && (
                    <p className="voto">
                      <b>{voto.voto}<small>/100</small></b>
                      <span>{voto.chi}<br />{t.vini.annata} {voto.annata}</span>
                    </p>
                  )}
                  <Link className="legame" href={percorsoVino(l, v.slug)}>{t.vini.scopri} {v.nome}</Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="nomi">
          {lista.map((v, i) => (
            <button key={v.slug} onClick={() => vai(i)} aria-current={i === attivo ? 'true' : undefined} style={{ '--vino': v.colore }}><span>{v.nome}</span></button>
          ))}
        </div>
      </div>
    </section>
  );
}
