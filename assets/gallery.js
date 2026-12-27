(function () {
  const DATA = window.ANIMATION_CATALOG;
  const SOURCES = window.ANIMATION_SOURCES || {};
  if (!DATA || !Array.isArray(DATA.items)) return;

  const items = DATA.items;
  const categories = DATA.categories;

  // State
  let activeCategory = 'all';
  let activeLevel = 'all';
  let query = '';
  let hoverLive = true;
  let spotlightIdx = items.findIndex(it => it.id === 37);
  if (spotlightIdx < 0) spotlightIdx = 0;
  let modalIdx = 0;
  let activeLiveCard = null;

  // Elements
  const $ = (id) => document.getElementById(id);
  const grid = $('catalog-grid');
  const catTabs = $('category-tabs');
  const searchInput = $('search-input');
  const levelFilter = $('level-filter');
  const hoverToggle = $('hover-live');
  const resultCount = $('result-count');
  const btnClear = $('btn-clear');
  const btnTheme = $('btn-theme');
  const btnRandom = $('btn-random');

  // Theme
  const savedTheme = localStorage.getItem('anim-gallery-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  function updateThemeLabel() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btnTheme.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
  }
  updateThemeLabel();
  btnTheme.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('anim-gallery-theme', next);
    updateThemeLabel();
  });

  // Spotlight
  function setSpotlight(index) {
    spotlightIdx = (index + items.length) % items.length;
    const it = items[spotlightIdx];
    $('spotlight-frame').src = it.path + '?embed=1';
    $('spot-num').textContent = '#' + it.num;
    $('spot-num').style.color = it.accent;
    $('spot-cat').textContent = it.categoryTitle;
    $('spot-title').textContent = it.title;
    $('spot-desc').textContent = it.desc;
    $('spot-principle').textContent = it.principle;
    $('spot-tech').textContent = it.tech;
    $('spot-level').textContent = it.level;
    $('spot-open').href = it.path;
  }

  $('spot-prev').addEventListener('click', () => setSpotlight(spotlightIdx - 1));
  $('spot-next').addEventListener('click', () => setSpotlight(spotlightIdx + 1));
  $('spot-reload').addEventListener('click', () => {
    const fr = $('spotlight-frame');
    fr.src = items[spotlightIdx].path + '?embed=1&t=' + Date.now();
  });
  $('spot-inspect').addEventListener('click', () => openModal(spotlightIdx));

  // Category Tabs
  function buildTabs() {
    const frag = document.createDocumentFragment();
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'cat-tab active';
    allBtn.dataset.cat = 'all';
    allBtn.innerHTML = `Semua<span class="cnt">${items.length}</span>`;
    frag.appendChild(allBtn);

    categories.forEach(cat => {
      const count = items.filter(it => it.category === cat.slug).length;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab';
      b.dataset.cat = cat.slug;
      b.innerHTML = `${cat.short}<span class="cnt">${count}</span>`;
      frag.appendChild(b);
    });
    catTabs.appendChild(frag);
    catTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.cat-tab');
      if (!btn) return;
      activeCategory = btn.dataset.cat;
      catTabs.querySelectorAll('.cat-tab').forEach(x => x.classList.toggle('active', x === btn));
      renderGrid();
    });
  }

  // Filtering
  function getFiltered() {
    const q = query.trim().toLowerCase();
    return items.filter(it => {
      if (activeCategory !== 'all' && it.category !== activeCategory) return false;
      if (activeLevel !== 'all' && it.level !== activeLevel) return false;
      if (!q) return true;
      const hay = `${it.num} ${it.title} ${it.categoryTitle} ${it.tech} ${it.desc} ${it.principle} ${it.usecase} ${it.level}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function clearLiveCard() {
    if (!activeLiveCard) return;
    const ifr = activeLiveCard.querySelector('iframe');
    if (ifr) ifr.remove();
    activeLiveCard.classList.remove('is-live');
    activeLiveCard = null;
  }

  function renderGrid() {
    clearLiveCard();
    const list = getFiltered();
    resultCount.textContent = `Menampilkan ${list.length} dari ${items.length} konsep`;
    btnClear.hidden = (activeCategory === 'all' && activeLevel === 'all' && !query.trim());

    grid.innerHTML = '';
    if (!list.length) {
      const emp = document.createElement('div');
      emp.className = 'empty-state';
      emp.innerHTML = '<p>Tidak ada konsep yang cocok dengan filter saat ini.</p>';
      grid.appendChild(emp);
      return;
    }

    const frag = document.createDocumentFragment();
    list.forEach(it => {
      const globalIdx = items.indexOf(it);
      const card = document.createElement('article');
      card.className = 'card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Buka konsep ${it.num}: ${it.title}`);
      card.innerHTML = `
        <div class="card-stage" style="background:${it.bg}">
          <div class="card-placeholder">
            <span class="card-glyph" style="color:${it.accent}">${it.num}</span>
            <span class="card-stage-hint">${it.categoryShort} · Klik untuk buka</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="card-num" style="color:${it.accent}">#${it.num} · ${it.categoryShort}</span>
            <span class="card-level">${it.level}</span>
          </div>
          <h3 class="card-title">${it.title}</h3>
          <p class="card-desc">${it.desc}</p>
          <div class="card-foot">
            <span>${it.tech}</span>
            <span class="open-label">Pratinjau →</span>
          </div>
        </div>
      `;

      const stage = card.querySelector('.card-stage');
      let timer = null;
      card.addEventListener('pointerenter', () => {
        if (!hoverLive) return;
        timer = setTimeout(() => {
          clearLiveCard();
          const fr = document.createElement('iframe');
          fr.src = it.path + '?embed=1';
          fr.title = it.title;
          stage.appendChild(fr);
          card.classList.add('is-live');
          activeLiveCard = card;
        }, 120);
      });
      card.addEventListener('pointerleave', () => {
        if (timer) clearTimeout(timer);
        if (activeLiveCard === card) clearLiveCard();
      });

      card.addEventListener('click', () => openModal(globalIdx));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(globalIdx); }
      });
      frag.appendChild(card);
    });
    grid.appendChild(frag);
  }

  searchInput.addEventListener('input', () => { query = searchInput.value; renderGrid(); });
  levelFilter.addEventListener('change', () => { activeLevel = levelFilter.value; renderGrid(); });
  hoverToggle.addEventListener('change', () => { hoverLive = hoverToggle.checked; if (!hoverLive) clearLiveCard(); });
  btnClear.addEventListener('click', () => {
    activeCategory = 'all'; activeLevel = 'all'; query = '';
    searchInput.value = ''; levelFilter.value = 'all';
    catTabs.querySelectorAll('.cat-tab').forEach(x => x.classList.toggle('active', x.dataset.cat === 'all'));
    renderGrid();
  });
  btnRandom.addEventListener('click', () => {
    const pick = Math.floor(Math.random() * items.length);
    setSpotlight(pick);
    openModal(pick);
  });

  // Modal
  const modal = $('modal');
  const modalFrame = $('modal-frame');
  const tabInfo = $('tab-info');
  const tabCode = $('tab-code');
  const panelInfo = $('panel-info');
  const panelCode = $('panel-code');
  const btnCopy = $('btn-copy');

  function switchTab(which) {
    const isCode = which === 'code';
    tabInfo.classList.toggle('active', !isCode);
    tabInfo.setAttribute('aria-selected', String(!isCode));
    tabCode.classList.toggle('active', isCode);
    tabCode.setAttribute('aria-selected', String(isCode));
    panelInfo.hidden = isCode;
    panelCode.hidden = !isCode;
  }
  tabInfo.addEventListener('click', () => switchTab('info'));
  tabCode.addEventListener('click', () => switchTab('code'));

  function populateModal(idx) {
    modalIdx = (idx + items.length) % items.length;
    const it = items[modalIdx];
    $('modal-num').textContent = '#' + it.num;
    $('modal-num').style.color = it.accent;
    $('modal-title').textContent = it.title;
    $('modal-hint').textContent = it.hint;
    $('modal-open').href = it.path;
    modalFrame.src = it.path + '?embed=1';

    $('m-cat').textContent = it.categoryTitle;
    $('m-tech').textContent = it.tech;
    $('m-level').textContent = it.level;
    $('m-path').textContent = it.path;
    $('m-desc').textContent = it.desc;
    $('m-principle').textContent = it.principle;
    $('m-usecase').textContent = it.usecase;

    $('code-view').textContent = SOURCES[it.num] || '// Kode sumber tidak tersedia.';
    btnCopy.textContent = 'Salin Kode';
  }

  function openModal(idx) {
    clearLiveCard();
    populateModal(idx);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    modalFrame.src = 'about:blank';
    document.body.style.overflow = '';
  }

  function downloadCurrent() {
    const it = items[modalIdx];
    const src = SOURCES[it.num] || '';
    const blob = new Blob([src], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${it.num}-${it.slug}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  $('modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target.dataset.close) closeModal(); });
  $('modal-prev').addEventListener('click', () => populateModal(modalIdx - 1));
  $('modal-next').addEventListener('click', () => populateModal(modalIdx + 1));
  $('modal-reload').addEventListener('click', () => {
    modalFrame.src = items[modalIdx].path + '?embed=1&t=' + Date.now();
  });
  $('btn-set-spotlight').addEventListener('click', () => { setSpotlight(modalIdx); closeModal(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  $('btn-download-info').addEventListener('click', downloadCurrent);
  $('btn-download-code').addEventListener('click', downloadCurrent);

  btnCopy.addEventListener('click', async () => {
    const it = items[modalIdx];
    const code = SOURCES[it.num] || '';
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove();
    }
    btnCopy.textContent = 'Tersalin ✓';
    setTimeout(() => { btnCopy.textContent = 'Salin Kode'; }, 1600);
  });

  window.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') populateModal(modalIdx - 1);
    if (e.key === 'ArrowRight') populateModal(modalIdx + 1);
  });

  // Init
  buildTabs();
  setSpotlight(spotlightIdx);
  renderGrid();
})();
