// The page remains readable and navigable without JavaScript.
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 40), { passive: true });
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.05 });
  document.querySelectorAll('.fade-up').forEach(element => {
    observer.observe(element);
    element.classList.add('will-reveal');
  });
  reducedMotion.addEventListener('change', () => {
    document.querySelectorAll('.will-reveal').forEach(element => element.classList.remove('will-reveal'));
    observer.disconnect();
  }, { once: true });
}
