const $ = s => document.querySelector(s);
const top_ = $('.top'), burger = $('.burger'), menu = $('#menu');
const entete = () => top_.classList.toggle('pleine', scrollY > 40 || menu.classList.contains('ouvert'));
addEventListener('scroll', entete, {passive: true}); entete();
const ouvrir = o => { menu.classList.toggle('ouvert', o); burger.setAttribute('aria-expanded', o); entete(); };
burger.addEventListener('click', () => ouvrir(!menu.classList.contains('ouvert')));
menu.addEventListener('click', () => ouvrir(false));
document.querySelectorAll('.fleche').forEach(b => b.addEventListener('click', () => {
  const p = $('.piste');
  p.scrollBy({left: b.dataset.dir * (p.querySelector('li').offsetWidth + 10)});
}));
$('.piste')?.style.setProperty('scroll-behavior', matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
$('#form')?.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, d = new FormData(f), note = f.querySelector('.note'), btn = f.querySelector('.envoyer');
  if (d.get('_honey')) return;
  d.delete('_honey');
  d.append('_subject', 'Demande de contact depuis le site');
  btn.disabled = true; note.textContent = 'Envoi en cours…';
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + f.dataset.email, {method: 'POST', headers: {Accept: 'application/json'}, body: d});
    const rep = await r.json();
    if (!r.ok || String(rep.success) !== 'true') throw new Error(rep.message);
    f.reset(); note.textContent = 'Merci, votre message a bien été envoyé.';
  } catch {
    note.textContent = 'L’envoi a échoué. Écrivez-nous à ' + f.dataset.email + ' ou appelez le 06 12 11 30 15.';
  }
  btn.disabled = false;
});
$('.an').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }), {threshold: .15});
  document.querySelectorAll('.savoir h2, .savoir .choix, .projets h2, .cadre, .echange > *').forEach(el => { el.classList.add('anim'); io.observe(el); });
}
const boutons = document.querySelectorAll('.choix button');
boutons.forEach(b => b.addEventListener('click', () => {
  const ouvrirIci = b.getAttribute('aria-expanded') !== 'true';
  boutons.forEach(x => {
    const actif = x === b && ouvrirIci;
    x.setAttribute('aria-expanded', actif);
    document.getElementById(x.getAttribute('aria-controls')).hidden = !actif;
  });
  if (ouvrirIci) document.getElementById(b.getAttribute('aria-controls')).scrollIntoView({block: 'nearest'});
}));
