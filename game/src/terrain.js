// Saltroad Atlas — pre-rendered terrain painting and y-sorted dressing.
/* ---------- pre-rendered terrain ---------- */
const PALETTES = {
  village:  ['#7fae56', '#67954a'], pine: ['#4e7d4a', '#3c663c'], mangrove: ['#3f7a52', '#2f5f40'],
  meadow:   ['#8fbc5e', '#74a24e'], dune: ['#e3c07e', '#d3ab63'], salt: ['#f2ead8', '#e2d5ba'],
  obsidian: ['#5a5a68', '#464652'], coral: ['#7fc7b0', '#5fae97'],
};
const terrain = document.createElement('canvas');
terrain.width = WORLD.w; terrain.height = WORLD.h;
(function paintTerrain() {
  const g = terrain.getContext('2d');
  const sea = g.createLinearGradient(0, 0, WORLD.w, WORLD.h);
  sea.addColorStop(0, '#1d7d99'); sea.addColorStop(0.5, '#166b8c'); sea.addColorStop(1, '#0f5578');
  g.fillStyle = sea; g.fillRect(0, 0, WORLD.w, WORLD.h);
  // deep-water mottling + current streaks
  for (let i = 0; i < 900; i++) {
    g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,40,70,0.10)';
    g.beginPath(); g.ellipse(rr(0, WORLD.w), rr(0, WORLD.h), rr(30, 150), rr(8, 30), rr(0, 3), 0, 7); g.fill();
  }
  // seabed basins: pale rippled sand with pools
  for (const s of SEABEDS) {
    const grad = g.createRadialGradient(s.x, s.y, 40, s.x, s.y, s.rx);
    grad.addColorStop(0, '#e8d9ae'); grad.addColorStop(0.75, '#dcc491'); grad.addColorStop(1, 'rgba(190,170,120,0)');
    g.fillStyle = grad;
    g.beginPath(); g.ellipse(s.x, s.y, s.rx, s.ry, 0, 0, 7); g.fill();
    g.strokeStyle = 'rgba(160,130,80,0.35)'; g.lineWidth = 2;
    for (let i = 0; i < 34; i++) {
      const a = rr(0, 6.28), rad = rr(0.15, 0.92);
      const x = s.x + Math.cos(a) * s.rx * rad, y = s.y + Math.sin(a) * s.ry * rad;
      g.beginPath(); g.arc(x, y, rr(14, 42), rr(0, 3), rr(3.4, 5.6)); g.stroke();
    }
    for (let i = 0; i < 34; i++) { // starfish and shells left by the sea
      const a = rr(0, 6.28), rad = Math.sqrt(rnd()) * 0.92;
      const x = s.x + Math.cos(a) * s.rx * rad, y = s.y + Math.sin(a) * s.ry * rad;
      if (rnd() < 0.45) {
        g.fillStyle = pick(['#f4845f', '#ef8f6b', '#e9a13b']);
        g.save(); g.translate(x, y); g.rotate(rr(0, 6.28));
        g.beginPath();
        for (let k = 0; k < 10; k++) {
          const aa = k / 10 * 6.28, rad2 = k % 2 ? 4.5 : 11;
          const px = Math.cos(aa) * rad2, py = Math.sin(aa) * rad2;
          k ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.closePath(); g.fill(); g.restore();
      } else {
        g.fillStyle = pick(['rgba(255,255,255,0.85)', 'rgba(247,200,160,0.9)', 'rgba(224,168,196,0.85)']);
        g.beginPath(); g.ellipse(x, y, rr(4, 8), rr(3, 5.5), rr(0, 3), 0, 7); g.fill();
      }
    }
    for (let i = 0; i < 7; i++) { // tide pools
      const a = rr(0, 6.28), rad = rr(0.1, 0.8);
      g.fillStyle = 'rgba(64,160,180,0.55)';
      g.beginPath(); g.ellipse(s.x + Math.cos(a) * s.rx * rad, s.y + Math.sin(a) * s.ry * rad, rr(18, 46), rr(9, 20), rr(0, 3), 0, 7); g.fill();
    }
  }
  // coral gardens in the shallows
  for (let i = 0; i < 240; i++) {
    const x = rr(60, WORLD.w - 60), y = rr(60, WORLD.h - 60);
    if (isLand(x, y)) continue;
    g.fillStyle = pick(['rgba(255,130,140,0.5)', 'rgba(255,170,90,0.5)', 'rgba(190,120,220,0.45)', 'rgba(90,210,190,0.5)']);
    for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(x + rr(-16, 16), y + rr(-10, 10), rr(3, 8), 0, 7); g.fill(); }
  }
  // islands: foam rim, sand rim, shaded interior, texture
  for (const isl of ISLANDS) {
    const [c1, c2] = PALETTES[isl.type];
    g.fillStyle = 'rgba(240,250,248,0.75)';
    g.beginPath(); g.ellipse(isl.x, isl.y + 8, isl.rx + 22, isl.ry + 18, 0, 0, 7); g.fill();
    g.fillStyle = '#ecd9a4';
    g.beginPath(); g.ellipse(isl.x, isl.y, isl.rx + 8, isl.ry + 7, 0, 0, 7); g.fill();
    const grad = g.createRadialGradient(isl.x - isl.rx * 0.3, isl.y - isl.ry * 0.35, 60, isl.x, isl.y, isl.rx);
    grad.addColorStop(0, c1); grad.addColorStop(1, c2);
    g.fillStyle = grad;
    g.beginPath(); g.ellipse(isl.x, isl.y, isl.rx, isl.ry, 0, 0, 7); g.fill();
    for (let i = 0; i < 420; i++) {
      const a = rr(0, 6.28), rad = Math.sqrt(rnd()) * 0.96;
      const x = isl.x + Math.cos(a) * isl.rx * rad, y = isl.y + Math.sin(a) * isl.ry * rad;
      g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,240,0.07)' : 'rgba(0,40,20,0.09)';
      g.beginPath(); g.ellipse(x, y, rr(6, 26), rr(3, 10), rr(0, 3), 0, 7); g.fill();
    }
    if (isl.type === 'salt') { // salt pans: pale rectangles with brine sheen
      for (let i = 0; i < 34; i++) {
        const a = rr(0, 6.28), rad = Math.sqrt(rnd()) * 0.8;
        const x = isl.x + Math.cos(a) * isl.rx * rad, y = isl.y + Math.sin(a) * isl.ry * rad;
        g.fillStyle = pick(['rgba(255,255,255,0.75)', 'rgba(190,225,235,0.7)', 'rgba(250,230,200,0.8)']);
        g.fillRect(x - rr(16, 44), y - rr(8, 20), rr(34, 88), rr(16, 40));
        g.strokeStyle = 'rgba(170,150,110,0.5)'; g.strokeRect(x - 30, y - 14, 60, 28);
      }
    }
    if (isl.type === 'dune') {
      g.strokeStyle = 'rgba(180,140,80,0.45)'; g.lineWidth = 3;
      for (let i = 0; i < 22; i++) {
        const a = rr(0, 6.28), rad = Math.sqrt(rnd()) * 0.85;
        const x = isl.x + Math.cos(a) * isl.rx * rad, y = isl.y + Math.sin(a) * isl.ry * rad;
        g.beginPath(); g.arc(x, y, rr(30, 90), 3.4, 5.9); g.stroke();
      }
    }
    if (isl.type === 'obsidian') {
      for (let i = 0; i < 60; i++) {
        const a = rr(0, 6.28), rad = Math.sqrt(rnd()) * 0.92;
        const x = isl.x + Math.cos(a) * isl.rx * rad, y = isl.y + Math.sin(a) * isl.ry * rad;
        g.fillStyle = pick(['rgba(30,30,42,0.8)', 'rgba(120,120,140,0.7)', 'rgba(90,70,110,0.6)']);
        g.beginPath(); g.moveTo(x, y - rr(8, 26)); g.lineTo(x + rr(6, 16), y + 8); g.lineTo(x - rr(6, 16), y + 8); g.closePath(); g.fill();
      }
    }
  }
  // salt roads on top of everything: white causeway, edge posts, centre dashes
  for (const road of ROADS) {
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = '#c9b489'; g.lineWidth = 62;
    g.beginPath(); road.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
    g.strokeStyle = '#f4ecd6'; g.lineWidth = 50;
    g.beginPath(); road.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
    g.strokeStyle = 'rgba(190,160,105,0.8)'; g.lineWidth = 4; g.setLineDash([26, 30]);
    g.beginPath(); road.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
    g.setLineDash([]);
    // marker posts with pennants along the road
    for (let i = 0; i < road.length - 1; i++) {
      const [ax, ay] = road[i], [bx, by] = road[i + 1], L = dist(ax, ay, bx, by);
      for (let d = 90; d < L; d += 170) {
        const t = d / L, x = lerp(ax, bx, t), y = lerp(ay, by, t);
        const nx = -(by - ay) / L, ny = (bx - ax) / L;
        for (const s of [-1, 1]) {
          const px = x + nx * 34 * s, py = y + ny * 34 * s;
          g.strokeStyle = '#7a5a38'; g.lineWidth = 4;
          g.beginPath(); g.moveTo(px, py); g.lineTo(px, py - 26); g.stroke();
          g.fillStyle = s < 0 ? '#e4572e' : '#2a9d8f';
          g.beginPath(); g.moveTo(px, py - 26); g.lineTo(px + 18 * s, py - 20); g.lineTo(px, py - 14); g.closePath(); g.fill();
        }
      }
    }
  }
})();

/* ---------- dressing: trees, houses, rocks (y-sorted at draw time) ---------- */
const decor = [];
for (const isl of ISLANDS) {
  const n = Math.floor(isl.rx * isl.ry / 3600);
  for (let i = 0; i < n; i++) {
    const a = rr(0, 6.28), rad = 0.25 + Math.sqrt(rnd()) * 0.7;
    const x = isl.x + Math.cos(a) * isl.rx * rad, y = isl.y + Math.sin(a) * isl.ry * rad;
    if (onRoad(x, y) || LANDMARKS.some(l => dist(x, y, l.x, l.y) < 120)) continue;
    let kind = 'tree';
    if (isl.type === 'village') kind = rnd() < 0.42 ? 'house' : rnd() < 0.7 ? 'palm' : 'tree';
    else if (isl.type === 'mangrove') kind = rnd() < 0.75 ? 'mangrove' : 'palm';
    else if (isl.type === 'pine') kind = rnd() < 0.85 ? 'pine' : 'rock';
    else if (isl.type === 'dune') kind = rnd() < 0.4 ? 'cactus' : rnd() < 0.7 ? 'rock' : 'palm';
    else if (isl.type === 'salt') kind = rnd() < 0.5 ? 'saltpile' : 'rock';
    else if (isl.type === 'obsidian') kind = rnd() < 0.7 ? 'shard' : 'pine';
    else kind = rnd() < 0.55 ? 'tree' : rnd() < 0.8 ? 'palm' : 'flowers';
    decor.push({ x, y, kind, s: rr(0.8, 1.35), hue: rnd() });
  }
}
// harbour dressing around Brinegate + market stalls + festival bunting poles
for (let i = 0; i < 6; i++) decor.push({ x: 420 + i * 82 + rr(-6, 6), y: 1318 + (i % 2) * 26 + rr(-6, 6), kind: 'house', s: rr(0.9, 1.15), hue: rnd() });
for (let i = 0; i < 8; i++) decor.push({ x: 920 + (i % 4) * 86, y: 350 + Math.floor(i / 4) * 120, kind: 'stall', s: 1, hue: rnd() });
