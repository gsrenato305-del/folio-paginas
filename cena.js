/* Gerado por scripts/prepare-site.mjs a partir de src/js/intro.js, src/js/base.js e src/js/interface.js. Não edite aqui. */
const CFG = {"supabaseUrl":"https://vckziwkybznfnacfoccg.supabase.co","supabaseAnonKey":"sb_publishable_JdWHQu7mgcg7MUmunx80GA_LD1NVVEO","loja":""};
const ICO = {
 "pessoa": "<circle cx=\"12\" cy=\"8\" r=\"3.9\"/><path d=\"M4.8 20c.5-3.7 3.4-5.9 7.2-5.9s6.7 2.2 7.2 5.9z\"/>",
 "livro": "<path d=\"M12 6.8C10 5.2 7.3 4.7 4 4.8v13c3.3-.1 6 .4 8 2 2-1.6 4.7-2.1 8-2v-13c-3.3-.1-6 .4-8 2zM12 6.8v13\"/>",
 "marca": "<path d=\"M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.5L5 21V4.5a1 1 0 0 1 1-1z\"/>",
 "baixo": "<path d=\"m6 9 6 6 6-6\"/>",
 "baixar": "<path d=\"M12 4v11m-4-4 4 4 4-4M5 19h14\"/>",
 "lista": "<path d=\"M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4 6.5h.01M4 12h.01M4 17.5h.01\"/>",
 "kids": "<path d=\"M14 3.2 20 9.4l-4.6 7.2-8.2-3.4z\"/><path class=\"vz\" d=\"m14 3.2 1.4 13.4M7.2 13.2 20 9.4\"/><path fill=\"none\" d=\"M7.2 13.2c-2.3 1-.7 3.3-2.3 4.2-1.3.7-1.6 1.6-1.2 3.2\"/>",
 "lua": "<path d=\"M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z\"/>",
 "antes": "<path d=\"m15 5-7 7 7 7\"/>",
 "lupa": "<circle cx=\"11\" cy=\"11\" r=\"6.6\"/><path d=\"m20 20-4.2-4.2\"/>",
 "som": "<path d=\"M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z\"/><path d=\"M15.4 9a4.3 4.3 0 0 1 0 6M17.8 6.4a8 8 0 0 1 0 11.2\"/>",
 "tocar": "<path d=\"M8.2 5.2v13.6a.8.8 0 0 0 1.2.7l10.8-6.8a.8.8 0 0 0 0-1.4L9.4 4.5a.8.8 0 0 0-1.2.7z\" fill=\"currentColor\" stroke=\"none\"/>",
 "fone": "<path d=\"M4 17v-4a8 8 0 0 1 16 0v4\"/><path d=\"M4 14.5h2.3a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM20 14.5h-2.3a1 1 0 0 0-1 1V19a1 1 0 0 0 1 1H19a1 1 0 0 0 1-1z\"/>",
 "letra": "<path d=\"M3.5 7V5h11v2M9 5v14M6.8 19h4.4\"/><path d=\"M14 12.4V11h7v1.4M17.5 11v8M16.1 19h2.8\"/>",
 "mais": "<path d=\"M5.5 12h.01M12 12h.01M18.5 12h.01\" stroke-width=\"2.6\"/>",
 "volta": "<path d=\"M3.4 12a8.6 8.6 0 1 0 2.7-6.3L3.4 8.3\"/><path d=\"M3.4 3.6v4.7h4.7\"/>",
 "estante": "<rect x=\"4\" y=\"4\" width=\"4.6\" height=\"16\" rx=\"1.2\"/><rect x=\"8.6\" y=\"4\" width=\"4.6\" height=\"16\" rx=\"1.2\"/><path d=\"m14.9 6.3 3-.8a1 1 0 0 1 1.2.7l3 11.6a1 1 0 0 1-.7 1.2l-2.4.6a1 1 0 0 1-1.2-.7L14.2 7.5a1 1 0 0 1 .7-1.2z\"/>",
 "faisca": "<path d=\"M11 4.2c.7 4.6 2.6 6.6 7 7.3-4.4.7-6.3 2.7-7 7.3-.7-4.6-2.6-6.6-7-7.3 4.4-.7 6.3-2.7 7-7.3z\"/><path d=\"M18.5 3.5v3.6M16.7 5.3h3.6\"/>",
 "x": "<path d=\"m6 6 12 12M18 6 6 18\"/>",
 "seta": "<path d=\"m9 5 7 7-7 7\"/>",
 "quadro": "<rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.5\" fill=\"currentColor\" stroke=\"none\"/>",
 "parar": "<rect x=\"6.8\" y=\"5\" width=\"3.6\" height=\"14\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"13.6\" y=\"5\" width=\"3.6\" height=\"14\" rx=\"1.2\" fill=\"currentColor\" stroke=\"none\"/>",
 "estantes": "<path d=\"M4 20h16M6 16.5v-11h3.5v11M9.5 16.5v-9H13v9M14.6 8.2l2.9-.8 2.4 8.8\"/>",
 "bandeira": "<path d=\"M5.5 20.5V4.5M5.5 5.2c4-2.2 7 2 12.5 0v8.6c-5.5 2-8.5-2.2-12.5 0\"/>",
 "sino": "<path d=\"M6 16.6V11a6 6 0 0 1 12 0v5.6l1.4 1.6H4.6zM10 20.6h4\"/>",
 "relogio": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><path d=\"M12 7.6V12l2.9 1.8\"/>",
 "acesso": "<circle cx=\"12\" cy=\"4.8\" r=\"1.6\"/><path d=\"M5 9c4.6 1.2 9.4 1.2 14 0M12 10v4.5l-3 6M12 14.5l3 6\"/>"
};
const NI = 6, IN = { tm: document.documentElement.dataset.theme == 'dark' ? 1 : 0, d: 0, s: 0, t: 0, ent: -.5, W: 0, H: 0, alt: 0, topo: 0, base: [] };
const icv = document.getElementById('icv'), ictx = icv.getContext('2d'), calmo = matchMedia('(prefers-reduced-motion:reduce)');
const lim = (x, a, b) => Math.max(a, Math.min(b, x)), suave = x => { x = lim(x, 0, 1); return x * x * (3 - 2 * x); };

/* ---------- cores: cada peça usa um nome, e o tema diz que cor ele tem ----------
   IN.tm vai de 0 (claro) a 1 (escuro), então trocar o tema no meio da introdução é uma passagem, não um corte.
   Nome com + clareia e com - escurece a cor. */
const TINTAS = {
  fundo: ['#eeebe9', '#12100f'], tinta: ['#0b0a0a', '#f4f0ed'], papel: ['#fffefd', '#2b2624'], folha: ['#d9d2cb', '#1f1b19'], linha: ['#cbc4bd', '#5d5550'], titulo: ['#1a1715', '#f4f0ed'],
  corpo: ['#171413', '#4a423e'], tela: ['#f9f7f6', '#1a1716'], capa: ['#0b0a0a', '#f4f0ed'], capatx: ['#ffffff', '#0b0a0a'], fita: ['#cf6330', '#e58a52'], trilho: ['#d6cfc8', '#37302d'], barra: ['#cfc7bf', '#453d39'],
  claroF: ['#ffffff', '#eeebe9'], escuroF: ['#1d1a19', '#3a3330'],
  l0: ['#cc7440', '#d58450'], l1: ['#274055', '#44637f'], l2: ['#e3cfa9', '#e6d6b8'], l4: ['#3b5c48', '#56806a'], l5: ['#8d3f37', '#a9584c'], l6: ['#d9a53c', '#dcae4e'], l7: ['#9ab3c1', '#8fabbb']
};
const HEX = {}; for (const k in TINTAS) HEX[k] = TINTAS[k].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
const mixc = (a, b, z) => a.map((v, i) => v + (b[i] - v) * z);
function cr(k) { if (typeof k != 'string') return k; const s = k.slice(-1), n = s == '+' || s == '-' ? k.slice(0, -1) : k, c = mixc(HEX[n][0], HEX[n][1], IN.tm); return s == '+' ? mixc(c, [255, 255, 255], .3) : s == '-' ? mixc(c, [0, 0, 0], .26) : c; }
const css = (k, a) => 'rgba(' + cr(k).map(Math.round).join(',') + ',' + (a == null ? 1 : a) + ')';

/* ---------- as peças ----------
   [x, y, largura, altura, giro, inclinação, raio, cor, opacidade, volume], com x e y no centro da peça.
   Volume acima de 0 é o arredondado da lombada; -1 é uma folha com sombra.
   Cada cena é desenhada em uma área de 412 × 540 e ajustada ao espaço livre acima do texto. */
const INC = .214; /* inclinação das páginas do livro aberto */
/* da esquerda para a direita: largura, altura, cor. A última se apoia na vizinha, como no ícone da Biblioteca */
const LOMBADAS = [[56, 318, 'l0'], [40, 276, 'l1'], [66, 372, 'l2'], [58, 420, 'tinta'], [44, 334, 'l4'], [62, 296, 'l5'], [38, 356, 'l6'], [44, 330, 'l7']];

/* a logo do Folio, nas medidas do ícone (1254 × 1254): [esquerda, topo, direita, base, 1 = redonda, 1 = furo] */
const LOGO = [[173.7, 508, 247.3, 723.7], [173.7, 454.4, 377, 514.2], [236, 565.4, 362.9, 621.7], /* F */
  [374.8, 518.4, 609.5, 729.5, 1], [442.8, 574.4, 540.6, 673.3, 1, 1], /* o */
  [621.8, 437.2, 693.8, 723.7], [710.8, 529.1, 781.8, 723.7], [707, 436.8, 788.8, 512.3, 1], /* l, i */
  [791.1, 518.4, 1025.5, 729.5, 1], [859, 574.4, 956.6, 673.3, 1, 1], /* o */
  [1024.1, 651.8, 1107.8, 729.6, 1], [168.2, 781, 1085.8, 844.7]]; /* ponto e traço */
/* põe em p a logo centrada em x, y; ids diz qual peça faz cada parte */
function logo(p, ids, x, y, m, cor, furo) {
  LOGO.forEach((l, n) => { const w = (l[2] - l[0]) * m, h = (l[3] - l[1]) * m; p[ids[n]] = [x + ((l[0] + l[2]) / 2 - 638) * m, y + ((l[1] + l[3]) / 2 - 641) * m, w, h, 0, 0, l[4] ? Math.max(w, h) / 2 : 0, l[5] ? furo : cor, 1, 0]; });
  return p;
}
const somem = (p, de, ate, x, y) => { for (let i = de; i < ate; i++) if (!p[i]) p[i] = [x, y, 2, 2, 0, 0, 0, 'linha', 0, 0]; return p; };

/* a introdução abre com a logo, como a tela de abertura do Android; cada letra vira um livro, e o traço vira o livro em destaque */
const ABRE = [0, 1, 2, 4, 16, 5, 6, 20, 7, 22, 23, 3];
function estante(ent) {
  const p = [], chao = 520; let x = -62;
  LOMBADAS.forEach((l, i) => {
    const [w, h, g] = l, ult = i == 7;
    let giro = 0; const max = Math.asin(.185);
    if (ult) { const q = lim((ent - 1.1) / .75, 0, 1); giro = -max * (q < .55 ? Math.pow(q / .55, 2) : 1 - .16 * Math.sin((q - .55) / .45 * Math.PI)); x += h * .185 + 2; }
    const px = x, na = (dx, dy) => [px + dx * Math.cos(giro) + dy * Math.sin(giro), chao + dx * Math.sin(giro) - dy * Math.cos(giro)]; /* gira no canto de baixo */
    const c = na(w / 2, h / 2), t = na(w / 2, h * .66), f = na(w / 2, h * .13), det = i == 3 ? 'fundo' : /l[267]/.test(g) ? g + '-' : g + '+';
    p[i] = [c[0], c[1], w, h, giro, 0, 3, g, 1, 1];
    p[8 + 2 * i] = [t[0], t[1], i % 3 == 1 ? 4 : 7, h * (.2 + i % 3 * .06), giro, 0, 3, det, 1, 0];
    p[9 + 2 * i] = [f[0], f[1], w, i % 2 ? 3 : 9, giro, 0, 0, det, .8, 0];
    x += w + 3;
  });
  if (ent > 1.3) return p;
  const k = caixa(0), a = logo([], ABRE, (IN.W / 2 - k.x) / k.e, (IN.alt / 2 - k.y) / k.e, Math.min(IN.W * .42, IN.alt * .5) / 940 / k.e, 'tinta', 'fundo');
  const entre = (m, n, z) => n.map((v, j) => j == 7 ? mixc(cr(m[7]), cr(v), z) : m[j] + (v - m[j]) * z);
  return p.map((n, i) => {
    const at = (i < 8 ? i : i - 8 >> 1) * .06, z = suave((ent - at) / .7), m = a[i], arco = Math.sin(z * Math.PI) * -34;
    if (!m) { n[8] *= suave((ent - at - .55) / .25); return n; } /* os detalhes das outras lombadas surgem quando o livro pousa */
    if (i == 3) { const r = entre(m, n, suave((ent - .02) / .42)), alto = suave((ent - .36) / .7); [1, 3].forEach(j => { r[j] = m[j] + (n[j] - m[j]) * alto; }); return r; } /* o traço encolhe e só depois sobe, para não cobrir as letras */
    const r = entre(m, n, z); r[1] += arco; return r;
  });
}
function livro(t) {
  const p = [], cx = 206, cy = 268, w = 172, h = 296, esq = cx - w / 2, dir = cx + w / 2, y = cy - INC * w / 2;
  p[7] = [esq - 4, y + 11, w, h, 0, INC, 5, 'l0', 1, 0]; p[22] = [dir + 4, y + 11, w, h, 0, -INC, 5, 'l0', 1, 0];
  p[23] = [cx, cy + h / 2 + 22, 15, 66, 0, 0, 2, 'tinta', 1, 0];
  p[3] = [esq, y, w, h, 0, INC, 5, 'papel', 1, 0]; p[4] = [dir, y, w, h, 0, -INC, 5, 'papel', 1, 0];
  /* página da esquerda: texto, com o trecho narrado aceso */
  [0, 1, 2, 8, 9, 10, 11, 12, 13].forEach((i, n) => {
    const lw = [70, 124, 124, 112, 124, 62, 124, 118, 88][n], lx = -62 + lw / 2, ly = -106 + n * 25 + (n ? 8 : 0) + (n > 5 ? 10 : 0);
    p[i] = [esq + lx, y + ly + INC * lx, lw, n ? 6 : 11, 0, INC, 3, n == 3 ? 'fita' : n ? 'linha' : 'titulo', 1, 0];
  });
  /* página da direita: som */
  [5, 6, 14, 15, 16, 17, 18, 19, 20, 21].forEach((i, n) => {
    const lx = -61 + n * 13.6, a = [.28, .52, .4, .82, 1, .6, .9, .46, .66, .3][n] * (.76 + .24 * Math.sin(t * 2.4 + n * 1.1));
    p[i] = [dir + lx, y - INC * lx, 7, 178 * a, 0, 0, 3.5, n < 5 ? 'fita' : 'linha', 1, 0];
  });
  return p;
}
/* os livros guardados no aparelho; o círculo é o botão de baixar da barra superior, e IN.d é o andamento */
const APX = 206, APY = 264, SELO = [APX + 104, APY + 164];
function baixados(d) {
  const p = []; p[7] = [APX, APY, 236, 448, 0, 0, 38, 'corpo', 1, 0]; p[22] = [APX, APY, 220, 432, 0, 0, 31, 'tela', 1, 0];
  p[1] = [APX - 54, APY - 164, 76, 11, 0, 0, 4, 'titulo', 1, 0];
  [0, 4, 3, 2].forEach((i, n) => {
    const x = APX + (n % 2 ? 48 : -48), y = APY - 62 + (n > 1 ? 168 : 0); p[i] = [x, y, 78, 112, 0, 0, 4, ['l0', 'l4', 'tinta', 'l6'][n], 1, .3];
    p[8 + 2 * n] = [x - 12, y + 68, 54, 5, 0, 0, 2.5, 'titulo', .8, 0]; p[9 + 2 * n] = [x - 20, y + 78, 38, 4, 0, 0, 2, 'linha', 1, 0];
  });
  p[5] = [APX + 48, APY + 184, 78, 5, 0, 0, 2.5, 'trilho', 1, 0]; p[6] = [APX + 9 + 39 * d, APY + 184, Math.max(5, 78 * d), 5, 0, 0, 2.5, 'fita', 1, 0]; p[14] = p[15] = null;
  p[21] = [SELO[0], SELO[1], 78, 78, 0, 0, 39, 'tinta', 1, 0]; return somem(p, 0, 24, APX, APY);
}
/* a página no tema escolhido, entre uma clara e uma escura, com o ajuste de tamanho embaixo */
function paginas() {
  const p = [], cx = 206, cy = 228; p[7] = [cx - 92, cy + 14, 184, 290, -.12, 0, 10, 'claroF', 1, -1]; p[22] = [cx + 92, cy + 14, 184, 290, .12, 0, 10, 'escuroF', 1, -1]; p[3] = [cx, cy, 218, 336, 0, 0, 12, 'papel', 1, -1];
  [0, 1, 2, 5, 6, 8, 9, 10].forEach((i, n) => { const w = [164, 164, 156, 164, 94, 164, 160, 118][n]; p[i] = [cx - 82 + w / 2, cy - 34 + n * 23 + (n > 4 ? 12 : 0), w, 6, 0, 0, 3, 'linha', 1, 0]; });
  p[11] = [cx, 462, 200, 4, 0, 0, 2, 'trilho', 1, 0]; p[12] = [cx - 34, 462, 132, 4, 0, 0, 2, 'tinta', 1, 0]; p[13] = [cx + 32, 462, 26, 26, 0, 0, 13, 'tinta', 1, 0]; return somem(p, 0, 24, cx, cy + 60);
}
const SEMANA = [0, 1, 2, 4, 5, 6, 3], DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const barraX = n => 206 + (n - 3) * 54, CHAO2 = 500;
function semanaCena() {
  const p = [], topo = 372, vals = [.3, .46, .38, .62, .56, .8, 1];
  SEMANA.forEach((i, n) => {
    const h = topo * vals[n], x = barraX(n), g = n == 6 ? 'fita' : 'barra';
    p[i] = [x, CHAO2 - h / 2, 38, h, 0, 0, 6, g, 1, 0];
    p[8 + 2 * n] = [x, CHAO2 - h + 20, 18, 4, 0, 0, 2, n == 6 ? 'papel' : 'linha-', .7, 0]; p[9 + 2 * n] = [x, CHAO2 - h + 30, 18, 4, 0, 0, 2, n == 6 ? 'papel' : 'linha-', .7, 0];
  });
  /* a meta do dia, atrás das barras */
  [7, 22, 23].forEach((i, n) => { p[i] = [206 + (n - 1) * 128, CHAO2 - topo * .7, 116, 2, 0, 0, 1, 'trilho', 1, 0]; });
  return p;
}
function capa() {
  const p = [], cx = 200, cy = 262, w = 250, h = 388, m = .215, my = cy - 6;
  p[7] = [cx + 13, cy + 11, w, h, 0, 0, 8, 'capa-', 1, 0]; p[22] = [cx + 8, cy + 6, w, h - 10, 0, 0, 4, 'folha', 1, 0];
  p[23] = [cx + 62, cy + h / 2 + 18, 15, 52, 0, 0, 2, 'fita', 1, 0];
  p[3] = [cx, cy, w, h, 0, 0, 8, 'capa', 1, 0]; p[4] = [cx - w / 2 + 19, cy, 2, h, 0, 0, 0, 'linha', .35, 0];
  logo(p, [0, 1, 2, 9, 10, 5, 6, 8, 11, 12, 13, 14], cx + 9, my, m, 'capatx', 'capa');
  return somem(p, 0, 24, cx + 9, cy);
}
const FIXAS = [null, null, null, paginas(), semanaCena(), capa()], ORDEM = [7, 22, 23, 3, 4, 0, 1, 2, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const cena = k => k == 0 ? estante(IN.ent) : k == 1 ? livro(calmo.matches ? 0 : IN.t) : k == 2 ? baixados(calmo.matches ? 1 : IN.d) : FIXAS[k];

/* ---------- desenho ---------- */
function caixa(k) { const alt = IN.base[k] - IN.topo, e = Math.min(alt / 540, IN.W / 412); const l = k == 4 ? Math.min(IN.W / 412, e * 1.6) : e; /* em tela baixa o gráfico mantém a largura, para os dias caberem */
  return { e, l, x: IN.W / 2 - 206 * l, y: k == 0 || k == 4 ? IN.base[k] - 540 * e : IN.topo + (alt - 540 * e) / 2 }; }
function peca(c, x, y, w, h, giro, inc, r, cor, a, vol) {
  if (a <= .01 || w <= 0 || h <= 0) return;
  c.save(); c.globalAlpha = a; c.translate(x, y); c.transform(1, Math.tan(Math.atan(inc)), 0, 1, 0, 0); c.rotate(giro);
  c.beginPath(); const a1 = w / 2, b1 = h / 2, rx = Math.min(r, a1), ry = Math.min(r, b1), q = Math.PI / 2; [[1, -1, -q], [1, 1, 0], [-1, 1, q], [-1, -1, 2 * q]].forEach(k => c.ellipse(k[0] * (a1 - rx), k[1] * (b1 - ry), rx, ry, 0, k[2], k[2] + q)); c.closePath();
  if (vol < -.05) { c.shadowColor = 'rgba(40,25,10,' + (IN.tm > .5 ? .6 : .24) * -vol + ')'; c.shadowBlur = 34; c.shadowOffsetY = 16; }
  c.fillStyle = css(cor); c.fill(); c.shadowColor = 'transparent';
  if (vol > .02) { /* o arredondado da lombada */
    const s = c.createLinearGradient(-w / 2, 0, w / 2, 0), v = vol * .6;
    s.addColorStop(0, 'rgba(0,0,0,' + .42 * v + ')'); s.addColorStop(.16, 'rgba(0,0,0,' + .08 * v + ')'); s.addColorStop(.32, 'rgba(255,255,255,' + .26 * v + ')'); s.addColorStop(.6, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,' + .42 * v + ')');
    c.fillStyle = s; c.fill();
  }
  c.restore();
}
function desenha() {
  const c = ictx, s = lim(IN.s, 0, NI - 1), a = Math.min(NI - 2, Math.floor(s)), f = s - a, b = a + 1, peso = k => Math.max(0, 1 - Math.abs(s - k));
  const A = cena(a), B = f > 0 ? cena(b) : A, ca = caixa(a), cb = caixa(b), q = suave(f), dpr = icv.width / IN.W, puxa = (IN.s - s) * -IN.W * .5;
  const mix = (m, n) => m + (n - m) * q, ex = suave(IN.ent / .6);
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, IN.W, IN.H); c.translate(puxa, 0);
  /* luz atrás da cena */
  const ly = (IN.topo + mix(IN.base[a], IN.base[b])) / 2, lz = c.createRadialGradient(IN.W / 2, ly, 0, IN.W / 2, ly, Math.min(IN.W * .72, IN.H - ly));
  lz.addColorStop(0, 'rgba(255,255,255,' + (.7 - .64 * IN.tm) * ex + ')'); lz.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = lz; c.fillRect(-IN.W, 0, IN.W * 3, IN.H);
  /* a linha em que os livros e o gráfico se apoiam */
  const pr = Math.max(peso(0), peso(4)) * ex, py = mix(ca.y + (a == 4 ? CHAO2 : 520) * ca.e, cb.y + (b == 4 ? CHAO2 : 520) * cb.e);
  if (pr > .02) { c.globalAlpha = pr; c.fillStyle = css('trilho'); c.fillRect(-IN.W, py, IN.W * 3, 1.5); c.globalAlpha = 1; }
  /* sombra do livro aberto, do aparelho e do livro fechado */
  [1, 2, 5].forEach(k => { const w = peso(k); if (w < .02 || caixa(k).e < .12) return; const cx = caixa(k), sx = cx.x + 206 * cx.e, sy = cx.y + (k == 1 ? 446 : k == 2 ? 492 : 470) * cx.e, r = (k == 2 ? 165 : 190) * cx.e; c.save(); c.translate(sx, sy); c.scale(1, .16); const g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, 'rgba(' + (IN.tm > .5 ? '0,0,0,.6)' : '60,40,20,.32)')); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = w * w; c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); c.restore(); });
  ORDEM.forEach(i => {
    const m = A[i], n = B[i], at = (i * 7 % 24) / 24 * .34, z = f > 0 ? suave((f - at) / .66) : 0, l = j => m[j] + (n[j] - m[j]) * z, arco = Math.sin(z * Math.PI) * (i % 2 ? -26 : 18) * ca.e;
    const x1 = ca.x + m[0] * ca.l, y1 = ca.y + m[1] * ca.e, x2 = cb.x + n[0] * cb.l, y2 = cb.y + n[1] * cb.e, k = ca.e + (cb.e - ca.e) * z, kl = ca.l + (cb.l - ca.l) * z;
    peca(c, x1 + (x2 - x1) * z, y1 + (y2 - y1) * z + arco, l(2) * kl, l(3) * k, l(4), l(5), l(6) * k, z ? mixc(cr(m[7]), cr(n[7]), z) : m[7], l(8) * lim((k - .1) / .05, 0, 1), l(9)); /* sem espaço para a cena, fica só o texto */
  });
  /* Downloads: a seta do botão vira um certo quando o livro termina de baixar; em cima, o sinal de internet cortado */
  const w4 = suave((peso(2) - .7) / .3); if (w4 > .01 && caixa(2).e > .12) {
    const k = caixa(2), d = calmo.matches ? 1 : IN.d, tr = (pts, g, al, cor) => { c.globalAlpha = w4 * al; c.strokeStyle = css(cor); c.lineWidth = g; c.beginPath(); pts.forEach((q, i) => c[i && q[2] !== 0 ? 'lineTo' : 'moveTo'](q[0], q[1])); c.stroke(); };
    c.save(); c.translate(k.x + SELO[0] * k.e, k.y + SELO[1] * k.e); c.scale(k.e, k.e); c.lineCap = c.lineJoin = 'round'; const ok = suave((d - .92) / .08), y = d < 1 ? Math.sin(IN.t * 5) * 2.5 : 0;
    if (ok < 1) tr([[0, -17 + y], [0, 8 + y], [-10, -2 + y, 0], [0, 8 + y], [10, -2 + y], [-13, 18, 0], [13, 18]], 4.4, 1 - ok, 'fundo'); if (ok > 0) tr([[-14, 1], [-4, 11], [15, -10]], 5, ok, 'fundo'); c.restore();
    c.save(); c.translate(k.x + (APX + 78) * k.e, k.y + (APY - 159) * k.e); c.scale(k.e, k.e); c.lineCap = 'round'; c.strokeStyle = css('titulo'); c.fillStyle = css('titulo'); c.lineWidth = 2.6; c.globalAlpha = w4;
    [7, 14].forEach(r => { c.beginPath(); c.arc(0, 0, r, -Math.PI * .75, -Math.PI * .25); c.stroke(); }); c.beginPath(); c.arc(0, 0, 2.2, 0, 7); c.fill(); c.strokeStyle = css('tela'); c.lineWidth = 6; c.beginPath(); c.moveTo(-10, -15); c.lineTo(9, 4); c.stroke(); c.strokeStyle = css('fita'); c.lineWidth = 2.6; c.beginPath(); c.moveTo(-10, -15); c.lineTo(9, 4); c.stroke(); c.restore(); c.globalAlpha = 1;
  }
  /* letras da página */
  const w5 = suave((peso(3) - .6) / .4); if (w5 > .01 && caixa(3).e > .12) { const k = caixa(3), t = (tx, x, y, tam, fam, cor) => { c.fillStyle = css(cor); c.font = (tam * k.e).toFixed(1) + 'px ' + fam; c.fillText(tx, k.x + x * k.e, k.y + y * k.e); }; c.globalAlpha = w5; c.textAlign = 'left'; t('Aa', 120, 166, 94, 'Tinos, serif', 'titulo'); c.textAlign = 'center'; t('A', 84, 467, 15, 'Inter, sans-serif', 'tinta'); t('A', 330, 471, 26, 'Inter, sans-serif', 'tinta'); c.globalAlpha = 1; }
  /* dobra entre as páginas */
  const w1 = suave((peso(1) - .7) / .3); if (w1 > .01 && caixa(1).e > .12) { const k = caixa(1), x = k.x + 206 * k.e, y = k.y + 268 * k.e, h = 148 * k.e, l = 30 * k.e; [-1, 1].forEach(d => { const g = c.createLinearGradient(x, 0, x + d * l, 0); g.addColorStop(0, 'rgba(0,0,0,' + (.2 + .2 * IN.tm) * w1 + ')'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + d * l, y - h - INC * l); c.lineTo(x + d * l, y + h - INC * l); c.lineTo(x, y + h); c.fill(); }); }
  /* dias da semana */
  const w2 = suave((peso(4) - .6) / .4); if (w2 > .01) { const k = caixa(4); const curto = 54 * k.l < 27; c.globalAlpha = w2; c.textAlign = 'center'; c.font = '500 ' + Math.max(11, 13 * k.e) + 'px Inter, system-ui, sans-serif'; DIAS.forEach((d, n) => { c.fillStyle = css('titulo', n == 6 ? 1 : .68); c.fillText(curto ? d[0] : d, k.x + barraX(n) * k.l, k.y + CHAO2 * k.e + Math.max(16, 26 * k.e)); }); c.globalAlpha = 1; }
}
