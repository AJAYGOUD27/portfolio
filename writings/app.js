(() => {
  'use strict';
  const cards = Array.from(document.querySelectorAll('[data-category]'));
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const search = document.querySelector('#search');
  const count = document.querySelector('#result-count');
  const noResults = document.querySelector('#no-results');
  let category = 'all';

  const update = () => {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const text = (card.textContent + ' ' + (card.dataset.keywords || '')).toLocaleLowerCase();
      const match = (category === 'all' || card.dataset.category === category) && (!query || text.includes(query));
      card.hidden = !match;
      if (match) visible++;
    });
    filters.forEach(button => {
      const selected = button.dataset.filter === category;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    count.textContent = `Showing ${visible} of ${cards.length} works`;
    noResults.hidden = visible > 0;
  };

  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    update();
  }));
  search.addEventListener('input', update);
  document.querySelector('#reset-search').addEventListener('click', () => {
    category = 'all';
    search.value = '';
    update();
    search.focus();
  });
  document.querySelectorAll('[data-nav]').forEach(link => link.addEventListener('click', () => {
    category = link.dataset.nav;
    search.value = '';
    update();
  }));
  document.querySelectorAll('[data-reveal]').forEach(link => link.addEventListener('click', () => {
    category = 'poems';
    search.value = '';
    update();
    const target = document.getElementById(link.dataset.reveal);
    if (target) {
      const details = target.querySelector('details');
      if (details) details.open = true;
    }
  }));

  // The native controls appear only when an included local audio source is playable.
  // No third-party embeds, autoplay, or permanently broken play buttons.
  const players = Array.from(document.querySelectorAll('audio[data-track]'));
  players.forEach(audio => {
    const note = audio.parentElement.querySelector('[data-audio-state]');
    const show = () => { audio.hidden = false; note.hidden = true; };
    const hide = () => { audio.hidden = true; note.hidden = false; };
    audio.addEventListener('loadedmetadata', show);
    audio.addEventListener('error', hide);
    audio.addEventListener('play', () => players.forEach(other => {
      if (other !== audio) other.pause();
    }));
    if (audio.readyState >= 1) show();
  });
  update();
})();
