// Saltroad Atlas — tide-keepers, crabs, gulls and collectibles.
/* ---------- people, creatures, collectibles ---------- */
const NPC_DEFS = [
  { name: 'Mira the Tide-keeper', x: 660, y: 1470, coat: '#c9403d', home: [640, 1460], line: 'The sea gives us roads twice a day, chart-maker. Mind the tide gauge!' },
  { name: 'Old Boro', x: 560, y: 1380, coat: '#38618c', home: [560, 1400], line: 'I carted salt across that seabed for forty years. Still smells of brine.' },
  { name: 'Pell the Kitewright', x: 1030, y: 470, coat: '#e9a13b', home: [1050, 450], line: 'A kite over the shoals can see three tides at once!' },
  { name: 'Sister Ansel', x: 2120, y: 1680, coat: '#f2ead8', home: [2150, 1660], line: 'The cathedral grows a finger-width every low tide.' },
  { name: 'Fenn the Miller', x: 1540, y: 1080, coat: '#5d8a4a', home: [1520, 1060], line: 'The tidewheel turns whether we watch or not. Bring me pearls for the axle!' },
  { name: 'Captain Vela (ghost)', x: 2860, y: 1960, coat: 'rgba(190,230,240,0.85)', home: [2880, 1980], line: 'My ship rests, but the atlas remembers her. Sail kindly.' },
  { name: 'Jun the Astronomer', x: 2400, y: 650, coat: '#5b4a8a', home: [2380, 640], line: 'Ring the Coral Bell and the festival stars align. Probably.' },
  { name: 'Tamsin', x: 1280, y: 1760, coat: '#2a9d8f', home: [1260, 1780], line: 'Mother Mangrove hums when the water leaves her roots.' },
];
const npcs = NPC_DEFS.map(d => ({ ...d, tx: d.x, ty: d.y, wait: rr(0, 3), phase: rr(0, 6), dir: 1 }));
const crabs = Array.from({ length: 26 }, () => {
  const s = pick(SEABEDS);
  return { x: s.x + rr(-s.rx, s.rx) * 0.8, y: s.y + rr(-s.ry, s.ry) * 0.8, phase: rr(0, 6), dir: rnd() < 0.5 ? -1 : 1 };
});
const gulls = Array.from({ length: 22 }, () => ({ x: rr(0, WORLD.w), y: rr(0, WORLD.h), vx: rr(-26, 26), vy: rr(-10, 10), phase: rr(0, 6) }));
const collectibles = [];
for (let i = 0; i < 14; i++) { const s = pick(SEABEDS); collectibles.push({ kind: 'pearl', x: s.x + rr(-0.75, 0.75) * s.rx, y: s.y + rr(-0.75, 0.75) * s.ry, taken: false, phase: rr(0, 6) }); }
for (let i = 0; i < 18; i++) { const isl = pick(ISLANDS); const a = rr(0, 6.28), rad = rr(0.55, 0.95); collectibles.push({ kind: 'shell', x: isl.x + Math.cos(a) * isl.rx * rad, y: isl.y + Math.sin(a) * isl.ry * rad, taken: false, phase: rr(0, 6) }); }
for (let i = 0; i < 8; i++) collectibles.push({ kind: 'kite', x: rr(300, WORLD.w - 300), y: rr(300, WORLD.h - 300), taken: false, phase: rr(0, 6) });
