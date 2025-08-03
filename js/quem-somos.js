document.addEventListener("DOMContentLoaded", () => {
  // Texto animado já tratado via CSS

  // Timeline: efeito ao rolar
  const timelineItems = document.querySelectorAll('.timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transform = 'translateY(0)';
        entry.target.style.opacity = 1;
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  timelineItems.forEach(item => {
    observer.observe(item);
  });

  // Animação de números
  function animateNumber(element, baseValue, range, speed) {
    let direction = 1;
    let current = baseValue;

    setInterval(() => {
      current += direction;
      if (current >= baseValue + range || current <= baseValue - range) {
        direction *= -1;
      }
      element.textContent = current + "+";
    }, speed);
  }

  animateNumber(document.querySelector('#countries .highlight'), 10, 3, 200);
  animateNumber(document.querySelector('#solutions .highlight'), 300, 20, 100);
  animateNumber(document.querySelector('#years .highlight'), 25, 2, 300);
});