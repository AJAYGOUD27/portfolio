(() => {
  const section = document.getElementById('behance-showcase');
  if (!section) return;
  const visual = section.querySelector('.behance-visual');
  const img = section.querySelector('#behance-image');
  const caption = section.querySelector('#behance-caption');
  const choices = Array.from(section.querySelectorAll('.behance-choice'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let request = 0;
  choices.forEach(btn => btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-pressed') === 'true') return;
    const id = ++request;
    const next = new Image();
    next.onload = () => {
      if (id !== request) return;
      const swap = () => {
        if (id !== request) return;
        img.src = btn.dataset.image;
        img.alt = btn.dataset.alt;
        caption.textContent = btn.dataset.caption;
        choices.forEach(choice => choice.setAttribute('aria-pressed',String(choice === btn)));
        visual.classList.remove('is-changing');
      };
      if (reduced.matches) swap();
      else { visual.classList.add('is-changing'); window.setTimeout(swap,200); }
    };
    next.onerror = () => { if (id === request) visual.classList.remove('is-changing'); };
    next.src = btn.dataset.image;
  }));
})();
