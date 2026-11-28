'use client';

import { useEffect } from 'react';

export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : '0');
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const canAnimate =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let tiltEl = null;
    const resetTilt = (el) => {
      if (!el) return;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };

    const onMove = (e) => {
      root.style.setProperty('--mx', `${e.clientX}px`);
      root.style.setProperty('--my', `${e.clientY}px`);

      const el = e.target instanceof Element ? e.target.closest('[data-tilt]') : null;
      if (el !== tiltEl) {
        resetTilt(tiltEl);
        tiltEl = el;
      }
      if (el) {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        const strength = Number(el.dataset.tilt) || 8;
        el.style.setProperty('--rx', `${(-y * strength).toFixed(2)}deg`);
        el.style.setProperty('--ry', `${(x * strength).toFixed(2)}deg`);
        el.style.setProperty('--px', `${((x + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty('--py', `${((y + 0.5) * 100).toFixed(1)}%`);
      }
    };

    if (canAnimate) {
      root.classList.add('has-pointer');
      window.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
