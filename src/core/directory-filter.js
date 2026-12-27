/* Zero-dependency live search and category filter for directory archetype */
export function initDirectoryFilter() {
  const searchInput = document.getElementById('dir-search');
  const pillButtons = Array.from(document.querySelectorAll('.dir-pill'));
  const cards = Array.from(document.querySelectorAll('.dir-card'));
  const countEl = document.getElementById('dir-count');
  const emptyEl = document.getElementById('dir-empty');

  if (!cards.length) return;

  let activeCategory = 'all';

  function applyFilter() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const cat = (card.dataset.category || '').toLowerCase();
      const text = card.textContent.toLowerCase();
      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesQuery = !query || text.includes(query);
      const show = matchesCat && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible} of ${cards.length} curated tools`;
    }
    if (emptyEl) {
      emptyEl.hidden = visible !== 0;
    }
  }

  pillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = (btn.dataset.category || 'all').toLowerCase();
      pillButtons.forEach((p) => {
        const isActive = p === btn;
        p.classList.toggle('is-active', isActive);
        p.setAttribute('aria-pressed', String(isActive));
      });
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  applyFilter();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDirectoryFilter);
} else {
  initDirectoryFilter();
}
