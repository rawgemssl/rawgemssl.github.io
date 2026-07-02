// Navigation menu toggle
const btn = document.getElementById('menuBtn');
const drawer = document.getElementById('navDrawer');
const backdrop = document.getElementById('navBackdrop');

const closeNav = () => {
  btn.classList.remove('open');
  drawer.classList.remove('open');
  backdrop.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
};

const openNav = () => {
  btn.classList.add('open');
  drawer.classList.add('open');
  backdrop.classList.add('open');
  btn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
};

btn.addEventListener('click', () => {
  drawer.classList.contains('open') ? closeNav() : openNav();
});

backdrop.addEventListener('click', closeNav);

document.querySelectorAll('.drawer-link').forEach(link => {
  link.addEventListener('click', closeNav);
});
