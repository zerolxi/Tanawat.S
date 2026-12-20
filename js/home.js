/* Home: 3D work fly-through, brand strips with parallax, text fill-ins */
const STRIP_COUNT = 4;
const FLY_PER_BRAND = 2;

document.addEventListener('DOMContentLoaded', () => {
  renderFly();
  renderStrips();

  document.getElementById('bio').textContent = CONFIG.about.bio;

  observeReveal();
  initScrollMotion();
});

/* ---------------------------------------------------------- render */
function renderFly() {
  const field = document.getElementById('fly-field');
  const items = [];
  BRANDS.forEach(b => {
    const pics = b.files.filter(f => !f.name.endsWith('.gif')).slice(0, FLY_PER_BRAND);
    pics.forEach(f => items.push({ b, f }));
  });

  // Golden-angle spread so neighbours never stack on top of each other
  items.forEach(({ b, f }, i) => {
    const li = document.createElement('li');
    li.className = 'fly-item';
    li.dataset.angle = (i * 137.508) % 360;
    li.dataset.delay = (i / items.length) * 0.55;
    li.dataset.ring = 0.75 + ((i * 7) % 5) * 0.12;
    li.innerHTML = `
      <a href="brand.html?id=${encodeURIComponent(b.id)}" aria-label="${b.name}">
        <img src="${src(b.folder, f.name)}" alt="" width="1040" height="1040" loading="lazy" decoding="async">
      </a>`;
    field.appendChild(li);
  });
}

function renderStrips() {
  const list = document.getElementById('strips');
  BRANDS.forEach((b, bi) => {
    const pics = (b.files.length ? b.files : b.posters).slice(0, STRIP_COUNT);
    const works = b.files.length + b.videos.length;
    const href = `brand.html?id=${encodeURIComponent(b.id)}`;
    const li = document.createElement('li');
    li.className = 'strip';
    li.innerHTML = `
      <a class="strip-head rise" href="${href}">
        <h3 class="strip-name">${b.name}</h3>
        <span class="strip-meta">${b.tags[0]}, ${b.year}</span>
        <span class="strip-num">${works} works</span>
      </a>
      <a class="strip-imgs" href="${href}" aria-label="${b.name}, view all ${works} works" tabindex="-1">
        ${pics.map((f, i) => `
          <span class="strip-img reveal" style="--i:${i}" data-speed="${[0.06, -0.04, 0.09, -0.02][i % 4]}">
            <img src="${src(b.folder, f.name)}" alt="" width="1040" height="1040"
                 loading="${bi < 1 ? 'eager' : 'lazy'}" decoding="async">
          </span>`).join('')}
      </a>`;
    list.appendChild(li);
  });
}

/* ---------------------------------------------------------- motion */
function initScrollMotion() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wide = window.matchMedia('(min-width: 1px)'); // 3D runs at every size; only reduced motion turns it off
  const fly = document.querySelector('.fly');
  const flyItems = [...document.querySelectorAll('.fly-item')];
  const titleA = document.querySelector('.fly-a');
  const titleB = document.querySelector('.fly-b');
  const frames = [...document.querySelectorAll('.strip-img')];
  const closeTitle = document.getElementById('close-title');
  const closeLines = [...closeTitle.querySelectorAll('.s')];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let ticking = false;

  function setMode() {
    const live = wide.matches && !still.matches;
    fly.classList.toggle('is-live', live);
    if (!live) {
      flyItems.forEach(el => { el.style.transform = ''; el.style.opacity = ''; });
      titleA.style.transform = titleB.style.transform = '';
    }
    update();
  }

  function update() {
    ticking = false;
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    if (fly.classList.contains('is-live')) {
      const r = fly.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));

      // title splits to the edges during the first third
      const split = clamp(p / 0.3);
      const gap = split * Math.max(0, vw - titleA.offsetWidth - titleB.offsetWidth - vw * 0.08 - 32);
      titleA.style.transform = `translateX(${-gap / 2}px)`;
      titleB.style.transform = `translateX(${gap / 2}px)`;

      flyItems.forEach(el => {
        const t = clamp((p - parseFloat(el.dataset.delay)) / 0.45);
        const a = parseFloat(el.dataset.angle) * Math.PI / 180;
        const ring = parseFloat(el.dataset.ring);
        const spread = 0.12 + t * ring;
        const x = Math.cos(a) * spread * vw * 0.42;
        const y = Math.sin(a) * spread * vh * 0.38;
        const z = (-1400 + t * 1900) * Math.min(1, vw / 1200 + 0.35);
        const rot = Math.cos(a) * -18 * t;
        el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rot}deg)`;
        el.style.opacity = t <= 0 ? 0 : t > 0.92 ? (1 - t) / 0.08 : Math.min(1, t * 4);
        el.style.pointerEvents = t > 0.2 && t < 0.9 ? 'auto' : 'none';
      });
    }

    if (!still.matches) {
      // closing statement: each line slides in from its own side of the spine (never across it)
      // and has settled by the time the whole title is on screen
      const cr = closeTitle.getBoundingClientRect();
      if (cr.top < vh && cr.bottom > 0) {
        const q = clamp((vh - cr.top) / cr.height);
        closeLines.forEach(s => {
          // left of the line = an at-left line that CSS pulls back with `translate` (wide screens)
          const dir = getComputedStyle(s).translate !== 'none' ? -1 : 1;
          s.style.transform = `translate3d(${(1 - q) * dir * vw * 0.16}px, 0, 0)`;
        });
      }

      frames.forEach(fr => {
        const r = fr.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const off = (r.top + r.height / 2 - vh / 2) * parseFloat(fr.dataset.speed);
        fr.firstElementChild.style.transform = `translate3d(0, ${off}px, 0) scale(1.18)`;
      });
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  wide.addEventListener('change', setMode);
  still.addEventListener('change', setMode);
  setMode();
}
