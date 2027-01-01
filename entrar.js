/* Volta do login com o Google para o app. O código que passa por aqui vale uma vez e só no aparelho que começou a entrada (PKCE). */
(function () {
  var p = new URLSearchParams(location.search), q = location.search || (location.hash ? '?' + location.hash.slice(1) : ''), h = document.getElementById('titulo'), t = document.getElementById('texto'), b = document.getElementById('abrir');
  if (!p.get('code') && !/[?&]error=/.test(q)) { h.textContent = 'Nada para concluir aqui'; t.textContent = 'Abra o Folio no seu celular e toque em Continuar com o Google.'; return; }
  b.href = 'com.folio.me://entrar' + q; b.hidden = false;
  addEventListener('load', function () { setTimeout(function () { location.href = b.href; }, 60); }); /* depois de carregar, para a guia não ficar girando; alguns navegadores só aceitam abrir um app depois de um toque: para eles fica o botão */
})();
