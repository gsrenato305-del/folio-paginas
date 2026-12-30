/* Folio — site de apresentação: catálogo, ficha dos livros e demonstrações. Não abre nem toca nenhum livro.
   CFG, ICO e as cenas da introdução (desenha, caixa, cena) vêm de cena.js, gerado a partir do código do app por scripts/prepare-site.mjs. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const ico = (n, t) => '<svg viewBox="0 0 24 24" width="' + (t || 22) + '" height="' + (t || 22) + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO[n] + '</svg>';
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const chave = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'livro';
const parado = () => calmo.matches;
$$('i[data-ico]').forEach(i => { i.outerHTML = ico(i.dataset.ico, i.closest('#gbt') ? 17 : 22); });

/* ---------- catálogo: o mesmo do app, lido do Supabase; sem ele, a seleção que acompanha o site ---------- */
let CAT = [], pronto = false, amostra = false, GEN = '', FIL = '';
const ORIG = /^folio originals$/i;
function deLinha(r) {
  const gens = [], v = {}; [r.category || 'Sem categoria'].concat(r.genres || []).forEach(g => { const k = norm(g).trim(); if (k && !v[k]) { v[k] = 1; gens.push(g); } });
  return { title: r.title, author: r.author, synopsis: r.synopsis || '', gens, pages: r.pages, rating: r.rating, seg: r.audio_seconds, audio: r.capa ? r.audio : !!r.audio_path, sync: !!r.sync_path, texto: r.capa ? true : !!r.ebook_format, views: r.views || 0,
    cover: r.capa ? r.capa + '.jpg' : r.cover_path ? CFG.supabaseUrl + '/storage/v1/object/public/covers/' + r.cover_path.split('/').map(encodeURIComponent).join('/') : '' };
}
function guarda(l) { const v = {}; CAT = l.map(deLinha); CAT.forEach(b => { const k = chave(b.title); v[k] = (v[k] || 0) + 1; b.id = k + (v[k] > 1 ? '-' + v[k] : ''); }); }
async function carrega() {
  try {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    const r = await fetch(CFG.supabaseUrl + '/rest/v1/books?select=title,author,synopsis,category,genres,pages,rating,audio_seconds,audio_path,sync_path,ebook_format,cover_path,views&status=eq.published&order=published_at.desc', { headers: { apikey: CFG.supabaseAnonKey }, signal: c.signal });
    if (!r.ok) throw r.status; const l = await r.json(); clearTimeout(t); if (!Array.isArray(l) || !l.length) throw 0; guarda(l);
  } catch (e) { try { guarda(await (await fetch('catalogo.json')).json()); amostra = true; } catch (_) { CAT = []; } }
  pronto = true; pinta(); rota(true);
}
/* capa desenhada, para livros sem imagem (as mesmas cores do app) */
const CAPAS = [['#23303a', '#e9dfc9'], ['#6d2f28', '#f3e3cf'], ['#e2d3b4', '#2a2420'], ['#2f4a3c', '#ece4cf'], ['#1b1a1a', '#efe9e2'], ['#c9764a', '#fff3e4']];
function desenhada(b) {
  const l = []; let c = '', n = 0; b.title.split(/\s+/).forEach(x => { if ((c + ' ' + x).trim().length > 12 && c) { l.push(c); c = x; } else c = (c + ' ' + x).trim(); }); if (c) l.push(c);
  for (const x of b.title) n = (n * 31 + x.charCodeAt(0)) >>> 0; const k = CAPAS[n % CAPAS.length], t = Math.min(30, Math.floor(320 / Math.max(6, ...l.map(x => x.length))));
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="' + k[0] + '"/><g fill="' + k[1] + '" font-family="Tinos,Times New Roman,serif"><rect x="18" y="24" width="28" height="1.5"/>' + l.slice(0, 6).map((x, i) => '<text x="18" y="' + (58 + i * t * 1.06) + '" font-size="' + t + '" letter-spacing="-.6">' + esc(x) + '</text>').join('') + '<text x="18" y="278" font-size="13">' + esc((b.author || '').slice(0, 28)) + '</text></g></svg>');
}
document.addEventListener('error', e => { const i = e.target, b = i.dataset && i.dataset.b && CAT.find(x => x.id == i.dataset.b); if (b) { delete i.dataset.b; i.src = desenhada(b); } }, true);
const cov = (b, ja) => '<div class="bk"><img alt="" data-b="' + esc(b.id) + '" src="' + esc(b.cover || desenhada(b)) + '"' + (ja ? '' : ' loading="lazy"') + ' decoding="async" draggable="false"></div>';
const item = b => '<a class="it" href="#livro-' + esc(b.id) + '">' + cov(b) + '<b>' + esc(b.title) + '</b><span>' + esc(b.author) + '</span></a>';
const vazio = n => Array(n).fill('<div class="it" aria-hidden="true"><div class="bk vaz"></div><b>&nbsp;</b></div>').join('');
const tem = (b, g) => b.gens.includes(g), n1 = (n, s) => n + ' ' + s + (n == 1 ? '' : 's');
function generos() { const m = new Map(); CAT.forEach(b => b.gens.forEach(g => m.set(g, (m.get(g) || 0) + 1))); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR')); }
/* setas para quem usa mouse */
function setas(row) {
  const c = row.previousElementSibling; if (!c || c.querySelector('.setas')) return; const s = document.createElement('span'); s.className = 'setas';
  s.innerHTML = '<button type="button" aria-label="Anteriores">' + ico('antes', 19) + '</button><button type="button" aria-label="Próximos">' + ico('seta', 19) + '</button>'; const [a, b] = s.children;
  const v = () => { const m = row.scrollWidth - row.clientWidth; s.hidden = m < 8; a.disabled = row.scrollLeft < 8; b.disabled = row.scrollLeft > m - 8; };
  [a, b].forEach((x, i) => { x.onclick = () => row.scrollBy({ left: (i ? .8 : -.8) * row.clientWidth, behavior: parado() ? 'auto' : 'smooth' }); });
  c.append(s); row.addEventListener('scroll', v, { passive: true }); const ro = new ResizeObserver(v); ro.observe(row); v();
}
function pinta() {
  $$('[data-aviso]').forEach(e => { e.hidden = !amostra && CAT.length > 0 || !pronto; e.textContent = CAT.length ? 'Mostrando uma seleção de títulos. O catálogo completo está no app.' : 'Não foi possível carregar o catálogo. Verifique sua conexão e abra a página de novo.'; });
  $$('[data-lista=novos]').forEach(e => { e.innerHTML = pronto ? CAT.slice(0, 14).map(item).join('') : vazio(8); setas(e); });
  if (!pronto) return;
  const gs = generos(), porG = gs.map(g => [g[0], CAT.filter(b => b.gens[0] == g[0])]).filter(x => x[1].length);
  $('#prats').innerHTML = porG.map(([g, l]) => '<section class="bloco"><div class="sech"><h2>' + esc(g) + '</h2></div><div class="row">' + l.slice(0, 24).map(item).join('') + '</div></section>').join(''); $$('#prats .row').forEach(setas);
  const lidos = CAT.filter(b => b.views > 0).sort((a, b) => b.views - a.views).slice(0, 6); $('#blidos').hidden = lidos.length < 3;
  $('#rank').innerHTML = lidos.map(b => '<a class="li2" href="#livro-' + esc(b.id) + '">' + cov(b) + '<span><b>' + esc(b.title) + '</b><small>' + esc(b.author) + '</small></span></a>').join('');
  const au = [...new Set(CAT.map(b => b.author))].filter(a => !ORIG.test(a)).sort((a, b) => a.localeCompare(b, 'pt-BR')); $('#auts').innerHTML = au.map(a => '<button class="aut" type="button" data-autor="' + esc(a) + '">' + esc(a) + '</button>').join('');
  $('#gens').innerHTML = gs.map(([g, n], i) => '<button class="gen ' + (i < 12 ? 'a' + i % 6 : 'an') + '" type="button" data-gen="' + esc(g) + '"><b>' + esc(g) + '</b><small>' + n1(n, 'título') + '</small>' + cov(CAT.filter(b => tem(b, g))[Math.min(i, n - 1)]) + '</button>').join('');
  $('#glista').innerHTML = [['', CAT.length]].concat(gs).map(([g, n]) => '<button type="button" role="menuitemradio" aria-checked="' + (g == GEN) + '" data-g="' + esc(g) + '">' + esc(g || 'Todos os gêneros') + '<small class="conta">' + n + '</small></button>').join('');
  const f = ['', 'Com áudio'].concat(CAT.some(b => b.sync) ? ['Texto com voz'] : []); $('#chips').innerHTML = f.map(x => '<button class="chip" type="button" data-f="' + x + '">' + (x || 'Todos') + '</button>').join('');
  const o = CAT.filter(b => ORIG.test(b.author) || b.gens.some(g => ORIG.test(g))).slice(0, 2); $('#orig').hidden = !o.length; $('#ocapas').innerHTML = o.map(b => '<a href="#livro-' + esc(b.id) + '" aria-label="' + esc(b.title) + '">' + cov(b) + '</a>').join('');
  lados(); pesquisa(); mostraGen(GEN);
}

/* ---------- Biblioteca: botão Gêneros ---------- */
const gbt = $('#gbt'), gl = $('#glista');
function abreG(v) { gl.hidden = !v; gbt.setAttribute('aria-expanded', v); if (v) { gl.style.left = gbt.getBoundingClientRect().left + 'px'; const c = gl.querySelector('[aria-checked=true]'); if (c) c.focus({ preventScroll: true }); } }
function mostraGen(g) {
  GEN = g && CAT.some(b => tem(b, g)) ? g : ''; const l = CAT.filter(b => tem(b, GEN)); gbt.firstElementChild.textContent = GEN || 'Gêneros'; $('#bgen').hidden = !GEN; $('#bsec').hidden = !!GEN;
  if (GEN) { $('#bgg').innerHTML = l.map(item).join(''); $('#bgn').textContent = n1(l.length, 'título') + ' em ' + GEN; } $$('#glista button').forEach(b => b.setAttribute('aria-checked', b.dataset.g == GEN));
}
gbt.onclick = () => abreG(gl.hidden);
gl.onclick = e => { const b = e.target.closest('button'); if (b) { mostraGen(b.dataset.g); abreG(false); gbt.focus(); scrollTo(0, 0); } };
gl.onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const l = [...gl.children]; l[(l.indexOf(document.activeElement) + d + l.length) % l.length].focus(); };
document.addEventListener('click', e => { if (!gl.hidden && !e.target.closest('#glista,#gbt')) abreG(false); });
document.addEventListener('keydown', e => { if (e.key == 'Escape' && !gl.hidden) { abreG(false); gbt.focus(); } });

/* ---------- Pesquisa ---------- */
const busca = $('#busca');
function pesquisa() {
  if (!pronto) return; const q = norm(busca.value).trim().split(/\s+/).filter(Boolean);
  const l = CAT.filter(b => (!FIL || (FIL == 'Com áudio' ? b.audio : b.sync)) && q.every(p => norm([b.title, b.author].concat(b.gens).join(' ')).includes(p)));
  $('#gsec').hidden = !!(q.length || FIL); $('#rtit').textContent = q.length ? 'Resultados' : FIL || 'Todos os títulos'; $('#rn').textContent = l.length ? n1(l.length, 'título') : ''; $('#res').innerHTML = l.map(item).join('');
  $('#nada').hidden = !!l.length || !CAT.length; $('#nada').textContent = 'Nenhum título encontrado. Tente outra palavra ou veja todos os títulos.'; $$('#chips .chip').forEach(c => { const v = c.dataset.f == FIL; c.classList.toggle('on', v); c.setAttribute('aria-pressed', v); });
}
busca.oninput = pesquisa; busca.onkeydown = e => { if (e.key == 'Enter') busca.blur(); };
$('#chips').onclick = e => { const b = e.target.closest('.chip'); if (b) { FIL = b.dataset.f; pesquisa(); } };
function procura(t) { busca.value = t; FIL = ''; pesquisa(); if (location.hash == '#pesquisa') scrollTo(0, 0); else location.hash = 'pesquisa'; }
document.addEventListener('click', e => { const b = e.target.closest('[data-autor],[data-gen]'); if (b) { e.preventDefault(); procura(b.dataset.autor || b.dataset.gen); } });

/* ---------- ficha do livro ---------- */
const tempo = s => { const m = Math.round(s / 60), h = Math.floor(m / 60); return h ? h + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m + ' min'; };
function ficha(b) {
  $('#dbg i').style.backgroundImage = 'url("' + (b.cover || desenhada(b)).replace(/"/g, '%22') + '")'; $('#dcov').innerHTML = cov(b, true); $('#dt').textContent = b.title; $('#da').innerHTML = '<a href="#pesquisa" data-autor="' + esc(b.author) + '">' + esc(b.author) + '</a>'; $('#dd').textContent = b.synopsis;
  const m = [['Gênero', b.gens.filter(g => g != 'Sem categoria').join(', ')], ['Páginas', b.pages], ['Áudio', b.seg && b.audio ? tempo(b.seg) : ''], ['Formato', b.audio == null ? '' : [b.texto && 'Livro', b.audio && 'Áudio'].filter(Boolean).join(' e ')], ['Texto com voz', b.sync ? 'Sim' : ''], ['Avaliação', b.rating ? Number(b.rating).toFixed(1).replace('.', ',') + ' de 5' : '']].filter(x => x[1]);
  $('#dmeta').innerHTML = m.map(x => '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>').join(''); $('#dmeta').hidden = !m.length;
  const o = CAT.filter(x => x != b), a = o.filter(x => x.author == b.author), l = a.concat(o.filter(x => x.author != b.author && x.gens.some(g => tem(b, g)))).slice(0, 12); $('#dpar').hidden = !l.length; $('#dptit').textContent = a.length == l.length ? 'Do mesmo autor' : 'Veja também'; $('#dprow').innerHTML = l.map(item).join(''); $('#dprow').scrollLeft = 0;
}
let andou = false; $('#volta').onclick = () => { if (andou) history.back(); else location.hash = 'biblioteca'; };

/* ---------- telas: cada uma tem o seu endereço ---------- */
const TELAS = ['inicio', 'biblioteca', 'pesquisa', 'recursos'], NOME = { biblioteca: 'Biblioteca', pesquisa: 'Pesquisa', recursos: 'Recursos' }, ONDE = {}; let atual = 'inicio', ender = '';
addEventListener('scroll', () => { ONDE[ender] = scrollY; topo(); }, { passive: true });
function topo() { $('#topo').style.setProperty('--k', Math.min(1, scrollY / 72)); }
try { history.scrollRestoration = 'manual'; } catch (e) { /* segue o navegador */ }
let voltou = false; addEventListener('popstate', () => { voltou = true; setTimeout(() => { voltou = false; }, 60); });
let clicou = false; document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; clicou = true; setTimeout(() => { clicou = false; }, 90); if (a.getAttribute('href') == (location.hash || '#inicio')) { e.preventDefault(); clicou = false; rolaPara(a.getAttribute('href').slice(1)); } }, true);
function rolaPara(h) { const el = TELAS.includes(h) || /^livro-/.test(h) ? null : document.getElementById(h); scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - (h == 'novidades' ? 90 : 110) : 0, behavior: parado() ? 'auto' : 'smooth' }); }
function rota(recarga) {
  const h = decodeURIComponent(location.hash.slice(1)) || 'inicio'; let t = 'inicio', b = null; if (h == 'conteudo') return;
  if (/^livro-/.test(h)) { b = CAT.find(x => x.id == h.slice(6)); if (!b && !pronto) return; t = b ? 'livro' : 'biblioteca'; } else if (TELAS.includes(h)) t = h;
  const troca = t != atual || t == 'livro', volta = voltou && !clicou; if (recarga && t == atual && t != 'livro') { if (!TELAS.includes(h) && scrollY < 9) rolaSeco(h); return; }
  if (b) ficha(b); if (!recarga) andou = true;
  ['inicio', 'biblioteca', 'pesquisa', 'recursos', 'livro'].forEach(x => { $('#t-' + x).hidden = x != t; }); atual = t; ender = h; abreG(false); gbt.hidden = t != 'biblioteca';
  $('#dock').dataset.m = t == 'livro' ? 'livro' : 'nav'; $$('#nav a').forEach((a, i) => { if (TELAS[i] == t) { a.setAttribute('aria-current', 'page'); $('#fio').style.transform = 'translateX(' + i * 100 + '%)'; } else a.removeAttribute('aria-current'); });
  document.title = b ? b.title + ', de ' + b.author + ' | Folio' : NOME[t] ? NOME[t] + ' | Folio' : 'Folio';
  if (volta && ONDE[h] != null) scrollTo(0, ONDE[h]); else if (TELAS.includes(h) || t == 'livro' || !document.getElementById(h)) scrollTo(0, 0); else if (troca) rolaSeco(h); else rolaPara(h);
  if (troca && !recarga) { const f = $('#t-' + t + ' h1'); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } }
  topo(); if (t == 'inicio') { mede(); IN.ult = 0; acorda(); } ligaSinc();
}
function rolaSeco(h) { const el = document.getElementById(h); if (el) scrollTo(0, el.getBoundingClientRect().top + scrollY - 100); }
addEventListener('hashchange', () => rota());

/* ---------- abertura: a introdução do app, com a rolagem no lugar do dedo ---------- */
const hist = $('#hist'), palco = $('#palco'), isl = $$('.isl'), ladoE = $('#ladoe'), ladoD = $('#ladod');
$('#idots').innerHTML = isl.map((s, i) => '<button type="button" aria-label="Cena ' + (i + 1) + ': ' + esc(s.firstElementChild.textContent) + '"><u></u></button>').join(''); const pontos = $$('#idots u');
$$('#idots button').forEach((b, i) => { b.onclick = () => scrollTo({ top: hist.offsetTop + i / (NI - 1) * (hist.offsetHeight - palco.offsetHeight), behavior: parado() ? 'auto' : 'smooth' }); });
function mede() {
  IN.W = palco.clientWidth; IN.alt = palco.clientHeight; if (!IN.W) return; IN.topo = innerWidth >= 700 ? 84 : 112;
  isl.forEach((x, k) => { IN.base[k] = Math.max(IN.topo + 40, x.offsetTop - (k == 4 ? 44 : 22)); });
  IN.H = Math.max(...IN.base) + 40; const d = Math.min(2, devicePixelRatio || 1); icv.style.height = IN.H + 'px'; icv.width = Math.round(IN.W * d); icv.height = Math.round(IN.H * d);
  /* as capas ficam em pé na mesma linha dos livros */
  const c = caixa(0), chao = c.y + 520 * c.e, x1 = c.x - 66 * c.l, x2 = c.x + 436 * c.l; [ladoE, ladoD].forEach(l => { l.style.height = chao + 1 + 'px'; l.style.setProperty('--cw', 226 * c.e + 'px'); });
  ladoE.style.width = Math.max(0, x1) + 'px'; ladoD.style.left = x2 + 'px'; ladoD.style.width = Math.max(0, IN.W - x2) + 'px';
}
function lados() {
  if (innerWidth < 700) { ladoE.innerHTML = ladoD.innerHTML = ''; return; } const l = CAT.filter(b => !ORIG.test(b.author)).slice(0, 10), h = b => '<a href="#livro-' + esc(b.id) + '" aria-label="' + esc(b.title) + '" tabindex="-1">' + cov(b, true) + '</a>';
  ladoE.innerHTML = l.filter((_, i) => i % 2).reverse().map(h).join(''); ladoD.innerHTML = l.filter((_, i) => !(i % 2)).map(h).join('');
}
let raf = 0, alvoS = 0, cenaN = -1;
function acorda() { if (!raf) raf = requestAnimationFrame(quadro); }
function quadro(agora) {
  raf = 0; if (atual != 'inicio' || !IN.W) return; const dt = Math.min(.034, (agora - (IN.ult || agora)) / 1000); IN.ult = agora; IN.t += dt;
  const p = lim((scrollY - hist.offsetTop) / (hist.offsetHeight - palco.offsetHeight), 0, 1) * (NI - 1), a = Math.min(NI - 2, Math.floor(p)); alvoS = a + suave((p - a - .22) / .56); /* cada cena descansa um pouco antes de virar a próxima */
  if (parado()) { IN.ent = 9; IN.s = Math.round(p); } else { if (IN.ent < 2) IN.ent += dt; IN.s += (alvoS - IN.s) * Math.min(1, dt * 11); if (Math.abs(IN.s - alvoS) < .0008) IN.s = alvoS; }
  const tm = document.documentElement.dataset.theme == 'dark' ? 1 : 0; IN.tm = parado() ? tm : lim(IN.tm + Math.sign(tm - IN.tm) * dt / .22, Math.min(IN.tm, tm), Math.max(IN.tm, tm));
  const longe = Math.abs(IN.s - 2); if (longe < .15) IN.d = Math.min(1, IN.d + dt / 2.2); else if (longe >= 1) IN.d = 0;
  const vis = hist.getBoundingClientRect().bottom > 0; if (vis) { textos(); desenha(); }
  if (vis && !parado() && (IN.ent < 2 || IN.s != alvoS || IN.tm != tm || Math.round(IN.s) == 1 || Math.round(IN.s) == 2 && IN.d < 1)) acorda();
}
function textos() {
  isl.forEach((el, k) => { const d = k - IN.s, a = Math.max(0, 1 - Math.abs(d) * 1.9); el.style.transform = parado() ? '' : 'translateX(' + (d * Math.min(IN.W * .62, 620)).toFixed(1) + 'px)'; el.style.opacity = a.toFixed(3); el.style.visibility = a ? '' : 'hidden'; });
  const n = Math.round(IN.s); if (n != cenaN) { cenaN = n; isl.forEach((el, k) => el.classList.toggle('on', k == n)); $$('#idots button').forEach((b, k) => { if (k == n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
  const larga = innerWidth < 700; pontos.forEach((u, k) => { const a = Math.max(0, 1 - Math.abs(k - IN.s)); u.style[larga ? 'width' : 'height'] = 7 + 13 * a + 'px'; u.style[larga ? 'height' : 'width'] = '7px'; u.style.opacity = .3 + .7 * a; });
  const z = suave(IN.s * 1.6); [$('#idots'), $('.pular')].forEach(e => { e.style.opacity = larga ? 1 : z; e.style.visibility = larga || z > .02 ? '' : 'hidden'; }); [ladoE, ladoD].forEach((l, i) => { l.style.transform = 'translateX(' + ((i ? 1 : -1) * z * 60) + '%)'; l.style.opacity = 1 - z; l.style.visibility = z > .98 ? 'hidden' : ''; });
}
addEventListener('scroll', acorda, { passive: true });
let larguraA = innerWidth; addEventListener('resize', () => { if (atual != 'inicio') return; mede(); if (larguraA != innerWidth) { larguraA = innerWidth; lados(); } IN.ult = 0; acorda(); });

/* ---------- tema ---------- */
function temaUI() { const v = temaSalvo() || document.documentElement.dataset.theme || 'light'; $$('#tema button').forEach(b => { const on = b.dataset.tema == v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); }
$('#tema').onclick = e => { const b = e.target.closest('button'); if (!b) return; try { localStorage.setItem('folio_site_tema', b.dataset.tema); } catch (_) { /* vale só para esta visita */ } aplicaTema(b.dataset.tema); $$('#tema button').forEach(x => { x.classList.toggle('on', x == b); x.setAttribute('aria-pressed', x == b); }); acorda(); };
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => { if (temaSalvo() == 'auto') { aplicaTema('auto'); acorda(); } });
const obsTema = new MutationObserver(() => acorda()); obsTema.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ---------- demonstração do texto que acompanha a voz (sem som) ---------- */
const FRASES = ['Imagine uma voz lendo esta página para você.', 'No aplicativo, a palavra acende no instante em que é dita.', 'Se o ônibus chegar, pare de ouvir e continue lendo daqui.'];
$('#sinct').innerHTML = FRASES.map(f => '<s>' + f.split(' ').map(p => '<em>' + p + '</em>').join(' ') + '</s>').join(' ');
const PAL = $$('#sinct em'), DUR = PAL.map(p => 170 + p.textContent.length * 38 + (/[,.]$/.test(p.textContent) ? 380 : 0)), TOT = DUR.reduce((a, b) => a + b, 0);
let sn = 0, stoca = !parado(), stmr = 0, svis = false;
function sincUI() { $('#sincp').innerHTML = ico(stoca ? 'parar' : 'tocar', 20); $('#sincp').setAttribute('aria-label', stoca ? 'Pausar demonstração' : 'Continuar demonstração'); }
function passo() { stmr = 0; PAL.forEach((p, i) => p.classList.toggle('on', i == sn)); $$('#sinct s').forEach(s => s.classList.toggle('on', s.contains(PAL[sn]))); $('#sincf').style.transform = 'scaleX(' + DUR.slice(0, sn + 1).reduce((a, b) => a + b, 0) / TOT + ')'; if (stoca && svis && atual == 'recursos') stmr = setTimeout(() => { sn = (sn + 1) % PAL.length; passo(); }, DUR[sn] + (sn == PAL.length - 1 ? 1200 : 0)); }
function ligaSinc() { clearTimeout(stmr); passo(); }
$('#sincp').onclick = () => { stoca = !stoca; sincUI(); ligaSinc(); }; const obsS = new IntersectionObserver(e => { svis = e[0].isIntersecting; ligaSinc(); }); obsS.observe($('#sinc')); sincUI();

/* ---------- ajustes da página ---------- */
const am = $('#amostra'), LETRAS = [['f-tinos', 'Tinos'], ['f-sans', 'Inter'], ['f-literata', 'Literata'], ['f-atk', 'Atkinson']], FUNDOS = [['Off-white', '#eeebe9', '#141210'], ['Branco', '#ffffff', '#121212'], ['Sépia', '#efe3cd', '#3b2f22'], ['Escuro', '#181514', '#ded7d1']];
$('#fonts').innerHTML = LETRAS.map(l => '<button type="button" class="' + l[0] + '">Aa<small>' + l[1] + '</small></button>').join(''); $('#fundos').innerHTML = FUNDOS.map(f => '<button type="button"><i>A</i>' + f[0] + '</button>').join('');
$$('#fundos i').forEach((e, i) => { e.style.setProperty('--b', FUNDOS[i][1]); e.style.setProperty('--f', FUNDOS[i][2]); });
function escolhe(sel, n) { $$(sel + ' button').forEach((b, i) => { b.classList.toggle('on', i == n); b.setAttribute('aria-pressed', i == n); }); }
$$('#fonts button').forEach((b, i) => { b.onclick = () => { am.className = 'amostra ' + LETRAS[i][0]; escolhe('#fonts', i); }; });
$$('#fundos button').forEach((b, i) => { b.onclick = () => { am.style.setProperty('--b', FUNDOS[i][1]); am.style.setProperty('--f', FUNDOS[i][2]); escolhe('#fundos', i); }; });
$('#tam').oninput = e => am.style.setProperty('--z', e.target.value + 'px'); escolhe('#fonts', 0); $('#fundos button').click(); $('#tam').oninput({ target: $('#tam') });

$('#mais').innerHTML = [['marca', 'Destaques, notas e marcadores', 'Guarde trechos em cores diferentes e volte a eles pelo caderno.'], ['estantes', 'Estantes suas', 'Separe os livros do seu jeito, com favoritos, salvos e listas próprias.'], ['bandeira', 'Metas opcionais', 'Por dia, semana, mês ou ano. Ou nenhuma, se preferir.'], ['sino', 'Lembretes', 'Escolha a hora de ler ou ouvir e receba um aviso no celular.'], ['lua', 'Temporizador do áudio', 'O áudio para depois de alguns minutos ou no fim do capítulo.'], ['relogio', 'Velocidade da narração', 'Mais devagar ou mais rápida, guardada para cada livro.'], ['lupa', 'Dicionário', 'Toque em uma palavra para ver o significado, sem sair da página.'], ['pessoa', 'Conta opcional', 'Leva livros salvos, posição e notas para outros aparelhos.'], ['acesso', 'Acessibilidade', 'Letra maior, contraste reforçado, menos movimento e menos transparência.']].map(m => '<li>' + ico(m[0], 24) + '<b>' + m[1] + '</b><p>' + m[2] + '</p></li>').join('');
if (!CFG.loja) $$('[data-baixar]').forEach(a => { a.textContent = 'Em breve no Android'; });
$('#loja').innerHTML = CFG.loja ? '<a class="btn" href="' + esc(CFG.loja) + '" rel="noopener">Abrir no Google Play</a>' : '<span class="breve">Em breve no Google Play</span>';

temaUI(); pinta(); mede(); rota(true); if (TELAS.indexOf(atual) == 0) $('#nav a').setAttribute('aria-current', 'page'); topo(); acorda(); carrega();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (atual == 'inicio') { mede(); acorda(); } });
}
