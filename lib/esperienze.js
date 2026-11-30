// Elenco e prezzi a persona rilevati il 30/11/2026: da confermare con la cantina.
// Senza "euro" il prezzo e' su richiesta.
export const CATEGORIE = ['tutte', 'degustazioni', 'tavola', 'aperto', 'eventi'];

const BASE = [
  { id: 'smart', cat: 'degustazioni', euro: 18, daPrezzo: true, scena: 'cantina', it: ['Smart Tour', '0:30', 'Tre vini in mezz’ora: breve e ricco di informazioni.'], en: ['Smart Tour', '0:30', 'Three wines in half an hour: short and full of insight.'] },
  { id: 'tre', cat: 'degustazioni', euro: 25, scena: 'giorno', it: ['Bolgheri Experience', '1:30', 'Teia, Ebesco e Imeneo nel calice.'], en: ['Bolgheri Experience', '1:30', 'Teia, Ebesco and Imeneo in the glass.'] },
  { id: 'premium', cat: 'degustazioni', euro: 33, scena: 'tramonto', it: ['Bolgheri Experience Premium', '1:30', 'Quattro vini, fino al Sant’Uberto Superiore.'], en: ['Bolgheri Experience Premium', '1:30', 'Four wines, up to Sant’Uberto Superiore.'] },
  { id: 'rossi', cat: 'degustazioni', euro: 35, scena: 'cantina', it: ['Red Tasting', '1:30', 'I tre grandi rossi: Imeneo, Sant’Uberto e Villanoviana.'], en: ['Red Tasting', '1:30', 'Our three great reds: Imeneo, Sant’Uberto and Villanoviana.'] },
  { id: 'signature', cat: 'tavola', euro: 59, scena: 'tramonto', it: ['Signature Experience', '1:30', 'Visita, cinque vini e un tagliere di salumi selezionati.'], en: ['Signature Experience', '1:30', 'Tour, five wines and a board of selected cured meats.'] },
  { id: 'verticale', cat: 'degustazioni', euro: 70, scena: 'cantina', it: ['A Blast from the Past', '2:00', 'Verticale di Sant’Uberto: quattro annate a confronto.'], en: ['A Blast from the Past', '2:00', 'A Sant’Uberto vertical: four vintages side by side.'] },
  { id: 'bici', cat: 'aperto', euro: 85, daPrezzo: true, scena: 'giorno', it: ['La Bolgherese in bici', 'In bicicletta', 'Pedalando sulla strada del vino di Bolgheri.'], en: ['Bolgheri bike tour', 'By bike', 'Cycling along the Bolgheri wine road.'] },
  { id: 'spa', cat: 'aperto', euro: 98, daPrezzo: true, scena: 'giorno', it: ['Degustazione e Spa', 'Giornata', 'Visita, quattro vini e ingresso giornaliero al Calidario Terme Etrusche.'], en: ['Tasting and Spa', 'Full day', 'Tour, four wines and a day ticket to Calidario Terme Etrusche.'] },
  { id: 'yoga', cat: 'aperto', euro: 20, scena: 'giorno', it: ['Yoga nella natura', 'Su calendario', 'Respiro lento tra gli ulivi, poi un calice.'], en: ['Yoga in nature', 'On set dates', 'Slow breathing among the olive trees, then a glass.'] },
  { id: 'tramonto', cat: 'tavola', scena: 'tramonto', it: ['Tramonto sotto gli ulivi', '2:00', 'Aperitivo in campagna con salumi, formaggi e i nostri vini.'], en: ['Sunset under the olive trees', '2:00', 'A country aperitivo with cured meats, cheeses and our wines.'] },
  { id: 'evento', cat: 'eventi', scena: 'tramonto', it: ['Il tuo evento in cantina', '3:00', 'Feste e ricorrenze costruite insieme a voi.'], en: ['Your event at the winery', '3:00', 'Celebrations and occasions planned together with you.'] },
];

export const ID_ESPERIENZE = BASE.map((e) => e.id);
export const FOTO_ESPERIENZE = BASE.map((e) => `esp-${e.id}`);

export function esperienze(l) {
  return BASE.map(({ it, en, ...e }) => {
    const [nome, durata, testo] = l === 'it' ? it : en;
    const cifra = l === 'it' ? `${e.euro} €` : `€${e.euro}`;
    const prezzo = !e.euro ? (l === 'it' ? 'Su richiesta' : 'On request') : e.daPrezzo ? `${l === 'it' ? 'da' : 'from'} ${cifra}` : cifra;
    return { ...e, nome, durata, testo, prezzo, foto: `esp-${e.id}` };
  });
}
export const soldi = (l, n) => (l === 'it' ? `${n} €` : `€${n}`);
