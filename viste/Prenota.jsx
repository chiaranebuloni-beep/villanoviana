import Richiesta from '@/components/Richiesta';
import { fotoEsperienze } from '@/lib/foto';

export default function Prenota() {
  return <Richiesta foto={fotoEsperienze()} />;
}
