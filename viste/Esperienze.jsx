import Intestazione from '@/components/Intestazione';
import Esperienze from '@/components/Esperienze';
import Invito from '@/components/Invito';
import { TESTI } from '@/lib/testi';
import { fotoSrc, fotoEsperienze } from '@/lib/foto';

export default function VistaEsperienze({ l }) {
  const t = TESTI[l];
  return (
    <>
      <Intestazione foto={fotoSrc('testa-esperienze')} alt={t.pagine.esperienze[1]} righe={t.pagine.esperienze[2]} />
      <Esperienze foto={fotoEsperienze()} griglia />
      <Invito l={l} />
    </>
  );
}
