import { TESTI } from './testi';
import { ROTTE, percorsoVino } from './rotte';

// indirizzo del sito: quando si collega villanoviana.it, cambiare solo questa riga
export const SITO = 'https://villanoviana.vercel.app';

const ANTEPRIMA = { url: '/og.jpg', width: 1200, height: 630, alt: 'La cantina Villanoviana al tramonto, a Bolgheri' };

/** Comune a tutte le pagine: indirizzo di base e icone. */
export const BASE = {
  metadataBase: new URL(SITO),
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: '/apple-touch-icon.png',
  },
};

/** Titolo, descrizione, lingue e anteprima del link di una pagina. */
export function meta(l, pagina, vino) {
  const dove = (x) => (vino ? percorsoVino(x, vino.slug) : ROTTE[pagina][x]);
  const [title, description] = vino ? [`${vino.nome} · ${vino.denominazione} · Villanoviana`, vino.frase] : TESTI[l].pagine[pagina];
  const immagine = { ...ANTEPRIMA, alt: l === 'it' ? ANTEPRIMA.alt : 'The Villanoviana winery at sunset, in Bolgheri' };
  return {
    title,
    description,
    alternates: { canonical: dove(l), languages: { it: dove('it'), en: dove('en') } },
    openGraph: { title, description, url: dove(l), siteName: 'Villanoviana', locale: l === 'it' ? 'it_IT' : 'en_GB', type: 'website', images: [immagine] },
    twitter: { card: 'summary_large_image', title, description, images: [immagine] },
  };
}
