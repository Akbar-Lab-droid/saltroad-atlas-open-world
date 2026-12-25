// Saltroad Atlas — pills, rounded panels and soft shadows.
/* ---------- drawing helpers ---------- */
function pill(x, y, text, opts) {
  const o = opts || {};
  ctx.font = (o.bold ? '700 ' : '') + (o.size || 15) + 'px Georgia, serif';
  const w = ctx.measureText(text).width + 22, h = (o.size || 15) + 13;
  ctx.fillStyle = o.bg || 'rgba(16,42,54,0.82)';
  ctx.strokeStyle = o.border || 'rgba(255,209,102,0.85)';
  ctx.lineWidth = 1.4;
  roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = o.fg || '#fdf6e3';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
  return w;
}
function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function shadow(x, y, rx) {
  ctx.fillStyle = 'rgba(10,40,50,0.28)';
  ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.32, 0, 0, 7); ctx.fill();
}
