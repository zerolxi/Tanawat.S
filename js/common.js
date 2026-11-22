/* Shared: motion flag, fitted display type, sticky bar hairline, image reveal, year */
document.documentElement.classList.add('js');

function src(folder, file) {
  return `${BASE}/${folder}/${file}`;
}

/* Size [data-fit] text so one line spans its container edge to edge */
function fitText() {
  document.querySelectorAll('[data-fit]').forEach(el => {
    const box = getComputedStyle(el.parentElement);
    const own = getComputedStyle(el);
    const avail = el.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight)
      - parseFloat(own.marginLeft) - parseFloat(own.marginRight);
    el.style.fontSize = '100px';
    el.style.width = 'max-content';
    const ratio = avail / el.getBoundingClientRect().width;
    el.style.width = '';
    let size = 100 * ratio * 0.995;
    // optional cap, in vw, so short words do not grow taller than the screen
    if (el.dataset.fitMax) size = Math.min(size, window.innerWidth * parseFloat(el.dataset.fitMax) / 100);
    el.style.fontSize = `${Math.floor(size * 100) / 100}px`;
  });
}

/* Wrap each stair line so it can rise out of its own mask, and number lines/rows for the stagger */
function prepMotion(root = document) {
  root.querySelectorAll('.stair').forEach(st => {
    st.querySelectorAll('.s').forEach((s, i) => {
      if (!s.querySelector('.s-in')) s.innerHTML = `<span class="s-in">${s.innerHTML}</span>`;
      s.style.setProperty('--i', i);
    });
  });
  root.querySelectorAll('.letters').forEach(el => {
    if (el.querySelector('.ch')) return;
    el.innerHTML = [...el.textContent].map((c, i) =>
      c === ' ' ? ' ' : `<span class="ch" style="--i:${i}">${c}</span>`).join('');
  });
  const groups = new Map();
  root.querySelectorAll('.rise').forEach(el => {
    const n = groups.get(el.parentElement) || 0;
    if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', n);
    groups.set(el.parentElement, n + 1);
  });
}

function observeReveal(root = document) {
  prepMotion(root);
  let pending = [...root.querySelectorAll('.reveal:not(.is-in), .rise:not(.is-in), .stair:not(.is-in), .letters:not(.is-in)')];

  // First screen plays straight away on load.
  requestAnimationFrame(() => {
    pending = pending.filter(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('is-in'); return false; }
      return true;
    });
  });

  // After that, an element plays once it is well inside the screen (big type a quarter in,
  // small rows and images a little earlier). Anything already scrolled past plays too,
  // so a fast scroll never leaves a section blank.
  let ticking = false;
  function check() {
    ticking = false;
    const vh = window.innerHeight;
    // at the very bottom nothing can scroll higher, so whatever is on screen plays
    const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
    pending = pending.filter(el => {
      const line = atEnd ? 1 : el.classList.contains('stair') ? 0.75 : 0.88;
      if (el.getBoundingClientRect().top < vh * line) { el.classList.add('is-in'); return false; }
      return true;
    });
    if (!pending.length) {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(check); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

  fitText();
  if (document.fonts) document.fonts.ready.then(fitText);
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fitText, 100); });

  const bar = document.querySelector('.bar');
  if (bar) {
    const onScroll = () => bar.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
});
