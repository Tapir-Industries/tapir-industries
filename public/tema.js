/* Tema claro/oscuro compartido por todas las páginas.
   Manda la elección manual (botón); si no hay, según la hora:
   de 7:00 a 17:59 claro, el resto oscuro. Se carga en el <head> para que
   la página no parpadee con el tema equivocado. */
(function () {
  var CLAVE = 'theme-preference';
  var raiz = document.documentElement;

  function guardado() {
    try {
      var t = localStorage.getItem(CLAVE);
      return t === 'dark' || t === 'light' ? t : null;
    } catch (e) {
      return null;
    }
  }

  window.temaPreferido = function () {
    var hora = new Date().getHours();
    return guardado() || (hora >= 7 && hora < 18 ? 'light' : 'dark');
  };

  raiz.setAttribute('data-theme', window.temaPreferido());

  // Al volver con "atrás/adelante" el navegador puede restaurar la página
  // tal como estaba, con el tema anterior.
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    var tema = window.temaPreferido();
    raiz.setAttribute('data-theme', tema);
    var boton = document.querySelector('#themeToggle, #botonTema');
    if (!boton) return;
    boton.setAttribute('aria-pressed', tema === 'dark' ? 'true' : 'false');
    boton.dataset.activeTheme = tema;
  });
})();
