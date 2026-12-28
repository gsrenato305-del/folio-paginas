/* Folio — excluir a conta de leitor pela internet: confere a senha e chama a mesma função que o app usa (excluir_minha_conta). Nada é guardado no navegador. */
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
})();
