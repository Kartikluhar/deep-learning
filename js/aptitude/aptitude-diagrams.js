/**
 * MLForge Aptitude Pure SVG Visual & Chart Renderer
 * Generates crisp, dark/light-theme-aware SVGs for:
 * - Data Interpretation charts (Bar, Line, Pie, Histogram, Mixed, Data Table)
 * - Quantitative visuals (Number tree, CP-MP-SP flow, Alligation cross, SI vs CI, Train/Boat/Track, Geometry 2D/3D, Cards)
 * - Logical Reasoning visuals (Venn diagrams, Compass path, Circular & Linear seating, Family Tree, Clock face, Non-Verbal figures)
 */

window.MLForge = window.MLForge || {};
window.MLForge.aptitude = window.MLForge.aptitude || {};

MLForge.aptitude.diagrams = (function () {
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const COLORS = ['#f97316', '#0ea5e9', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899'];

  function wrap(svg, caption) {
    return `<div class="apt-diagram-box">${svg}${caption ? `<div class="apt-diagram-caption">${esc(caption)}</div>` : ''}</div>`;
  }

  function renderTable(spec) {
    const heads = spec.headers.map(h => `<th>${esc(h)}</th>`).join('');
    const rows = spec.rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td style="color:var(--text-main);font-weight:600;">${esc(c)}</td>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('');
    return `<div class="apt-table-wrap"><table class="apt-table"><thead><tr>${heads}</tr></thead><tbody>${rows}</tbody></table></div>${spec.caption ? `<div class="apt-diagram-caption" style="text-align:center;">${esc(spec.caption)}</div>` : ''}`;
  }

  function renderBarChart(spec) {
    const W = 540, H = 250, padL = 50, padR = 20, padT = 26, padB = 46;
    const iw = W - padL - padR, ih = H - padT - padB;
    const maxVal = spec.max || Math.ceil(Math.max(...spec.values.flat()) * 1.15);
    const groups = spec.labels.length;
    const series = Array.isArray(spec.values[0]) ? spec.values : [spec.values];
    const sCount = series.length;
    const gw = iw / groups;
    const bw = Math.min(34, (gw * 0.72) / sCount);

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ih * i) / 4;
      const v = Math.round(maxVal - (maxVal * i) / 4);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12"/>`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="currentColor" fill-opacity="0.6" font-size="11">${v}</text>`;
    }
    let bars = '';
    spec.labels.forEach((lbl, gi) => {
      const gx = padL + gi * gw + (gw - bw * sCount) / 2;
      series.forEach((arr, si) => {
        const val = arr[gi];
        const bh = (val / maxVal) * ih;
        const x = gx + si * bw;
        const y = padT + ih - bh;
        bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${COLORS[si % COLORS.length]}"/>`;
        bars += `<text x="${(x + (bw - 2) / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">${val}</text>`;
      });
      bars += `<text x="${(padL + gi * gw + gw / 2).toFixed(1)}" y="${H - 22}" text-anchor="middle" fill="currentColor" fill-opacity="0.8" font-size="11">${esc(lbl)}</text>`;
    });
    let legend = '';
    if (spec.seriesNames) {
      spec.seriesNames.forEach((n, i) => {
        const lx = padL + i * 110;
        legend += `<rect x="${lx}" y="${H - 12}" width="10" height="10" rx="2" fill="${COLORS[i % COLORS.length]}"/><text x="${lx + 14}" y="${H - 3}" fill="currentColor" font-size="10" fill-opacity="0.8">${esc(n)}</text>`;
      });
    }
    const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="color:var(--text-main);font-family:var(--font-sans);">
      ${grid}<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ih}" stroke="currentColor" stroke-opacity="0.3"/>
      <line x1="${padL}" y1="${padT + ih}" x2="${W - padR}" y2="${padT + ih}" stroke="currentColor" stroke-opacity="0.3"/>
      ${bars}${legend}</svg>`;
    return wrap(svg, spec.caption || spec.title);
  }

  function renderLineChart(spec) {
    const W = 540, H = 240, padL = 50, padR = 24, padT = 26, padB = 42;
    const iw = W - padL - padR, ih = H - padT - padB;
    const series = Array.isArray(spec.values[0]) ? spec.values : [spec.values];
    const maxVal = spec.max || Math.ceil(Math.max(...series.flat()) * 1.15);
    const minVal = spec.min || 0;
    const range = maxVal - minVal || 1;
    const step = iw / Math.max(1, spec.labels.length - 1);

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ih * i) / 4;
      const v = Math.round(maxVal - (range * i) / 4);
      grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12"/>`;
      grid += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="currentColor" fill-opacity="0.6" font-size="11">${v}</text>`;
    }
    let lines = '';
    series.forEach((arr, si) => {
      const col = COLORS[si % COLORS.length];
      const pts = arr.map((v, i) => [padL + i * step, padT + ih - ((v - minVal) / range) * ih]);
      const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      lines += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.5"/>`;
      pts.forEach((p, i) => {
        lines += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${col}"/>`;
        lines += `<text x="${p[0].toFixed(1)}" y="${(p[1] - 9).toFixed(1)}" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">${arr[i]}</text>`;
      });
    });
    const xLbls = spec.labels.map((l, i) => `<text x="${(padL + i * step).toFixed(1)}" y="${H - 20}" text-anchor="middle" fill="currentColor" fill-opacity="0.8" font-size="11">${esc(l)}</text>`).join('');
    let legend = '';
    if (spec.seriesNames) {
      spec.seriesNames.forEach((n, i) => {
        const lx = padL + i * 115;
        legend += `<rect x="${lx}" y="${H - 11}" width="10" height="4" rx="2" fill="${COLORS[i % COLORS.length]}"/><text x="${lx + 14}" y="${H - 5}" fill="currentColor" font-size="10">${esc(n)}</text>`;
      });
    }
    const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="color:var(--text-main);font-family:var(--font-sans);">${grid}${lines}${xLbls}${legend}</svg>`;
    return wrap(svg, spec.caption || spec.title);
  }

  function renderPieChart(spec) {
    const cx = 140, cy = 120, r = 88;
    const total = spec.values.reduce((a, b) => a + b, 0) || 1;
    let angle = -Math.PI / 2;
    let slices = '', legend = '';
    spec.values.forEach((val, i) => {
      const slice = (val / total) * Math.PI * 2;
      const x1 = cx + r * Math.cos(angle);
      const y1 = cy + r * Math.sin(angle);
      const x2 = cx + r * Math.cos(angle + slice);
      const y2 = cy + r * Math.sin(angle + slice);
      const large = slice > Math.PI ? 1 : 0;
      const col = COLORS[i % COLORS.length];
      slices += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${col}" stroke="var(--bg-app)" stroke-width="2"/>`;
      const pct = Math.round((val / total) * 100);
      const ly = 48 + i * 28;
      legend += `<rect x="260" y="${ly - 10}" width="14" height="14" rx="3" fill="${col}"/><text x="282" y="${ly + 1}" fill="currentColor" font-size="12" font-weight="600">${esc(spec.labels[i])}: ${val}${spec.unit || '%'} (${pct}%)</text>`;
      angle += slice;
    });
    const svg = `<svg viewBox="0 0 480 240" width="480" height="240" style="color:var(--text-main);font-family:var(--font-sans);">${slices}${legend}</svg>`;
    return wrap(svg, spec.caption || spec.title);
  }

  function renderChart(spec) {
    if (!spec) return '';
    if (spec.type === 'table') return renderTable(spec);
    if (spec.type === 'bar' || spec.type === 'histogram') return renderBarChart(spec);
    if (spec.type === 'line') return renderLineChart(spec);
    if (spec.type === 'pie') return renderPieChart(spec);
    if (spec.type === 'mixed') {
      const W = 540, H = 250, padL = 50, padR = 44, padT = 26, padB = 46;
      const iw = W - padL - padR, ih = H - padT - padB;
      const maxB = Math.ceil(Math.max(...spec.bars) * 1.2);
      const maxL = Math.ceil(Math.max(...spec.line) * 1.2);
      const gw = iw / spec.labels.length;
      let out = '';
      for (let i = 0; i <= 4; i++) {
        const y = padT + (ih * i) / 4;
        out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12"/>`;
        out += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="#f97316" font-size="10">${Math.round(maxB - (maxB * i) / 4)}</text>`;
        out += `<text x="${W - padR + 6}" y="${y + 4}" text-anchor="start" fill="#0ea5e9" font-size="10">${Math.round(maxL - (maxL * i) / 4)}</text>`;
      }
      const pts = [];
      spec.labels.forEach((lbl, i) => {
        const bh = (spec.bars[i] / maxB) * ih;
        const cx = padL + i * gw + gw / 2;
        out += `<rect x="${(cx - 16).toFixed(1)}" y="${(padT + ih - bh).toFixed(1)}" width="32" height="${bh.toFixed(1)}" rx="3" fill="#f97316" fill-opacity="0.85"/>`;
        out += `<text x="${cx.toFixed(1)}" y="${H - 22}" text-anchor="middle" fill="currentColor" font-size="11">${esc(lbl)}</text>`;
        pts.push([cx, padT + ih - (spec.line[i] / maxL) * ih]);
      });
      out += `<path d="${pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>`;
      pts.forEach((p, i) => {
        out += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="#0ea5e9"/><text x="${p[0].toFixed(1)}" y="${(p[1] - 8).toFixed(1)}" text-anchor="middle" fill="#0ea5e9" font-size="10" font-weight="700">${spec.line[i]}</text>`;
      });
      out += `<text x="${padL}" y="${H - 5}" fill="#f97316" font-size="10" font-weight="600">■ ${esc(spec.barName || 'Bar')}</text><text x="${padL + 130}" y="${H - 5}" fill="#0ea5e9" font-size="10" font-weight="600">● ${esc(spec.lineName || 'Line')}</text>`;
      return wrap(`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="color:var(--text-main);font-family:var(--font-sans);">${out}</svg>`, spec.caption);
    }
    return '';
  }

  // Named reusable SVG diagrams for lessons and questions
  const NAMED = {
    'number-tree': () => wrap(`<svg viewBox="0 0 540 220" width="540" height="220" style="color:var(--text-main);font-family:var(--font-sans);">
      <rect x="200" y="10" width="140" height="34" rx="8" fill="rgba(249,115,22,0.2)" stroke="#f97316"/><text x="270" y="31" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Real Numbers</text>
      <line x1="270" y1="44" x2="170" y2="76" stroke="currentColor" stroke-opacity="0.4"/><line x1="270" y1="44" x2="400" y2="76" stroke="currentColor" stroke-opacity="0.4"/>
      <rect x="100" y="76" width="140" height="32" rx="7" fill="rgba(14,165,233,0.18)" stroke="#0ea5e9"/><text x="170" y="96" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">Rational (p/q)</text>
      <rect x="320" y="76" width="160" height="32" rx="7" fill="rgba(139,92,246,0.18)" stroke="#8b5cf6"/><text x="400" y="96" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">Irrational (√2, π)</text>
      <line x1="170" y1="108" x2="170" y2="128" stroke="currentColor" stroke-opacity="0.4"/>
      <rect x="95" y="128" width="150" height="30" rx="7" fill="rgba(16,185,129,0.18)" stroke="#10b981"/><text x="170" y="147" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Integers (...-2,-1,0,1,2...)</text>
      <line x1="170" y1="158" x2="170" y2="176" stroke="currentColor" stroke-opacity="0.4"/>
      <rect x="50" y="176" width="130" height="30" rx="7" fill="rgba(245,158,11,0.18)" stroke="#f59e0b"/><text x="115" y="195" text-anchor="middle" fill="currentColor" font-size="11">Whole (0,1,2,3...)</text>
      <rect x="200" y="176" width="130" height="30" rx="7" fill="rgba(236,72,153,0.18)" stroke="#ec4899"/><text x="265" y="195" text-anchor="middle" fill="currentColor" font-size="11">Natural (1,2,3...)</text>
    </svg>`, 'Family Tree of Real Numbers'),

    'cp-mp-sp': () => wrap(`<svg viewBox="0 0 540 130" width="540" height="130" style="color:var(--text-main);font-family:var(--font-sans);">
      <rect x="20" y="42" width="125" height="50" rx="10" fill="rgba(14,165,233,0.18)" stroke="#0ea5e9"/><text x="82" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">CP</text><text x="82" y="81" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7">Cost Price (You pay)</text>
      <rect x="208" y="42" width="125" height="50" rx="10" fill="rgba(249,115,22,0.18)" stroke="#f97316"/><text x="270" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">MP</text><text x="270" y="81" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7">Marked / Tag Price</text>
      <rect x="395" y="42" width="125" height="50" rx="10" fill="rgba(16,185,129,0.18)" stroke="#10b981"/><text x="457" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">SP</text><text x="457" y="81" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7">Selling Price</text>
      <line x1="145" y1="67" x2="206" y2="67" stroke="#f97316" stroke-width="2"/><text x="176" y="57" text-anchor="middle" fill="#f97316" font-size="10" font-weight="700">+ Markup</text>
      <line x1="333" y1="67" x2="393" y2="67" stroke="#10b981" stroke-width="2"/><text x="363" y="57" text-anchor="middle" fill="#10b981" font-size="10" font-weight="700">− Discount</text>
      <path d="M82,92 Q270,126 457,92" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="270" y="122" text-anchor="middle" fill="#8b5cf6" font-size="10" font-weight="700">Profit = SP − CP  |  Loss = CP − SP</text>
    </svg>`, 'How Cost Price (CP), Marked Price (MP), and Selling Price (SP) Connect'),

    'alligation': () => wrap(`<svg viewBox="0 0 420 180" width="420" height="180" style="color:var(--text-main);font-family:var(--font-sans);">
      <rect x="30" y="18" width="110" height="36" rx="8" fill="rgba(14,165,233,0.18)" stroke="#0ea5e9"/><text x="85" y="40" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Cheaper (C)</text>
      <rect x="280" y="18" width="110" height="36" rx="8" fill="rgba(249,115,22,0.18)" stroke="#f97316"/><text x="335" y="40" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Dearer (D)</text>
      <rect x="155" y="72" width="110" height="36" rx="8" fill="rgba(16,185,129,0.2)" stroke="#10b981"/><text x="210" y="94" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Mean (M)</text>
      <line x1="115" y1="54" x2="175" y2="72" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
      <line x1="305" y1="54" x2="245" y2="72" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
      <line x1="175" y1="108" x2="115" y2="128" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
      <line x1="245" y1="108" x2="305" y2="128" stroke="currentColor" stroke-opacity="0.45" stroke-width="1.5"/>
      <rect x="30" y="128" width="110" height="34" rx="8" fill="var(--bg-card)" stroke="#10b981"/><text x="85" y="149" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">D − M</text>
      <rect x="280" y="128" width="110" height="34" rx="8" fill="var(--bg-card)" stroke="#10b981"/><text x="335" y="149" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700">M − C</text>
      <text x="210" y="150" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Ratio</text>
    </svg>`, 'Alligation Cross Rule: Cheaper Qty : Dearer Qty = (D − M) : (M − C)'),

    'si-vs-ci': () => renderLineChart({
      labels: ['Yr 0', 'Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5'],
      values: [[1000, 1100, 1200, 1300, 1400, 1500], [1000, 1100, 1210, 1331, 1464, 1611]],
      seriesNames: ['Simple Interest (10%)', 'Compound Interest (10%)'],
      min: 950,
      max: 1700,
      caption: 'Growth of ₹1,000 at 10% per year: SI grows in a straight line; CI bends upward (interest on interest).'
    }),

    'tsd-relative': () => wrap(`<svg viewBox="0 0 540 150" width="540" height="150" style="color:var(--text-main);font-family:var(--font-sans);">
      <rect x="18" y="14" width="242" height="122" rx="10" fill="rgba(14,165,233,0.1)" stroke="#0ea5e9"/>
      <text x="139" y="36" text-anchor="middle" fill="#0ea5e9" font-size="12" font-weight="700">Opposite Directions (Add)</text>
      <line x1="44" y1="74" x2="115" y2="74" stroke="#f97316" stroke-width="4"/><polygon points="115,67 129,74 115,81" fill="#f97316"/>
      <line x1="232" y1="74" x2="161" y2="74" stroke="#10b981" stroke-width="4"/><polygon points="161,67 147,74 161,81" fill="#10b981"/>
      <text x="139" y="114" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">Relative Speed = S₁ + S₂</text>
      <rect x="280" y="14" width="242" height="122" rx="10" fill="rgba(249,115,22,0.1)" stroke="#f97316"/>
      <text x="401" y="36" text-anchor="middle" fill="#f97316" font-size="12" font-weight="700">Same Direction (Subtract)</text>
      <line x1="305" y1="64" x2="415" y2="64" stroke="#f97316" stroke-width="4"/><polygon points="415,57 429,64 415,71" fill="#f97316"/>
      <line x1="305" y1="86" x2="375" y2="86" stroke="#10b981" stroke-width="4"/><polygon points="375,79 389,86 375,93" fill="#10b981"/>
      <text x="401" y="114" text-anchor="middle" fill="currentColor" font-size="12" font-weight="600">Relative Speed = |S₁ − S₂|</text>
    </svg>`, 'Relative Speed Rule for Trains, Cars, and Runners'),

    'geometry-shapes': () => wrap(`<svg viewBox="0 0 540 160" width="540" height="160" style="color:var(--text-main);font-family:var(--font-sans);">
      <polygon points="30,115 110,115 70,40" fill="rgba(249,115,22,0.18)" stroke="#f97316" stroke-width="2"/>
      <text x="70" y="138" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Triangle (½bh)</text>
      <rect x="145" y="45" width="90" height="70" fill="rgba(14,165,233,0.18)" stroke="#0ea5e9" stroke-width="2"/>
      <text x="190" y="138" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Rectangle (l×b)</text>
      <circle cx="310" cy="80" r="38" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2"/>
      <line x1="310" y1="80" x2="348" y2="80" stroke="#10b981" stroke-width="1.5"/><text x="329" y="75" text-anchor="middle" fill="currentColor" font-size="10">r</text>
      <text x="310" y="138" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Circle (πr²)</text>
      <rect x="395" y="50" width="95" height="62" rx="6" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" stroke-width="2"/>
      <ellipse cx="442" cy="50" rx="47" ry="12" fill="rgba(139,92,246,0.28)" stroke="#8b5cf6" stroke-width="2"/>
      <ellipse cx="442" cy="112" rx="47" ry="12" fill="none" stroke="#8b5cf6" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="442" y="142" text-anchor="middle" fill="currentColor" font-size="11" font-weight="600">Cylinder (πr²h)</text>
    </svg>`, 'Core 2D & 3D Geometry Shapes Used in Mensuration'),

    'cards-deck': () => wrap(`<svg viewBox="0 0 540 120" width="540" height="120" style="color:var(--text-main);font-family:var(--font-sans);">
      <rect x="18" y="16" width="115" height="88" rx="8" fill="var(--bg-card)" stroke="#f43f5e"/><text x="75" y="48" text-anchor="middle" fill="#f43f5e" font-size="24">♥</text><text x="75" y="70" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Hearts (13)</text><text x="75" y="88" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7">Red</text>
      <rect x="148" y="16" width="115" height="88" rx="8" fill="var(--bg-card)" stroke="#f43f5e"/><text x="205" y="48" text-anchor="middle" fill="#f43f5e" font-size="24">♦</text><text x="205" y="70" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Diamonds (13)</text><text x="205" y="88" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7">Red</text>
      <rect x="278" y="16" width="115" height="88" rx="8" fill="var(--bg-card)" stroke="currentColor" stroke-opacity="0.4"/><text x="335" y="48" text-anchor="middle" fill="currentColor" font-size="24">♠</text><text x="335" y="70" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Spades (13)</text><text x="335" y="88" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7">Black</text>
      <rect x="408" y="16" width="115" height="88" rx="8" fill="var(--bg-card)" stroke="currentColor" stroke-opacity="0.4"/><text x="465" y="48" text-anchor="middle" fill="currentColor" font-size="24">♣</text><text x="465" y="70" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Clubs (13)</text><text x="465" y="88" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.7">Black</text>
    </svg>`, 'Standard 52-Card Deck: 26 Red + 26 Black | 12 Face Cards (J, Q, K × 4) | 4 Aces'),

    'compass': () => wrap(`<svg viewBox="0 0 280 240" width="280" height="240" style="color:var(--text-main);font-family:var(--font-sans);">
      <circle cx="140" cy="120" r="82" fill="rgba(14,165,233,0.08)" stroke="#0ea5e9" stroke-width="1.5"/>
      <line x1="140" y1="30" x2="140" y2="210" stroke="currentColor" stroke-opacity="0.35"/>
      <line x1="50" y1="120" x2="230" y2="120" stroke="currentColor" stroke-opacity="0.35"/>
      <line x1="82" y1="62" x2="198" y2="178" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,3"/>
      <line x1="198" y1="62" x2="82" y2="178" stroke="currentColor" stroke-opacity="0.2" stroke-dasharray="4,3"/>
      <text x="140" y="20" text-anchor="middle" fill="#f97316" font-size="13" font-weight="800">N (North)</text>
      <text x="140" y="230" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">S (South)</text>
      <text x="242" y="124" text-anchor="start" fill="currentColor" font-size="12" font-weight="700">E</text>
      <text x="36" y="124" text-anchor="end" fill="currentColor" font-size="12" font-weight="700">W</text>
      <text x="206" y="58" fill="#10b981" font-size="10" font-weight="700">NE</text>
      <text x="64" y="58" fill="#10b981" font-size="10" font-weight="700">NW</text>
      <text x="206" y="190" fill="#10b981" font-size="10" font-weight="700">SE</text>
      <text x="64" y="190" fill="#10b981" font-size="10" font-weight="700">SW</text>
    </svg>`, '8-Point Compass: Right turn = 90° Clockwise | Left turn = 90° Anti-clockwise'),

    'venn-syllogism': () => wrap(`<svg viewBox="0 0 540 145" width="540" height="145" style="color:var(--text-main);font-family:var(--font-sans);">
      <g transform="translate(0,0)">
        <circle cx="88" cy="66" r="46" fill="rgba(14,165,233,0.14)" stroke="#0ea5e9" stroke-width="2"/>
        <circle cx="88" cy="76" r="24" fill="rgba(249,115,22,0.28)" stroke="#f97316" stroke-width="2"/>
        <text x="88" y="38" text-anchor="middle" fill="#0ea5e9" font-size="10" font-weight="700">B</text>
        <text x="88" y="80" text-anchor="middle" fill="#f97316" font-size="10" font-weight="700">A</text>
        <text x="88" y="132" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">All A are B</text>
      </g>
      <g transform="translate(182,0)">
        <circle cx="68" cy="66" r="36" fill="rgba(249,115,22,0.18)" stroke="#f97316" stroke-width="2"/>
        <circle cx="108" cy="66" r="36" fill="rgba(14,165,233,0.18)" stroke="#0ea5e9" stroke-width="2"/>
        <text x="54" y="70" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">A</text>
        <text x="122" y="70" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">B</text>
        <text x="88" y="132" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Some A are B</text>
      </g>
      <g transform="translate(364,0)">
        <circle cx="48" cy="66" r="32" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="2"/>
        <circle cx="128" cy="66" r="32" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2"/>
        <text x="48" y="70" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">A</text>
        <text x="128" y="70" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">B</text>
        <text x="88" y="132" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">No A is B</text>
      </g>
    </svg>`, 'Basic Syllogism Venn Diagrams: Always draw the simplest overlap first.'),

    'seating-circle': () => wrap(`<svg viewBox="0 0 320 220" width="320" height="220" style="color:var(--text-main);font-family:var(--font-sans);">
      <circle cx="160" cy="110" r="68" fill="rgba(249,115,22,0.08)" stroke="#f97316" stroke-width="2"/>
      ${[['A',160,34],['B',214,56],['C',236,110],['D',214,164],['E',160,186],['F',106,164],['G',84,110],['H',106,56]]
        .map(([l,x,y]) => `<circle cx="${x}" cy="${y}" r="14" fill="var(--bg-card)" stroke="#0ea5e9" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">${l}</text>`).join('')}
      <text x="160" y="106" text-anchor="middle" fill="currentColor" font-size="10" font-weight="600">Facing Center</text>
      <text x="160" y="121" text-anchor="middle" fill="#10b981" font-size="9">Left = Clockwise ↻</text>
    </svg>`, 'Circular Seating (8 seats): Facing center means Left is Clockwise and Right is Anti-clockwise.'),

    'family-tree': () => wrap(`<svg viewBox="0 0 460 190" width="460" height="190" style="color:var(--text-main);font-family:var(--font-sans);">
      <rect x="115" y="12" width="90" height="32" rx="6" fill="rgba(14,165,233,0.2)" stroke="#0ea5e9"/><text x="160" y="32" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Father (+)</text>
      <line x1="205" y1="28" x2="255" y2="28" stroke="#f97316" stroke-width="2.5"/><text x="230" y="21" text-anchor="middle" fill="#f97316" font-size="10">=</text>
      <circle cx="290" cy="28" r="20" fill="rgba(236,72,153,0.2)" stroke="#ec4899"/><text x="290" y="32" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">Mom(−)</text>
      <line x1="230" y1="28" x2="230" y2="85" stroke="currentColor" stroke-opacity="0.45"/>
      <line x1="120" y1="85" x2="340" y2="85" stroke="currentColor" stroke-opacity="0.45"/>
      <line x1="120" y1="85" x2="120" y2="115" stroke="currentColor" stroke-opacity="0.45"/>
      <line x1="340" y1="85" x2="340" y2="115" stroke="currentColor" stroke-opacity="0.45"/>
      <rect x="75" y="115" width="90" height="32" rx="6" fill="rgba(14,165,233,0.2)" stroke="#0ea5e9"/><text x="120" y="135" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Son (+)</text>
      <circle cx="340" cy="131" r="22" fill="rgba(236,72,153,0.2)" stroke="#ec4899"/><text x="340" y="135" text-anchor="middle" fill="currentColor" font-size="10" font-weight="700">Dau (−)</text>
      <text x="230" y="176" text-anchor="middle" fill="currentColor" font-size="10" fill-opacity="0.75">Box (+) = Male  |  Circle (−) = Female  |  = Married  |  Vertical line = Next Generation</text>
    </svg>`, 'Standard Family Tree Symbols for Solving Blood Relations'),

    'clock-face': () => wrap(`<svg viewBox="0 0 220 220" width="220" height="220" style="color:var(--text-main);font-family:var(--font-sans);">
      <circle cx="110" cy="110" r="88" fill="var(--bg-card)" stroke="#f97316" stroke-width="3"/>
      <text x="110" y="42" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">12</text>
      <text x="180" y="115" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">3</text>
      <text x="110" y="188" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">6</text>
      <text x="40" y="115" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">9</text>
      <line x1="110" y1="110" x2="110" y2="54" stroke="#0ea5e9" stroke-width="3" stroke-linecap="round"/>
      <line x1="110" y1="110" x2="152" y2="110" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>
      <path d="M110,82 A28,28 0 0,1 138,110" fill="none" stroke="#10b981" stroke-width="2"/>
      <text x="136" y="88" fill="#10b981" font-size="11" font-weight="700">90°</text>
      <circle cx="110" cy="110" r="4" fill="currentColor"/>
    </svg>`, 'Clock Angle at 3:00 = 90° | Formula: |30H − 5.5M|'),

    'nonverbal-mirror': () => wrap(`<svg viewBox="0 0 460 120" width="460" height="120" style="color:var(--text-main);font-family:var(--font-sans);">
      <rect x="20" y="20" width="100" height="72" rx="8" fill="var(--bg-card)" stroke="#0ea5e9"/>
      <polygon points="45,76 45,36 88,56" fill="#f97316"/><text x="70" y="109" text-anchor="middle" fill="currentColor" font-size="11">Original</text>
      <line x1="150" y1="10" x2="150" y2="104" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5,4"/>
      <rect x="180" y="20" width="100" height="72" rx="8" fill="var(--bg-card)" stroke="#10b981"/>
      <polygon points="255,76 255,36 212,56" fill="#f97316"/><text x="230" y="109" text-anchor="middle" fill="currentColor" font-size="11">Mirror (L↔R)</text>
      <rect x="330" y="20" width="100" height="72" rx="8" fill="var(--bg-card)" stroke="#8b5cf6"/>
      <polygon points="355,36 355,76 398,56" fill="#8b5cf6"/><text x="380" y="109" text-anchor="middle" fill="currentColor" font-size="11">Water (T↔B)</text>
    </svg>`, 'Non-Verbal Rule: Mirror flips Left ↔ Right; Water flips Top ↔ Bottom.')
  };

  function render(diagramId) {
    if (!diagramId) return '';
    const fn = NAMED[diagramId];
    return fn ? fn() : '';
  }

  return { render, renderChart, renderTable };
})();
