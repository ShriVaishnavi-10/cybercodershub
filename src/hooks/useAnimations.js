import { useEffect, useRef } from 'react';

export const useScrollReveal = (options = {}) => {
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px' } = options;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.dataset.delay || 0;
            setTimeout(() => {
              el.classList.add('visible');
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold, rootMargin }
    );

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [threshold, rootMargin]);
};

export const useCountUp = (target, duration = 2000, start = false) => {
  const countRef = useRef(null);

  useEffect(() => {
    if (!start || !countRef.current) return;
    let startTime = null;
    const startVal = 0;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * (target - startVal) + startVal);
      if (countRef.current) countRef.current.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else if (countRef.current) countRef.current.textContent = target.toLocaleString();
    };

    requestAnimationFrame(step);
  }, [target, duration, start]);

  return countRef;
};
