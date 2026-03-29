import { useEffect } from 'react';

// ─── useScrollReveal ──────────────────────────────────────────────────────────
// Watches all .reveal / .reveal-left / .reveal-right elements and adds
// the .visible class when they enter the viewport.
export function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── useSkillBars ─────────────────────────────────────────────────────────────
// Animates .skill-bar-fill elements from 0% to their data-pct value
// when they scroll into view.
export function useSkillBars() {
  useEffect(() => {
    const bars = document.querySelectorAll('.skill-bar-fill');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.pct + '%';
          }
        });
      },
      { threshold: 0.2 }
    );

    bars.forEach((bar) => {
      bar.style.width = '0%';
      observer.observe(bar);
    });

    return () => observer.disconnect();
  }, []);
}