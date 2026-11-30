import Intestazione from '@/components/Intestazione';
import Foto from '@/components/Foto';
import Rivela from '@/components/Rivela';
import Invito from '@/components/Invito';
import Icona from '@/components/Icona';
import { TESTI } from '@/lib/testi';
import { fotoSrc } from '@/lib/foto';

export default function Dispensa({ l }) {
  const t = TESTI[l];
  return (
    <>
      <Intestazione classe="bassa" foto={fotoSrc('testa-dispensa')} alt={t.dispensa.olive} righe={t.pagine.dispensa[2]} />
      {['olio', 'aceto'].map((k) => (
        <section className={`capitolo prodotto ${k}`} key={k}>
          <div className="capitolo-foto larga"><Foto src={fotoSrc(k)} alt={t.dispensa[k].alt} /></div>
          <Rivela>
            <h2>{t.dispensa[k].nome}</h2>
            {t.dispensa[k].lungo.map((p) => <p key={p}>{p}</p>)}
            <dl className="dati-prodotto">
              {t.dispensa[k].dati.map(([icona, nome, valore]) => (
                <div key={nome}><dt><Icona nome={icona} />{nome}</dt><dd>{valore}</dd></div>
              ))}
            </dl>
          </Rivela>
        </section>
      ))}
      <Invito l={l} />
    </>
  );
}
