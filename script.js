// Der "Kellner" der Website: nur zwei kleine Aufgaben.

// 1. Auf dem Handy: Menü auf- und zuklappen
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Nach Klick auf einen Menüpunkt das Menü wieder schließen
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// 2. Aktuelles Jahr im Fußbereich
document.getElementById('year').textContent = new Date().getFullYear();
