import Intestazione from '@/components/Intestazione';
import Foto from '@/components/Foto';
import Titolo from '@/components/Titolo';
import Rivela from '@/components/Rivela';
import Invito from '@/components/Invito';
import Icona from '@/components/Icona';
import { Numeri } from '@/components/Tenuta';
import { TESTI } from '@/lib/testi';
import { TERROIR } from '@/lib/vini';
import { fotoSrc } from '@/lib/foto';

const TERRA = ['monte', 'sole', 'terra']; // altitudine, esposizione, terreno

export default function Tenuta({ l }) {
  const t = TESTI[l];
  const blocchi = [
    ['origine', 'storia-origine', t.tenuta.persone],
    ['vigna'],
    ['cantina', 'storia-cantina', t.tenuta.cantina],
  ];
  return (
    <>
      <Intestazione foto={fotoSrc('storia-apertura')} alt={t.tenuta.cantina} righe={t.pagine.tenuta[2]} />
      {blocchi.map(([k, foto, alt]) => (
        <section className={`capitolo ${k === 'vigna' ? 'solo-testo' : ''}`} key={k}>
          {k !== 'vigna' && <div className="capitolo-foto larga"><Foto src={fotoSrc(foto)} alt={alt} /></div>}
          <div>
            <Titolo righe={t.storia[k].titolo} />
            <Rivela>{t.storia[k].testo.map((p) => <p key={p}>{p}</p>)}</Rivela>
            {k === 'vigna' && (
              <Rivela>
                <dl className="terre">
                  {TERROIR[l].map(([n, x], i) => <div key={n}><dt><Icona nome={TERRA[i]} />{n}</dt><dd>{x}</dd></div>)}
                </dl>
              </Rivela>
            )}
          </div>
        </section>
      ))}
      <section className="cifre"><Numeri /></section>
      <Invito l={l} />
    </>
  );
}
