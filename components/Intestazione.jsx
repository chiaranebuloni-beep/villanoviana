import Foto from './Foto';
import Titolo from './Titolo';

/** Apertura delle pagine interne: foto piena e titolo come nei post. */
export default function Intestazione({ foto, alt, righe, classe = '' }) {
  return (
    <section className={`intestazione ${classe}`} data-scuro>
      <Foto src={foto} alt={alt} scena="giorno" parallasse priorita />
      <Titolo come="h1" righe={righe} subito />
    </section>
  );
}
