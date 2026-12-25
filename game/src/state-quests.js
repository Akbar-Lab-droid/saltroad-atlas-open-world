// Saltroad Atlas — game state, the six-quest chain, input and interaction.
/* ---------- game state ---------- */
const QUESTS = [
  { title: 'The Tide-keeper\'s Chart', text: 'Speak with Mira at Brinegate Port (E)', x: 660, y: 1470 },
  { title: 'Pearls of the Drained Sea', text: 'Gather 5 salt pearls from the exposed seabed', x: 1175, y: 1145 },
  { title: 'Grease for the Tidewheel', text: 'Deliver the pearls to Fenn at Tidewheel Mill (E)', x: 1540, y: 1080 },
  { title: 'Sail the Drowned Road', text: 'Board your skiff (E) and sail to Coral Bell Reef', x: 2020, y: 1330 },
  { title: 'Ring the Coral Bell', text: 'Ring the bell so the whole shoal hears (E)', x: 2020, y: 1330 },
  { title: 'The Festival of Low Water', text: 'Return to Jun at the Dune Observatory (E)', x: 2400, y: 650 },
];
const S = {
  t: 0, dayT: 0.10,            // dayT 0 = 06:00 sunrise, 0.25 = noon, 0.5 = sunset
  tideT: 0.04, tide: -1,       // tide cycle runs on its own clock: -1 low .. +1 high
  px: 700, py: 1500, vx: 0, vy: 0, face: 1, walkPhase: 0, moving: false,
  mode: 'foot',                // foot | cart | boat
  cart: { x: 760, y: 1545 }, boat: { x: 905, y: 1565, angle: -0.4 },
  health: 100, stamina: 100,
  pearls: 0, shells: 0, kites: 0, coins: 24,
  quest: 0, questDone: false, discovered: new Set(['port']),
  mapOpen: false, toast: '', toastT: 0, dialogue: null,
  camX: 700, camY: 1500, zoom: 1,
  waypoint: null, particles: [], fireworks: [],
  bellRung: false, won: false, winT: 0,
};
const keys = {};
let mouse = { x: 0, y: 0, down: false };
window.addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key.toLowerCase() === 'm') S.mapOpen = !S.mapOpen;
  if (e.key.toLowerCase() === 'e') interact();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(e.key.toLowerCase())) e.preventDefault();
});
window.addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
canvas.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
canvas.addEventListener('mousedown', e => {
  mouse.down = true;
  if (S.mapOpen) { // click on the atlas sets a waypoint
    const m = mapRect();
    S.waypoint = { x: (e.clientX - m.x) / m.w * WORLD.w, y: (e.clientY - m.y) / m.h * WORLD.h };
    toast('Waypoint pinned on your atlas.');
  } else {
    const w = screenToWorld(e.clientX, e.clientY);
    S.waypoint = w;
  }
});
window.addEventListener('mouseup', () => { mouse.down = false; });
canvas.addEventListener('wheel', e => { S.zoom = clamp(S.zoom - Math.sign(e.deltaY) * 0.08, 0.55, 1.6); }, { passive: true });

function screenToWorld(sx, sy) {
  return { x: S.camX + (sx - VW / 2) / S.zoom, y: S.camY + (sy - VH / 2) / S.zoom };
}
function toast(msg) { S.toast = msg; S.toastT = 4.2; }
function questTarget() { return S.questDone ? null : QUESTS[S.quest]; }

function interact() {
  if (S.won) return;
  // quest interactions first
  const q = questTarget();
  if (q && dist(S.px, S.py, q.x, q.y) < 120) {
    if (S.quest === 0) { advance('Mira unrolls a chart of roads that exist only at low tide. "Five salt pearls, chart-maker."'); return; }
    if (S.quest === 2) { S.pearls -= 5; advance('Fenn grinds the pearls into axle grease. "Now sail — the bell waits under the high water."'); return; }
    if (S.quest === 4) { S.bellRung = true; ringBell(); advance('The Coral Bell tolls across the shoals. Gulls rise in a white spiral!'); return; }
    if (S.quest === 5) { S.questDone = true; S.won = true; S.winT = 0; toast(''); return; }
  }
  // vehicles
  if (S.mode === 'foot') {
    if (dist(S.px, S.py, S.cart.x, S.cart.y) < 80) { S.mode = 'cart'; toast('You climb onto the salt cart. Faster on land and roads!'); return; }
    if (dist(S.px, S.py, S.boat.x, S.boat.y) < 95) { S.mode = 'boat'; S.px = S.boat.x; S.py = S.boat.y; toast('You cast off in the skiff. Deep water is yours now.'); return; }
  } else if (S.mode === 'cart') {
    S.mode = 'foot'; S.cart.x = S.px + 34; S.cart.y = S.py + 16; toast('You hop off the cart.'); return;
  } else if (S.mode === 'boat') {
    // find a landing spot on foot
    for (let r = 40; r < 260; r += 20) for (let a = 0; a < 6.29; a += 0.5) {
      const x = S.px + Math.cos(a) * r, y = S.py + Math.sin(a) * r;
      if (isLand(x, y) || (isSeabed(x, y) && S.tide < 0.25)) {
        S.boat.x = S.px; S.boat.y = S.py; S.px = x; S.py = y; S.mode = 'foot';
        toast('You beach the skiff and step ashore.'); return;
      }
    }
    toast('No shore close enough to land. Sail nearer to land.');
    return;
  }
  // NPC chat
  for (const n of npcs) if (dist(S.px, S.py, n.x, n.y) < 85) {
    S.dialogue = { name: n.name, line: n.line, t: 5 }; return;
  }
}
function advance(line) {
  S.quest++;
  S.dialogue = { name: 'Quest complete', line, t: 6 };
  burst(S.px, S.py - 30, '#ffd166', 26);
  if (S.quest === 3) toast('Board your skiff at the Brinegate dock — or wherever you left her (E).');
}
function ringBell() {
  for (let i = 0; i < 70; i++) S.particles.push({
    x: 2020, y: 1280, vx: rr(-130, 130), vy: rr(-190, -40), life: rr(0.8, 1.8), max: 1.8,
    color: pick(['#ffd166', '#ff8fa3', '#7fe0d4', '#ffffff']), size: rr(2, 5), grav: 160,
  });
}
function burst(x, y, color, n) {
  for (let i = 0; i < n; i++) S.particles.push({
    x, y, vx: rr(-90, 90), vy: rr(-140, -20), life: rr(0.5, 1.2), max: 1.2,
    color, size: rr(2, 4.5), grav: 220,
  });
}
