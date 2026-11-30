// Leva para os links da noticia (classe "leva") tudo o que veio no endereco
// desta pagina: gclid, src, tk_*, utm_* e qualquer outro parametro.
window.addEventListener('load', function () {
  var parametros = new URLSearchParams(window.location.search);
  if (parametros.toString() === '') {
    return;
  }

  var links = document.querySelectorAll('a.leva');
  for (var i = 0; i < links.length; i++) {
    var destino = new URL(links[i].getAttribute('href'));
    parametros.forEach(function (valor, nome) {
      destino.searchParams.set(nome, valor);
    });
    links[i].setAttribute('href', destino.toString());
  }
});
