/* Folio — site: aplica o tema escolhido antes da primeira pintura. Sem escolha, o site é claro, como o app. */
function aplicaTema(t) {
  const r = document.documentElement;
  if (t) r.dataset.theme = t == 'auto' ? (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light') : t;
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = r.dataset.theme == 'dark' ? '#12100f' : '#eeebe9';
}
function temaSalvo() { try { return localStorage.getItem('folio_site_tema') || ''; } catch (e) { return ''; } }
aplicaTema(temaSalvo());
