// Genera los SVG animados del perfil (claro y oscuro) en assets/.
// - terminal: presentación que se escribe sola
// - flujo: datos que viajan por un sistema (etiquetas genéricas)
// - pulso: contribuciones del último año dibujadas como un electrocardiograma
// Sin dependencias: node scripts/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const USER = 'Fernixp';
const OUT = new URL('../assets/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const themes = {
  light: { bg: '#ffffff', panel: '#f7f7f5', ink: '#0f172a', dim: '#5b6274', soft: '#8a90a0', line: 'rgba(15,23,42,0.10)', grid: 'rgba(15,23,42,0.05)', node: '#ffffff', core: '#0f172a', coreInk: '#ffffff', pulse: '#16a34a', glow: 'rgba(22,163,74,0.18)' },
  dark: { bg: '#0d1117', panel: '#161b22', ink: '#e6edf3', dim: '#9aa4b2', soft: '#6e7681', line: 'rgba(255,255,255,0.10)', grid: 'rgba(255,255,255,0.045)', node: '#161b22', core: '#e6edf3', coreInk: '#0d1117', pulse: '#3fb950', glow: 'rgba(63,185,80,0.22)' },
};
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const save = (name, svg) => writeFileSync(new URL(name, OUT), svg.replace(/\n\s+/g, '\n'));

// ---------- Datos: calendario público de contribuciones ----------
async function contributions() {
  const html = await (await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'User-Agent': 'profile-readme-build' } })).text();
  const tips = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)].map((m) => [m[1], m[2]]));
  const days = [...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)]
    .map(([, date, id]) => ({ date, count: Number((tips[id] || '').match(/^([\d,]+) contribution/)?.[1]?.replace(/,/g, '') || 0) }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 300) throw new Error('No se pudo leer el calendario de contribuciones');
  return days;
}

// ---------- 1. Terminal ----------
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
      // Las etiquetas terminadas en espacios son una columna: la segunda parte se alinea con x fijo.
      const col = / {2,}$/.test(l.out[0][0]);
      const spans = l.out.map(([s, c], k) => `<tspan fill="${t[c]}"${col && k === 1 ? ` x="${X + 10 * CH}"` : ''}>${esc(col && k === 0 ? s.trimEnd() : s)}</tspan>`).join('');
      body += `<text x="${X}" y="${y}" opacity="0">${spans}<animate attributeName="opacity" to="1" begin="${time}s" dur="0.15s" fill="freeze"/></text>`;
      time += 0.12;
    }
    y += LH;
  });
  time += 0.3;
  // Prompt final con cursor que parpadea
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

// ---------- 2. Flujo de datos ----------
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
    <text x="28" y="34" font-family="${MONO}" font-size="12" fill="${t.soft}">// cómo viajan los datos</text>
    ${paths}${dots}
    ${left.map(([l, y]) => node(lx, y, l)).join('')}${right.map(([l, y]) => node(rx, y, l)).join('')}
    <circle cx="${cx}" cy="${cy}" r="54" fill="${t.glow}" opacity="0.5"><animate attributeName="r" values="46;58;46" dur="3s" repeatCount="indefinite"/></circle>
    <rect x="${cx - 54}" y="${cy - 26}" width="108" height="52" rx="14" fill="${t.core}"/>
    <text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="${MONO}" font-size="15" font-weight="600" fill="${t.coreInk}">API</text>
  </svg>`;
}

// ---------- 3. Pulso: contribuciones como electrocardiograma ----------
function pulse(t, days) {
  const W = 840, H = 250, X0 = 28, X1 = W - 28, BASE = 168, AMP = 82;
  // Un latido por semana: la altura depende de las contribuciones de esa semana.
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  const sums = weeks.map((w) => w.reduce((a, d) => a + d.count, 0));
  const max = Math.max(...sums, 1);
  const bw = (X1 - X0) / weeks.length;
  let d = `M${X0} ${BASE}`;
  sums.forEach((s, i) => {
    const x = X0 + i * bw, k = s ? 0.18 + 0.82 * Math.sqrt(s / max) : 0, a = AMP * k;
    if (!s) { d += ` L${(x + bw).toFixed(1)} ${BASE}`; return; }
    const p = (f, dy) => ` L${(x + bw * f).toFixed(1)} ${(BASE - dy).toFixed(1)}`;
    d += p(0.18, 0) + p(0.26, a * 0.08) + p(0.34, 0) + p(0.42, -a * 0.12) + p(0.5, a) + p(0.58, -a * 0.28) + p(0.64, 0) + p(0.78, a * 0.14) + p(0.88, 0) + p(1, 0);
  });
  const total = sums.reduce((a, b) => a + b, 0);
  const active = days.filter((x) => x.count).length;
  const best = Math.max(...days.map((x) => x.count));
  // Meses debajo del trazo
  const mes = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  let months = '', last = -1;
  weeks.forEach((w, i) => {
    const m = Number(w[0].date.slice(5, 7)) - 1;
    if (m !== last && i > 0 && i < weeks.length - 2) months += `<text x="${(X0 + i * bw).toFixed(1)}" y="${BASE + 44}" font-family="${MONO}" font-size="11" fill="${t.soft}">${mes[m]}</text>`;
    last = m;
  });
  let grid = '';
  for (let x = X0; x <= X1; x += 20) grid += `<path d="M${x} 64V${BASE + 26}" stroke="${t.grid}"/>`;
  for (let y = 64; y <= BASE + 26; y += 20) grid += `<path d="M${X0} ${y}H${X1}" stroke="${t.grid}"/>`;
  const stat = (x, label, value) => `<text x="${x}" y="34" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.soft}">${label}</text><text x="${x}" y="54" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="600" fill="${t.ink}">${value}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Contribuciones del último año dibujadas como un electrocardiograma: ${total} en total">
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    <g><circle cx="34" cy="31" r="4" fill="${t.pulse}"><animate attributeName="opacity" values="1;0.25;1" dur="1.2s" repeatCount="indefinite"/></circle>
    <text x="46" y="35" font-family="${MONO}" font-size="12" fill="${t.dim}">pulso · contribuciones de los últimos 12 meses</text></g>
    ${stat(W - 28, 'mejor día', best)}${stat(W - 128, 'días activos', active)}${stat(W - 238, 'total', total.toLocaleString('en-US'))}
    ${grid}
    <path d="M${X0} ${BASE}H${X1}" stroke="${t.line}"/>
    <path id="ecg" d="${d}" fill="none" stroke="${t.pulse}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1">
      <animate attributeName="stroke-dashoffset" from="1" to="0" dur="5s" begin="0.3s" fill="freeze"/>
    </path>
    <circle r="7" fill="${t.glow}" opacity="0"><set attributeName="opacity" to="1" begin="0.3s"/><animateMotion dur="5s" begin="0.3s" fill="freeze"><mpath href="#ecg"/></animateMotion></circle>
    <circle r="3" fill="${t.pulse}" opacity="0"><set attributeName="opacity" to="1" begin="0.3s"/><animateMotion dur="5s" begin="0.3s" fill="freeze"><mpath href="#ecg"/></animateMotion>
      <animate attributeName="opacity" values="1;0.3;1" dur="1.2s" begin="5.3s" repeatCount="indefinite"/></circle>
    ${months}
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
