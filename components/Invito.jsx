import Link from 'next/link';
import { TESTI } from '@/lib/testi';
import { CONTATTI as C } from '@/lib/contatti';
import { ROTTE } from '@/lib/rotte';
import { fotoSrc } from '@/lib/foto';
import Foto from './Foto';
import Titolo from './Titolo';
import Icona from './Icona';

/** Chiusura delle pagine, composta come un post: foto piena, logo, titolo al centro. */
export default function Invito({ l }) {
  const t = TESTI[l];
  return (
    <section className="invito" data-scuro>
      <Foto src={fotoSrc('invito')} scena="tramonto" alt={t.invito.alt} parallasse />
      <div>
        <img src="/brand/logo-bianco.png" alt="" />
        <Titolo righe={t.invito.righe} />
        <div className="azioni">
          <Link className="bottone chiaro" href={ROTTE.prenota[l]}>{t.invito.bottone}</Link>
          <a className="bottone velato" href={`https://wa.me/${C.whatsapp}`} target="_blank" rel="noreferrer"><Icona nome="whatsapp" />{t.contatti.whatsapp}</a>
        </div>
        <ul>
          <li><a href={C.mappa} target="_blank" rel="noreferrer"><Icona nome="luogo" />{C.via}</a></li>
          <li><Icona nome="orologio" />{C.orari[l]}</li>
        </ul>
      </div>
    </section>
  );
}
