// Saltroad Atlas — tide, day cycle, movement, vehicles and discovery.
/* ---------- simulation ---------- */
function passable(x, y) {
  if (x < 40 || y < 40 || x > WORLD.w - 40 || y > WORLD.h - 40) return false;
  if (S.mode === 'boat') return !isLand(x, y);
  if (isLand(x, y)) return true;
  if (isSeabed(x, y)) return true;               // wading is always possible, just slow when drowned
  return false;                                   // deep water stops feet and wheels
}
function update(dt) {
  S.t += dt;
  S.dayT = (S.dayT + dt / 300) % 1;               // a full day in 5 minutes
  S.tideT = (S.tideT + dt / 150) % 1;             // two tides per day
  S.tide = Math.sin(S.tideT * Math.PI * 2 - Math.PI / 2);
  if (S.toastT > 0) S.toastT -= dt;
  if (S.dialogue) { S.dialogue.t -= dt; if (S.dialogue.t <= 0) S.dialogue = null; }
  if (S.won) {
    S.winT += dt;
    if (rnd() < dt * 2.2) S.fireworks.push({ x: S.px + rr(-520, 520), y: S.py - rr(240, 430), t: 0, color: pick(['#ffd166', '#ff8fa3', '#7fe0d4', '#c39bff', '#ffffff']) });
  }
  // movement input
  let ix = 0, iy = 0;
  if (keys['a'] || keys['arrowleft']) ix -= 1;
  if (keys['d'] || keys['arrowright']) ix += 1;
  if (keys['w'] || keys['arrowup']) iy -= 1;
  if (keys['s'] || keys['arrowdown']) iy += 1;
  if (ix === 0 && iy === 0 && mouse.down && !S.mapOpen) {
    const w = screenToWorld(mouse.x, mouse.y);
    const d = dist(S.px, S.py, w.x, w.y);
    if (d > 24) { ix = (w.x - S.px) / d; iy = (w.y - S.py) / d; }
  }
  const sprint = (keys['shift']) && S.stamina > 1 && S.mode === 'foot';
  const wading = S.mode !== 'boat' && !isLand(S.px, S.py) && S.tide > 0.1;
  let speed = S.mode === 'boat' ? 300 : S.mode === 'cart' ? 265 : 185;
  if (sprint) speed *= 1.55;
  if (wading) speed *= 0.45;
  if (S.mode === 'cart' && onRoad(S.px, S.py)) speed *= 1.25;
  const L = Math.hypot(ix, iy);
  S.moving = L > 0 && !S.mapOpen;
  if (S.moving) {
    ix /= (L || 1); iy /= (L || 1);
    const nx = S.px + ix * speed * dt, ny = S.py + iy * speed * dt;
    if (passable(nx, S.py)) S.px = nx;
    if (passable(S.px, ny)) S.py = ny;
    if (ix !== 0) S.face = Math.sign(ix);
    S.walkPhase += dt * (S.mode === 'foot' ? 11 : 6);
    if (S.mode === 'boat') {
      S.boat.x = S.px; S.boat.y = S.py;
      S.boat.angle = Math.atan2(iy, ix);
      if (rnd() < dt * 22) S.particles.push({ x: S.px - ix * 34, y: S.py - iy * 34 + 8, vx: -ix * 30 + rr(-14, 14), vy: rr(-8, 18), life: 0.9, max: 0.9, color: 'rgba(235,250,250,0.85)', size: rr(2, 5), grav: 0 });
    }
    if (S.mode === 'cart') { S.cart.x = S.px; S.cart.y = S.py; }
  }
  // stamina / health
  if (sprint && S.moving) S.stamina = clamp(S.stamina - dt * 26, 0, 100);
  else if (wading && S.moving) S.stamina = clamp(S.stamina - dt * 12, 0, 100);
  else S.stamina = clamp(S.stamina + dt * 15, 0, 100);
  S.health = clamp(S.health + dt * 1.2, 0, 100);
  // camera follows, clamped to the world
  S.camX = clamp(lerp(S.camX, S.px, 1 - Math.pow(0.001, dt)), VW / 2 / S.zoom - 120, WORLD.w - VW / 2 / S.zoom + 120);
  S.camY = clamp(lerp(S.camY, S.py, 1 - Math.pow(0.001, dt)), VH / 2 / S.zoom - 100, WORLD.h - VH / 2 / S.zoom + 100);
  // NPCs amble around home
  for (const n of npcs) {
    n.wait -= dt;
    if (n.wait <= 0) { n.tx = n.home[0] + rr(-130, 130); n.ty = n.home[1] + rr(-95, 95); n.wait = rr(2.5, 6); }
    const d = dist(n.x, n.y, n.tx, n.ty);
    if (d > 8) { n.x += (n.tx - n.x) / d * 42 * dt; n.y += (n.ty - n.y) / d * 42 * dt; n.phase += dt * 8; n.dir = n.tx >= n.x ? 1 : -1; }
  }
  for (const c of crabs) { c.phase += dt * 6; c.x += c.dir * 14 * dt; if (rnd() < dt * 0.25) c.dir *= -1; }
  for (const gl of gulls) {
    gl.phase += dt * 9; gl.x += gl.vx * dt; gl.y += gl.vy * dt + Math.sin(S.t + gl.phase) * 6 * dt;
    if (gl.x < -60) gl.x = WORLD.w + 60; if (gl.x > WORLD.w + 60) gl.x = -60;
    if (gl.y < -60) gl.y = WORLD.h + 60; if (gl.y > WORLD.h + 60) gl.y = -60;
  }
  // collectibles
  for (const c of collectibles) {
    if (c.taken) continue;
    if (dist(S.px, S.py, c.x, c.y) < 46) {
      c.taken = true;
      if (c.kind === 'pearl') { S.pearls++; toast('Salt pearl gathered (' + Math.min(S.pearls, 5) + '/5 for Mira\'s chart).'); }
      if (c.kind === 'shell') { S.shells++; S.coins += 3; toast('A spiral shell! Sold later for 3 coins.'); }
      if (c.kind === 'kite') { S.kites++; toast('A lost festival kite, rescued from the shoals.'); }
      burst(c.x, c.y - 8, c.kind === 'pearl' ? '#fff3c4' : '#ffd166', 12);
      if (S.quest === 1 && S.pearls >= 5) advance('Five salt pearls, warm from the drained sea. Fenn\'s tidewheel awaits.');
    }
  }
  // landmark discovery
  for (const l of LANDMARKS) {
    if (!S.discovered.has(l.id) && dist(S.px, S.py, l.x, l.y) < 240) {
      S.discovered.add(l.id);
      toast('Charted: ' + l.name + '  (' + S.discovered.size + '/' + LANDMARKS.length + ' landmarks)');
      burst(l.x, l.y - 60, '#7fe0d4', 16);
    }
  }
  // sailing quest completes on arrival
  if (S.quest === 3 && S.mode === 'boat' && dist(S.px, S.py, 2020, 1330) < 150)
    advance('The Coral Bell rises from the reef, barnacled and patient. Ring it (E).');
  // particles & fireworks
  S.particles = S.particles.filter(p => (p.life -= dt) > 0);
  for (const p of S.particles) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += (p.grav || 0) * dt; }
  S.fireworks = S.fireworks.filter(f => (f.t += dt * (S.shotMode ? 0.3 : 1)) < 1.5);
}
