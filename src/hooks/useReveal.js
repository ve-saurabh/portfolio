import { useEffect } from 'react';
import { reduceMotion } from '../lib/motion';

const SELECTOR = '.bento .card,.cols .card,.portrait';

/**
 * Reveal-on-scroll, once: cards and the portrait fade up as they enter the
 * viewport, staggered in groups of three (document order, as in main.js).
 * Call from a page component; `key` re-runs it when the page content changes.
 */
export default function useReveal(key) {
  useEffect(() => {
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined;
    const timers = [];
    const els = Array.from(document.querySelectorAll(SELECTOR));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        t.classList.add('in');
        io.unobserve(t);
        timers.push(setTimeout(() => { t.classList.remove('rv', 'in'); t.style.transitionDelay = ''; }, 1200));
      });
    }, { threshold: 0.15 });
    els.forEach((el, i) => {
      el.classList.add('rv');
      el.style.transitionDelay = `${(i % 3) * 90}ms`;
      io.observe(el);
    });
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      els.forEach((el) => { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; });
    };
  }, [key]);
}
