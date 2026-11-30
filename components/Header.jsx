'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ROTTE, altraLingua } from '@/lib/rotte';
import { useLingua } from './Lingua';

const VOCI = ['tenuta', 'vini', 'dispensa', 'esperienze', 'contatti'];

export default function Header() {
  const [l, t] = useLingua();
  const pagina = usePathname();
  const [pieno, setPieno] = useState(false);
  const [aperto, setAperto] = useState(false);

  useEffect(() => {
    const f = () => setPieno(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [pagina]);
  useEffect(() => setAperto(false), [pagina]);

  const voce = (k) => (
    <Link key={k} href={ROTTE[k][l]} aria-current={pagina.startsWith(ROTTE[k][l]) ? 'page' : undefined} onClick={() => setAperto(false)}>{t.nav[k]}</Link>
  );
  const altra = l === 'it' ? 'en' : 'it';
  const cambia = <Link className="lingua" href={altraLingua(pagina)} hrefLang={altra} lang={altra} aria-label={t.nav.lingua}>{altra === 'en' ? 'ENG' : 'ITA'}</Link>;

  return (
    <header className={`testata ${pieno || aperto ? 'piena' : ''} ${aperto ? 'aperta' : ''}`}>
      <Link href={ROTTE.home[l]} className="marchio" aria-label={t.nav.casa}>
        <img className="chiaro" src="/brand/logo-bianco.png" alt="Villanoviana Bolgheri" />
        <img className="scuro" src="/brand/logo.png" alt="" />
      </Link>
      <nav className="voci">
        {VOCI.map(voce)}
      </nav>
      <div className="azioni-testata">
        {cambia}
        <Link href={ROTTE.prenota[l]} className="bottone piccolo">{t.nav.prenota}</Link>
        <button className="menu" onClick={() => setAperto(!aperto)} aria-expanded={aperto} aria-label={aperto ? t.nav.chiudi : t.nav.apri}><i /><i /></button>
      </div>
      <div className="tendina" inert={!aperto}>
        {VOCI.map(voce)}
        <Link href={ROTTE.prenota[l]} className="bottone" onClick={() => setAperto(false)}>{t.nav.prenotaLunga}</Link>
      </div>
    </header>
  );
}
