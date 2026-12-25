// Saltroad Atlas — decor and the eleven landmark painters.
/* ---------- world drawing ---------- */
function drawDecor(d) {
  const { x, y, s } = d;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (d.kind === 'tree' || d.kind === 'mangrove') {
    shadow(0, 4, 26);
    ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -26); ctx.stroke();
    if (d.kind === 'mangrove') { // stilt roots
      ctx.lineWidth = 3.4;
      for (const a of [-0.9, -0.45, 0.45, 0.9]) { ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(Math.sin(a) * 26, 6); ctx.stroke(); }
    }
    const greens = d.kind === 'mangrove' ? ['#2f6b45', '#3d8557', '#55a06b'] : ['#3e7d3a', '#549a48', '#74b85c'];
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * 6.28 + d.hue * 3;
      ctx.fillStyle = greens[i % 3];
      ctx.beginPath(); ctx.arc(Math.cos(a) * 17, -44 + Math.sin(a) * 11, 19, 0, 7); ctx.fill();
    }
    ctx.fillStyle = greens[2]; ctx.beginPath(); ctx.arc(0, -52, 20, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,220,0.35)'; ctx.beginPath(); ctx.arc(-7, -60, 9, 0, 7); ctx.fill();
  } else if (d.kind === 'pine') {
    shadow(0, 4, 20);
    ctx.fillStyle = '#5d4128'; ctx.fillRect(-3, -14, 6, 16);
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = ['#2c5c3e', '#36704c', '#43865c'][i];
      const w = 30 - i * 7, top = -66 + i * 20;
      ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(w, top + 34); ctx.lineTo(-w, top + 34); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(0, -64, 5, 0, 7); ctx.fill();
  } else if (d.kind === 'palm') {
    shadow(0, 4, 22);
    ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(8, -30, 18, -52); ctx.stroke();
    ctx.strokeStyle = '#3f9e57'; ctx.lineWidth = 5;
    for (let i = 0; i < 7; i++) {
      const a = -0.4 - i * 0.42;
      ctx.beginPath(); ctx.moveTo(18, -52);
      ctx.quadraticCurveTo(18 + Math.cos(a) * 26, -52 + Math.sin(a) * 20 - 8, 18 + Math.cos(a) * 42, -52 + Math.sin(a) * 26 + 12);
      ctx.stroke();
    }
    ctx.fillStyle = '#c98f3d';
    ctx.beginPath(); ctx.arc(14, -48, 5, 0, 7); ctx.arc(23, -47, 5, 0, 7); ctx.fill();
  } else if (d.kind === 'house') {
    shadow(0, 6, 40);
    const wall = ['#fdf3dd', '#f6e3c2', '#e8f0e4', '#f9e0d8'][Math.floor(d.hue * 4)];
    const roof = ['#c9403d', '#2a7f8f', '#e07b39', '#5b4a8a'][Math.floor(d.hue * 7) % 4];
    ctx.fillStyle = wall; ctx.fillRect(-32, -34, 64, 38);
    ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(-32, -34, 64, 6);
    ctx.fillStyle = roof;
    ctx.beginPath(); ctx.moveTo(-40, -32); ctx.lineTo(0, -62); ctx.lineTo(40, -32); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.moveTo(-40, -32); ctx.lineTo(0, -62); ctx.lineTo(6, -32); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6b4a2c'; ctx.fillRect(-7, -22, 14, 26);
    ctx.fillStyle = '#ffe9a3';
    ctx.fillRect(-26, -26, 12, 12); ctx.fillRect(15, -26, 12, 12);
    ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 2;
    ctx.strokeRect(-26, -26, 12, 12); ctx.strokeRect(15, -26, 12, 12);
    ctx.fillStyle = '#9a9a9a'; ctx.fillRect(20, -58, 9, 18); // chimney
  } else if (d.kind === 'stall') {
    shadow(0, 6, 38);
    ctx.fillStyle = '#8a6a42'; ctx.fillRect(-34, -16, 68, 20);
    const cols = ['#e4572e', '#2a9d8f', '#e9a13b', '#c9407d'];
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? '#fdf6e3' : cols[Math.floor(d.hue * 4)];
      ctx.beginPath();
      ctx.moveTo(-40 + i * 13.4, -40); ctx.lineTo(-26.6 + i * 13.4, -40);
      ctx.lineTo(-20 + i * 13.4, -16); ctx.lineTo(-34 + i * 13.4, -16);
      ctx.closePath(); ctx.fill();
    }
    const wares = ['#ffb703', '#ef476f', '#06d6a0', '#118ab2'];
    for (let i = 0; i < 7; i++) { // wares: fruit + kites
      ctx.fillStyle = wares[(i + Math.floor(d.hue * 4)) % 4];
      ctx.beginPath(); ctx.arc(-26 + i * 9, -12, 4.6, 0, 7); ctx.fill();
    }
  } else if (d.kind === 'cactus') {
    shadow(0, 4, 16);
    ctx.strokeStyle = '#3f8a52'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -44); ctx.stroke();
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(-16, -26); ctx.lineTo(-16, -40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(16, -34); ctx.lineTo(16, -48); ctx.stroke();
    ctx.fillStyle = '#ef476f'; ctx.beginPath(); ctx.arc(0, -50, 5, 0, 7); ctx.fill();
  } else if (d.kind === 'saltpile') {
    shadow(0, 4, 30);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(-34, 2); ctx.lineTo(0, -34); ctx.lineTo(34, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(180,200,215,0.7)';
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(34, 2); ctx.lineTo(4, 2); ctx.closePath(); ctx.fill();
  } else if (d.kind === 'shard') {
    shadow(0, 4, 18);
    ctx.fillStyle = '#2e2e3c';
    ctx.beginPath(); ctx.moveTo(-14, 2); ctx.lineTo(-3, -52); ctx.lineTo(10, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(160,150,200,0.55)';
    ctx.beginPath(); ctx.moveTo(-3, -52); ctx.lineTo(10, 2); ctx.lineTo(1, 2); ctx.closePath(); ctx.fill();
  } else if (d.kind === 'flowers') {
    const fr = localRnd(d.x + d.y);
    const petals = ['#ef476f', '#ffd166', '#ffffff', '#c39bff'];
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = petals[i % 4];
      ctx.beginPath(); ctx.arc(-24 + fr() * 48, -10 + fr() * 16, 3.6, 0, 7); ctx.fill();
    }
  } else { // rock
    shadow(0, 4, 22);
    ctx.fillStyle = '#8d9299';
    ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(-14, -20); ctx.lineTo(8, -27); ctx.lineTo(24, -8); ctx.lineTo(20, 2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(8, -27); ctx.lineTo(4, -8); ctx.lineTo(-8, -6); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawLandmark(l) {
  const { x, y } = l, t = S.t;
  ctx.save(); ctx.translate(x, y);
  if (l.kind === 'lighthouse') {
    shadow(0, 8, 44);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? '#fdf6e3' : '#d64541';
      const wBot = 34 - i * 3.4, wTop = 34 - (i + 1) * 3.4, yBot = -i * 34, yTop = -(i + 1) * 34;
      ctx.beginPath(); ctx.moveTo(-wBot, yBot); ctx.lineTo(wBot, yBot); ctx.lineTo(wTop, yTop); ctx.lineTo(-wTop, yTop); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#26343f'; ctx.fillRect(-20, -196, 40, 26);
    const glow = 0.65 + Math.sin(t * 2.2) * 0.35;
    ctx.fillStyle = 'rgba(255,233,163,' + glow + ')'; ctx.fillRect(-13, -190, 26, 15);
    // rotating beam
    ctx.save(); ctx.translate(0, -182); ctx.rotate(Math.sin(t * 0.55) * 0.9 - 0.4);
    const beam = ctx.createLinearGradient(0, 0, 340, 0);
    beam.addColorStop(0, 'rgba(255,240,180,0.4)'); beam.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(340, -42); ctx.lineTo(340, 42); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#26343f';
    ctx.beginPath(); ctx.moveTo(-26, -196); ctx.lineTo(0, -224); ctx.lineTo(26, -196); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6b4a2c'; ctx.fillRect(-8, -30, 16, 30);
  } else if (l.kind === 'mill') {
    shadow(0, 10, 58);
    ctx.fillStyle = '#f3e5c8'; ctx.fillRect(-46, -96, 92, 100);
    ctx.fillStyle = '#8a5a38';
    ctx.beginPath(); ctx.moveTo(-56, -94); ctx.lineTo(0, -138); ctx.lineTo(56, -94); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6b4a2c'; ctx.fillRect(-11, -44, 22, 48);
    ctx.fillStyle = '#ffe9a3'; ctx.fillRect(-36, -80, 17, 17); ctx.fillRect(20, -80, 17, 17);
    // the great tidewheel, turning with the tide
    ctx.save(); ctx.translate(64, -34); ctx.rotate(t * (0.25 + Math.abs(S.tide) * 0.5));
    ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.28;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); ctx.stroke();
      ctx.fillStyle = '#a9743f';
      ctx.save(); ctx.translate(Math.cos(a) * 46, Math.sin(a) * 46); ctx.rotate(a);
      ctx.fillRect(-5, -13, 10, 26); ctx.restore();
    }
    ctx.fillStyle = '#5d4128'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill();
    ctx.restore();
    // water channel under the wheel
    ctx.fillStyle = 'rgba(64,160,180,0.65)';
    ctx.beginPath(); ctx.ellipse(64, 16, 66, 15, 0, 0, 7); ctx.fill();
  } else if (l.kind === 'bell') {
    // reef ring + arch + the bell itself
    const reefCols = ['#ff8fa3', '#ffb703', '#c39bff', '#7fe0d4'];
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * 6.28;
      ctx.fillStyle = reefCols[i % 4];
      ctx.beginPath(); ctx.arc(Math.cos(a) * 96, Math.sin(a) * 44 + 18, 11 + (i % 3) * 4, 0, 7); ctx.fill();
    }
    shadow(0, 22, 62);
    ctx.strokeStyle = '#8a6a55'; ctx.lineWidth = 15; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-56, 20); ctx.quadraticCurveTo(-52, -96, 0, -104); ctx.quadraticCurveTo(52, -96, 56, 20); ctx.stroke();
    ctx.strokeStyle = '#6e5340'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(0, -66); ctx.stroke();
    const swing = S.bellRung ? Math.sin(t * 3.2) * 0.22 : Math.sin(t * 0.8) * 0.04;
    ctx.save(); ctx.translate(0, -66); ctx.rotate(swing);
    const bellGrad = ctx.createLinearGradient(-34, 0, 34, 0);
    bellGrad.addColorStop(0, '#b8862e'); bellGrad.addColorStop(0.45, '#ffd166'); bellGrad.addColorStop(1, '#a8741f');
    ctx.fillStyle = bellGrad;
    ctx.beginPath();
    ctx.moveTo(-13, 0); ctx.quadraticCurveTo(-30, 26, -36, 52); ctx.lineTo(36, 52);
    ctx.quadraticCurveTo(30, 26, 13, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a5f16'; ctx.fillRect(-38, 50, 76, 9);
    ctx.fillStyle = '#5d4128'; ctx.beginPath(); ctx.arc(0, 66, 8, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-18, 8, 7, 38);
    ctx.restore();
    // barnacles + coral on the arch
    const barn = localRnd(77);
    for (let i = 0; i < 12; i++) {
      const a = 3.3 + barn() * 2.8;
      ctx.fillStyle = ['#ff8fa3', '#ffffff', '#ffb703'][i % 3];
      ctx.beginPath(); ctx.arc(Math.cos(a) * 54, -30 + Math.sin(a) * 66, 5, 0, 7); ctx.fill();
    }
  } else if (l.kind === 'cathedral') {
    shadow(0, 12, 84);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(-78, 6); ctx.lineTo(-58, -120); ctx.lineTo(-30, 6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(30, 6); ctx.lineTo(58, -120); ctx.lineTo(78, 6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-44, 8); ctx.lineTo(0, -196); ctx.lineTo(44, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(170,205,225,0.75)';
    ctx.beginPath(); ctx.moveTo(0, -196); ctx.lineTo(44, 8); ctx.lineTo(8, 8); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-58, -120); ctx.lineTo(-30, 6); ctx.lineTo(-44, 6); ctx.closePath(); ctx.fill();
    // arched salt-glass windows
    for (const [wx, wy, ws] of [[0, -96, 1], [-52, -52, 0.7], [52, -52, 0.7]]) {
      ctx.fillStyle = '#7fd4e8';
      ctx.beginPath();
      ctx.moveTo(wx - 11 * ws, wy + 30 * ws); ctx.lineTo(wx - 11 * ws, wy);
      ctx.quadraticCurveTo(wx, wy - 26 * ws, wx + 11 * ws, wy);
      ctx.lineTo(wx + 11 * ws, wy + 30 * ws); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.fillStyle = '#5d4128';
    ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(-14, -34); ctx.quadraticCurveTo(0, -52, 14, -34); ctx.lineTo(14, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.arc(0, -206, 7, 0, 7); ctx.fill();
  } else if (l.kind === 'observatory') {
    shadow(0, 10, 70);
    ctx.fillStyle = '#e8dcc4'; ctx.fillRect(-58, -74, 116, 78);
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(-58, -74, 116, 10);
    const dome = ctx.createLinearGradient(-52, 0, 52, 0);
    dome.addColorStop(0, '#8a6a42'); dome.addColorStop(0.5, '#d9a45b'); dome.addColorStop(1, '#7a5a34');
    ctx.fillStyle = dome;
    ctx.beginPath(); ctx.arc(0, -72, 54, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#26343f'; ctx.fillRect(-7, -128, 15, 58); // dome slit
    // telescope poking out, aimed at the festival stars
    ctx.save(); ctx.translate(0, -112); ctx.rotate(-0.62);
    ctx.fillStyle = '#38618c'; ctx.fillRect(0, -8, 86, 16);
    ctx.fillStyle = '#ffd166'; ctx.fillRect(78, -10, 12, 20); ctx.fillRect(-8, -11, 10, 22);
    ctx.restore();
    ctx.fillStyle = '#6b4a2c'; ctx.fillRect(-12, -42, 24, 46);
    ctx.fillStyle = '#ffe9a3'; ctx.fillRect(-46, -56, 16, 16); ctx.fillRect(30, -56, 16, 16);
    // festival bunting to two poles
    for (const sx of [-120, 120]) {
      ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(sx, 6); ctx.lineTo(sx, -72); ctx.stroke();
      for (let i = 0; i <= 8; i++) {
        const bx = lerp(sx, Math.sign(sx) * 40, i / 8);
        const by = lerp(-72, -66, i / 8) + Math.sin(i / 8 * Math.PI) * 20;
        ctx.fillStyle = ['#e4572e', '#2a9d8f', '#ffd166', '#ef476f'][i % 4];
        ctx.beginPath(); ctx.moveTo(bx - 8, by); ctx.lineTo(bx + 8, by); ctx.lineTo(bx, by + 17); ctx.closePath(); ctx.fill();
      }
    }
  } else if (l.kind === 'tree') {
    shadow(0, 14, 90);
    ctx.strokeStyle = '#5d4630'; ctx.lineCap = 'round';
    for (const a of [-1.1, -0.7, -0.3, 0.3, 0.7, 1.1]) {
      ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(Math.sin(a) * 60, 0, Math.sin(a) * 92, 22); ctx.stroke();
    }
    ctx.lineWidth = 26;
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.quadraticCurveTo(-8, -80, 4, -150); ctx.stroke();
    ctx.lineWidth = 13;
    for (const a of [-1.2, -0.6, 0.1, 0.7, 1.25]) {
      ctx.beginPath(); ctx.moveTo(2, -140);
      ctx.quadraticCurveTo(Math.sin(a) * 80, -190, Math.sin(a) * 140, -168 + Math.abs(a) * 26); ctx.stroke();
    }
    const canopy = localRnd(1234);
    const leafCols = ['#2f6b45', '#3d8557', '#55a06b', '#6fbc7e'];
    for (let i = 0; i < 34; i++) {
      const a = canopy() * 6.28, rad = Math.sqrt(canopy()) * 0.95;
      ctx.fillStyle = leafCols[i % 4];
      ctx.beginPath(); ctx.arc(Math.cos(a) * 150 * rad, -196 + Math.sin(a) * 52 * rad, 26 + canopy() * 20, 0, 7); ctx.fill();
    }
    // hanging lanterns + prayer ribbons
    for (let i = 0; i < 9; i++) {
      const lx = -130 + i * 32, ly = -150 + Math.sin(i * 1.7) * 16;
      ctx.strokeStyle = 'rgba(90,70,50,0.8)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(lx, ly - 26); ctx.lineTo(lx, ly); ctx.stroke();
      ctx.fillStyle = 'rgba(255,190,90,' + (0.75 + Math.sin(t * 3 + i) * 0.25) + ')';
      ctx.beginPath(); ctx.ellipse(lx, ly + 9, 8, 11, 0, 0, 7); ctx.fill();
    }
  } else if (l.kind === 'port') {
    // dock planks reaching into the water + crates + barrels + moored boats
    ctx.fillStyle = '#8a6a42';
    ctx.fillRect(60, -14, 210, 30);
    ctx.strokeStyle = 'rgba(90,64,38,0.8)'; ctx.lineWidth = 2;
    for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(84 + i * 24, -14); ctx.lineTo(84 + i * 24, 16); ctx.stroke(); }
    for (const px of [80, 160, 250]) { ctx.fillStyle = '#6e5232'; ctx.fillRect(px, 12, 10, 26); }
    for (const [cx, cy] of [[-70, 26], [-38, 34], [-54, 2], [30, 40]]) {
      ctx.fillStyle = '#a9743f'; ctx.fillRect(cx, cy, 30, 30);
      ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 3; ctx.strokeRect(cx, cy, 30, 30);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 30, cy + 30); ctx.moveTo(cx + 30, cy); ctx.lineTo(cx, cy + 30); ctx.stroke();
    }
    for (const [bx, by] of [[86, 44], [118, 50]]) {
      ctx.fillStyle = '#7a5230'; ctx.beginPath(); ctx.ellipse(bx, by, 15, 18, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = '#4c3420'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(bx, by - 8, 14, 5, 0, 0, 7); ctx.stroke();
    }
    drawSkiff(190, 74, 0.25, '#2a7f8f', false);
    drawSkiff(262, -58, -0.5, '#c9403d', false);
    // harbour signpost
    ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-96, 30); ctx.lineTo(-96, -44); ctx.stroke();
    ctx.fillStyle = '#fdf6e3'; roundRect(-150, -72, 108, 30, 6); ctx.fill();
    ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 2.4; roundRect(-150, -72, 108, 30, 6); ctx.stroke();
    ctx.fillStyle = '#4c3420'; ctx.font = '700 16px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('BRINEGATE', -96, -56);
  } else if (l.kind === 'market') {
    // great kite arch over the market square
    ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-130, 30); ctx.lineTo(-130, -96); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(130, 30); ctx.lineTo(130, -96); ctx.stroke();
    for (let i = 0; i <= 12; i++) {
      const bx = lerp(-130, 130, i / 12), by = -96 + Math.sin(i / 12 * Math.PI) * 34;
      ctx.fillStyle = ['#e4572e', '#2a9d8f', '#ffd166', '#ef476f', '#118ab2'][i % 5];
      ctx.save(); ctx.translate(bx, by + 14); ctx.rotate(Math.sin(t * 2 + i) * 0.16);
      ctx.beginPath(); ctx.moveTo(0, -15); ctx.lineTo(11, 0); ctx.lineTo(0, 19); ctx.lineTo(-11, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#fdf6e3'; roundRect(-84, -150, 168, 34, 8); ctx.fill();
    ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 2.4; roundRect(-84, -150, 168, 34, 8); ctx.stroke();
    ctx.fillStyle = '#4c3420'; ctx.font = '700 19px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('KITE MARKET', 0, -132);
  } else if (l.kind === 'tower') {
    shadow(0, 8, 40);
    ctx.fillStyle = '#9a8a76'; ctx.fillRect(-30, -150, 60, 154);
    ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(8, -150, 22, 154);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = '#8a7a64'; ctx.fillRect(-36 + i * 16, -168, 11, 20); }
    ctx.fillStyle = '#6b4a2c'; ctx.fillRect(-9, -40, 18, 44);
    ctx.fillStyle = '#ffe9a3'; ctx.fillRect(-9, -118, 18, 24); ctx.fillRect(-9, -76, 18, 20);
    ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -168); ctx.lineTo(0, -216); ctx.stroke();
    ctx.fillStyle = '#2a9d8f';
    ctx.beginPath(); ctx.moveTo(0, -216);
    ctx.quadraticCurveTo(26, -210 + Math.sin(t * 5) * 4, 48, -204 + Math.sin(t * 5 + 1) * 5);
    ctx.quadraticCurveTo(24, -196, 0, -192); ctx.closePath(); ctx.fill();
  } else if (l.kind === 'steps') {
    shadow(0, 14, 96);
    for (let i = 0; i < 7; i++) {
      const w = 190 - i * 24, yTop = 10 - i * 24;
      ctx.fillStyle = i % 2 ? '#3c3c4a' : '#4a4a5c';
      ctx.fillRect(-w / 2, yTop - 24, w, 26);
      ctx.fillStyle = 'rgba(200,190,230,0.35)'; ctx.fillRect(-w / 2, yTop - 24, w, 5);
    }
    // twin obelisks + floating rune stones
    for (const sx of [-112, 112]) {
      ctx.fillStyle = '#26262f';
      ctx.beginPath(); ctx.moveTo(sx - 15, 12); ctx.lineTo(sx, -150); ctx.lineTo(sx + 15, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(127,224,212,' + (0.6 + Math.sin(t * 2.4 + sx) * 0.4) + ')';
      ctx.beginPath(); ctx.arc(sx, -104, 6, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(sx, -66, 4.5, 0, 7); ctx.fill();
    }
    for (let i = 0; i < 5; i++) {
      const fx = -70 + i * 35, fy = -196 + Math.sin(t * 1.6 + i * 1.3) * 9;
      ctx.fillStyle = '#33333f';
      ctx.beginPath(); ctx.moveTo(fx, fy - 16); ctx.lineTo(fx + 11, fy); ctx.lineTo(fx, fy + 16); ctx.lineTo(fx - 11, fy); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#7fe0d4'; ctx.beginPath(); ctx.arc(fx, fy, 3.4, 0, 7); ctx.fill();
    }
  } else if (l.kind === 'wreck') {
    shadow(0, 16, 100);
    ctx.save(); ctx.rotate(-0.16);
    ctx.fillStyle = '#6e5232';
    ctx.beginPath();
    ctx.moveTo(-130, 0); ctx.quadraticCurveTo(-60, 44, 60, 36); ctx.quadraticCurveTo(120, 30, 138, -26);
    ctx.lineTo(104, -18); ctx.quadraticCurveTo(40, 8, -96, -14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,22,0.8)'; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-110 + i * 40, -8 + i * 2); ctx.lineTo(-96 + i * 40, 30); ctx.stroke(); }
    ctx.strokeStyle = '#5d4128'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-16, -6); ctx.lineTo(-34, -158); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-88, -118); ctx.lineTo(28, -104); ctx.stroke();
    // tattered sail
    ctx.fillStyle = 'rgba(240,232,210,0.92)';
    ctx.beginPath();
    ctx.moveTo(-84, -114); ctx.quadraticCurveTo(-30, -96, 24, -100);
    ctx.lineTo(6, -44); ctx.lineTo(-18, -66); ctx.lineTo(-40, -38); ctx.lineTo(-58, -64);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(201,64,61,0.85)';
    ctx.beginPath(); ctx.arc(-30, -84, 13, 0, 7); ctx.fill();
    ctx.restore();
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = ['#ff8fa3', '#7fe0d4', '#ffb703'][i % 3];
      ctx.beginPath(); ctx.arc(-110 + i * 30, 34 + Math.sin(i * 2.2) * 8, 7, 0, 7); ctx.fill();
    }
  }
  ctx.restore();
}
