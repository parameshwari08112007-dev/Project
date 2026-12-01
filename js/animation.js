// js/animation.js – scroll‑triggered reveal

// Only run if IntersectionObserver is supported
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animatable').forEach(el => observer.observe(el));
}

// Respect reduced motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Remove animation classes to avoid motion
  document.querySelectorAll('.animatable').forEach(el => el.classList.remove('animatable'));
}
