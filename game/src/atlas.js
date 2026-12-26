// Saltroad Atlas — the parchment atlas map and the festival banner.
// atlas dressing: each isle keeps its character on the parchment —
// pine triangles, mangrove roots, dune arcs, salt sparkle, village roofs
function drawAtlasIslandTexture(isl, x, y, sx, sy) {
  const rng = localRnd(isl.x * 7 + isl.y);
  ctx.save();
  ctx.beginPath(); ctx.ellipse(x + isl.x * sx, y + isl.y * sy, isl.rx * sx * 0.94, isl.ry * sy * 0.94, 0, 0, 7); ctx.clip();
  for (let i = 0; i < 46; i++) {
    const a = rng() * 6.28, rad = Math.sqrt(rng()) * 0.88;
    const px = x + (isl.x + Math.cos(a) * isl.rx * rad) * sx;
    const py = y + (isl.y + Math.sin(a) * isl.ry * rad) * sy;
    if (isl.type === 'pine' || isl.type === 'mangrove' || isl.type === 'meadow') {
      ctx.fillStyle = isl.type === 'meadow' ? 'rgba(46,110,52,0.75)' : 'rgba(24,74,40,0.85)';
      ctx.beginPath(); ctx.moveTo(px, py - 7); ctx.lineTo(px - 5, py + 5); ctx.lineTo(px + 5, py + 5); ctx.closePath(); ctx.fill();
    } else if (isl.type === 'dune') {
      ctx.strokeStyle = 'rgba(150,106,44,0.8)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(px, py, 7, 3.4, 6.0); ctx.stroke();
    } else if (isl.type === 'salt') {
      ctx.fillStyle = 'rgba(255,255,255,0.95)';
      ctx.beginPath(); ctx.moveTo(px, py - 6); ctx.lineTo(px + 2, py); ctx.lineTo(px, py + 6); ctx.lineTo(px - 2, py); ctx.closePath(); ctx.fill();
    } else if (isl.type === 'village') {
      ctx.fillStyle = ['#c9403d', '#e9a13b', '#38618c'][i % 3];
      ctx.fillRect(px - 4, py - 3, 8, 6);
      ctx.fillStyle = '#fdf6e3'; ctx.fillRect(px - 4, py + 2, 8, 3);
    } else if (isl.type === 'obsidian') {
      ctx.fillStyle = 'rgba(30,30,42,0.85)';
      ctx.beginPath(); ctx.moveTo(px, py - 9); ctx.lineTo(px + 4, py + 5); ctx.lineTo(px - 4, py + 5); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}
function drawAtlasCompassRose(cx, cy) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(253,246,227,0.92)'; ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, long = i % 2 === 0;
    ctx.fillStyle = i === 0 ? '#c9403d' : '#4c3420';
    ctx.save(); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, long ? -26 : -16); ctx.lineTo(4.5, 0); ctx.lineTo(-4.5, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#c9403d'; ctx.font = '700 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('N', 0, -34);
  ctx.restore();
}
function drawMiniMap(x, y, w, h, big) {
  const sx = w / WORLD.w, sy = h / WORLD.h;
  ctx.save();
  roundRect(x, y, w, h, 10); ctx.clip();
  const sea = ctx.createLinearGradient(x, y, x + w, y + h);
  sea.addColorStop(0, '#1d7d99'); sea.addColorStop(1, '#0f5578');
  ctx.fillStyle = sea; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(232,217,174,0.5)';
  for (const s of SEABEDS) { ctx.beginPath(); ctx.ellipse(x + s.x * sx, y + s.y * sy, s.rx * sx, s.ry * sy, 0, 0, 7); ctx.fill(); }
  // salt roads
  ctx.strokeStyle = '#fdf6e3'; ctx.lineWidth = big ? 3.4 : 2.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const road of ROADS) {
    ctx.beginPath();
    road.forEach((p, i) => i ? ctx.lineTo(x + p[0] * sx, y + p[1] * sy) : ctx.moveTo(x + p[0] * sx, y + p[1] * sy));
    ctx.stroke();
  }
  // islands, with a second inner shore so they read as land, not blobs
  for (const isl of ISLANDS) {
    ctx.fillStyle = PALETTES[isl.type][0];
    ctx.strokeStyle = '#ecd9a4'; ctx.lineWidth = big ? 3 : 2;
    ctx.beginPath(); ctx.ellipse(x + isl.x * sx, y + isl.y * sy, isl.rx * sx, isl.ry * sy, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PALETTES[isl.type][1];
    ctx.beginPath(); ctx.ellipse(x + isl.x * sx, y + isl.y * sy, isl.rx * sx * 0.78, isl.ry * sy * 0.78, 0, 0, 7); ctx.fill();
    if (big) drawAtlasIslandTexture(isl, x, y, sx, sy);
  }
  if (big) drawAtlasCompassRose(x + w - 52, y + 52);
  // route to objective
  const target = questTarget();
  if (target && !S.won) {
    ctx.setLineDash([9, 7]); ctx.lineDashOffset = -S.t * 30; ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(110,58,6,0.9)'; ctx.lineWidth = big ? 8 : 5;
    ctx.beginPath();
    ctx.moveTo(x + S.px * sx, y + S.py * sy);
    ctx.lineTo(x + target.x * sx, y + target.y * sy);
    ctx.stroke();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = big ? 4.6 : 3;
    ctx.beginPath();
    ctx.moveTo(x + S.px * sx, y + S.py * sy);
    ctx.lineTo(x + target.x * sx, y + target.y * sy);
    ctx.stroke(); ctx.setLineDash([]);
    drawStar(x + target.x * sx, y + target.y * sy, big ? 17 : 11, '#ffd166');
  }
  if (S.waypoint) {
    ctx.fillStyle = '#ef476f';
    ctx.beginPath(); ctx.arc(x + S.waypoint.x * sx, y + S.waypoint.y * sy, big ? 7 : 5, 0, 7); ctx.fill();
  }
  // landmark dots — on the big atlas each one wears its own little glyph:
  // lighthouse stripes, a mill wheel, the coral bell, observatory dome…
  for (const l of LANDMARKS) {
    const lx = x + l.x * sx, ly = y + l.y * sy;
    if (big) drawAtlasGlyph(l.kind, lx, ly + 16, S.discovered.has(l.id));
    ctx.fillStyle = S.discovered.has(l.id) ? '#ffffff' : 'rgba(255,255,255,0.45)';
    ctx.strokeStyle = '#0d2634'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(lx, ly, big ? 5.5 : 3.6, 0, 7); ctx.fill(); ctx.stroke();
  }
  // player arrow
  ctx.save();
  ctx.translate(x + S.px * sx, y + S.py * sy);
  ctx.rotate(Math.atan2(S.face, 0) + (S.face < 0 ? Math.PI : 0));
  ctx.fillStyle = '#ef476f'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
  const r = big ? 13 : 9;
  ctx.beginPath(); ctx.moveTo(r, 0); ctx.lineTo(-r * 0.75, -r * 0.62); ctx.lineTo(-r * 0.4, 0); ctx.lineTo(-r * 0.75, r * 0.62); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,209,102,0.8)'; ctx.lineWidth = 1.6;
  roundRect(x, y, w, h, 10); ctx.stroke();
}

function drawAtlasGlyph(kind, x, y, charted) {
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = charted ? 1 : 0.78;
  ctx.lineWidth = 2; ctx.strokeStyle = '#4c3420'; ctx.lineCap = 'round';
  if (kind === 'lighthouse') {
    ctx.fillStyle = '#fdf6e3'; ctx.beginPath();
    ctx.moveTo(-6, 12); ctx.lineTo(-4, -12); ctx.lineTo(4, -12); ctx.lineTo(6, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c9403d'; ctx.fillRect(-5, -6, 10, 5); ctx.fillRect(-5.6, 3, 11.2, 5);
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(0, -15, 4, 0, 7); ctx.fill(); ctx.stroke();
  } else if (kind === 'mill') {
    ctx.fillStyle = '#fdf6e3'; ctx.fillRect(-7, -4, 14, 16); ctx.strokeRect(-7, -4, 14, 16);
    ctx.fillStyle = '#c9403d'; ctx.beginPath(); ctx.moveTo(-9, -4); ctx.lineTo(0, -13); ctx.lineTo(9, -4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 2.6;
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + 0.6;
      ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(Math.cos(a) * 13, 4 + Math.sin(a) * 13); ctx.stroke();
    }
  } else if (kind === 'bell') {
    ctx.fillStyle = '#e9a13b'; ctx.beginPath();
    ctx.moveTo(-9, 9); ctx.quadraticCurveTo(-9, -8, 0, -11); ctx.quadraticCurveTo(9, -8, 9, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(-11, 9, 22, 4); ctx.beginPath(); ctx.arc(0, 16, 3.4, 0, 7); ctx.fill();
  } else if (kind === 'observatory') {
    ctx.fillStyle = '#fdf6e3'; ctx.fillRect(-11, 2, 22, 11); ctx.strokeRect(-11, 2, 22, 11);
    ctx.fillStyle = '#38618c'; ctx.beginPath(); ctx.arc(0, 2, 11, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(2, -4); ctx.lineTo(14, -14); ctx.stroke();
  } else if (kind === 'cathedral') {
    ctx.fillStyle = '#ffffff';
    for (const dx of [-9, 0, 9]) {
      const h = dx === 0 ? 26 : 18;
      ctx.beginPath(); ctx.moveTo(dx - 4.5, 13); ctx.lineTo(dx, 13 - h); ctx.lineTo(dx + 4.5, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (kind === 'tree') {
    ctx.strokeStyle = '#5d4226'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(0, 13); ctx.lineTo(0, -2); ctx.stroke();
    ctx.fillStyle = '#2f5f40';
    for (const [dx, dy, r] of [[0, -10, 11], [-9, -3, 8], [9, -3, 8]]) {
      ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.fill();
    }
  } else if (kind === 'market') {
    ctx.fillStyle = '#ef476f'; ctx.beginPath();
    ctx.moveTo(0, -14); ctx.lineTo(11, -3); ctx.lineTo(0, 8); ctx.lineTo(-11, -3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#4c3420'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.quadraticCurveTo(5, 13, 0, 17); ctx.stroke();
  } else if (kind === 'tower') {
    ctx.fillStyle = '#8a6a42'; ctx.fillRect(-6, -12, 12, 25); ctx.strokeRect(-6, -12, 12, 25);
    ctx.fillStyle = '#38618c'; ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(0, -20); ctx.lineTo(9, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.fillRect(-2.5, -8, 5, 6);
  } else if (kind === 'port') {
    ctx.strokeStyle = '#38618c'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, 11); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 4, 9, 0.25, Math.PI - 0.25); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -15, 3.6, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-7, -8); ctx.lineTo(7, -8); ctx.stroke();
  } else if (kind === 'steps') {
    ctx.fillStyle = '#9a92b8';
    for (let i = 0; i < 3; i++) ctx.fillRect(-13 + i * 5, 6 - i * 8, 26 - i * 10, 7);
    ctx.fillStyle = '#c39bff'; ctx.beginPath(); ctx.arc(0, -15, 3.6, 0, 7); ctx.fill();
  } else if (kind === 'wreck') {
    ctx.fillStyle = '#7a5a38'; ctx.beginPath();
    ctx.moveTo(-14, 4); ctx.lineTo(14, 4); ctx.lineTo(8, 13); ctx.lineTo(-8, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#5d4226'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-2, 4); ctx.lineTo(-2, -16); ctx.stroke();
    ctx.fillStyle = 'rgba(253,246,227,0.95)'; ctx.beginPath();
    ctx.moveTo(-2, -16); ctx.lineTo(10, -6); ctx.lineTo(-2, -5); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
function mapRect() {
  const h = Math.min(VH - 196, (VW - 140) * WORLD.h / WORLD.w);
  const w = h * WORLD.w / WORLD.h;
  return { x: VW / 2 - w / 2, y: VH / 2 - h / 2 + 22, w, h };
}
function drawAtlas() {
  ctx.fillStyle = 'rgba(8,26,38,0.86)'; ctx.fillRect(0, 0, VW, VH);
  const m = mapRect();
  // parchment frame
  ctx.fillStyle = '#f3e5c8';
  roundRect(m.x - 26, m.y - 64, m.w + 52, m.h + 136, 18); ctx.fill();
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 3;
  roundRect(m.x - 26, m.y - 64, m.w + 52, m.h + 136, 18); ctx.stroke();
  ctx.strokeStyle = 'rgba(138,106,66,0.5)'; ctx.lineWidth = 1.4;
  roundRect(m.x - 16, m.y - 54, m.w + 32, m.h + 116, 14); ctx.stroke();
  ctx.fillStyle = '#4c3420'; ctx.textAlign = 'center';
  ctx.font = '700 30px Georgia, serif';
  ctx.fillText('✦  ATLAS OF THE VEYRA SHOALS  ✦', VW / 2, m.y - 24);
  drawMiniMap(m.x, m.y, m.w, m.h, true);
  // landmark names on the atlas
  const sx = m.w / WORLD.w, sy = m.h / WORLD.h;
  ctx.font = '700 15.5px Georgia, serif';
  for (const l of LANDMARKS) {
    const lx = m.x + l.x * sx, ly = m.y + l.y * sy;
    const label = (S.discovered.has(l.id) ? '◆ ' : '? ') + l.name;
    const tw = ctx.measureText(label).width + 16;
    ctx.fillStyle = 'rgba(253,246,227,0.92)';
    roundRect(lx - tw / 2, ly - 34, tw, 24, 12); ctx.fill();
    ctx.strokeStyle = 'rgba(138,106,66,0.8)'; ctx.lineWidth = 1.2;
    roundRect(lx - tw / 2, ly - 34, tw, 24, 12); ctx.stroke();
    ctx.fillStyle = '#4c3420'; ctx.textBaseline = 'middle';
    ctx.fillText(label, lx, ly - 21);
    ctx.textBaseline = 'alphabetic';
  }
  // legend + quest summary under the map
  ctx.textAlign = 'left'; ctx.fillStyle = '#4c3420';
  ctx.font = '700 15px Verdana, sans-serif';
  const ly = m.y + m.h + 30;
  ctx.fillText('— salt road (low tide)   ★ quest   ◆ charted   ● waypoint   ➤ you', m.x, ly);
  ctx.textAlign = 'right'; ctx.font = '700 13.5px Verdana, sans-serif';
  ctx.fillText('M — close · click — pin waypoint', m.x + m.w, ly);
  ctx.textAlign = 'left';
  ctx.font = 'italic 15.5px Georgia, serif';
  const q = questTarget();
  ctx.fillText(q ? 'Current quest: ' + q.title + ' — ' + q.text : 'The atlas is complete. The shoals are yours.',
    m.x, ly + 24);

}

// festival banner: a ribbon across the top, never a wall over the world —
// the crowd, lanterns and fireworks behind it are the reward screen
function drawWin() {
  const a = clamp(S.winT / 1.2, 0, 1);
  const w = Math.min(648, VW - 60), h = 104, x = VW / 2 - w / 2, y = 66;
  ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(253,246,227,0.96)'; roundRect(x, y, w, h, 20); ctx.fill();
  ctx.strokeStyle = '#c98f3d'; ctx.lineWidth = 3.4; roundRect(x, y, w, h, 20); ctx.stroke();
  ctx.strokeStyle = 'rgba(201,143,61,0.5)'; ctx.lineWidth = 1.4; roundRect(x + 9, y + 9, w - 18, h - 18, 15); ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillStyle = '#8a5a16';
  ctx.font = '700 14px Verdana, sans-serif';
  ctx.fillText('✦  THE FESTIVAL OF LOW WATER  ✦', VW / 2, y + 27);
  ctx.fillStyle = '#4c3420'; ctx.font = '700 32px Georgia, serif';
  ctx.fillText('The Atlas Is Complete!', VW / 2, y + 60);
  ctx.font = '700 15px Verdana, sans-serif'; ctx.fillStyle = '#6e5232';
  ctx.fillText('◆ ' + S.discovered.size + '/' + LANDMARKS.length + ' landmarks   🐚 ' + S.shells +
    ' shells   🪁 ' + S.kites + ' kites   🪙 ' + S.coins + ' coins', VW / 2, y + 86);
  for (let i = 0; i < 3; i++) drawStar(x + 36 + i * 34, y + 52, 13, '#ffd166');
  for (let i = 0; i < 3; i++) drawStar(x + w - 36 - i * 34, y + 52, 13, '#ffd166');
  ctx.globalAlpha = 1;
}
