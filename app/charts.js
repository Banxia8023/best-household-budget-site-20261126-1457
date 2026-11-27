// Hearth & Ledger — charts drawn as inline SVG, no library, no network.
//
// donut(categories): a spending breakdown ring, one slice per category.
// bars(series): a small vertical bar chart for the six-month trend.
// Both return SVG strings that views drop straight into the page.

const PALETTE = [
  '#2f6f5e', '#c98a2e', '#7a5ea8', '#3e7ca6', '#b0524a',
  '#5b8c5a', '#a86a8e', '#6b7a8d', '#4a9a8c', '#8a6d3b', '#7c6aa8',
];

function polar(cx, cy, radius, angleDeg) {
  const angle = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
}

function slicePath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, rOuter, startAngle);
  const [x2, y2] = polar(cx, cy, rOuter, endAngle);
  const [x3, y3] = polar(cx, cy, rInner, endAngle);
  const [x4, y4] = polar(cx, cy, rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
}

export function donut(categories) {
  const spent = categories.filter((c) => c.spent > 0 && c.id !== 'savings');
  const total = spent.reduce((sum, c) => sum + c.spent, 0);
  const cx = 110, cy = 110, rOuter = 96, rInner = 58;
  let angle = 0;
  const slices = spent.map((c, i) => {
    const share = c.spent / total;
    const start = angle;
    angle += share * 360;
    const end = angle;
    // A hairline gap between slices so neighbours stay readable.
    const gap = 0.6;
    return `<path d="${slicePath(cx, cy, rOuter, rInner, start + gap, end - gap)}" fill="${PALETTE[i % PALETTE.length]}"><title>${c.name}: $${c.spent.toLocaleString('en-US')}</title></path>`;
  }).join('');
  const legend = spent.map((c, i) => (
    `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${c.name}<b>$${c.spent.toLocaleString('en-US')}</b><span class="pct">${Math.round((c.spent / total) * 100)}%</span></li>`
  )).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 220 220" role="img" aria-label="Spending by category" class="donut">${slices}
      <text x="110" y="102" text-anchor="middle" class="donut-total">$${total.toLocaleString('en-US')}</text>
      <text x="110" y="120" text-anchor="middle" class="donut-label">spent in</text>
      <text x="110" y="135" text-anchor="middle" class="donut-label">November</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

export function bars(series) {
  const width = 560, height = 180, pad = 8, labelH = 22, headroom = 18;
  const max = Math.max(...series.map((s) => s.spent));
  const slot = width / series.length;
  const barW = Math.min(56, slot * 0.55);
  const parts = series.map((s, i) => {
    const h = Math.max(4, ((height - labelH - pad - headroom) * s.spent) / max);
    const x = slot * i + (slot - barW) / 2;
    const y = height - labelH - h;
    const current = i === series.length - 1;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="4" fill="${current ? '#2f6f5e' : '#9db8ae'}"><title>${s.month}: $${s.spent.toLocaleString('en-US')}</title></rect>
      <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="bar-value">$${(s.spent / 1000).toFixed(1)}k</text>
      <text x="${(x + barW / 2).toFixed(1)}" y="${height - 6}" text-anchor="middle" class="bar-label">${s.month}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Monthly spending, last six months" class="trend">${parts}</svg>`;
}
