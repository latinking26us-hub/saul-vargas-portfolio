'use strict';
(() => {
  const control = document.querySelector('#motion-control');
  if (!control) return;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render() {
    document.documentElement.classList.toggle('motion-paused', paused);
    control.setAttribute('aria-pressed', String(paused));
    control.querySelector('[lang="es"]').textContent = paused ? 'Activar movimiento' : 'Pausar movimiento';
    control.querySelector('[lang="en"]').textContent = paused ? 'Enable motion' : 'Pause motion';
  }
  control.addEventListener('click', () => { paused = !paused; render(); });
  render();
  const flow = document.querySelector('.capture-flow');
  if (flow && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        flow.classList.add('in-view'); observer.disconnect();
      }
    }, {threshold: 0.15});
    observer.observe(flow);
  }
})();
