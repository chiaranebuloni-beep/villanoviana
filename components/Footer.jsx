import Link from 'next/link';
import Icona from './Icona';
import { CONTATTI as C } from '@/lib/contatti';
import { TESTI } from '@/lib/testi';
import { ROTTE } from '@/lib/rotte';

export default function Footer({ l }) {
  const t = TESTI[l];
  return (
    <footer className="piede">
      <img src="/brand/logo-bianco.png" alt="Villanoviana Bolgheri" />
      <div className="colonne">
        <div>
          <h2>{t.contatti.dove}</h2>
          <p className="voce"><Icona nome="luogo" /><span>{C.via}<br />{C.citta}</span></p>
          <a className="voce" href={C.mappa} target="_blank" rel="noreferrer"><Icona nome="strada" />{t.contatti.mappa}</a>
        </div>
        <div>
          <h2>{t.contatti.scrivici}</h2>
          <a className="voce" href={C.telefonoLink}><Icona nome="telefono" />{C.telefono}</a>
          <a className="voce" href={`https://wa.me/${C.whatsapp}`} target="_blank" rel="noreferrer"><Icona nome="whatsapp" />WhatsApp</a>
          <a className="voce" href={`mailto:${C.email}`}><Icona nome="email" />{C.email}</a>
        </div>
        <div>
          <h2>{t.contatti.esplora}</h2>
          {['tenuta', 'vini', 'esperienze', 'dispensa', 'prenota', 'contatti'].map((k) => <Link key={k} href={ROTTE[k][l]}>{t.nav[k]}</Link>)}
        </div>
        <div>
          <h2>{t.contatti.seguici}</h2>
          <p className="social">
            <a href={C.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icona nome="instagram" /></a>
            <a href={C.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icona nome="facebook" /></a>
          </p>
        </div>
      </div>
      <p className="legale">
        <span>Azienda Agricola Villanoviana · P.IVA {C.piva}</span>
        <span><a href={C.privacy} target="_blank" rel="noreferrer">Privacy</a><a href={C.cookie} target="_blank" rel="noreferrer">Cookie</a></span>
      </p>
    </footer>
  );
}
