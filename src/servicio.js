/* Script compartido de las páginas de servicio.
   Se enlaza con type="module" para que Vite lo incluya en el build; sin eso no se
   publica y en el dominio no aparecen los iconos. Lucide se carga desde su build
   UMD por CDN y aquí solo se llama a createIcons(). */
(function () {
  'use strict';

  // 1. Iconos
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // 2. Tema claro/oscuro
  var raiz = document.documentElement;
  var boton = document.getElementById('botonTema');
  var etiqueta = document.getElementById('etiquetaTema');
  var CLAVE = 'theme-preference'; // misma clave que menu.html, así la elección se comparte

  function preferenciaGuardada() {
    try {
      return localStorage.getItem(CLAVE);
    } catch (e) {
      return null;
    }
  }

  function aplicar(tema) {
    var oscuro = tema === 'dark';
    raiz.setAttribute('data-theme', oscuro ? 'dark' : 'light');
    if (!boton) return;
    boton.setAttribute('aria-pressed', oscuro ? 'true' : 'false');
    boton.dataset.activeTheme = oscuro ? 'dark' : 'light';
    if (etiqueta) etiqueta.textContent = oscuro ? 'Modo claro' : 'Modo nocturno';
  }

  // Elección guardada > hora del día (ver public/tema.js).
  aplicar(window.temaPreferido());

  if (boton) {
    boton.addEventListener('click', function () {
      var siguiente = raiz.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      aplicar(siguiente);
      try {
        localStorage.setItem(CLAVE, siguiente);
      } catch (e) {
        /* almacenamiento no disponible: el tema solo dura esta visita */
      }
    });
  }
})();
