/* Cierra el menú del encabezado con Escape o al tocar fuera.
   El menú abre y cierra sin JavaScript porque es un <details>. */
const menu = document.querySelector('.ti-menu');

if (menu) {
  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
}
