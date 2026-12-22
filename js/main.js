const $ = s => document.querySelector(s);
const top_ = $('.top'), burger = $('.burger'), menu = $('#menu');
const entete = () => top_.classList.toggle('pleine', scrollY > 40 || menu.classList.contains('ouvert'));
addEventListener('scroll', entete, {passive: true}); entete();
const ouvrir = o => { menu.classList.toggle('ouvert', o); burger.setAttribute('aria-expanded', o); entete(); };
burger.addEventListener('click', () => ouvrir(!menu.classList.contains('ouvert')));
menu.addEventListener('click', () => ouvrir(false));
document.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $('#vue').src = d.dataset.img; }));
document.querySelectorAll('.fleche').forEach(b => b.addEventListener('click', () => {
  const p = $('.piste');
  p.scrollBy({left: b.dataset.dir * (p.querySelector('li').offsetWidth + 10)});
}));
$('.piste')?.style.setProperty('scroll-behavior', matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
$('#form')?.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, d = new FormData(f);
  const corps = [...d].map(([k, v]) => k + ' : ' + v).join('\n');
  location.href = `mailto:${f.dataset.email}?subject=${encodeURIComponent('Demande de contact')}&body=${encodeURIComponent(corps)}`;
});
$('.an').textContent = new Date().getFullYear();
