// Dati dalle pagine e dalle schede tecniche di villanoviana.it (30/11/2026).
// Punteggi: pagine inglesi dei vini; [annata, [[chi, voto su 100]]].
const BASE = [
  {
    slug: 'villanoviana', nome: 'Villanoviana', denominazione: 'Toscana IGT', tipo: 'Rosso · Cabernet Franc in purezza',
    colore: '#5c1623',
    frase: 'Il Cabernet Franc da solo: raccolto a mano, acino per acino.',
    uve: [['Cabernet Franc', 100]],
    vinificazione: 'Selezione manuale delle uve, macerazione prefermentativa senza pigiatura e fermentazione sulle bucce a 25 °C.',
    affinamento: '18 mesi in barrique di rovere francese, poi 24 mesi in bottiglia.',
    cifre: [['18', 'mesi in barrique'], ['24', 'mesi in bottiglia']],
    occhio: 'Rosso rubino.',
    naso: 'Ciliegia, lampone, mora e mirtillo, con note speziate.',
    bocca: 'Persistenza soffice e fresche note erbacee.',
    scheda: '2020', primaAnnata: 2016, allevamento: 'Cordone speronato', tiratura: '1.800 bottiglie numerate al massimo',
    punteggi: [[2021, [['Falstaff', 95]]], [2019, [['Falstaff', 94]]], [2017, [['James Suckling', 92], ['Robert Parker', 92]]], [2016, [['Robert Parker', 93], ['James Suckling', 91]]]],
  },
  {
    slug: 'ferrugo', nome: 'Ferrugo', denominazione: 'Bolgheri Superiore DOC', tipo: 'Rosso · Merlot in purezza',
    colore: '#70161e',
    frase: 'Il Merlot da solo, in 400 bottiglie numerate.',
    uve: [['Merlot', 100]],
    vinificazione: 'Raccolta a mano, bacca per bacca; macerazione prefermentativa senza pressatura e fermentazione sulle bucce a 25 °C.',
    affinamento: '18 mesi in barrique di rovere francese, poi 24 mesi in bottiglia.',
    cifre: [['18', 'mesi in barrique'], ['24', 'mesi in bottiglia']],
    occhio: 'Rubino intenso.',
    naso: 'Frutti rossi, spezie e tabacco dolce.',
    bocca: 'Corposo ed elegante, con un finale speziato e di cioccolato fondente.',
    scheda: '2021', primaAnnata: 2019, allevamento: 'Cordone speronato', tiratura: '400 bottiglie numerate',
    punteggi: [],
  },
  {
    slug: 'sant-uberto', nome: 'Sant’Uberto', denominazione: 'Bolgheri Superiore DOC', tipo: 'Rosso',
    colore: '#771b2c',
    frase: 'Porta il nome della nostra località: tre uve vinificate separatamente.',
    uve: [['Merlot', 50], ['Cabernet Franc', 35], ['Petit Verdot', 15]],
    vinificazione: 'Fermentazione e macerazione in cemento per circa 25–30 giorni, senza superare i 28–30 °C.',
    affinamento: 'Almeno 14 mesi in barrique francesi di primo e secondo passaggio, poi 12 mesi in bottiglia.',
    cifre: [['14', 'mesi in barrique'], ['12', 'mesi in bottiglia']],
    occhio: 'Rosso rubino intenso con trame porpora.',
    naso: 'Ciliegia, prugna, pepe nero, noce moscata e tabacco.',
    bocca: 'Tannino dolce e setoso.',
    scheda: '2021', primaAnnata: 2012, allevamento: 'Cordone speronato',
    punteggi: [[2022, [['Falstaff', 95]]], [2019, [['Falstaff', 93]]], [2017, [['Doctor Wine', 95], ['James Suckling', 93]]], [2016, [['James Suckling', 92], ['Robert Parker', 91], ['Luca Gardini', 91]]], [2015, [['Robert Parker', 90]]], [2013, [['Decanter', 92], ['Robert Parker', 87]]]],
  },
  {
    slug: 'imeneo', nome: 'Imeneo', denominazione: 'Bolgheri Rosso DOC', tipo: 'Rosso',
    colore: '#8e2a35',
    frase: 'Merlot e Cabernet Sauvignon, vellutato e profondo.',
    uve: [['Merlot', 60], ['Cabernet Sauvignon', 40]],
    vinificazione: 'Fermentazione e macerazione in cemento a 26–28 °C; malolattica spontanea.',
    affinamento: 'Almeno 10 mesi in barrique francesi di secondo e terzo passaggio, poi in bottiglia.',
    cifre: [['10', 'mesi in barrique'], ['18°', 'in tavola']],
    occhio: 'Rosso rubino scuro e fitto.',
    naso: 'Mora, ribes rosso, note balsamiche, cardamomo e liquirizia.',
    bocca: 'Vellutato, con tannini elegantemente levigati.',
    servizio: '18 °C', abbinamento: 'Preparazioni complesse a base di carne e cacciagione.',
    scheda: '2023', primaAnnata: 2011, allevamento: 'Cordone speronato',
    punteggi: [[2023, [['James Suckling', 94], ['Falstaff', 92]]], [2020, [['Falstaff', 92]]], [2018, [['James Suckling', 94]]], [2017, [['James Suckling', 93], ['Robert Parker', 88]]], [2016, [['Robert Parker', 89]]], [2015, [['Decanter', 91], ['Ernesto Gentili', 89]]], [2014, [['Robert Parker', 86]]]],
  },
  {
    slug: 'ebesco', nome: 'Ebesco', denominazione: 'Toscana IGT Rosso', tipo: 'Rosso',
    colore: '#7a2748',
    frase: 'Il rosso di tutti i giorni, fresco e conviviale.',
    uve: [['Merlot', 65], ['Cabernet Franc', 35]],
    vinificazione: 'Fermentazione e macerazione in cemento per circa 20 giorni a 26–28 °C; malolattica spontanea.',
    affinamento: '6 mesi in vasche di cemento, poi 3 mesi in bottiglia.',
    cifre: [['6', 'mesi in cemento'], ['16°', 'in tavola']],
    occhio: 'Rubino con riflessi violacei.',
    naso: 'Fragolina di bosco, muschio, erba fresca e liquirizia.',
    bocca: 'Buon equilibrio tra freschezza e tannini.',
    servizio: '16 °C', abbinamento: 'A tutto pasto: zuppe toscane, primi e secondi, formaggi di media stagionatura e salumi.',
    scheda: '2024', primaAnnata: 2011, allevamento: 'Cordone speronato',
    punteggi: [],
  },
  {
    slug: 'teia', nome: 'Teia', denominazione: 'Bolgheri Vermentino DOC', tipo: 'Bianco · Biologico',
    colore: '#d3bd66', testoColore: '#80661c',
    frase: 'Il mare è vicino, e nel calice si sente.',
    uve: [['Vermentino', null], ['Viognier', null]],
    vinificazione: 'Pressatura soffice e fermentazione per 15–20 giorni in cemento a bassa temperatura.',
    affinamento: '6 mesi in vasche di cemento, poi 3 mesi in bottiglia.',
    cifre: [['6', 'mesi in cemento'], ['10°', 'in tavola']],
    occhio: 'Giallo paglierino luminoso.',
    naso: 'Camomilla, scorza d’agrumi, pesca gialla, rosmarino e macchia mediterranea.',
    bocca: 'Freschezza vivace e finale minerale.',
    servizio: '10–12 °C', abbinamento: 'Aperitivo, piatti di pesce, insalate e ricette vegetariane.',
    scheda: '2024', primaAnnata: 2011, allevamento: 'Guyot',
    punteggi: [[2017, [['Robert Parker', 87]]], [2015, [['Robert Parker', 86]]]],
  },
];

// Testi inglesi: dalle pagine inglesi dei vini, riscritti.
const EN = {
  villanoviana: {
    tipo: 'Red · single-variety Cabernet Franc', frase: 'Cabernet Franc on its own: hand-picked, berry by berry.',
    vinificazione: 'Hand-selected grapes, pre-fermentation maceration without pressing, fermentation on the skins at 25 °C.',
    affinamento: '18 months in French oak barrels, then 24 months in bottle.', cifre: [['18', 'months in oak'], ['24', 'months in bottle']],
    occhio: 'Bright ruby red.', naso: 'Cherry, raspberry, blackberry and blueberry, with sweet spices.', bocca: 'Soft and balanced, with fresh herbaceous notes.',
    allevamento: 'Spurred cordon', tiratura: 'No more than 1,800 numbered bottles',
  },
  ferrugo: {
    tipo: 'Red · single-variety Merlot', frase: 'Merlot on its own, in 400 numbered bottles.',
    vinificazione: 'Hand-picked berry by berry; pre-fermentation maceration without pressing and fermentation on the skins at 25 °C.',
    affinamento: '18 months in French oak barrels, then 24 months in bottle.', cifre: [['18', 'months in oak'], ['24', 'months in bottle']],
    occhio: 'Intense ruby red.', naso: 'Red fruits, spices and sweet tobacco.', bocca: 'Full-bodied and elegant, with a spicy, dark chocolate finish.',
    allevamento: 'Spurred cordon', tiratura: '400 numbered bottles',
  },
  'sant-uberto': {
    tipo: 'Red', frase: 'Named after our own corner of Bolgheri: three grapes, vinified separately.',
    vinificazione: 'Fermentation and maceration in concrete for about 25–30 days, never above 28–30 °C.',
    affinamento: 'At least 14 months in first and second-passage French barriques, then 12 months in bottle.', cifre: [['14', 'months in oak'], ['12', 'months in bottle']],
    occhio: 'Deep ruby red with purple hues.', naso: 'Cherry, plum, black pepper, nutmeg and tobacco.', bocca: 'Sweet, silky tannins.', allevamento: 'Spurred cordon',
  },
  imeneo: {
    tipo: 'Red', frase: 'Merlot and Cabernet Sauvignon, velvety and deep.',
    vinificazione: 'Fermentation and maceration in concrete at 26–28 °C; spontaneous malolactic fermentation.',
    affinamento: 'At least 10 months in second and third-passage French barriques, then in bottle.', cifre: [['10', 'months in oak'], ['18°', 'at the table']],
    occhio: 'Dark, intense ruby red.', naso: 'Blackberry, redcurrant, balsamic notes, cardamom and liquorice.', bocca: 'Velvety, with elegantly polished tannins.',
    abbinamento: 'Rich meat and game dishes.', allevamento: 'Spurred cordon',
  },
  ebesco: {
    tipo: 'Red', frase: 'The everyday red: fresh and made for company.',
    vinificazione: 'Fermentation and maceration in concrete for about 20 days at 26–28 °C; spontaneous malolactic fermentation.',
    affinamento: '6 months in concrete vats, then 3 months in bottle.', cifre: [['6', 'months in concrete'], ['16°', 'at the table']],
    occhio: 'Ruby red with violet highlights.', naso: 'Wild strawberry, moss, fresh grass and liquorice.', bocca: 'A good balance of freshness and tannin.',
    abbinamento: 'The whole meal: Tuscan soups, first and main courses, medium-aged cheeses and cured meats.', allevamento: 'Spurred cordon',
  },
  teia: {
    tipo: 'White · Organic', frase: 'The sea is close, and you can taste it in the glass.',
    vinificazione: 'Gentle pressing and 15–20 days of fermentation in concrete at low temperature.',
    affinamento: '6 months in concrete vats, then 3 months in bottle.', cifre: [['6', 'months in concrete'], ['10°', 'at the table']],
    occhio: 'Bright straw yellow.', naso: 'Chamomile, citrus peel, yellow peach, rosemary and Mediterranean scrub.', bocca: 'Lively freshness and a mineral finish.',
    abbinamento: 'Aperitif, fish dishes, salads and vegetarian recipes.', allevamento: 'Guyot',
  },
};

export const SLUG = BASE.map((v) => v.slug);

/** I vini nella lingua richiesta. */
export const vini = (l) => (l === 'it' ? BASE : BASE.map((v) => ({ ...v, ...EN[v.slug] })));

export const TERROIR = {
  it: [['Altitudine', '30–50 metri sul mare'], ['Esposizione', 'Sud-ovest'], ['Terreno', 'Argilla di medio impasto, con sabbia e limo']],
  en: [['Altitude', '30–50 metres above sea level'], ['Exposure', 'South-west'], ['Soil', 'Medium-textured clay, with sand and silt']],
};

/** Il voto piu' alto dell'annata piu' recente. */
export function miglior(v) {
  if (!v.punteggi.length) return null;
  const [annata, voti] = v.punteggi[0];
  const [chi, voto] = [...voti].sort((a, b) => b[1] - a[1])[0];
  return { annata, chi, voto };
}
