const root = document.documentElement;

document.querySelector('.theme')?.addEventListener('click', () => {
  const dark = (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const next = dark ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

const btn = document.querySelector('.burger'), menu = document.getElementById('menu');
if (btn && menu) {
  const set = open => { menu.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', () => set(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', e => { if (!e.target.closest('.site')) set(false); });
  matchMedia('(min-width: 800px)').addEventListener('change', () => set(false));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById('wa-form');
form?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const text = `Hello Bridge Software Solutions, I am ${d.get('name')}. ${d.get('message')}`;
  window.open('https://wa.me/256787831324?text=' + encodeURIComponent(text), '_blank', 'noopener');
});

const track = document.querySelector('.track');
if (track) {
  const slides = [...track.children], dots = document.querySelector('.dots');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer;
  const mark = () => [...dots.children].forEach((d, n) => d.setAttribute('aria-current', n === i));
  const go = n => { i = (n + slides.length) % slides.length; track.scrollTo({ left: slides[i].offsetLeft, behavior: calm ? 'auto' : 'smooth' }); mark(); };
  slides.forEach((_, n) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Slide ' + (n + 1)); b.onclick = () => go(n); dots.append(b); });
  document.querySelector('.prev')?.addEventListener('click', () => go(i - 1));
  document.querySelector('.next')?.addEventListener('click', () => go(i + 1));
  track.addEventListener('scroll', () => { i = Math.round(track.scrollLeft / track.clientWidth); mark(); }, { passive: true });
  const play = () => { if (!calm) timer = setInterval(() => go(i + 1), 6500); };
  const stop = () => clearInterval(timer);
  ['mouseenter', 'focusin', 'touchstart'].forEach(e => track.parentElement.addEventListener(e, stop, { passive: true }));
  play(); mark();
}
