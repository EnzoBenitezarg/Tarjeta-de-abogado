function animateCounter(el, target, duration) {
  const start = performance.now();
  const run = (now) => {
    const t = Math.min((now - start) / duration, 1);
    const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    el.textContent = Math.floor(ease * target);
    if (t < 1) requestAnimationFrame(run);
    else el.textContent = target;
  };
  requestAnimationFrame(run);
}

const observed = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.s-num').forEach(el => {
      animateCounter(el, parseInt(el.dataset.target, 10), 1400);
    });
    observed.disconnect();
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.stats-row');
if (statsEl) observed.observe(statsEl);
