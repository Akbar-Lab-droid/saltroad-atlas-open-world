// Saltroad Atlas — skiff, salt cart, people, crabs and collectibles.
function drawSkiff(x, y, angle, hull, withSail, scale) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(scale || 1, scale || 1);
  ctx.fillStyle = 'rgba(10,50,70,0.30)';
  ctx.beginPath(); ctx.ellipse(0, 8, 52, 17, 0, 0, 7); ctx.fill();
  // hull
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(-50, -13); ctx.quadraticCurveTo(6, -22, 54, 0); ctx.quadraticCurveTo(6, 22, -50, 13);
  ctx.quadraticCurveTo(-40, 0, -50, -13); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a9743f';
  ctx.beginPath();
  ctx.moveTo(-42, -9); ctx.quadraticCurveTo(4, -16, 44, 0); ctx.quadraticCurveTo(4, 16, -42, 9);
  ctx.quadraticCurveTo(-34, 0, -42, -9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a5230'; ctx.fillRect(-24, -11, 9, 22); ctx.fillRect(8, -11, 9, 22);
  // lantern at the stern + crates
  ctx.fillStyle = '#c98f3d'; ctx.fillRect(-40, -7, 13, 13);
  ctx.fillStyle = 'rgba(255,205,110,' + (0.8 + Math.sin(S.t * 4) * 0.2) + ')';
  ctx.beginPath(); ctx.arc(-46, 0, 6, 0, 7); ctx.fill();
  if (withSail) {
    ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(2, -88); ctx.stroke();
    const billow = Math.sin(S.t * 2.1) * 7;
    ctx.fillStyle = '#fdf6e3';
    ctx.beginPath();
    ctx.moveTo(4, -86); ctx.quadraticCurveTo(46 + billow, -52, 30, -12); ctx.lineTo(4, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e4572e';
    ctx.beginPath();
    ctx.moveTo(4, -86); ctx.quadraticCurveTo(30 + billow * 0.7, -66, 34 + billow * 0.5, -44); ctx.lineTo(4, -44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2a9d8f';
    ctx.beginPath(); ctx.moveTo(2, -88); ctx.lineTo(30, -82 + Math.sin(S.t * 6) * 3); ctx.lineTo(2, -76); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawCart(x, y, face, rolling) {
  ctx.save(); ctx.translate(x, y); ctx.scale(face, 1);
  shadow(0, 12, 52);
  // cargo: salt sacks + pearls crate + rolled chart
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.ellipse(-26, -26, 21, 16, 0.3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-2, -32, 23, 17, -0.2, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(-14, -40, 17, 12, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(160,140,100,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(-14, -40, 17, 12, 0, 0, 7); ctx.stroke();
  // bed + rails
  ctx.fillStyle = '#8a5a38'; ctx.fillRect(-48, -20, 96, 17);
  ctx.fillStyle = '#a9743f'; ctx.fillRect(-48, -20, 96, 6);
  ctx.strokeStyle = '#6e4525'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-48, -20); ctx.lineTo(-48, -34); ctx.moveTo(48, -20); ctx.lineTo(48, -34); ctx.stroke();
  // shafts
  ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(46, -8); ctx.lineTo(84, 2); ctx.stroke();
  // wheels with spokes
  for (const wx of [-30, 30]) {
    ctx.save(); ctx.translate(wx, 6); ctx.rotate(rolling ? S.walkPhase * 0.9 : 0.6);
    ctx.fillStyle = '#5d4128'; ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fill();
    ctx.fillStyle = '#c9a86a'; ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 3.4;
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 6.28;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 13, Math.sin(a) * 13); ctx.stroke();
    }
    ctx.fillStyle = '#5d4128'; ctx.beginPath(); ctx.arc(0, 0, 4.4, 0, 7); ctx.fill();
    ctx.restore();
  }
  // pennant pole
  ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(-46, -20); ctx.lineTo(-46, -72); ctx.stroke();
  ctx.fillStyle = '#e4572e';
  ctx.beginPath(); ctx.moveTo(-46, -72);
  ctx.quadraticCurveTo(-24, -68 + Math.sin(S.t * 6) * 3, -6, -62 + Math.sin(S.t * 6 + 1) * 4);
  ctx.quadraticCurveTo(-26, -56, -46, -54); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawPerson(x, y, coat, face, phase, opts) {
  const o = opts || {};
  const bob = o.still ? 0 : Math.abs(Math.sin(phase)) * 3.4;
  const swing = o.still ? 0 : Math.sin(phase) * 9;
  const sc = (o.scale || 1) * 1.14;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(face * sc, sc);
  shadow(0, bob + 4, 17);
  // legs + boots
  ctx.strokeStyle = o.legs || '#4a3b5c'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(swing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(-swing, 0); ctx.stroke();
  ctx.fillStyle = '#3a2c1e';
  ctx.beginPath(); ctx.ellipse(swing + 3, 1, 6, 3.6, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-swing + 3, 1, 6, 3.6, 0, 0, 7); ctx.fill();
  // coat with belt + trim
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-11, -14); ctx.quadraticCurveTo(-14, -40, -8, -50);
  ctx.lineTo(10, -50); ctx.quadraticCurveTo(14, -38, 12, -14);
  ctx.quadraticCurveTo(0, -9, -11, -14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(-3, -50, 5, 36);
  ctx.fillStyle = '#5d4128'; ctx.fillRect(-11, -27, 23, 5);
  ctx.fillStyle = '#ffd166'; ctx.fillRect(0, -27, 6, 5);
  // arms
  ctx.strokeStyle = coat; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(6, -46); ctx.lineTo(13, -30 + swing * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, -46); ctx.lineTo(-13, -30 - swing * 0.7); ctx.stroke();
  ctx.fillStyle = o.skin || '#e8b08a';
  ctx.beginPath(); ctx.arc(13, -29 + swing * 0.7, 4.4, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(-13, -29 - swing * 0.7, 4.4, 0, 7); ctx.fill();
  // head + hair / hat
  ctx.fillStyle = o.skin || '#e8b08a';
  ctx.beginPath(); ctx.arc(1, -60, 11, 0, 7); ctx.fill();
  ctx.fillStyle = '#2e2a26';
  ctx.beginPath(); ctx.arc(5, -61, 1.9, 0, 7); ctx.fill(); // eye
  ctx.strokeStyle = 'rgba(120,70,50,0.9)'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(5, -55, 3.6, 0.3, 2.4); ctx.stroke(); // smile
  ctx.fillStyle = 'rgba(244,140,130,0.55)';
  ctx.beginPath(); ctx.arc(8, -56, 3.2, 0, 7); ctx.fill(); // cheek
  if (o.hat === 'straw') {
    ctx.fillStyle = '#e9c46a';
    ctx.beginPath(); ctx.ellipse(0, -68, 19, 5.5, -0.08, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -68, 10.5, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#c9403d'; ctx.fillRect(-10.5, -71, 21, 4.4);
  } else if (o.hat === 'hood') {
    ctx.fillStyle = coat;
    ctx.beginPath(); ctx.arc(-1, -61, 14, Math.PI * 0.75, Math.PI * 2.05); ctx.lineTo(9, -48); ctx.lineTo(-13, -48); ctx.closePath(); ctx.fill();
  } else {
    ctx.fillStyle = o.hair || '#4a3220';
    ctx.beginPath(); ctx.arc(0, -64, 11, Math.PI, 0); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-9, -56, 4.5, 9, 0.2, 0, 7); ctx.fill();
  }
  if (o.scarf) {
    ctx.fillStyle = o.scarf;
    ctx.beginPath(); ctx.ellipse(0, -50, 10, 4.6, 0, 0, 7); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-8, -50);
    ctx.quadraticCurveTo(-20, -44 + Math.sin(S.t * 5) * 3, -26, -34 + Math.sin(S.t * 5 + 1) * 4);
    ctx.lineTo(-14, -38); ctx.closePath(); ctx.fill();
  }
  if (o.pack) { // chart tube on the back
    ctx.save(); ctx.translate(-13, -42); ctx.rotate(0.5);
    ctx.fillStyle = '#8a5a38'; roundRect(-4.5, -19, 9, 38, 4); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.fillRect(-4.5, -19, 9, 6); ctx.fillRect(-4.5, 13, 9, 6);
    ctx.restore();
  }
  ctx.restore();
}

function drawCrab(c) {
  ctx.save(); ctx.translate(c.x, c.y); ctx.scale(c.dir, 1);
  shadow(0, 4, 15);
  ctx.strokeStyle = '#c9403d'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const wig = Math.sin(c.phase + i * 1.4) * 3;
    ctx.beginPath(); ctx.moveTo(-4, 2); ctx.lineTo(-16, 8 + wig); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, 2); ctx.lineTo(16, 8 - wig); ctx.stroke();
  }
  ctx.fillStyle = '#e4572e';
  ctx.beginPath(); ctx.ellipse(0, 0, 14, 9.5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4845f';
  ctx.beginPath(); ctx.ellipse(-3, -3, 8, 5, -0.3, 0, 7); ctx.fill();
  for (const sx of [-1, 1]) { // claws
    ctx.fillStyle = '#e4572e';
    ctx.beginPath(); ctx.arc(sx * 17, -7, 6.4, 0, 7); ctx.fill();
    ctx.fillStyle = '#f7e8c9';
    ctx.beginPath(); ctx.moveTo(sx * 17, -7); ctx.lineTo(sx * 24, -12); ctx.lineTo(sx * 22, -4); ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = '#8a2f22'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-4, -7); ctx.lineTo(-5, -14); ctx.moveTo(4, -7); ctx.lineTo(5, -14); ctx.stroke();
  ctx.fillStyle = '#26262f';
  ctx.beginPath(); ctx.arc(-5, -15, 3, 0, 7); ctx.arc(5, -15, 3, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-6, -16, 1.1, 0, 7); ctx.arc(4, -16, 1.1, 0, 7); ctx.fill();
  ctx.restore();
}

function drawCollectible(c) {
  const bobY = Math.sin(S.t * 2.6 + c.phase) * 4;
  ctx.save(); ctx.translate(c.x, c.y + bobY);
  const pulse = 0.5 + Math.sin(S.t * 3.4 + c.phase) * 0.5;
  ctx.fillStyle = 'rgba(255,225,150,' + (0.22 + pulse * 0.22) + ')';
  ctx.beginPath(); ctx.arc(0, -8, 19 + pulse * 5, 0, 7); ctx.fill();
  shadow(0, 8 - bobY, 13);
  if (c.kind === 'pearl') {
    // open clam with a glowing pearl
    ctx.fillStyle = '#c98bb0';
    ctx.beginPath(); ctx.ellipse(0, 2, 17, 9, 0, 0, Math.PI); ctx.fill();
    ctx.save(); ctx.rotate(-0.7);
    ctx.fillStyle = '#e0a8c4';
    ctx.beginPath(); ctx.ellipse(-4, -4, 16, 8.5, 0, Math.PI, 0); ctx.fill();
    ctx.restore();
    const pg = ctx.createRadialGradient(-3, -11, 1, 0, -7, 11);
    pg.addColorStop(0, '#ffffff'); pg.addColorStop(0.6, '#ffeec2'); pg.addColorStop(1, '#e8c98a');
    ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(0, -7, 9.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(-3.4, -11, 2.6, 0, 7); ctx.fill();
  } else if (c.kind === 'shell') {
    ctx.fillStyle = '#f7c8a0';
    ctx.beginPath(); ctx.arc(0, -4, 13, 0, 7); ctx.fill();
    ctx.strokeStyle = '#d98a5f'; ctx.lineWidth = 2.6;
    for (let r = 10; r > 2; r -= 3.4) { ctx.beginPath(); ctx.arc(0, -4, r, 0.6, 5.4); ctx.stroke(); }
    ctx.fillStyle = '#ef8f6b'; ctx.beginPath(); ctx.arc(9, 4, 5.5, 0, 7); ctx.fill();
  } else { // lost kite
    ctx.rotate(Math.sin(S.t * 2 + c.phase) * 0.24);
    ctx.fillStyle = '#118ab2';
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(15, -4); ctx.lineTo(0, 16); ctx.lineTo(-15, -4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(15, -4); ctx.lineTo(0, -4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 16); ctx.moveTo(-15, -4); ctx.lineTo(15, -4); ctx.stroke();
    ctx.strokeStyle = '#fdf6e3'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 16); ctx.quadraticCurveTo(8, 28, -4, 38); ctx.stroke();
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = ['#ef476f', '#06d6a0', '#ffd166'][i % 3];
      ctx.beginPath(); ctx.arc(Math.sin(i * 2.2) * 6, 24 + i * 7, 3.4, 0, 7); ctx.fill();
    }
  }
  ctx.restore();
}
