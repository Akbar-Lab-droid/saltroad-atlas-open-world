// Saltroad Atlas — canvas, viewport and the deterministic rng every system shares.
'use strict';
/* ============================================================
   SALTROAD ATLAS
   An open-world adventure in the Veyra Shoals, an archipelago
   where the sea drains twice a day. At low tide you walk and
   cart across the exposed seabed on white salt roads; at high
   tide the roads drown and only your skiff can cross. Chart
   eleven landmarks, help the tide-keepers, and ring the Coral
   Bell before the festival at the Dune Observatory.
   Everything is drawn with canvas paths. No assets, no network.
   ============================================================ */

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let VW = 1280, VH = 720;
function resize() {
  VW = window.innerWidth; VH = window.innerHeight;
  canvas.width = VW; canvas.height = VH;
}
window.addEventListener('resize', resize); resize();

/* ---------- deterministic rng so the world is the same every visit ---------- */
let seed = 987654321;
function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
function rr(a, b) { return a + rnd() * (b - a); }
function pick(arr) { return arr[Math.floor(rnd() * arr.length)]; }
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// a tiny seeded rng for draw-time dressing, so canopies and bunting
// land in the same place every frame instead of shimmering
function localRnd(n) {
  let v = (Math.floor(n * 100000) % 2147483646) + 1;
  return () => { v = (v * 48271) % 2147483647; return v / 2147483647; };
}
const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
const lerp = (a, b, t) => a + (b - a) * t;
