// Saltroad Atlas — the Veyra Shoals: islands, seabeds, salt roads, landmarks.
/* ---------- world geography ---------- */
const WORLD = { w: 3400, h: 2300 };
// type drives palette + dressing: village, mangrove, dune, pine, salt, coral, obsidian, meadow
const ISLANDS = [
  { x: 520,  y: 1500, rx: 430, ry: 300, type: 'village',  name: 'Brinegate Isle' },
  { x: 430,  y: 620,  rx: 330, ry: 250, type: 'pine',     name: 'Gullspire Rock' },
  { x: 1250, y: 1850, rx: 380, ry: 260, type: 'mangrove', name: 'Mother Mangrove' },
  { x: 1500, y: 1050, rx: 460, ry: 320, type: 'meadow',   name: 'Tidewheel Flats' },
  { x: 2150, y: 1650, rx: 420, ry: 300, type: 'salt',     name: 'Salt Cathedral' },
  { x: 2350, y: 620,  rx: 400, ry: 290, type: 'dune',     name: 'Dune Observatory' },
  { x: 2950, y: 1250, rx: 360, ry: 270, type: 'obsidian', name: 'Obsidian Steps' },
  { x: 1050, y: 420,  rx: 300, ry: 210, type: 'meadow',   name: 'Kite Market' },
  { x: 2900, y: 2050, rx: 300, ry: 200, type: 'mangrove', name: 'Vela Wreck' },
  { x: 1750, y: 380,  rx: 280, ry: 190, type: 'pine',     name: 'Pinewatch' },
];
// exposed seabed basins: walkable at low tide, drowned at high tide
const SEABEDS = [
  { x: 950, y: 1250, rx: 420, ry: 260 }, { x: 1850, y: 1400, rx: 460, ry: 280 },
  { x: 2550, y: 1050, rx: 420, ry: 260 }, { x: 800, y: 950, rx: 340, ry: 300 },
  { x: 1400, y: 700, rx: 380, ry: 240 }, { x: 2050, y: 1000, rx: 340, ry: 260 },
  { x: 2600, y: 1800, rx: 380, ry: 240 }, { x: 700, y: 1750, rx: 360, ry: 230 },
];
const LANDMARKS = [
  { id: 'port',   name: 'Brinegate Port',    x: 640,  y: 1420, kind: 'port' },
  { id: 'light',  name: 'Gullspire Lighthouse', x: 430, y: 560, kind: 'lighthouse' },
  { id: 'market', name: 'Kite Market',       x: 1050, y: 420,  kind: 'market' },
  { id: 'pine',   name: 'Pinewatch Tower',   x: 1750, y: 360,  kind: 'tower' },
  { id: 'mother', name: 'Mother Mangrove',   x: 1250, y: 1820, kind: 'tree' },
  { id: 'mill',   name: 'Tidewheel Mill',    x: 1500, y: 1000, kind: 'mill' },
  { id: 'bell',   name: 'Coral Bell Reef',   x: 2020, y: 1330, kind: 'bell' },
  { id: 'salt',   name: 'Salt Cathedral',    x: 2150, y: 1600, kind: 'cathedral' },
  { id: 'obs',    name: 'Dune Observatory',  x: 2350, y: 580,  kind: 'observatory' },
  { id: 'steps',  name: 'Obsidian Steps',    x: 2950, y: 1200, kind: 'steps' },
  { id: 'wreck',  name: 'Wreck of the Vela', x: 2900, y: 2020, kind: 'wreck' },
];
// salt roads: causeways of packed white salt linking the isles
const ROADS = [
  [[640,1420],[950,1280],[1250,1180],[1500,1050]],
  [[640,1420],[700,1050],[620,760],[450,620]],
  [[620,760],[850,560],[1050,450]],
  [[1050,450],[1400,400],[1750,380]],
  [[1500,1050],[1850,760],[2150,650],[2350,600]],
  [[1500,1050],[1800,1250],[2020,1330],[2150,1560]],
  [[2150,1600],[2550,1450],[2900,1280],[2950,1220]],
  [[640,1520],[950,1720],[1220,1840]],
  [[2150,1720],[2550,1900],[2880,2020]],
  [[2350,700],[2600,950],[2920,1180]],
];
function ellipseHit(list, x, y, pad) {
  for (const e of list) {
    const dx = (x - e.x) / (e.rx + (pad || 0)), dy = (y - e.y) / (e.ry + (pad || 0));
    if (dx * dx + dy * dy < 1) return e;
  }
  return null;
}
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy || 1;
  const t = clamp(((px - ax) * dx + (py - ay) * dy) / L, 0, 1);
  return dist(px, py, ax + dx * t, ay + dy * t);
}
function onRoad(x, y) {
  for (const road of ROADS)
    for (let i = 0; i < road.length - 1; i++)
      if (segDist(x, y, road[i][0], road[i][1], road[i+1][0], road[i+1][1]) < 42) return true;
  return false;
}
const isLand = (x, y) => !!ellipseHit(ISLANDS, x, y, -6);
const isSeabed = (x, y) => !!ellipseHit(SEABEDS, x, y, 0) || onRoad(x, y);
