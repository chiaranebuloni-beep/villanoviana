import Intestazione from '@/components/Intestazione';
import Foto from '@/components/Foto';
import Icona from '@/components/Icona';
import Rivela from '@/components/Rivela';
import Invito from '@/components/Invito';
import { TESTI } from '@/lib/testi';
import { CONTATTI as C } from '@/lib/contatti';
import { fotoSrc } from '@/lib/foto';
import Titolo from '@/components/Titolo';

export default function Contatti({ l }) {
  const t = TESTI[l];
  const c = t.contatti;
  return (
    <>
      <Intestazione classe="bassa" foto={fotoSrc('testa-contatti')} alt={t.tenuta.cantina} righe={c.titolo} />
      <section className="capitolo recapiti">
        <Rivela>
          <Titolo righe={c.sezione} />
          <p className="grande">{c.testo}</p>
          <div className="azioni">
            <a className="bottone" href={`https://wa.me/${C.whatsapp}`} target="_blank" rel="noreferrer"><Icona nome="whatsapp" />{c.whatsapp}</a>
            <a className="bottone vuoto" href={`mailto:${C.email}`}><Icona nome="email" />{c.email}</a>
            <a className="bottone vuoto" href={C.telefonoLink}><Icona nome="telefono" />{c.chiama}</a>
          </div>
          <dl className="elenco">
            <div><dt>{c.dove}</dt><dd>{C.via}<br />{C.citta}<br /><a className="legame" href={C.mappa} target="_blank" rel="noreferrer">{c.mappa}</a></dd></div>
            <div><dt>{c.orari}</dt><dd>{C.orari[l]}</dd></div>
            <div><dt>{t.modulo.telefono}</dt><dd>{C.telefono}</dd></div>
            <div><dt>Email</dt><dd>{C.email}</dd></div>
          </dl>
        </Rivela>
        <div className="capitolo-foto"><Foto src={fotoSrc('contatti')} alt={c.casale} /></div>
      </section>
      <Invito l={l} />
    </>
  );
}
