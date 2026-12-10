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
  light: { bg: '#ffffff', ink: '#0f172a', dim: '#5b6274', soft: '#8a90a0', line: 'rgba(15,23,42,0.10)', accent: '#16a34a', sky: { night: '#e6eaf1', day: '#fbfcfd', star: '#8a90a0' }, tile: ['#ffffff', '#eef0f3'], tileLine: 'rgba(15,23,42,0.10)', glass: { tint: 'rgba(255,255,255,0.55)', rim: 0.95, sheen: 0.55, orbs: 0.42, shadow: 0.10 }, empty: '#ebedf0', levels: ['rgba(15,23,42,0.18)', '#9be9a8', '#40c463', '#30a14e', '#216e39'] },
  dark: { bg: '#0d1117', ink: '#e6edf3', dim: '#9aa4b2', soft: '#6e7681', line: 'rgba(255,255,255,0.10)', accent: '#3fb950', sky: { night: '#080b11', day: '#1c232d', star: '#ffffff' }, tile: ['#262d37', '#1a1f27'], tileLine: 'rgba(255,255,255,0.08)', glass: { tint: 'rgba(22,27,34,0.58)', rim: 0.28, sheen: 0.07, orbs: 0.5, shadow: 0.45 }, empty: '#161b22', levels: ['rgba(255,255,255,0.16)', '#0e4429', '#006d32', '#26a641', '#39d353'] },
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
      body += `<g opacity="0"><animate attributeName="opacity" to="1" begin="${time - 0.2}s" dur="0.01s" fill="freeze"/><text x="${X}" y="${y}" fill="${t.accent}">$</text></g>`;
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
  body += `<g opacity="0"><animate attributeName="opacity" to="1" begin="${time}s" dur="0.01s" fill="freeze"/><text x="${X}" y="${y + 10}" fill="${t.accent}">$</text>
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
  const rolling = days[0].date.slice(0, 4) !== days.at(-1).date.slice(0, 4);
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
    if (rolling && (i < 7 || i > days.length - 10)) return;
    const a = -Math.PI / 2 + Math.floor((i + lead) / 7) * step + step / 2;
    months += `<text x="${f(cx + (rOut + 16) * Math.cos(a))}" y="${f(cy + (rOut + 16) * Math.sin(a) + 4)}" text-anchor="middle" font-family="${MONO}" font-size="12" fill="${t.soft}">${MES[m]}</text>`;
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
    return `<text x="626" y="${y + 4}" font-family="${MONO}" font-size="12.5" fill="${k === top ? t.ink : t.soft}">${DIAS[k]}</text>
      <rect x="664" y="${y - 5}" width="120" height="10" rx="3" fill="${t.empty}"/>
      <rect class="bar" x="664" y="${y - 5}" width="${f(w)}" height="10" rx="3" fill="${k === top ? t.levels[4] : t.levels[2]}" style="animation-delay:${(1.2 + n * 0.08).toFixed(2)}s"><title>${DIAS_LARGOS[k]}: ${avg[k].toFixed(1)} contribuciones en promedio</title></rect>`;
  }).join('');
  const stat = (y, label, value, note) => `<text class="lbl" x="56" y="${y}" font-family="${MONO}" font-size="12.5" fill="${t.soft}">${label}</text>
    <text class="val" x="56" y="${y + 26}" font-family="${SANS}" font-size="22" font-weight="600" fill="${t.ink}">${value}</text>
    <text class="note" x="56" y="${y + 44}" font-family="${MONO}" font-size="12.5" fill="${t.dim}">${note}</text>`;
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
      @media (max-width: 560px) {
        .side, .months, .note, .c2 { display: none; }
        .core { transform: translateX(130px); }
        .ttl { font-size: 26px; }
        .lbl { font-size: 24px; }
        .val { font-size: 40px; transform: translateY(14px); }
        .num { font-size: 64px; }
        .c1 { font-size: 20px; transform: translateY(8px); }
      }
    </style>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    <text class="ttl" x="28" y="35" font-family="${MONO}" font-size="13" fill="${t.dim}">ciclo · ${year} en círculo</text>
    <g class="core"><g class="spin">${groups.map((g, w) => `<g class="w" style="animation-delay:${(w * 0.022).toFixed(3)}s">${g.join('')}</g>`).join('')}</g>
    <g class="late"><g class="months">${months}</g>
      ${record ? `<circle cx="${cx}" cy="${cy}" r="62" fill="${t.levels[4]}" opacity="0.14"><animate attributeName="r" values="56;72;56" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.22;0.06;0.22" dur="2.4s" repeatCount="indefinite"/></circle>
      <circle cx="${cx}" cy="${cy}" r="${R0 - 8}" fill="none" stroke="${t.levels[4]}" stroke-width="1.5" stroke-dasharray="3 5" opacity="0.8"><animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="24s" repeatCount="indefinite"/></circle>` : ''}
      <text class="num" x="${cx}" y="${cy - 2}" text-anchor="middle" font-family="${SANS}" font-size="${live ? 46 : String(total).length > 3 ? 36 : 46}" font-weight="600" letter-spacing="-1.5" fill="${record ? t.levels[4] : t.ink}">${live ? current : total.toLocaleString('en-US')}</text>
      <text class="c1" x="${cx}" y="${cy + 22}" text-anchor="middle" font-family="${MONO}" font-size="12.5" fill="${t.dim}">${live ? 'días seguidos' : 'contribuciones'}</text>
      <text class="c2" x="${cx}" y="${cy + 38}" text-anchor="middle" font-family="${MONO}" font-size="12.5" font-weight="${record ? 600 : 400}" fill="${record ? t.levels[4] : t.soft}">${record ? '★ nuevo récord' : live ? 'racha actual' : `en ${year}`}</text>
    </g></g>
    <g class="late">
      ${stat(118, 'racha más larga', `${longest} días`, 'sin cortar')}
      ${stat(196, 'mejor mes', `${MES[Number(bestMonth.slice(5)) - 1]} ${bestMonth.slice(0, 4)}`, `${bestMonthTotal} contribuciones`)}
      ${stat(274, 'constancia', `${steady}%`, 'de los días con código')}
      <g class="side"><text x="626" y="104" font-family="${MONO}" font-size="12.5" fill="${t.soft}">ritmo semanal</text>
      ${bars}
      <text x="626" y="${132 + 7 * 24 + 6}" font-family="${MONO}" font-size="12.5" fill="${t.dim}">los ${DIAS_LARGOS[top]} van más fuerte</text></g>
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

async function commitHours() {
  const headers = { 'User-Agent': 'profile-readme-build', Accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };
  const hours = Array(24).fill(0);
  for (let page = 1; page <= 10; page++) {
    const res = await (await fetch(`https://api.github.com/search/commits?q=author:${USER}&sort=author-date&order=desc&per_page=100&page=${page}`, { headers })).json();
    if (!res.items) throw new Error(`No se pudieron leer los commits: ${res.message}`);
    for (const item of res.items) hours[Number(item.commit.author.date.slice(11, 13))]++;
    if (res.items.length < 100) break;
  }
  return hours;
}

const SHIFTS = [
  { name: 'madrugada', from: 0, to: 6, mode: 'modo búho' },
  { name: 'mañana', from: 6, to: 12, mode: 'modo madrugador' },
  { name: 'tarde', from: 12, to: 18, mode: 'modo diurno' },
  { name: 'noche', from: 18, to: 24, mode: 'modo nocturno' },
];

function daynight(t, hours) {
  const W = 840, H = 320, X0 = 28, X1 = W - 28, TOP = 76, BOT = 226, R = 12;
  const f = (n) => n.toFixed(1);
  const n = hours.reduce((a, b) => a + b, 0);
  const max = Math.max(...hours, 1);
  const peak = hours.indexOf(max);
  const slot = (X1 - X0) / 24;
  const x = (h) => X0 + h * slot;
  const shifts = SHIFTS.map((s) => ({ ...s, total: hours.slice(s.from, s.to).reduce((a, b) => a + b, 0) }));
  const strong = shifts.reduce((a, b) => (b.total > a.total ? b : a));
  const pct = (v) => Math.round((v / n) * 100);
  const night = peak >= 19 || peak < 6;
  const { night: N, day: D, star } = t.sky;
  const sky = [[0, N], [5, N], [8, D], [16.5, D], [19.5, N], [24, N]];
  const stops = sky.map(([h, c]) => `<stop offset="${(h / 24).toFixed(4)}" stop-color="${c}"/>`).join('');
  const stars = [[0.4, 0.22], [1.3, 0.55], [2.2, 0.3], [3.1, 0.7], [3.8, 0.4], [4.6, 0.18], [0.9, 0.82], [2.7, 0.12], [20.7, 0.2], [21.6, 0.5], [22.4, 0.16], [23.2, 0.62], [23.7, 0.3], [22.9, 0.85], [21.1, 0.78]]
    .map(([h, v], i) => `<circle cx="${f(x(h))}" cy="${f(TOP + 10 + v * (BOT - TOP - 60))}" r="${i % 3 ? 0.8 : 1.1}" fill="${star}"><animate attributeName="opacity" values="0.55;0.12;0.55" dur="${(2.4 + (i % 5) * 0.7).toFixed(1)}s" begin="${(i * 0.37).toFixed(2)}s" repeatCount="indefinite"/></circle>`).join('');
  const ranked = hours.filter(Boolean).sort((a, b) => a - b);
  const level = (c) => (c === max ? 4 : 1 + Math.min(2, Math.floor((ranked.indexOf(c) / ranked.length) * 3)));
  const height = (c) => (c ? 6 + (BOT - TOP - 74) * (c / max) ** 0.7 : 0);
  const bars = hours.map((c, h) => {
    const bh = height(c), bx = x(h) + slot * 0.22, bw = slot * 0.56;
    return `<g><title>${String(h).padStart(2, '0')}:00–${String(h + 1).padStart(2, '0')}:00 · ${c} commit${c === 1 ? '' : 's'}</title>
      <rect x="${f(x(h))}" y="${TOP}" width="${f(slot)}" height="${BOT - TOP}" fill="transparent"/>
      ${c ? `<rect class="bar" x="${f(bx)}" y="${f(BOT - 10 - bh)}" width="${f(bw)}" height="${f(bh)}" rx="2.5" fill="${t.levels[level(c)]}" style="animation-delay:${(0.5 + h * 0.045).toFixed(3)}s"/>` : ''}</g>`;
  }).join('');
  const px = x(peak) + slot / 2, py = BOT - 10 - height(max);
  const icon = night
    ? `<path d="M${f(px + 2)} ${f(py - 27)}a6.5 6.5 0 1 0 5.5 9a5 5 0 1 1 -5.5 -9z" fill="${t.ink}" opacity="0.85"/>`
    : `<circle cx="${f(px)}" cy="${f(py - 22)}" r="4.5" fill="none" stroke="${t.ink}" stroke-width="1.4" opacity="0.85"/>`;
  const glow = `<rect x="${f(x(peak) + slot * 0.22 - 3)}" y="${f(py - 3)}" width="${f(slot * 0.56 + 6)}" height="${f(height(max) + 3)}" rx="5" fill="${t.levels[4]}" opacity="0.18"><animate attributeName="opacity" values="0.24;0.06;0.24" dur="2.4s" repeatCount="indefinite"/></rect>`;
  const ticks = [0, 3, 6, 9, 12, 15, 18, 21, 24].map((h) => `<text x="${f(x(h))}" y="${BOT + 18}" text-anchor="${h === 0 ? 'start' : h === 24 ? 'end' : 'middle'}" font-family="${MONO}" font-size="12" fill="${t.soft}"${h % 6 ? ' class="minor tick"' : ' class="tick"'}>${String(h).padStart(2, '0')}</text>`).join('');
  const segs = shifts.map((s) => {
    const a = x(s.from) + 3, b = x(s.to) - 3, on = s === strong;
    return `<path d="M${f(a)} ${BOT + 30}V${BOT + 34}H${f(b)}V${BOT + 30}" fill="none" stroke="${on ? t.ink : t.line}" stroke-width="${on ? 1.2 : 1}"/>
      <text class="seg" x="${f((a + b) / 2)}" y="${BOT + 52}" text-anchor="middle" font-family="${MONO}" font-size="12.5" font-weight="${on ? 600 : 400}" fill="${on ? t.ink : t.soft}">${s.name} · ${pct(s.total)}%</text>`;
  }).join('');
  const stat = (sx, label, value, cls) => `<g class="${cls}"><text class="lbl" x="${sx}" y="34" text-anchor="end" font-family="${MONO}" font-size="12.5" fill="${t.soft}">${label}</text><text class="val" x="${sx}" y="54" text-anchor="end" font-family="${MONO}" font-size="16" font-weight="600" fill="${t.ink}">${value}</text></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="A qué hora programo: hora pico ${peak}:00, ${pct(strong.total)}% de los commits en la ${strong.name}">
    <style>
      .bar { transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(0); animation: rise .9s cubic-bezier(.16,1,.3,1) forwards; }
      .late { opacity: 0; animation: in .6s ease-out 1.8s forwards; }
      @keyframes rise { to { transform: scaleY(1); } }
      @keyframes in { to { opacity: 1; } }
      @media (prefers-reduced-motion: reduce) { .bar, .late { animation: none; opacity: 1; transform: none; } }
      @media (max-width: 560px) {
        .minor, .s1, .s2, .s3 { display: none; }
        .ttl { font-size: 26px; }
        .mode { font-size: 22px; transform: translateY(10px); }
        .tick { font-size: 22px; transform: translateY(6px); }
        .seg { font-size: 20px; transform: translateY(8px); }
        .peak { font-size: 22px; transform: translateY(-4px); }
      }
    </style>
    <defs>
      <linearGradient id="sky" x1="0" x2="1">${stops}</linearGradient>
      <clipPath id="band"><rect x="${X0}" y="${TOP}" width="${X1 - X0}" height="${BOT - TOP}" rx="${R}"/></clipPath>
    </defs>
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
    <text class="ttl" x="28" y="35" font-family="${MONO}" font-size="13" fill="${t.dim}">día y noche · a qué hora programo</text>
    <text class="mode" x="28" y="54" font-family="${MONO}" font-size="12.5" fill="${t.soft}">${strong.mode}</text>
    ${stat(W - 28, 'hora pico', `${String(peak).padStart(2, '0')}:00`, 's1')}${stat(W - 128, strong.name, `${pct(strong.total)}%`, 's2')}${stat(W - 228, 'commits', n.toLocaleString('en-US'), 's3')}
    <g clip-path="url(#band)">
      <rect x="${X0}" y="${TOP}" width="${X1 - X0}" height="${BOT - TOP}" fill="url(#sky)"/>
            ${stars}
      <path d="M${X0} ${BOT - 10}H${X1}" stroke="${t.line}"/>
      <g class="late">${glow}</g>
      ${bars}
    </g>
    <rect x="${X0 + 0.5}" y="${TOP + 0.5}" width="${X1 - X0 - 1}" height="${BOT - TOP - 1}" rx="${R - 0.5}" fill="none" stroke="${t.line}"/>
    <g class="late">${icon}<text class="peak" x="${f(px)}" y="${f(py - (night ? 40 : 36))}" text-anchor="middle" font-family="${MONO}" font-size="12.5" font-weight="600" fill="${t.ink}">${max} · ${String(peak).padStart(2, '0')}:00</text></g>
    ${ticks}${segs}
  </svg>`;
}

const picture = (name, alt, width = '100%') => `<picture><source media="(prefers-color-scheme: dark)" srcset="./assets/${name}-dark.svg"><img alt="${alt}" src="./assets/${name}-light.svg" width="${width}" loading="lazy"></picture>`;

function readme(past, widths) {
  const years = past.map(({ year }) => `<details><summary><b>${year}</b></summary>
<br>

${picture(`ciclo-${year}`, `Contribuciones de ${year} en círculo`)}

</details>`).join('\n\n');
  return `${picture('terminal', 'Terminal: Luis Fernando Patiño Nina, full stack developer en La Paz, Bolivia, con su stack y contribuciones del año')}

${picture('ciclo', `Contribuciones de ${PERIOD} en círculo, con rachas, mejor mes y ritmo semanal`)}

${picture('dianoche', 'A qué hora programo: commits por hora del día sobre un cielo de 24 horas')}
${past.length ? `
<details><summary>Años anteriores</summary>
<br>

${years}

</details>
` : ''}
<p align="center">${picture('dock-stack', `Stack: ${STACK.join(', ')}`, `${widths.stack}%`)}<a href="${LINKS.linkedin}">${picture('dock-linkedin', 'LinkedIn', `${widths.linkedin}%`)}</a><a href="${LINKS.web}">${picture('dock-web', 'Portafolio', `${widths.web}%`)}</a></p>
`;
}

const thisYear = await contributions(YEAR);
const lastYear = await contributions(YEAR - 1);
const ROLLING = Number(TODAY.slice(5, 7)) <= 2 || process.env.FORCE_ROLLING === '1';
const PERIOD = ROLLING ? 'los últimos 12 meses' : String(YEAR);
const days = ROLLING ? [...lastYear, ...thisYear].filter((d) => !d.future).slice(-365) : thisYear;
const total = sum(days);
const past = [];
for (let year = YEAR - 1; year >= FIRST_YEAR; year--) {
  const history = year === YEAR - 1 ? lastYear : await contributions(year);
  if (sum(history) >= MIN_YEAR_TOTAL) past.push({ year, days: history });
}
const HOURS_FILE = new URL('horas.json', OUT);
const hours = await commitHours().then((h) => (writeFileSync(HOURS_FILE, JSON.stringify(h)), h), (e) => {
  console.warn(`${e.message}; se usa la última copia.`);
  return JSON.parse(readFileSync(HOURS_FILE));
});
let widths;
for (const [name, t] of Object.entries(themes)) {
  save(`terminal-${name}.svg`, terminal(t, total, ROLLING ? 'el último año' : YEAR));
  save(`ciclo-${name}.svg`, ring(t, days, PERIOD, true));
  save(`dianoche-${name}.svg`, daynight(t, hours));
  for (const { year, days: history } of past) {
    save(`ciclo-${year}-${name}.svg`, ring(t, history, year, false));
  }
  const d = dock(t);
  for (const [k, part] of Object.entries(d.parts)) save(`dock-${k}-${name}.svg`, part.svg);
  widths ??= Object.fromEntries(Object.entries(d.parts).map(([k, part]) => [k, +(part.w / d.W * 100).toFixed(2)]));
}
writeFileSync(new URL('dock.json', OUT), JSON.stringify(widths));
writeFileSync(new URL('../README.md', import.meta.url), readme(past, widths));
console.log(`Listo: ${total} contribuciones en ${PERIOD}; años anteriores: ${past.map((p) => p.year).join(', ') || 'ninguno'}.`);
