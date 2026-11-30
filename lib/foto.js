import fs from 'node:fs';
import path from 'node:path';
import { FOTO_ESPERIENZE } from './esperienze';

/** Percorso della foto di un riquadro, oppure null se non e' ancora stata caricata. */
export function fotoSrc(slot) {
  const file = path.join(process.cwd(), 'public', 'foto', `${slot}.webp`);
  // il numero cambia quando cambia il file, cosi' il browser non tiene la foto vecchia
  return fs.existsSync(file) ? `/foto/${slot}.webp?v=${Math.round(fs.statSync(file).mtimeMs / 1000)}` : null;
}

/** Video di apertura (public/video), con la versione verticale per il telefono. */
export function videoHero() {
  const c = (n) => fs.existsSync(path.join(process.cwd(), 'public', 'video', n)) ? `/video/${n}` : null;
  if (!c('hero.mp4')) return null;
  return {
    largo: { src: c('hero.mp4'), poster: c('hero-poster.jpg') },
    stretto: { src: c('hero-mobile.mp4') || c('hero.mp4'), poster: c('hero-mobile-poster.jpg') || c('hero-poster.jpg') },
  };
}

export function fotoEsperienze() {
  return Object.fromEntries(FOTO_ESPERIENZE.map((slot) => [slot, fotoSrc(slot)]));
}

// foto della galleria (in home): chiave -> forma ('alta' stretta, 'larga' orizzontale)
const GALLERIA = [
  ['gal-degustazione', 'larga'], ['gal-tramonto', 'larga'], ['gal-assaggio', 'alta'], ['gal-famiglia', 'larga'],
  ['gal-brindisi', ''], ['gal-uva', 'alta'], ['gal-cane', ''], ['gal-cassetta', 'alta'], ['gal-tappi', 'alta'],
];

export function fotoGalleria() {
  return GALLERIA.map(([chiave, forma]) => ({ chiave, forma, src: fotoSrc(chiave) }));
}
