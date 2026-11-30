/** Immagini dei vini; il numero finale evita che il browser tenga quelle vecchie. */
export const bottigliaSrc = (slug) => `/bottiglie/${slug}.webp?v=${process.env.NEXT_PUBLIC_V}`;
export const macchiaSrc = (slug) => `/brand/macchia-${slug}.webp?v=${process.env.NEXT_PUBLIC_V}`;

export const LINGUE = ['it', 'en'];

export const ROTTE = {
  home: { it: '/', en: '/en/' },
  tenuta: { it: '/tenuta/', en: '/en/estate/' },
  vini: { it: '/vini/', en: '/en/wines/' },
  dispensa: { it: '/olio-e-aceto/', en: '/en/oil-and-vinegar/' },
  esperienze: { it: '/esperienze/', en: '/en/experiences/' },
  contatti: { it: '/contatti/', en: '/en/contacts/' },
  prenota: { it: '/prenota/', en: '/en/book/' },
};

export const percorsoVino = (l, slug) => `${ROTTE.vini[l]}${slug}/`;

/** La stessa pagina nell'altra lingua. */
export function altraLingua(percorso) {
  const p = percorso.endsWith('/') ? percorso : `${percorso}/`;
  const da = p === '/en/' || p.startsWith('/en/') ? 'en' : 'it';
  const a = da === 'it' ? 'en' : 'it';
  const chiave = Object.keys(ROTTE).find((k) => ROTTE[k][da] === p);
  if (chiave) return ROTTE[chiave][a];
  if (p.startsWith(ROTTE.vini[da])) return ROTTE.vini[a] + p.slice(ROTTE.vini[da].length);
  return ROTTE.home[a];
}

/** Pagina di prenotazione con i campi gia' scelti. */
export function urlPrenota(l, dati = {}) {
  const q = new URLSearchParams(Object.entries(dati).filter(([, v]) => v !== '' && v !== undefined));
  return q.size ? `${ROTTE.prenota[l]}?${q}` : ROTTE.prenota[l];
}
