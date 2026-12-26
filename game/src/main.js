// Saltroad Atlas — screenshot staging and the main loop.
/* ---------- screenshot staging (?shot=1..4) ---------- */
function stageShot(n) {
  seed = 424242; // keep any staging randomness deterministic
  if (n === 1) {
    // Hero shot: low-tide morning on the salt road outside Brinegate,
    // riding the cart past Mira, crabs, pearls and the harbour.
    S.dayT = 0.10; S.tideT = 0.02; S.px = 965; S.py = 1288; S.face = 1; S.mode = 'cart';
    S.cart.x = S.px; S.cart.y = S.py; S.boat.x = 880; S.boat.y = 1530; S.boat.angle = -0.35;
    S.quest = 1; S.pearls = 3; S.shells = 4; S.kites = 1; S.coins = 37;
    S.discovered = new Set(['port', 'light', 'market', 'mother']);
    S.camX = 955; S.camY = 1278; S.zoom = 0.78;
    npcs[0].x = 712; npcs[0].y = 1408; npcs[0].tx = 712; npcs[0].ty = 1408; npcs[0].wait = 999;
    npcs[1].x = 1115; npcs[1].y = 1205; npcs[1].tx = 1115; npcs[1].ty = 1205; npcs[1].wait = 999;
    npcs[7].x = 790; npcs[7].y = 1185; npcs[7].tx = 790; npcs[7].ty = 1185; npcs[7].wait = 999;
    collectibles[0].x = 1120; collectibles[0].y = 1150; collectibles[0].taken = false;
    collectibles[1].x = 820; collectibles[1].y = 1130; collectibles[1].taken = false;
    crabs[0].x = 1010; crabs[0].y = 1370; crabs[1].x = 1180; crabs[1].y = 1300;
    toast('Low tide! The salt road to Tidewheel Flats is open.');
  } else if (n === 2) {
    // The full atlas: every landmark, the gold route, quest summary.
    S.dayT = 0.16; S.tideT = 0.12; S.px = 1180; S.py = 1180; S.face = 1; S.mode = 'foot';
    S.quest = 3; S.pearls = 0; S.shells = 7; S.kites = 3; S.coins = 58;
    S.discovered = new Set(['port', 'light', 'market', 'mother', 'mill', 'pine']);
    S.waypoint = { x: 2150, y: 1600 };
    S.camX = S.px; S.camY = S.py; S.mapOpen = true;
  } else if (n === 3) {
    // High-tide golden hour: sailing the drowned road to the Coral Bell,
    // mangrove isle and salt cathedral in frame, gulls overhead.
    S.dayT = 0.46; S.tideT = 0.5; S.px = 1695; S.py = 1212; S.face = 1; S.mode = 'boat';
    S.boat.x = S.px; S.boat.y = S.py; S.boat.angle = 0.22;
    S.quest = 3; S.shells = 9; S.kites = 4; S.coins = 71;
    S.discovered = new Set(['port', 'light', 'market', 'mother', 'mill', 'pine', 'bell']);
    S.camX = 1855; S.camY = 1248; S.zoom = 0.80;
    S.cart.x = 1448; S.cart.y = 1108;
    npcs[7].x = 1400; npcs[7].y = 1660; npcs[7].wait = 999;
    toast('High tide — the salt road sleeps under the sea. Sail on!');
  } else if (n === 4) {
    // Climax: festival dusk at the Dune Observatory — every tide-keeper
    // gathered, cart parked by the road, fireworks over the salt roads.
    S.dayT = 0.512; S.tideT = 0.06; S.px = 2350; S.py = 828; S.face = 1; S.mode = 'foot';
    S.quest = 6; S.questDone = true; S.won = true; S.winT = 3; S.bellRung = true;
    S.shells = 14; S.kites = 7; S.coins = 112;
    S.discovered = new Set(LANDMARKS.map(l => l.id));
    S.camX = 2350; S.camY = 768; S.zoom = 0.82;
    S.cart.x = 2180; S.cart.y = 855; S.boat.x = 2620; S.boat.y = 1010; S.boat.angle = 0.5;
    const crowd = [[2185, 800], [2525, 805], [2260, 892], [2450, 898], [2140, 905], [2575, 912], [2435, 778]];
    crowd.forEach((p, i) => { npcs[i].x = p[0]; npcs[i].y = p[1]; npcs[i].tx = p[0]; npcs[i].ty = p[1]; npcs[i].wait = 999; });
    for (let i = 0; i < 7; i++)
      S.fireworks.push({ x: 2350 + (i - 3) * 300, y: 520 + (i % 3) * 30, t: 0.12 + i * 0.05, color: ['#ffd166', '#ff8fa3', '#7fe0d4', '#c39bff'][i % 4] });
  }
  // freeze the clock in shot mode so staging stays exact
  S.shotMode = true;
}
const shotParam = new URLSearchParams(window.location.search).get('shot');
if (shotParam) stageShot(parseInt(shotParam, 10));

/* ---------- main loop ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (S.shotMode) {
    // keep the staged scene alive (waves, gulls, sparkle) without moving the clock
    const dayT = S.dayT, tideT = S.tideT;
    update(dt);
    S.dayT = dayT; S.tideT = tideT;
    S.tide = Math.sin(S.tideT * Math.PI * 2 - Math.PI / 2);
    if (S.won) S.winT = Math.max(S.winT, 3);
  } else {
    update(dt);
  }
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
