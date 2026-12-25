// Saltroad Atlas — the main render pass: sea, route, world, labels, sky.
/* ---------- main render ---------- */
function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0f5578'; ctx.fillRect(0, 0, VW, VH);
  ctx.translate(VW / 2, VH / 2);
  ctx.scale(S.zoom, S.zoom);
  ctx.translate(-S.camX, -S.camY);
  const view = { x: S.camX - VW / 2 / S.zoom - 160, y: S.camY - VH / 2 / S.zoom - 160, w: VW / S.zoom + 320, h: VH / S.zoom + 320 };
  const inView = (x, y, m) => x > view.x - (m || 0) && x < view.x + view.w + (m || 0) && y > view.y - (m || 0) && y < view.y + view.h + (m || 0);

  ctx.drawImage(terrain, 0, 0);

  // the returning sea: seabed basins flood as the tide rises
  const flood = clamp((S.tide + 0.35) / 1.1, 0, 1);
  if (flood > 0.02) {
    for (const s of SEABEDS) {
      if (!inView(s.x, s.y, s.rx)) continue;
      const fg = ctx.createRadialGradient(s.x, s.y, s.rx * 0.2, s.x, s.y, s.rx * (0.6 + flood * 0.45));
      fg.addColorStop(0, 'rgba(38,140,175,' + (flood * 0.6) + ')');
      fg.addColorStop(0.8, 'rgba(38,140,175,' + (flood * 0.42) + ')');
      fg.addColorStop(1, 'rgba(38,140,175,0)');
      ctx.fillStyle = fg;
      ctx.save(); ctx.translate(s.x, s.y); ctx.scale(1, s.ry / s.rx); ctx.translate(-s.x, -s.y);
      ctx.beginPath(); ctx.arc(s.x, s.y, s.rx * (0.6 + flood * 0.45), 0, 7); ctx.fill();
      ctx.restore();
    }
    // roads drown last, glinting under the water
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(52,155,190,' + (flood * 0.55) + ')'; ctx.lineWidth = 54;
    for (const road of ROADS) {
      ctx.beginPath(); road.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    }
  }
  // animated wave sparkle on open water
  ctx.strokeStyle = 'rgba(255,255,255,0.20)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const wx = view.x + ((i * 373 + Math.floor(S.t * 14)) % Math.max(1, Math.floor(view.w)));
    const wy = view.y + ((i * 619) % Math.max(1, Math.floor(view.h)));
    if (isLand(wx, wy)) continue;
    const wob = Math.sin(S.t * 2 + i) * 5;
    ctx.beginPath(); ctx.arc(wx + wob, wy, 13, 3.5, 5.7); ctx.stroke();
  }
  // foam lapping island rims
  ctx.strokeStyle = 'rgba(255,255,255,' + (0.35 + Math.sin(S.t * 1.8) * 0.18) + ')';
  ctx.lineWidth = 5;
  for (const isl of ISLANDS) {
    if (!inView(isl.x, isl.y, isl.rx)) continue;
    ctx.beginPath(); ctx.ellipse(isl.x, isl.y + 6, isl.rx + 16 + Math.sin(S.t * 1.8 + isl.x) * 5, isl.ry + 13, 0, 0, 7); ctx.stroke();
  }

  // quest route: animated dashed gold line + chevrons to the objective
  const target = questTarget();
  const routeTo = target || S.waypoint;
  if (routeTo && !S.won) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(120,72,10,0.55)'; ctx.lineWidth = 9;
    ctx.setLineDash([1, 22]); ctx.lineDashOffset = -S.t * 46;
    ctx.beginPath(); ctx.moveTo(S.px, S.py - 6); ctx.lineTo(routeTo.x, routeTo.y - 6); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,209,102,0.98)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(S.px, S.py - 6); ctx.lineTo(routeTo.x, routeTo.y - 6); ctx.stroke();
    ctx.setLineDash([]);
    const ang = Math.atan2(routeTo.y - S.py, routeTo.x - S.px);
    const dTotal = dist(S.px, S.py, routeTo.x, routeTo.y);
    ctx.fillStyle = '#ffd166';
    for (let d = 90; d < Math.min(dTotal - 40, 900); d += 120) {
      const cx = S.px + Math.cos(ang) * d, cy = S.py - 6 + Math.sin(ang) * d;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.beginPath(); ctx.moveTo(17, 0); ctx.lineTo(-10, -13); ctx.lineTo(-2, 0); ctx.lineTo(-10, 13); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // beacon pillar + bouncing star at the objective
    const bg = ctx.createLinearGradient(0, routeTo.y - 260, 0, routeTo.y);
    bg.addColorStop(0, 'rgba(255,209,102,0)'); bg.addColorStop(1, 'rgba(255,209,102,0.4)');
    ctx.fillStyle = bg; ctx.fillRect(routeTo.x - 17, routeTo.y - 260, 34, 260);
    ctx.strokeStyle = 'rgba(255,209,102,0.9)'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.ellipse(routeTo.x, routeTo.y, 44 + Math.sin(S.t * 3.4) * 7, 17 + Math.sin(S.t * 3.4) * 3, 0, 0, 7); ctx.stroke();
    drawStar(routeTo.x, routeTo.y - 96 + Math.sin(S.t * 3) * 9, 23, '#ffd166');
    ctx.restore();
  }
  if (S.waypoint && target) { // player's own pin
    ctx.fillStyle = '#ef476f';
    ctx.beginPath(); ctx.arc(S.waypoint.x, S.waypoint.y - 26, 11, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(S.waypoint.x - 8, S.waypoint.y - 20); ctx.lineTo(S.waypoint.x + 8, S.waypoint.y - 20); ctx.lineTo(S.waypoint.x, S.waypoint.y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(S.waypoint.x, S.waypoint.y - 26, 4.6, 0, 7); ctx.fill();
  }

  // y-sorted world: decor, landmarks, collectibles, creatures, people, vehicles
  const drawables = [];
  for (const d of decor) if (inView(d.x, d.y, 90)) drawables.push({ y: d.y, fn: () => drawDecor(d) });
  for (const l of LANDMARKS) if (inView(l.x, l.y, 340)) drawables.push({ y: l.y + 14, fn: () => drawLandmark(l) });
  for (const c of collectibles) if (!c.taken && inView(c.x, c.y, 60)) drawables.push({ y: c.y, fn: () => drawCollectible(c) });
  for (const c of crabs) if (inView(c.x, c.y, 60)) drawables.push({ y: c.y, fn: () => drawCrab(c) });
  for (const n of npcs) if (inView(n.x, n.y, 90)) drawables.push({ y: n.y, fn: () => {
    drawPerson(n.x, n.y, n.coat, n.dir, n.phase, { hat: n.name.includes('Mira') ? 'hood' : n.name.includes('Pell') ? 'straw' : null, still: dist(n.x, n.y, n.tx, n.ty) <= 8 });
  }});
  if (S.mode !== 'cart') drawables.push({ y: S.cart.y, fn: () => drawCart(S.cart.x, S.cart.y, 1, false) });
  if (S.mode !== 'boat') drawables.push({ y: S.boat.y, fn: () => drawSkiff(S.boat.x, S.boat.y, S.boat.angle, '#c9403d', true) });
  drawables.push({ y: S.py + 2, fn: drawPlayer });
  drawables.sort((a, b) => a.y - b.y);
  for (const d of drawables) d.fn();

  // landmark name labels (always legible, above the art)
  for (const l of LANDMARKS) {
    if (l.x < view.x + 40 || l.x > view.x + view.w - 40 || l.y < view.y + 120 || l.y > view.y + view.h - 170) continue;
    const discovered = S.discovered.has(l.id);
    pill(l.x, l.y - (l.kind === 'tree' ? 286 : l.kind === 'lighthouse' ? 252 : 196),
      (discovered ? '◆ ' : '? ') + l.name, { size: 17, bold: true, bg: discovered ? 'rgba(16,42,54,0.85)' : 'rgba(70,60,50,0.8)' });
  }
  // NPC name tags when close-ish
  for (const n of npcs) {
    if (dist(S.px, S.py, n.x, n.y) < 430)
      pill(n.x, n.y - 96, n.name, { size: 14.5, bg: 'rgba(60,44,30,0.82)', border: 'rgba(255,240,210,0.7)' });
  }
  // objective name over the beacon, above trees and roofs
  if (routeTo && !S.won && inView(routeTo.x, routeTo.y, 60))
    pill(routeTo.x + 30, routeTo.y - 146, '★ ' + (target ? target.title : 'Your waypoint'),
      { size: 16, bold: true, bg: 'rgba(146,64,14,0.94)', border: '#ffd166' });
  // interact prompt
  const prompt = interactPrompt();
  if (prompt) pill(S.px, S.py - 118, prompt, { size: 16.5, bold: true, bg: 'rgba(146,64,14,0.92)', border: '#ffd166' });

  // gulls overhead
  for (const gl of gulls) {
    if (!inView(gl.x, gl.y, 60)) continue;
    const flap = Math.sin(gl.phase) * 9;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(gl.x - 17, gl.y + flap); ctx.quadraticCurveTo(gl.x - 6, gl.y - 5, gl.x, gl.y);
    ctx.quadraticCurveTo(gl.x + 6, gl.y - 5, gl.x + 17, gl.y + flap);
    ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(gl.x, gl.y + 1, 7, 3.6, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffb703'; ctx.beginPath(); ctx.moveTo(gl.x + 7, gl.y); ctx.lineTo(gl.x + 14, gl.y + 1.6); ctx.lineTo(gl.x + 7, gl.y + 3.4); ctx.closePath(); ctx.fill();
  }
  // particles + fireworks
  for (const p of S.particles) {
    ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  for (const f of S.fireworks) {
    const r = f.t * 190, alpha = clamp(1.4 - f.t, 0, 1);
    for (let i = 0; i < 34; i++) {
      const a = i / 34 * 6.28;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r + f.t * f.t * 60, 6.2, 0, 7);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // day / dusk / night wash
  const sun = Math.sin(S.dayT * Math.PI * 2); // 0 at 06:00 sunrise, 1 at noon, -1 at midnight
  if (sun < 0.25) {
    const night = clamp((0.25 - sun) / 1.1, 0, 0.40);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(18,24,64,' + night + ')'; ctx.fillRect(0, 0, VW, VH);
    if (sun < 0.05) { // stars + moon
      ctx.fillStyle = 'rgba(255,255,240,0.9)';
      for (let i = 0; i < 90; i++) {
        const sx = (i * 397) % VW, sy = (i * 251) % Math.floor(VH * 0.55);
        ctx.globalAlpha = 0.35 + ((i * 37) % 10) / 16;
        ctx.beginPath(); ctx.arc(sx, sy, 1.7, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#fdf6d8'; ctx.beginPath(); ctx.arc(VW - 130, 96, 27, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(18,24,64,0.55)'; ctx.beginPath(); ctx.arc(VW - 117, 88, 23, 0, 7); ctx.fill();
    }
  } else if (sun < 0.55) { // golden hour
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = 'rgba(255,150,70,' + ((0.55 - sun) * 0.34) + ')'; ctx.fillRect(0, 0, VW, VH);
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  drawHUD();
  if (S.mapOpen) drawAtlas();
  if (S.won) drawWin();
}

function drawPlayer() {
  if (S.mode === 'boat') {
    drawSkiff(S.px, S.py, S.boat.angle, '#c9403d', true, 1.38);
    drawPerson(S.px - Math.cos(S.boat.angle) * 14, S.py - 2, '#c9403d', S.face, 0, { still: true, hat: 'straw', scarf: '#ffd166', pack: true, scale: 0.94 });
  } else if (S.mode === 'cart') {
    drawCart(S.px, S.py, S.face, S.moving);
    drawPerson(S.px + 16 * S.face, S.py - 16, '#c9403d', S.face, S.walkPhase, { still: !S.moving, hat: 'straw', scarf: '#ffd166', pack: true, scale: 0.96 });
  } else {
    // wading ripples
    if (!isLand(S.px, S.py)) {
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2.6;
      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.ellipse(S.px, S.py + 2, 20 + ((S.t * 26 + i * 14) % 26), 8 + ((S.t * 26 + i * 14) % 26) * 0.36, 0, 0, 7);
        ctx.stroke();
      }
    }
    drawPerson(S.px, S.py, '#c9403d', S.face, S.walkPhase, { still: !S.moving, hat: 'straw', scarf: '#ffd166', pack: true });
  }
  // soft ring so the hero always reads
  ctx.strokeStyle = 'rgba(255,209,102,0.85)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(S.px, S.py + 6, 30, 11, 0, 0, 7); ctx.stroke();
}

function drawStar(x, y, r, color) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(S.t * 2) * 0.14);
  ctx.fillStyle = color; ctx.strokeStyle = '#a8741f'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * 6.28 - Math.PI / 2, rad = i % 2 ? r * 0.45 : r;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function interactPrompt() {
  if (S.won || S.mapOpen) return null;
  const q = questTarget();
  if (q && dist(S.px, S.py, q.x, q.y) < 120 && [0, 2, 4, 5].includes(S.quest))
    return 'E — ' + (S.quest === 4 ? 'Ring the Coral Bell' : S.quest === 5 ? 'Join the festival' : 'Talk');
  if (S.mode === 'foot') {
    if (dist(S.px, S.py, S.cart.x, S.cart.y) < 80) return 'E — Ride the salt cart';
    if (dist(S.px, S.py, S.boat.x, S.boat.y) < 95) return 'E — Board the skiff';
    for (const n of npcs) if (dist(S.px, S.py, n.x, n.y) < 85) return 'E — Talk to ' + n.name.split(' ')[0];
  } else if (S.mode === 'cart') return 'E — Hop off the cart';
  else return 'E — Land the skiff';
  return null;
}
