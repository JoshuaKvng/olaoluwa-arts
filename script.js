const works = [{"src": "images/composure-2.jpg", "label": "Composure"}, {"src": "images/held-breath-2.jpg", "label": "Held Breath"}, {"src": "images/gathered-strength.jpg", "label": "Gathered Strength"}, {"src": "images/keeper-of-tradition.jpg", "label": "Keeper of Tradition"}, {"src": "images/the-long-look-2.jpg", "label": "The Long Look"}];
let active = 2;
const favs = new Set();
function openLightbox(src, label) {
  const lbEl = document.getElementById('lb');
  document.getElementById('lbimg').src = src;
  document.getElementById('lbimg').alt = label;
  document.getElementById('lbcap').textContent = label;
  lbEl.classList.add('open');
}
const deck = document.getElementById('deck');

function render() {
  const narrow = window.innerWidth < 760;
  const curve = narrow ? 18 : Math.min(window.innerHeight * 0.03, 30);
  const activeScale = narrow ? 1.15 : 1.35;
  const gap = narrow ? 8 : 16;
  const baseW = deck.clientHeight * 0.75;
  const n = works.length;
  const scaleOf = abs => abs === 0 ? activeScale : Math.max(0.7, 1 - abs * 0.12);
  const liftOf = abs => abs === 0 ? 0 : (abs === 1 ? curve : curve * 1.15);
  const half = abs => baseW * scaleOf(abs) / 2;
  const xs = { 0: 0 };
  xs[1] = half(0) + gap + half(1);
  xs[2] = xs[1] + half(1) + gap + half(2);
  xs[-1] = -xs[1];
  xs[-2] = -xs[2];
  deck.innerHTML = '';
  works.forEach((w, i) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    const abs = Math.abs(d);
    const isActive = d === 0;
    const clamped = Math.sign(d) * Math.min(abs, 2);
    const card = document.createElement('div');
    card.className = 'card' + (isActive ? ' active' : ' back');
    card.style.transform = 'translateX(calc(-50% + ' + xs[clamped] + 'px)) translateY(' + (-liftOf(Math.min(abs, 2))) + 'px) rotate(' + (d * 6) + 'deg) scale(' + scaleOf(Math.min(abs, 2)) + ')';
    card.style.zIndex = 20 - abs;
    card.style.opacity = abs > 2 ? 0 : (isActive ? 1 : 0.9 - abs * 0.15);
    card.style.pointerEvents = abs > 2 ? 'none' : 'auto';
    card.innerHTML =
      '<img src="' + w.src + '" alt="' + w.label + '">' +
      '<div class="expand">Expand</div>' +
      '<div class="counter">' + (i + 1) + ' / ' + n + '</div>' +
      '<div class="meta">' + w.label + '</div>';
    card.addEventListener('click', () => { active = i; render(); });
    const exp = card.querySelector('.expand');
    if (exp) exp.addEventListener('click', e => { e.stopPropagation(); openLightbox(w.src, w.label); });
    deck.appendChild(card);
  });
  document.getElementById('thumb').src = works[active].src;
  document.getElementById('name').textContent = works[active].label;
  updateHeart();
}

document.getElementById('prev').onclick = () => { active = (active - 1 + works.length) % works.length; render(); };
document.getElementById('next').onclick = () => { active = (active + 1) % works.length; render(); };
document.getElementById('heart').onclick = () => {
  const label = works[active].label;
  if (favs.has(label)) favs.delete(label); else favs.add(label);
  updateHeart();
};
function updateHeart() {
  const h = document.getElementById('heart');
  const on = favs.has(works[active].label);
  h.innerHTML = on ? '\u2665' : '\u2661';
  h.style.color = on ? 'var(--gold)' : '';
}
document.getElementById('mode').onclick = e => {
  document.body.classList.toggle('light');
  e.currentTarget.innerHTML = document.body.classList.contains('light') ? '\u2600' : '\u263E';
};
window.addEventListener('resize', render);
render();

document.querySelectorAll('.fbtn').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.fbtn').forEach(x => x.classList.toggle('on', x === b));
  const f = b.dataset.f;
  document.querySelectorAll('.tile').forEach(t => t.classList.toggle('hide', f !== 'all' && t.dataset.cat !== f));
}));

const lb = document.getElementById('lb');
const lbImg = document.getElementById('lbimg');
const lbCap = document.getElementById('lbcap');
document.querySelectorAll('.tile img').forEach(img => {
  img.addEventListener('click', e => {
    e.stopPropagation();
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
    lb.classList.add('open');
  });
});
lb.addEventListener('click', () => lb.classList.remove('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

const menuBtn = document.getElementById('menuBtn');
const mpanel = document.getElementById('mpanel');
menuBtn.addEventListener('click', () => {
  const open = mpanel.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});
mpanel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mpanel.classList.remove('open');
  menuBtn.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));
const svcPools = {"portraits": ["images/behind-the-lenses-portrait-alt.jpg", "images/behind-the-lenses.jpg", "images/composure.jpg", "images/a-life-worn-gently.jpg", "images/stillness.jpg", "images/held-breath.jpg", "images/threads.jpg", "images/clear-sight.jpg", "images/keeper-of-tradition-2.jpg"], "paintings": ["images/procession-through-fire.jpg", "images/standoff-beneath-the-surface-alt.jpg", "images/between-worlds.jpg", "images/crossed-paths.jpg", "images/departure.jpg", "images/emergence.jpg"], "framing": ["images/warmth-held-in-gold.jpg", "images/gathered-strength-2.jpg", "images/poise-shielded.jpg", "images/the-long-look.jpg", "images/quiet-authority.jpg", "images/silver-years.jpg"], "design": ["images/swagger-in-charcoal.jpg", "images/banner-olaoluwa-art.jpg"]};

document.querySelectorAll('.svc-media').forEach(el => {
  const pool = svcPools[el.dataset.pool];
  const imgs = pool.map(src => {
    const im = new Image();
    im.src = src;
    im.alt = el.dataset.label + ' example';
    el.appendChild(im);
    return im;
  });
  let cur = Math.floor(Math.random() * imgs.length);
  imgs[cur].classList.add('on');
  if (imgs.length > 1) {
    setInterval(() => {
      let next;
      do { next = Math.floor(Math.random() * imgs.length); } while (next === cur);
      imgs[cur].classList.remove('on');
      imgs[next].classList.add('on');
      cur = next;
    }, 3000 + Math.random() * 1800);
  }
});
