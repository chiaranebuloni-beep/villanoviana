import { TESTI } from './testi';
import { ROTTE, percorsoVino } from './rotte';

/** Titolo, descrizione e collegamento fra le due lingue di una pagina. */
export function meta(l, pagina, vino) {
  const dove = (x) => (vino ? percorsoVino(x, vino.slug) : ROTTE[pagina][x]);
  const [title, description] = vino ? [`${vino.nome} · ${vino.denominazione} · Villanoviana`, vino.frase] : TESTI[l].pagine[pagina];
  return { title, description, alternates: { canonical: dove(l), languages: { it: dove('it'), en: dove('en') } } };
}
