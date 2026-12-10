import { writeFileSync, mkdirSync } from 'node:fs';

const USER = 'Fernixp';
const OUT = new URL('../assets/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const themes = {
  light: { bg: '#ffffff', panel: '#f7f7f5', ink: '#0f172a', dim: '#5b6274', soft: '#8a90a0', line: 'rgba(15,23,42,0.10)', grid: 'rgba(15,23,42,0.05)', node: '#ffffff', core: '#0f172a', coreInk: '#ffffff', pulse: '#16a34a', glow: 'rgba(22,163,74,0.18)', levels: ['rgba(15,23,42,0.18)', '#9be9a8', '#40c463', '#30a14e', '#216e39'] },
  dark: { bg: '#0d1117', panel: '#161b22', ink: '#e6edf3', dim: '#9aa4b2', soft: '#6e7681', line: 'rgba(255,255,255,0.10)', grid: 'rgba(255,255,255,0.045)', node: '#161b22', core: '#e6edf3', coreInk: '#0d1117', pulse: '#3fb950', glow: 'rgba(63,185,80,0.22)', levels: ['rgba(255,255,255,0.16)', '#0e4429', '#006d32', '#26a641', '#39d353'] },
};
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const save = (name, svg) => writeFileSync(new URL(name, OUT), svg.replace(/\n\s+/g, '\n'));

async function contributions() {
  const html = await (await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'User-Agent': 'profile-readme-build' } })).text();
  const tips = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)].map((m) => [m[1], m[2]]));
  const days = [...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"[^>]*data-level="(\d)"/g)]
    .map(([, date, id, level]) => ({ date, level: Number(level), count: Number((tips[id] || '').match(/^([\d,]+) contribution/)?.[1]?.replace(/,/g, '') || 0) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 300) throw new Error('No se pudo leer el calendario de contribuciones');
  return days;
}

function terminal(t, total) {
  const W = 840, CH = 8.43, LH = 22, X = 28, Y0 = 78;
  const lines = [
    { cmd: 'whoami' },
    { out: [['Luis Fernando Patiño Nina', 'ink'], [' — full stack developer · La Paz, Bolivia', 'dim']] },
    { gap: true },
    { cmd: 'cat stack.txt' },
    { out: [['backend   ', 'soft'], ['Node.js · NestJS · Laravel · PHP', 'ink']] },
    { out: [['frontend  ', 'soft'], ['React · TypeScript · Next.js · Tailwind CSS', 'ink']] },
    { out: [['data      ', 'soft'], ['PostgreSQL · MySQL · SQLite', 'ink']] },
    { out: [['infra     ', 'soft'], ['Docker · Linux · Nginx · Git', 'ink']] },
    { gap: true },
    { cmd: 'uptime' },
    { out: [['en producción desde 2023 · ', 'dim'], [`${total.toLocaleString('en-US')} contribuciones en el último año`, 'ink']] },
  ];
  let y = Y0, time = 0.5, body = '', defs = '';
  lines.forEach((l, i) => {
    if (l.gap) { y += 10; return; }
    if (l.cmd) {
      const n = l.cmd.length, w = n * CH + 2, dur = n * 0.055;
      defs += `<clipPath id="c${i}"><rect x="${X + 2 * CH}" y="${y - 16}" height="22" width="0"><animate attributeName="width" from="0" to="${w}" begin="${time}s" dur="${dur}s" fill="freeze" calcMode="discrete" values="${Array.from({ length: n + 1 }, (_, k) => (k * CH).toFixed(1)).join(';')}"/></rect></clipPath>`;
      body += `<g opacity="0"><animate attributeName="opacity" to="1" begin="${time - 0.2}s" dur="0.01s" fill="freeze"/><text x="${X}" y="${y}" fill="${t.pulse}">$</text></g>`;
      body += `<text x="${X + 2 * CH}" y="${y}" fill="${t.ink}" clip-path="url(#c${i})">${esc(l.cmd)}</text>`;
      time += dur + 0.35;
    } else {
      const col = / {2,}$/.test(l.out[0][0]);
      const spans = l.out.map(([s, c], k) => `<tspan fill="${t[c]}"${col && k === 1 ? ` x="${X + 10 * CH}"` : ''}>${esc(col && k === 0 ? s.trimEnd() : s)}</tspan>`).join('');
      body += `<text x="${X}" y="${y}" opacity="0">${spans}<animate attributeName="opacity" to="1" begin="${time}s" dur="0.15s" fill="freeze"/></text>`;
      time += 0.12;
    }
    y += LH;
  });
  time += 0.3;
  body += `<g opacity="0"><animate attributeName="opacity" to="1" begin="${time}s" dur="0.01s" fill="freeze"/><text x="${X}" y="${y + 10}" fill="${t.pulse}">$</text>
    <rect x="${X + 2 * CH}" y="${y - 5}" width="${CH}" height="18" fill="${t.ink}"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.5;1" dur="1.1s" begin="${time}s" repeatCount="indefinite"/></rect></g>`;
  const H = y + 38;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Terminal: Luis Fernando Patiño Nina, full stack developer en La Paz, Bolivia">
    <defs>${defs}</defs>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    <path d="M0.5 40.5h${W - 1}" stroke="${t.line}"/>
    <g fill="${t.line}"><circle cx="24" cy="20.5" r="5.5"/><circle cx="42" cy="20.5" r="5.5"/><circle cx="60" cy="20.5" r="5.5"/></g>
    <text x="${W / 2}" y="25" text-anchor="middle" font-family="${MONO}" font-size="12" fill="${t.soft}">fernando@la-paz: ~</text>
    <g font-family="${MONO}" font-size="14" xml:space="preserve">${body}</g>
  </svg>`;
}

function flow(t) {
  const W = 840, H = 300;
  const left = [['Web', 70], ['Móvil', 150], ['Dispositivos', 230]];
  const right = [['Base de datos', 90], ['Notificaciones', 150], ['Reportes', 210]];
  const cx = W / 2, cy = 150, lx = 150, rx = W - 150;
  const node = (x, y, label) => `<g><rect x="${x - 66}" y="${y - 19}" width="132" height="38" rx="10" fill="${t.node}" stroke="${t.line}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="${SANS}" font-size="13" fill="${t.dim}">${label}</text></g>`;
  const curve = (x1, y1, x2, y2) => `M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
  let paths = '', dots = '';
  const all = [
    ...left.map(([, y], i) => ({ d: curve(lx + 66, y, cx - 54, cy), delay: i * 0.7 })),
    ...right.map(([, y], i) => ({ d: curve(cx + 54, cy, rx - 66, y), delay: 1.1 + i * 0.7 })),
  ];
  all.forEach(({ d, delay }, i) => {
    paths += `<path id="p${i}" d="${d}" fill="none" stroke="${t.line}" stroke-width="1.5"/>`;
    dots += `<circle r="3.5" fill="${t.ink}" opacity="0"><animateMotion dur="2.4s" begin="${delay}s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.4 0 0.2 1"><mpath href="#p${i}"/></animateMotion><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="2.4s" begin="${delay}s" repeatCount="indefinite"/></circle>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama animado: web, móvil y dispositivos envían datos a una API, que los guarda y genera notificaciones y reportes">
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    ${paths}${dots}
    ${left.map(([l, y]) => node(lx, y, l)).join('')}${right.map(([l, y]) => node(rx, y, l)).join('')}
    <circle cx="${cx}" cy="${cy}" r="54" fill="${t.glow}" opacity="0.5"><animate attributeName="r" values="46;58;46" dur="3s" repeatCount="indefinite"/></circle>
    <rect x="${cx - 54}" y="${cy - 26}" width="108" height="52" rx="14" fill="${t.core}"/>
    <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="${MONO}" font-size="15" font-weight="600" fill="${t.coreInk}">API</text>
  </svg>`;
}

function pulse(t, days) {
  const W = 840, H = 280, X0 = 28, X1 = W - 28, BASE = 196, AMP = 104, DRAW = 5, START = 0.3;
  const f = (n) => n.toFixed(1);
  const mes = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const max = Math.max(...days.map((d) => d.count), 1);
  const step = (X1 - X0) / days.length;
  const height = (c) => AMP * (0.06 + 0.94 * (c / max) ** 0.75);
  const traces = [[], [], [], [], []];
  days.forEach((d, i) => {
    const x = X0 + i * step;
    if (!d.count) return traces[0].push(`M${f(x)} ${BASE}H${f(x + step)}`);
    const a = height(d.count);
    traces[Math.max(d.level, 1)].push(`M${f(x)} ${BASE}L${f(x + step * 0.4)} ${f(BASE - a)}L${f(x + step * 0.75)} ${f(BASE + a * 0.1)}L${f(x + step)} ${BASE}`);
  });
  const total = days.reduce((a, d) => a + d.count, 0);
  const active = days.filter((d) => d.count).length;
  const bestIndex = days.findIndex((d) => d.count === max);
  const best = days[bestIndex];
  const bx = X0 + bestIndex * step + step * 0.4, by = BASE - height(max);
  const bestAt = START + DRAW * (bestIndex / days.length);
  const bestLabel = `${max} · ${Number(best.date.slice(8))} ${mes[Number(best.date.slice(5, 7)) - 1]}`;
  let months = '', last = -1;
  days.forEach((d, i) => {
    const m = Number(d.date.slice(5, 7)) - 1;
    if (m !== last && d.date.slice(8) <= '07' && i > 3 && i < days.length - 20) months += `<text x="${f(X0 + i * step)}" y="${BASE + 34}" font-family="${MONO}" font-size="11" fill="${t.soft}">${mes[m]}</text>`;
    last = m;
  });
  let grid = '';
  for (let x = X0; x <= X1; x += 21.2) grid += `<path d="M${f(x)} 74V${BASE + 18}" stroke="${t.grid}"/>`;
  for (let y = 74; y <= BASE + 18; y += 20) grid += `<path d="M${X0} ${y}H${X1}" stroke="${t.grid}"/>`;
  const stat = (x, label, value) => `<text x="${x}" y="34" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.soft}">${label}</text><text x="${x}" y="54" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="600" fill="${t.ink}">${value}</text>`;
  const legend = t.levels.map((c, k) => `<rect x="${W - 150 + k * 15}" y="${H - 31}" width="11" height="11" rx="2.5" fill="${c}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Contribuciones de los últimos 12 meses como un electrocardiograma: ${total} en total, ${active} días activos, mejor día ${bestLabel}">
    <defs><clipPath id="sweep"><rect x="${X0 - 2}" y="60" height="${BASE}" width="0"><animate attributeName="width" from="0" to="${X1 - X0 + 4}" begin="${START}s" dur="${DRAW}s" fill="freeze"/></rect></clipPath>
    <linearGradient id="scan" x1="0" x2="1"><stop offset="0" stop-color="${t.pulse}" stop-opacity="0"/><stop offset="1" stop-color="${t.pulse}" stop-opacity="0.35"/></linearGradient></defs>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    <circle cx="34" cy="31" r="4" fill="${t.pulse}"><animate attributeName="opacity" values="1;0.25;1" dur="1.2s" repeatCount="indefinite"/></circle>
    <text x="46" y="35" font-family="${MONO}" font-size="12" fill="${t.dim}">pulso · contribuciones de los últimos 12 meses</text>
    ${stat(W - 28, 'mejor día', max)}${stat(W - 128, 'días activos', active)}${stat(W - 238, 'total', total.toLocaleString('en-US'))}
    ${grid}
    <g clip-path="url(#sweep)" fill="none" stroke-linejoin="round" stroke-linecap="round">
      ${traces.map((d, k) => d.length ? `<path d="${d.join('')}" stroke="${t.levels[k]}" stroke-width="${k === 4 ? 1.8 : 1.4}"/>` : '').join('')}
    </g>
    <rect y="66" width="34" height="${BASE - 48}" fill="url(#scan)" opacity="0"><animate attributeName="x" from="${X0 - 34}" to="${X1 - 32}" begin="${START}s" dur="${DRAW}s" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.02;0.97;1" begin="${START}s" dur="${DRAW}s" fill="freeze"/></rect>
    <g opacity="0"><animate attributeName="opacity" to="1" begin="${bestAt + 0.1}s" dur="0.3s" fill="freeze"/>
      <circle cx="${f(bx)}" cy="${f(by)}" r="3.5" fill="${t.levels[4]}"/>
      <text x="${f(bx)}" y="${f(by - 10)}" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="600" fill="${t.ink}">${bestLabel}</text></g>
    ${months}
    <text x="${W - 158}" y="${H - 21}" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.soft}">menos</text>${legend}
    <text x="${W - 70}" y="${H - 21}" font-family="${MONO}" font-size="11" fill="${t.soft}">más</text>
  </svg>`;
}

const days = await contributions();
const total = days.reduce((a, d) => a + d.count, 0);
for (const [name, t] of Object.entries(themes)) {
  save(`terminal-${name}.svg`, terminal(t, total));
  save(`flujo-${name}.svg`, flow(t));
  save(`pulso-${name}.svg`, pulse(t, days));
}
console.log(`Listo: ${days.length} días, ${total} contribuciones.`);
