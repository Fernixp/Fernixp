import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const USER = 'Fernixp';
const OUT = new URL('../assets/', import.meta.url);
const ICONS = JSON.parse(readFileSync(new URL('./icons.json', import.meta.url)));
const STACK = ['Node.js', 'NestJS', 'Laravel', 'PHP', 'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'Git'];
const FORTUNES = [
  'Primero que funcione, después que sea bonito, al final que sea rápido.',
  'El mejor código es el que no tuviste que escribir.',
  'Un buen nombre de variable ahorra un comentario.',
  'Si duele, hazlo más seguido: deploys, tests y merges.',
  'Los bugs no desaparecen solos; solo se esconden mejor.',
  'Funciona en mi máquina no es un entregable.',
  'Leer código ajeno es la mitad del oficio.',
  'Un commit pequeño se revisa; uno gigante se aprueba con fe.',
  'La deuda técnica también cobra intereses.',
  'Antes de optimizar, mide.',
  'El usuario no lee el manual; diseña para eso.',
  'Automatiza lo que haces por tercera vez.',
  'Un test que nunca falla no está probando nada.',
  'El código se escribe una vez y se lee cien.',
  'Si no está en producción, todavía no existe.',
  'Simple no es fácil, pero siempre vale la pena.',
  'Los logs de hoy son las respuestas de mañana.',
  'Borrar código también es progreso.',
  'Una buena pregunta ahorra horas de depuración.',
  'Haz que el cambio fácil sea posible, y luego haz el cambio fácil.',
  'Backups que no se prueban son solo esperanza.',
  'El viernes en la tarde no se despliega.',
  'Cada error 500 cuenta una historia.',
  'Documenta el porqué; el qué ya lo dice el código.',
  'Nombrar cosas sigue siendo lo más difícil.',
  'Menos dependencias, menos sorpresas.',
  'Cerrar un ticket no es lo mismo que resolver un problema.',
  'La mejor arquitectura es la que el equipo entiende.',
  'Cuando todo es prioridad, nada lo es.',
  'Escucha al usuario, pero mira lo que hace.',
  'Un café, un commit, repetir.',
];
const fortuneOfToday = () => FORTUNES[Math.floor(Date.now() / 86400000) % FORTUNES.length];
export const LINKS = { linkedin: 'https://www.linkedin.com/in/fernando-nina-inc/', web: 'https://fernando-nina.netlify.app' };
mkdirSync(OUT, { recursive: true });

const themes = {
  light: { bg: '#ffffff', panel: '#f7f7f5', ink: '#0f172a', dim: '#5b6274', soft: '#8a90a0', line: 'rgba(15,23,42,0.10)', grid: 'rgba(15,23,42,0.05)', node: '#ffffff', core: '#0f172a', coreInk: '#ffffff', pulse: '#16a34a', glow: 'rgba(22,163,74,0.18)', tile: ['#ffffff', '#eef0f3'], tileLine: 'rgba(15,23,42,0.10)', glass: { tint: 'rgba(255,255,255,0.55)', rim: 0.95, sheen: 0.55, orbs: 0.42, shadow: 0.10 }, empty: '#ebedf0', levels: ['rgba(15,23,42,0.18)', '#9be9a8', '#40c463', '#30a14e', '#216e39'] },
  dark: { bg: '#0d1117', panel: '#161b22', ink: '#e6edf3', dim: '#9aa4b2', soft: '#6e7681', line: 'rgba(255,255,255,0.10)', grid: 'rgba(255,255,255,0.045)', node: '#161b22', core: '#e6edf3', coreInk: '#0d1117', pulse: '#3fb950', glow: 'rgba(63,185,80,0.22)', tile: ['#262d37', '#1a1f27'], tileLine: 'rgba(255,255,255,0.08)', glass: { tint: 'rgba(22,27,34,0.58)', rim: 0.28, sheen: 0.07, orbs: 0.5, shadow: 0.45 }, empty: '#161b22', levels: ['rgba(255,255,255,0.16)', '#0e4429', '#006d32', '#26a641', '#39d353'] },
};
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const save = (name, svg) => writeFileSync(new URL(name, OUT), svg.replace(/\n\s+/g, '\n'));

const TODAY = new Date().toISOString().slice(0, 10);
const YEAR = Number(TODAY.slice(0, 4));
const FIRST_YEAR = 2020, MIN_YEAR_TOTAL = 30;
const sum = (days) => days.reduce((a, d) => a + d.count, 0);

async function contributions(year) {
  const html = await (await fetch(`https://github.com/users/${USER}/contributions?from=${year}-01-01&to=${year}-12-31`, { headers: { 'User-Agent': 'profile-readme-build' } })).text();
  const tips = Object.fromEntries([...html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)].map((m) => [m[1], m[2]]));
  const days = [...html.matchAll(/data-date="([\d-]+)" id="([^"]+)"[^>]*data-level="(\d)"/g)]
    .map(([, date, id, level]) => ({ date, level: Number(level), count: Number((tips[id] || '').match(/^([\d,]+) contribution/)?.[1]?.replace(/,/g, '') || 0) }))
    .filter((d) => d.date.startsWith(String(year)))
    .map((d) => ({ ...d, future: d.date > TODAY }))
    .sort((a, b) => a.date.localeCompare(b.date));
  if (days.length < 365) throw new Error('No se pudo leer el calendario de contribuciones');
  return days;
}

function terminal(t, total, year) {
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
    { out: [['en producción desde 2023 · ', 'dim'], [`${total.toLocaleString('en-US')} contribuciones en ${year}`, 'ink']] },
    { gap: true },
    { cmd: 'fortune' },
    { out: [[fortuneOfToday(), 'dim']] },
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
  const M = 18, IW = W - 2 * M, IH = y + 38, H = IH + 2 * M;
  const g = t.glass;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Terminal: Luis Fernando Patiño Nina, full stack developer en La Paz, Bolivia">
    <defs>${defs}
      <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="46"/></filter>
      <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity="${g.shadow}"/></filter>
      <linearGradient id="rim" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${g.rim}"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.06"/><stop offset="1" stop-color="#fff" stop-opacity="${g.rim * 0.5}"/></linearGradient>
      <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${g.sheen}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <clipPath id="win"><rect x="${M}" y="${M}" width="${IW}" height="${IH}" rx="16"/></clipPath>
    </defs>
    <g filter="url(#shadow)"><rect x="${M}" y="${M}" width="${IW}" height="${IH}" rx="16" fill="${t.bg}"/></g>
    <g clip-path="url(#win)"><g filter="url(#blur)" opacity="${g.orbs}">
      <circle cx="170" cy="${H * 0.35}" r="120" fill="#34c759"><animate attributeName="cx" values="170;230;170" dur="14s" repeatCount="indefinite"/></circle>
      <circle cx="${W - 180}" cy="${H * 0.3}" r="130" fill="#0a84ff"><animate attributeName="cy" values="${H * 0.3};${H * 0.55};${H * 0.3}" dur="16s" repeatCount="indefinite"/></circle>
      <circle cx="${W * 0.55}" cy="${H * 0.85}" r="110" fill="#bf5af2"><animate attributeName="cx" values="${W * 0.55};${W * 0.45};${W * 0.55}" dur="18s" repeatCount="indefinite"/></circle>
    </g></g>
    <rect x="${M}" y="${M}" width="${IW}" height="${IH}" rx="16" fill="${g.tint}"/>
    <g clip-path="url(#win)"><rect x="${M}" y="${M}" width="${IW}" height="${Math.min(120, IH * 0.4)}" fill="url(#sheen)"/></g>
    <rect x="${M + 0.5}" y="${M + 0.5}" width="${IW - 1}" height="${IH - 1}" rx="15.5" fill="none" stroke="url(#rim)"/>
    <g transform="translate(${M} ${M})">
      <path d="M1 40.5h${IW - 2}" stroke="${t.line}"/>
      <circle cx="22" cy="20.5" r="6" fill="#ff5f57" stroke="rgba(0,0,0,0.12)" stroke-width="0.6"/>
      <circle cx="42" cy="20.5" r="6" fill="#febc2e" stroke="rgba(0,0,0,0.12)" stroke-width="0.6"/>
      <circle cx="62" cy="20.5" r="6" fill="#28c840" stroke="rgba(0,0,0,0.12)" stroke-width="0.6"/>
      <text x="${IW / 2}" y="25" text-anchor="middle" font-family="${MONO}" font-size="12" fill="${t.soft}">fernando@la-paz: ~</text>
      <g font-family="${MONO}" font-size="14" xml:space="preserve">${body}</g>
    </g>
  </svg>`;
}

const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const DIAS_LARGOS = ['domingos', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábados'];
const dayOf = (date) => new Date(`${date}T12:00:00Z`).getUTCDay();
const shortDate = (date) => `${Number(date.slice(8))} ${MES[Number(date.slice(5, 7)) - 1]} ${date.slice(0, 4)}`;
const tip = (d) => `${shortDate(d.date)} · ${d.count ? `${d.count} contribuci${d.count === 1 ? 'ón' : 'ones'}` : 'sin contribuciones'}`;

function streaks(all) {
  const days = all.filter((d) => !d.future);
  let longest = 0, run = 0;
  for (const d of days) { run = d.count ? run + 1 : 0; longest = Math.max(longest, run); }
  let current = 0, i = days.length - 1;
  if (!days[i].count) i--;
  while (i >= 0 && days[i].count) { current++; i--; }
  return { current, longest };
}

function ring(t, days, year, live) {
  const past = days.filter((d) => !d.future);
  const W = 840, H = 400, cx = W / 2, cy = 204, R0 = 96, TH = 9.5;
  const f = (n) => n.toFixed(2);
  const lead = dayOf(days[0].date);
  const weeks = Math.ceil((days.length + lead) / 7);
  const step = (Math.PI * 2) / weeks, gap = step * 0.14;
  const at = (r, a) => `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`;
  const cell = (r0, r1, a0, a1) => `M${at(r1, a0)}A${r1} ${r1} 0 0 1 ${at(r1, a1)}L${at(r0, a1)}A${r0} ${r0} 0 0 0 ${at(r0, a0)}Z`;
  const groups = Array.from({ length: weeks }, () => []);
  days.forEach((d, i) => {
    const slot = i + lead, w = Math.floor(slot / 7), row = slot % 7;
    const a0 = -Math.PI / 2 + w * step + gap / 2, a1 = a0 + step - gap;
    const r0 = R0 + row * TH, r1 = r0 + TH - 1.6;
    groups[w].push(`<path d="${cell(r0, r1, a0, a1)}" fill="${d.count ? t.levels[Math.max(d.level, 1)] : t.empty}"${d.future ? ' opacity="0.4"' : ''}>${d.future ? '' : `<title>${tip(d)}</title>`}</path>`);
  });
  const rOut = R0 + 7 * TH;
  let months = '', last = -1;
  days.forEach((d, i) => {
    const m = Number(d.date.slice(5, 7)) - 1;
    if (m === last) return;
    last = m;
    const a = -Math.PI / 2 + Math.floor((i + lead) / 7) * step + step / 2;
    months += `<text x="${f(cx + (rOut + 16) * Math.cos(a))}" y="${f(cy + (rOut + 16) * Math.sin(a) + 4)}" text-anchor="middle" font-family="${MONO}" font-size="10.5" fill="${t.soft}">${MES[m]}</text>`;
  });
  const { current, longest } = streaks(days);
  const record = live && (process.env.FORCE_RECORD === '1' || (current > 1 && current >= longest));
  const total = sum(days);
  const perMonth = {};
  for (const d of days) perMonth[d.date.slice(0, 7)] = (perMonth[d.date.slice(0, 7)] || 0) + d.count;
  const [bestMonth, bestMonthTotal] = Object.entries(perMonth).sort((a, b) => b[1] - a[1])[0];
  const steady = Math.round((past.filter((d) => d.count).length / past.length) * 100);
  const sums = Array(7).fill(0), counts = Array(7).fill(0);
  for (const d of past) { const k = dayOf(d.date); sums[k] += d.count; counts[k]++; }
  const avg = sums.map((s, k) => s / counts[k]);
  const order = [1, 2, 3, 4, 5, 6, 0];
  const top = avg.indexOf(Math.max(...avg));
  const bars = order.map((k, n) => {
    const y = 132 + n * 24, w = 120 * (avg[k] / avg[top]);
    return `<text x="626" y="${y + 4}" font-family="${MONO}" font-size="11" fill="${k === top ? t.ink : t.soft}">${DIAS[k]}</text>
      <rect x="664" y="${y - 5}" width="120" height="10" rx="3" fill="${t.empty}"/>
      <rect class="bar" x="664" y="${y - 5}" width="${f(w)}" height="10" rx="3" fill="${k === top ? t.levels[4] : t.levels[2]}" style="animation-delay:${(1.2 + n * 0.08).toFixed(2)}s"><title>${DIAS_LARGOS[k]}: ${avg[k].toFixed(1)} contribuciones en promedio</title></rect>`;
  }).join('');
  const stat = (y, label, value, note) => `<text x="56" y="${y}" font-family="${MONO}" font-size="11" fill="${t.soft}">${label}</text>
    <text x="56" y="${y + 26}" font-family="${SANS}" font-size="22" font-weight="600" fill="${t.ink}">${value}</text>
    <text x="56" y="${y + 44}" font-family="${MONO}" font-size="11" fill="${t.dim}">${note}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${year} en círculo: ${live ? `racha actual de ${current} días` : `${total} contribuciones`}, racha más larga de ${longest} días, mejor mes ${MES[Number(bestMonth.slice(5)) - 1]}, día más fuerte ${DIAS_LARGOS[top]}">
    <style>
      .w { opacity: 0; animation: in .45s ease-out forwards; }
      .spin { transform-origin: ${cx}px ${cy}px; animation: spin 2.6s cubic-bezier(.16,1,.3,1) both; }
      .bar { transform-box: fill-box; transform-origin: left; transform: scaleX(0); animation: grow .8s cubic-bezier(.16,1,.3,1) forwards; }
      .late { opacity: 0; animation: in .6s ease-out 1s forwards; }
      @keyframes in { to { opacity: 1; } }
      @keyframes spin { from { transform: rotate(-60deg); } }
      @keyframes grow { to { transform: scaleX(1); } }
      @media (prefers-reduced-motion: reduce) { .w, .spin, .bar, .late { animation: none; opacity: 1; transform: none; } }
    </style>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    <text x="28" y="35" font-family="${MONO}" font-size="12" fill="${t.dim}">ciclo · ${year} en círculo</text>
    <g class="spin">${groups.map((g, w) => `<g class="w" style="animation-delay:${(w * 0.022).toFixed(3)}s">${g.join('')}</g>`).join('')}</g>
    <g class="late">${months}
      ${record ? `<circle cx="${cx}" cy="${cy}" r="62" fill="${t.levels[4]}" opacity="0.14"><animate attributeName="r" values="56;72;56" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.22;0.06;0.22" dur="2.4s" repeatCount="indefinite"/></circle>
      <circle cx="${cx}" cy="${cy}" r="${R0 - 8}" fill="none" stroke="${t.levels[4]}" stroke-width="1.5" stroke-dasharray="3 5" opacity="0.8"><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="24s" repeatCount="indefinite"/></circle>` : ''}
      <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-family="${SANS}" font-size="${live ? 46 : String(total).length > 3 ? 36 : 46}" font-weight="600" letter-spacing="-1.5" fill="${record ? t.levels[4] : t.ink}">${live ? current : total.toLocaleString('en-US')}</text>
      <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-family="${MONO}" font-size="11" fill="${t.dim}">${live ? 'días seguidos' : 'contribuciones'}</text>
      <text x="${cx}" y="${cy + 38}" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="${record ? 600 : 400}" fill="${record ? t.levels[4] : t.soft}">${record ? '★ nuevo récord' : live ? 'racha actual' : `en ${year}`}</text>
      ${stat(118, 'racha más larga', `${longest} días`, 'sin cortar')}
      ${stat(196, 'mejor mes', `${MES[Number(bestMonth.slice(5)) - 1]} ${bestMonth.slice(0, 4)}`, `${bestMonthTotal} contribuciones`)}
      ${stat(274, 'constancia', `${steady}%`, 'de los días con código')}
      <text x="626" y="104" font-family="${MONO}" font-size="11" fill="${t.soft}">ritmo semanal</text>
      ${bars}
      <text x="626" y="${132 + 7 * 24 + 6}" font-family="${MONO}" font-size="11" fill="${t.dim}">los ${DIAS_LARGOS[top]} van más fuerte</text>
    </g>
  </svg>`;
}

function dock(t) {
  const M = 16, PAD = 14, T = 46, G = 10, H = 128, BAR_Y = 36, BAR_H = 66, TY = BAR_Y + 10;
  const lum = (hex) => { const n = parseInt(hex, 16); return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
  const X0 = M + PAD;
  const stackEnd = X0 + STACK.length * (T + G) - G;
  const sepX = stackEnd + 12, linkX = stackEnd + 24;
  const W = linkX + 2 * T + G + PAD + M;
  const tiles = [];
  const glyph = (path, color, x) => `<svg x="${x + 11}" y="${TY + 11}" width="24" height="24" viewBox="0 0 24 24"><path d="${path}" fill="${color}"/></svg>`;
  STACK.forEach((name, i) => {
    const x = X0 + i * (T + G), ic = ICONS[name];
    tiles.push({ x, name, bg: 'url(#tile)', stroke: t.tileLine, inner: glyph(ic.path, lum(ic.hex) < 0.2 ? t.ink : `#${ic.hex}`, x) });
  });
  tiles.push({ x: linkX, name: 'LinkedIn', bg: '#0A66C2', stroke: 'rgba(0,0,0,0.08)', inner: glyph(ICONS.LinkedIn.path, '#ffffff', linkX) });
  const wx = linkX + T + G;
  tiles.push({ x: wx, name: 'Portafolio', bg: 'url(#web)', stroke: 'rgba(0,0,0,0.08)', inner: `<svg x="${wx + 11}" y="${TY + 11}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>` });
  const g = t.glass, barW = W - 2 * M;
  const art = `
    <defs>
      <filter id="blur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="30"/></filter>
      <filter id="shadow" x="-5%" y="-30%" width="110%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="9" flood-color="#000" flood-opacity="${g.shadow}"/></filter>
      <filter id="lift" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="${g.shadow * 1.4}"/></filter>
      <linearGradient id="web" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34c759"/><stop offset="1" stop-color="#0a84ff"/></linearGradient>
      <linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.tile[0]}"/><stop offset="1" stop-color="${t.tile[1]}"/></linearGradient>
      <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${g.rim}"/><stop offset="1" stop-color="#fff" stop-opacity="${g.rim * 0.25}"/></linearGradient>
      <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${g.sheen}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <clipPath id="bar"><rect x="${M}" y="${BAR_Y}" width="${barW}" height="${BAR_H}" rx="22"/></clipPath>
    </defs>
    <style>
      .hop { animation: hop .9s cubic-bezier(.3,0,.3,1) both; }
      .wave { transform-box: fill-box; transform-origin: 50% 100%; animation: wave 7s ease-in-out infinite; }
      @keyframes hop { 0% { transform: translateY(0); } 30% { transform: translateY(-16px); } 55% { transform: translateY(0); } 72% { transform: translateY(-5px); } 88%, 100% { transform: translateY(0); } }
      @keyframes wave { 0%, 12%, 100% { transform: scale(1); } 6% { transform: translateY(-6px) scale(1.22); } }
      @media (prefers-reduced-motion: reduce) { .hop, .wave { animation: none; } }
    </style>
    <g filter="url(#shadow)"><rect x="${M}" y="${BAR_Y}" width="${barW}" height="${BAR_H}" rx="22" fill="${t.bg}"/></g>
    <g clip-path="url(#bar)">
      <g filter="url(#blur)" opacity="${g.orbs}">
        <circle cx="${W * 0.18}" cy="${BAR_Y + 40}" r="70" fill="#34c759"><animate attributeName="cx" values="${W * 0.18};${W * 0.3};${W * 0.18}" dur="15s" repeatCount="indefinite"/></circle>
        <circle cx="${W * 0.62}" cy="${BAR_Y + 30}" r="80" fill="#0a84ff"><animate attributeName="cx" values="${W * 0.62};${W * 0.5};${W * 0.62}" dur="17s" repeatCount="indefinite"/></circle>
        <circle cx="${W * 0.9}" cy="${BAR_Y + 50}" r="60" fill="#bf5af2"/>
      </g>
      <rect x="${M}" y="${BAR_Y}" width="${barW}" height="${BAR_H}" fill="${g.tint}"/>
      <rect x="${M}" y="${BAR_Y}" width="${barW}" height="${BAR_H * 0.5}" fill="url(#sheen)"/>
    </g>
    <rect x="${M + 0.5}" y="${BAR_Y + 0.5}" width="${barW - 1}" height="${BAR_H - 1}" rx="21.5" fill="none" stroke="url(#rim)"/>
    <path d="M${sepX} ${BAR_Y + 14}V${BAR_Y + BAR_H - 14}" stroke="${t.line}" stroke-width="1.2"/>
    ${tiles.map((k, i) => `<g class="hop" style="animation-delay:${(0.2 + i * 0.09).toFixed(2)}s"><g class="wave" style="animation-delay:${(2.2 + i * 0.11).toFixed(2)}s" filter="url(#lift)">
      <title>${k.name}</title>
      <rect x="${k.x}" y="${TY}" width="${T}" height="${T}" rx="12" fill="${k.bg}" stroke="${k.stroke}"/>${k.inner}</g></g>`).join('')}`;
  const cut = (x0, x1, label) => ({ w: x1 - x0, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${(x1 - x0).toFixed(1)}" height="${H}" viewBox="${x0.toFixed(1)} 0 ${(x1 - x0).toFixed(1)} ${H}" role="img" aria-label="${label}">${art}</svg>` });
  const a = linkX - G / 2, b = linkX + T + G / 2;
  return { W, parts: { stack: cut(0, a, `Stack: ${STACK.join(', ')}`), linkedin: cut(a, b, 'LinkedIn'), web: cut(b, W, 'Portafolio') } };
}

function pulse(t, days, year) {
  const W = 840, H = 280, X0 = 28, X1 = W - 28, BASE = 196, AMP = 104, DRAW = 5, START = 0.3;
  const f = (n) => n.toFixed(1);
  const mes = MES;
  const max = Math.max(...days.map((d) => d.count), 1);
  const step = (X1 - X0) / days.length;
  const height = (c) => AMP * (0.06 + 0.94 * (c / max) ** 0.75);
  const traces = [[], [], [], [], []];
  days.forEach((d, i) => {
    const x = X0 + i * step;
    if (d.future) return;
    if (!d.count) return traces[0].push(`M${f(x)} ${BASE}H${f(x + step)}`);
    const a = height(d.count);
    traces[Math.max(d.level, 1)].push(`M${f(x)} ${BASE}L${f(x + step * 0.4)} ${f(BASE - a)}L${f(x + step * 0.75)} ${f(BASE + a * 0.1)}L${f(x + step)} ${BASE}`);
  });
  const total = sum(days);
  const active = days.filter((d) => d.count).length;
  const bestIndex = days.findIndex((d) => d.count === max);
  const best = days[bestIndex];
  const bx = X0 + bestIndex * step + step * 0.4, by = BASE - height(max);
  const bestAt = START + DRAW * (bestIndex / days.length);
  const bestLabel = `${max} · ${Number(best.date.slice(8))} ${mes[Number(best.date.slice(5, 7)) - 1]}`;
  let months = '', last = -1;
  days.forEach((d, i) => {
    const m = Number(d.date.slice(5, 7)) - 1;
    if (m !== last && d.date.slice(8) <= '07') months += `<text x="${f(X0 + i * step)}" y="${BASE + 34}" font-family="${MONO}" font-size="11" fill="${t.soft}">${mes[m]}</text>`;
    last = m;
  });
  let grid = '';
  for (let x = X0; x <= X1; x += 21.2) grid += `<path d="M${f(x)} 74V${BASE + 18}" stroke="${t.grid}"/>`;
  for (let y = 74; y <= BASE + 18; y += 20) grid += `<path d="M${X0} ${y}H${X1}" stroke="${t.grid}"/>`;
  const stat = (x, label, value) => `<text x="${x}" y="34" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.soft}">${label}</text><text x="${x}" y="54" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="600" fill="${t.ink}">${value}</text>`;
  const legend = t.levels.map((c, k) => `<rect x="${W - 150 + k * 15}" y="${H - 31}" width="11" height="11" rx="2.5" fill="${c}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Contribuciones de ${year} como un electrocardiograma: ${total} en total, ${active} días activos, mejor día ${bestLabel}">
    <defs><clipPath id="sweep"><rect x="${X0 - 2}" y="60" height="${BASE}" width="0"><animate attributeName="width" from="0" to="${X1 - X0 + 4}" begin="${START}s" dur="${DRAW}s" fill="freeze"/></rect></clipPath>
    <linearGradient id="scan" x1="0" x2="1"><stop offset="0" stop-color="${t.pulse}" stop-opacity="0"/><stop offset="1" stop-color="${t.pulse}" stop-opacity="0.35"/></linearGradient></defs>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    <circle cx="34" cy="31" r="4" fill="${t.pulse}"><animate attributeName="opacity" values="1;0.25;1" dur="1.2s" repeatCount="indefinite"/></circle>
    <text x="46" y="35" font-family="${MONO}" font-size="12" fill="${t.dim}">pulso · contribuciones de ${year}</text>
    ${stat(W - 28, 'mejor día', max)}${stat(W - 128, 'días activos', active)}${stat(W - 238, 'total', total.toLocaleString('en-US'))}
    ${grid}
    <g clip-path="url(#sweep)" fill="none" stroke-linejoin="round" stroke-linecap="round">
      ${traces.map((d, k) => d.length ? `<path d="${d.join('')}" stroke="${t.levels[k]}" stroke-width="${k === 4 ? 1.8 : 1.4}"/>` : '').join('')}
    </g>
    <rect y="66" width="34" height="${BASE - 48}" fill="url(#scan)" opacity="0"><animate attributeName="x" from="${X0 - 34}" to="${X1 - 32}" begin="${START}s" dur="${DRAW}s" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.02;0.97;1" begin="${START}s" dur="${DRAW}s" fill="freeze"/></rect>
    <g opacity="0"><animate attributeName="opacity" to="1" begin="${bestAt + 0.1}s" dur="0.3s" fill="freeze"/>
      <circle cx="${f(bx)}" cy="${f(by)}" r="3.5" fill="${t.levels[4]}"/>
      <text x="${f(bx)}" y="${f(by - 10)}" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="600" fill="${t.ink}">${bestLabel}</text></g>
    <g fill="transparent">${days.map((d, i) => d.future ? '' : `<rect x="${f(X0 + i * step)}" y="70" width="${f(step)}" height="${BASE - 40}"><title>${tip(d)}</title></rect>`).join('')}</g>
    ${months}
    <text x="${W - 158}" y="${H - 21}" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.soft}">menos</text>${legend}
    <text x="${W - 70}" y="${H - 21}" font-family="${MONO}" font-size="11" fill="${t.soft}">más</text>
  </svg>`;
}

const picture = (name, alt, width = '100%') => `<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/${name}-dark.svg"><img alt="${alt}" src="./assets/${name}-light.svg" width="${width}" loading="lazy"></picture>`;

function readme(past, widths) {
  const years = past.map(({ year }) => `<details><summary><b>${year}</b></summary>
<br>

${picture(`ciclo-${year}`, `Contribuciones de ${year} en círculo`)}

${picture(`pulso-${year}`, `Contribuciones de ${year} dibujadas como un electrocardiograma`)}

</details>`).join('\n\n');
  return `${picture('terminal', 'Terminal: Luis Fernando Patiño Nina, full stack developer en La Paz, Bolivia, con su stack y contribuciones del año')}

${picture('ciclo', `Contribuciones de ${YEAR} en círculo, con rachas, mejor mes y ritmo semanal`)}

${picture('pulso', `Contribuciones de ${YEAR} dibujadas como un electrocardiograma`)}
${past.length ? `
<details><summary>Años anteriores</summary>
<br>

${years}

</details>
` : ''}
<p align="center">${picture('dock-stack', `Stack: ${STACK.join(', ')}`, `${widths.stack}%`)}<a href="${LINKS.linkedin}">${picture('dock-linkedin', 'LinkedIn', `${widths.linkedin}%`)}</a><a href="${LINKS.web}">${picture('dock-web', 'Portafolio', `${widths.web}%`)}</a></p>

<sub>El círculo y el pulso se dibujan con mis contribuciones reales y se actualizan solos cada día.</sub>
`;
}

const days = await contributions(YEAR);
const total = sum(days);
const past = [];
for (let year = YEAR - 1; year >= FIRST_YEAR; year--) {
  const history = await contributions(year);
  if (sum(history) >= MIN_YEAR_TOTAL) past.push({ year, days: history });
}
let widths;
for (const [name, t] of Object.entries(themes)) {
  save(`terminal-${name}.svg`, terminal(t, total, YEAR));
  save(`ciclo-${name}.svg`, ring(t, days, YEAR, true));
  save(`pulso-${name}.svg`, pulse(t, days, YEAR));
  for (const { year, days: history } of past) {
    save(`ciclo-${year}-${name}.svg`, ring(t, history, year, false));
    save(`pulso-${year}-${name}.svg`, pulse(t, history, year));
  }
  const d = dock(t);
  for (const [k, part] of Object.entries(d.parts)) save(`dock-${k}-${name}.svg`, part.svg);
  widths ??= Object.fromEntries(Object.entries(d.parts).map(([k, part]) => [k, +(part.w / d.W * 100).toFixed(2)]));
}
writeFileSync(new URL('dock.json', OUT), JSON.stringify(widths));
writeFileSync(new URL('../README.md', import.meta.url), readme(past, widths));
console.log(`Listo: ${total} contribuciones en ${YEAR}; años anteriores: ${past.map((p) => p.year).join(', ') || 'ninguno'}.`);
