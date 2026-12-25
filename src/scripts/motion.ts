const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealItems = document.querySelectorAll<HTMLElement>('.reveal');
if (prefersReduced || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  revealItems.forEach((el) => observer.observe(el));
}

const toggle = document.getElementById('nav-toggle');
const menu = document.getElementById('mobile-menu');
if (toggle && menu) {
  const close = () => {
    menu.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) {
      close();
    } else {
      menu.classList.remove('hidden');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach((gallery) => {
  const img = gallery.querySelector<HTMLImageElement>('[data-gallery-image]');
  const caption = gallery.querySelector<HTMLElement>('[data-gallery-caption]');
  const buttons = Array.from(gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-btn]'));
  if (!img || !caption) return;
  buttons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.src;
      const alt = btn.dataset.alt;
      const text = btn.dataset.caption;
      if (!src) return;
      img.src = src;
      if (alt) img.alt = alt;
      if (text) caption.textContent = text;
      buttons.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === index));
        b.classList.toggle('border-electric-400/70', i === index);
        b.classList.toggle('bg-electric-500/15', i === index);
        b.classList.toggle('text-electric-400', i === index);
      });
    });
  });
});
