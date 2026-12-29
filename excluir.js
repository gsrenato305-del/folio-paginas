/* Folio — excluir a conta de leitor pela internet: confere a senha, ou a entrada com o Google, e chama a mesma função que o app usa (excluir_minha_conta).
   Nada fica guardado no navegador: o segredo da entrada com o Google vive na aba e é apagado na volta. */
(function () {
  var C = window.FOLIO_CONFIG, f = document.getElementById('form'), erro = document.getElementById('erro'), b = document.getElementById('botao');
  function falha(t) { var e = new Error(t); e.meu = 1; return e; }
  async function pede(caminho, corpo, token) {
    var h = { apikey: C.supabaseAnonKey, 'content-type': 'application/json' }; if (token) h.authorization = 'Bearer ' + token;
    var r = await fetch(C.supabaseUrl + caminho, { method: 'POST', headers: h, body: JSON.stringify(corpo), credentials: 'omit', cache: 'no-store' });
    var t = await r.text(), d = {}; try { d = t ? JSON.parse(t) : {}; } catch (e) { /* resposta sem JSON */ }
    if (r.ok) return d;
    var k = d.error_code || d.code || '';
    if (r.status == 429) throw falha('Muitas tentativas seguidas. Espere alguns minutos e tente de novo.');
    if (k == 'email_not_confirmed') throw falha('Este e-mail ainda não foi confirmado. Peça a exclusão por e-mail, no fim da página.');
    if (k == 'invalid_credentials' || k == 'invalid_grant' || d.error == 'invalid_grant') throw falha('E-mail ou senha incorretos.');
    if (k == 'P0001') throw falha('Esta conta administra o catálogo e não pode ser excluída por aqui.');
    throw falha('Não foi possível excluir agora. Tente de novo em alguns minutos ou peça por e-mail.');
  }
  f.addEventListener('submit', async function (ev) {
    ev.preventDefault(); if (b.disabled) return; erro.textContent = '';
    var email = f.email.value.trim(), senha = f.senha.value;
    if (!/^\S+@\S+\.\S+$/.test(email)) { erro.textContent = 'Digite o e-mail da conta.'; f.email.focus(); return; }
    if (!senha) { erro.textContent = 'Digite a senha da conta.'; f.senha.focus(); return; }
    if (!f.certeza.checked) { erro.textContent = 'Marque a caixa para confirmar a exclusão.'; f.certeza.focus(); return; }
    b.disabled = true; b.textContent = 'Excluindo…';
    try {
      var s = await pede('/auth/v1/token?grant_type=password', { email: email, password: senha });
      await pede('/rest/v1/rpc/excluir_minha_conta', {}, s.access_token);
      f.reset(); f.hidden = true; var ok = document.getElementById('feito'); ok.hidden = false; ok.focus();
    } catch (e) { erro.textContent = e.meu ? e.message : 'Sem conexão com o servidor. Confira a internet e tente de novo.'; f.senha.value = ''; }
    b.disabled = false; b.textContent = 'Excluir minha conta';
  });
  b.disabled = false;

  /* conta criada com o Google: não tem senha, então a pessoa entra por ele e confirma na volta */
  var g = document.getElementById('google'), gb = document.getElementById('gbotao'), ge = document.getElementById('gerro'), cx = document.getElementById('gconta'), aqui = location.origin + location.pathname, token = '';
  function b64(a) { return btoa(String.fromCharCode.apply(null, new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  gb.onclick = async function () {
    gb.disabled = true; ge.textContent = '';
    try {
      var v = b64(crypto.getRandomValues(new Uint8Array(48))), c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))); sessionStorage.setItem('folio_pkce', v);
      location.href = C.supabaseUrl + '/auth/v1/authorize?' + new URLSearchParams({ provider: 'google', redirect_to: aqui, code_challenge: c, code_challenge_method: 's256', prompt: 'select_account' });
    } catch (e) { ge.textContent = 'Não foi possível abrir a página do Google. Peça a exclusão por e-mail, abaixo.'; gb.disabled = false; }
  };
  document.getElementById('gexcluir').onclick = async function () {
    var x = this, ce = document.getElementById('gcerteza'), er = document.getElementById('gcerro'); er.textContent = '';
    if (!ce.checked) { er.textContent = 'Marque a caixa para confirmar a exclusão.'; ce.focus(); return; }
    x.disabled = true; x.textContent = 'Excluindo…';
    try { await pede('/rest/v1/rpc/excluir_minha_conta', {}, token); token = ''; cx.hidden = true; var ok = document.getElementById('feito'); ok.hidden = false; ok.focus(); }
    catch (e) { er.textContent = e.meu ? e.message : 'Sem conexão com o servidor. Confira a internet e tente de novo.'; }
    x.disabled = false; x.textContent = 'Excluir minha conta';
  };
  (async function () {
    var p = new URLSearchParams(location.search.slice(1) + '&' + location.hash.slice(1)), v = sessionStorage.getItem('folio_pkce'); sessionStorage.removeItem('folio_pkce');
    if (p.get('code') || p.get('error')) history.replaceState(null, '', location.pathname);
    try { var r = await fetch(C.supabaseUrl + '/auth/v1/settings', { headers: { apikey: C.supabaseAnonKey }, credentials: 'omit' }); if (r.ok && (await r.json()).external.google) g.hidden = false; } catch (e) { /* sem conexão: fica a opção com senha */ }
    if (p.get('error')) { ge.textContent = p.get('error') == 'access_denied' ? 'A entrada com o Google foi cancelada.' : 'O Google não confirmou a entrada. Tente de novo.'; return; }
    if (!p.get('code') || !v) return;
    try {
      var s = await pede('/auth/v1/token?grant_type=pkce', { auth_code: p.get('code'), code_verifier: v }); token = s.access_token;
      document.getElementById('gemail').textContent = s.user && s.user.email || 'sua conta'; f.hidden = true; g.hidden = true; cx.hidden = false; cx.focus();
    } catch (e) { g.hidden = false; ge.textContent = 'Não foi possível confirmar a entrada com o Google. Tente de novo.'; }
  })();
})();
