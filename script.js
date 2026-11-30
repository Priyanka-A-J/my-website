/**
 * JK Land Promoters - Modern One-Page Contact Website
 * Vanilla JavaScript for subtle interactive polish
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Auto-update current copyright year
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Subtle 3D Card Tilt Effect on Desktop (Smooth & Premium)
  const card = document.querySelector('.contact-card');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (card && !prefersReducedMotion && window.innerWidth > 992) {
    let bounds;

    const onMouseEnter = () => {
      bounds = card.getBoundingClientRect();
      document.addEventListener('mousemove', onMouseMove);
    };

    const onMouseLeave = () => {
      document.removeEventListener('mousemove', onMouseMove);
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s ease-out';
    };

    const onMouseMove = (e) => {
      if (!bounds) return;
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      const leftX = mouseX - bounds.x;
      const topY = mouseY - bounds.y;
      const center = {
        x: leftX - bounds.width / 2,
        y: topY - bounds.height / 2
      };

      // Very subtle max tilt: ~2.5 degrees
      const distance = Math.sqrt(center.x ** 2 + center.y ** 2);
      const maxDistance = Math.max(bounds.width, bounds.height);
      const intensity = Math.min(distance / maxDistance, 1);

      const rotateX = (-center.y / (bounds.height / 2)) * 2.5;
      const rotateY = (center.x / (bounds.width / 2)) * 2.5;

      card.style.transition = 'none';
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.006, 1.006, 1.006)`;
    };

    card.addEventListener('mouseenter', onMouseEnter);
    card.addEventListener('mouseleave', onMouseLeave);
  }

  // 3. Subtle click interaction logging / ripple indicator on buttons
  const buttons = document.querySelectorAll('.btn, .map-btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Create ripple effect
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.position = 'absolute';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.width = '20px';
      ripple.style.height = '20px';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255, 255, 255, 0.35)';
      ripple.style.transform = 'translate(-50%, -50%) scale(0)';
      ripple.style.animation = 'btnRipple 0.6s ease-out forwards';
      ripple.style.pointerEvents = 'none';

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 650);
    });
  });

  // Inject ripple keyframes dynamically if not present
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes btnRipple {
        to {
          transform: translate(-50%, -50%) scale(15);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
});
