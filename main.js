// =========================================
// SEIUNJUKU LP - main.js
// =========================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== SCROLL REVEAL =====
  const revealEls = document.querySelectorAll(
    '.feature-card, .timeline-item, .curriculum-card, .fee-card, .target-card, .timetable-day, .contact-row'
  );

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger delay by parent group
    const delay = (i % 4) * 0.1;
    el.style.transitionDelay = delay + 's';
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  // ===== FLOATING CTA =====
  const floatingCta = document.getElementById('floating-cta');
  const heroSection = document.querySelector('.hero');

  const floatObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        floatingCta.classList.add('visible');
      } else {
        floatingCta.classList.remove('visible');
      }
    });
  }, { threshold: 0.1 });

  if (heroSection) floatObserver.observe(heroSection);

  // ===== HEADER SCROLL SHADOW =====
  const header = document.querySelector('.site-header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 24px rgba(29,78,216,0.14)';
    } else {
      header.style.boxShadow = '0 2px 16px rgba(29,78,216,0.08)';
    }
  }, { passive: true });

  // ===== COUNTDOWN TO DEADLINE =====
  const deadlineDate = new Date('2027-01-08T23:59:59');
  const deadlineEl = document.getElementById('deadline-box');

  function updateCountdown() {
    const now = new Date();
    const diff = deadlineDate - now;

    if (diff <= 0 || !deadlineEl) return;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    // Add countdown display if not exists
    let countEl = document.getElementById('countdown-display');
    if (!countEl) {
      countEl = document.createElement('p');
      countEl.id = 'countdown-display';
      countEl.style.cssText = `
        font-size: 0.75rem;
        color: rgba(255,255,255,0.65);
        margin-top: 6px;
      `;
      deadlineEl.appendChild(countEl);
    }

    if (days > 0) {
      countEl.textContent = `あと ${days}日 ${hours}時間`;
    } else if (hours > 0) {
      countEl.textContent = `あと ${hours}時間`;
      countEl.style.color = '#f97316';
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 60000);

  // ===== SMOOTH SCROLL for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = document.querySelector('.site-header')?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
