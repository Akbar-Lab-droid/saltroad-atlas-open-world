// Saltroad Atlas — slim HUD: vitals, minimap frame, compass, quest tracker.
/* ---------- HUD ---------- */
function panel(x, y, w, h, alpha) {
  ctx.fillStyle = 'rgba(13,38,52,' + (alpha || 0.86) + ')';
  ctx.strokeStyle = 'rgba(255,209,102,0.75)'; ctx.lineWidth = 1.6;
  roundRect(x, y, w, h, 14); ctx.fill(); ctx.stroke();
}
function bar(x, y, w, frac, color, label) {
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  roundRect(x, y, w, 15, 7); ctx.fill();
  ctx.fillStyle = color;
  if (frac > 0.01) { roundRect(x, y, Math.max(15, w * clamp(frac, 0, 1)), 15, 7); ctx.fill(); }
  ctx.fillStyle = '#fdf6e3'; ctx.font = '700 11.5px Verdana, sans-serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 9, y + 8);
}
function tideLabel() {
  if (S.tide < -0.55) return 'LOW TIDE · roads open';
  if (S.tide < 0.1) return 'Tide turning… flooding';
  if (S.tide < 0.65) return 'HIGH TIDE · sail!';
  return 'FULL TIDE · skiffs only';
}
function clockLabel() {
  const hours = (S.dayT * 24 + 6) % 24;
  const hh = Math.floor(hours), mm = Math.floor((hours - hh) * 60);
  return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
}
function drawHUD() {
  // slim title + vitals + satchel (top-left): the world, not the HUD,
  // is the picture — panels stay small so routes and landmarks read
  panel(16, 14, 308, 126, 0.82);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#ffd166'; ctx.font = '700 24px Georgia, serif';
  ctx.fillText('SALTROAD ATLAS', 32, 44);
  ctx.fillStyle = 'rgba(253,246,227,0.85)'; ctx.font = 'italic 13.5px Georgia, serif';
  ctx.fillText('the Veyra Shoals · open-world charting expedition', 32, 63);
  bar(32, 71, 132, S.health / 100, '#ef6f6c', '♥ ' + Math.round(S.health));
  bar(172, 71, 132, S.stamina / 100, '#7fd069', '⚡ ' + Math.round(S.stamina));
  ctx.font = '700 15.5px Verdana, sans-serif'; ctx.fillStyle = '#fdf6e3';
  ctx.fillText('◯ ' + S.pearls + ' pearls  🐚 ' + S.shells + '  🪁 ' + S.kites + '  🪙 ' + S.coins, 32, 108);
  ctx.fillStyle = 'rgba(253,246,227,0.85)'; ctx.font = '12.5px Verdana, sans-serif';
  ctx.fillText('◆ ' + S.discovered.size + '/' + LANDMARKS.length + ' landmarks · ' +
    (S.mode === 'foot' ? 'on foot' : S.mode === 'cart' ? 'by salt cart' : 'skiff under sail'), 32, 128);

  // minimap + tide gauge (top-right)
  const mm = { x: VW - 276, y: 14, w: 260, h: 176 };
  panel(mm.x - 8, mm.y - 8, mm.w + 16, mm.h + 78);
  drawMiniMap(mm.x, mm.y, mm.w, mm.h, false);
  ctx.fillStyle = 'rgba(13,38,52,0.85)'; roundRect(mm.x + 8, mm.y + 8, 184, 22, 11); ctx.fill();
  ctx.fillStyle = '#ffd166'; ctx.font = '700 11.5px Verdana, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('◆ VEYRA SHOALS · M = atlas', mm.x + 16, mm.y + 23);
  ctx.fillStyle = '#ffd166'; ctx.font = '700 15px Verdana, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('🕐 ' + clockLabel() + '   ' + tideLabel(), mm.x, mm.y + mm.h + 26);
  // tide gauge
  const gx = mm.x, gy = mm.y + mm.h + 38, gw = mm.w;
  const grad = ctx.createLinearGradient(gx, 0, gx + gw, 0);
  grad.addColorStop(0, '#e8d9ae'); grad.addColorStop(0.5, '#7fc7d9'); grad.addColorStop(1, '#166b8c');
  ctx.fillStyle = grad; roundRect(gx, gy, gw, 13, 6); ctx.fill();
  const tx = gx + (S.tide + 1) / 2 * gw;
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#0d2634'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(tx, gy - 5); ctx.lineTo(tx - 7, gy - 15); ctx.lineTo(tx + 7, gy - 15); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(253,246,227,0.85)'; ctx.font = '11.5px Verdana, sans-serif';
  ctx.fillText('LOW', gx, gy + 26);
  ctx.textAlign = 'right'; ctx.fillText('HIGH', gx + gw, gy + 26); ctx.textAlign = 'left';

  // compass ribbon (top-centre)
  const cw = 340, cx = VW / 2 - cw / 2;
  panel(cx, 14, cw, 40, 0.72);
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  ctx.font = '700 16px Georgia, serif'; ctx.textAlign = 'center';
  dirs.forEach((d, i) => {
    ctx.fillStyle = d === 'N' ? '#ef6f6c' : '#fdf6e3';
    ctx.fillText(d, cx + 30 + i * (cw - 60) / 7, 41);
  });
  const target = questTarget();
  if (target) {
    const ang = Math.atan2(target.x - S.px, -(target.y - S.py)); // 0 = north
    const frac = ((ang / (Math.PI * 2)) % 1 + 1) % 1;
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.moveTo(cx + 30 + frac * (cw - 60), 46);
    ctx.lineTo(cx + 22 + frac * (cw - 60), 57);
    ctx.lineTo(cx + 38 + frac * (cw - 60), 57);
    ctx.closePath(); ctx.fill();
  }

  // quest tracker (bottom-right)
  const qw = 372, qx = VW - qw - 16, qy = VH - 148;
  panel(qx, qy, qw, 132);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd166'; ctx.font = '700 13px Verdana, sans-serif';
  ctx.fillText('★ QUEST ' + Math.min(S.quest + 1, 6) + ' / 6', qx + 18, qy + 28);
  if (!S.questDone) {
    const q = QUESTS[S.quest];
    ctx.fillStyle = '#fdf6e3'; ctx.font = '700 22px Georgia, serif';
    ctx.fillText(q.title, qx + 18, qy + 57);
    ctx.font = '15.5px Verdana, sans-serif'; ctx.fillStyle = 'rgba(253,246,227,0.92)';
    wrapText(q.text + (S.quest === 1 ? '  (' + Math.min(S.pearls, 5) + '/5)' : ''), qx + 18, qy + 80, qw - 36, 20);
    const d = Math.round(dist(S.px, S.py, q.x, q.y) / 10);
    ctx.fillStyle = '#7fe0d4'; ctx.font = '700 14.5px Verdana, sans-serif';
    ctx.fillText('➤ ' + d + ' m — follow the gold route', qx + 18, qy + 118);
  } else {
    ctx.fillStyle = '#fdf6e3'; ctx.font = '700 20px Georgia, serif';
    ctx.fillText('Atlas complete!', qx + 18, qy + 58);
    ctx.font = '15px Verdana, sans-serif';
    ctx.fillText('Free-roam the shoals, chart-maker.', qx + 18, qy + 84);
  }

  // controls help: one slim bar (bottom-left), never a wall of text
  panel(16, VH - 54, 470, 40, 0.78);
  ctx.fillStyle = 'rgba(253,246,227,0.95)'; ctx.font = '700 13.5px Verdana, sans-serif';
  ctx.fillText('WASD walk·drive·sail   E talk/board   M atlas   wheel zoom', 30, VH - 29);

  // toast (bottom-centre)
  if (S.toastT > 0 && S.toast) {
    ctx.globalAlpha = clamp(S.toastT, 0, 1);
    pill(VW / 2, VH - 196, S.toast, { size: 17, bold: true, bg: 'rgba(13,38,52,0.92)' });
    ctx.globalAlpha = 1;
  }
  // dialogue card
  if (S.dialogue) {
    const dw = Math.min(640, VW - 80), dx = VW / 2 - dw / 2, dy = VH - 292;
    panel(dx, dy, dw, 82, 0.94);
    ctx.fillStyle = '#ffd166'; ctx.font = '700 16px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText(S.dialogue.name, dx + 20, dy + 28);
    ctx.fillStyle = '#fdf6e3'; ctx.font = 'italic 16.5px Georgia, serif';
    wrapText('“' + S.dialogue.line + '”', dx + 20, dy + 54, dw - 40, 21);
  }
}
function wrapText(text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '', cy = y;
  for (const w of words) {
    if (ctx.measureText(line + w).width > maxW && line) { ctx.fillText(line, x, cy); cy += lineH; line = ''; }
    line += w + ' ';
  }
  ctx.fillText(line, x, cy);
  return cy;
}
