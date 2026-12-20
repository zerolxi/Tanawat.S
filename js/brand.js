/* Brand page: intro, gallery, viewer, videos, next link */
document.addEventListener('DOMContentLoaded', () => {
  const id = new URLSearchParams(location.search).get('id');
  const idx = BRANDS.findIndex(b => b.id === id);
  if (idx === -1) { location.replace('index.html#work'); return; }

  const brand = BRANDS[idx];
  const images = brand.files.filter(f => f.type === 'image');
  /* local mp4 files first, then YouTube */
  const videos = [
    ...brand.videos.map(file => ({ file })),
    ...(brand.youtubeIds || []).map(yt => ({ yt })),
  ];

  document.title = `${brand.name} — Tanawat Sonpum`;
  stairName(document.getElementById('brand-title'), brand.name);
  document.getElementById('brand-desc').textContent = brand.description || '';
  document.getElementById('brand-scope').textContent = brand.tags.join(', ');
  document.getElementById('brand-year').textContent = brand.year;
  const out = images.length ? [`${images.length} images`] : [];
  if (videos.length) out.push(`${videos.length} video${videos.length > 1 ? 's' : ''}`);
  document.getElementById('brand-output').textContent = out.join(', ');
  document.getElementById('brand-index').textContent =
    `${String(idx + 1).padStart(2, '0')} of ${String(BRANDS.length).padStart(2, '0')}`;

  /* gallery */
  if (!images.length) document.getElementById('gallery').hidden = true;
  const list = document.getElementById('gallery-list');
  images.forEach((f, i) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <button type="button" class="reveal" aria-label="Open image ${i + 1} of ${images.length}">
        <img src="${src(brand.folder, f.name)}" alt="${brand.name}, work ${i + 1}"
             loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async">
      </button>`;
    li.querySelector('button').addEventListener('click', () => openViewer(i));
    list.appendChild(li);
  });

  /* viewer */
  const viewer = document.getElementById('viewer');
  const vImg = document.getElementById('viewer-img');
  const vCount = document.getElementById('viewer-count');
  let current = 0;

  function show(i) {
    current = (i + images.length) % images.length;
    vImg.src = src(brand.folder, images[current].name);
    vImg.alt = `${brand.name}, work ${current + 1}`;
    vCount.textContent = `${current + 1} / ${images.length}`;
  }
  function openViewer(i) {
    show(i);
    viewer.showModal();
    document.body.style.overflow = 'hidden';
  }
  viewer.addEventListener('close', () => { document.body.style.overflow = ''; });
  document.getElementById('viewer-close').addEventListener('click', () => viewer.close());
  document.getElementById('viewer-prev').addEventListener('click', () => show(current - 1));
  document.getElementById('viewer-next').addEventListener('click', () => show(current + 1));
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });

  /* videos: thumbnail first, the player loads on click */
  if (videos.length) {
    document.getElementById('videos').hidden = false;
    document.getElementById('videos-count').textContent = `${videos.length} video${videos.length > 1 ? 's' : ''}`;
    const vList = document.getElementById('video-list');
    /* vertical mp4s get a tighter grid when the brand has no YouTube videos */
    if (!brand.youtubeIds?.length) vList.classList.add('is-tall');
    videos.forEach((v, i) => {
      const li = document.createElement('li');
      li.className = v.file ? 'video-item is-tall' : 'video-item';
      const thumb = v.file
        ? src(brand.folder, v.file.replace(/\.mp4$/, '.jpg'))
        : `https://img.youtube.com/vi/${v.yt}/hqdefault.jpg`;
      li.innerHTML = `
        <button type="button" aria-label="Play video ${i + 1}">
          <img src="${thumb}" alt="" loading="lazy">
          <span class="video-play">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>
            Play
          </span>
        </button>`;
      li.querySelector('button').addEventListener('click', () => {
        li.innerHTML = v.file
          ? `<video src="${videoSrc(brand.folder, v.file)}" poster="${thumb}"
              controls autoplay playsinline preload="auto"
              aria-label="${brand.name}, video ${i + 1}"></video>`
          : `<iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0"
              title="${brand.name}, video ${i + 1}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen></iframe>`;
      });
      vList.appendChild(li);
    });
  }

  /* next brand */
  const next = BRANDS[(idx + 1) % BRANDS.length];
  document.getElementById('next-link').href = `brand.html?id=${encodeURIComponent(next.id)}`;
  stairName(document.getElementById('next-name'), next.name);

  observeReveal();
});

/* Set a name as stair lines right of the spine: one word per line, alternating steps */
function stairName(el, name) {
  const steps = ['at-spine', 'at-in'];
  el.innerHTML = '';
  name.split(' ').forEach((word, i) => {
    const s = document.createElement('span');
    s.className = `s ${steps[i % steps.length]}`;
    s.textContent = word;
    el.appendChild(s);
  });
}
