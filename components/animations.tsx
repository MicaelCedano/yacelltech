'use client';

import { useEffect } from 'react';

/** Load scroll effects only when the visitor approaches the catalog. */
export function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = document.querySelector('#categorias');
    if (!start) return;
    let disposed = false;
    let revert = () => {};
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const media = gsap.matchMedia();
        revert = () => media.revert();
        media.add('(prefers-reduced-motion: no-preference)', () => {
          const elements = gsap.utils.toArray<HTMLElement>([
            '.category-list', '.section-heading', '.feature',
            '.repair-image', '.repair-copy', '.service > div:first-child',
            '.service-items > div', '.visit', '.closing > div', '.closing > a',
          ].join(', '));
          // Read geometry together before GSAP writes styles, avoiding repeated reflow.
          const belowViewport = elements.filter(element => element.getBoundingClientRect().top >= window.innerHeight);
          belowViewport.forEach(element => {
            gsap.from(element, {
              y: 24,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: { trigger: element, start: 'top 94%', once: true },
            });
          });
        });
      }).catch(() => {
        // The content remains visible if the optional animation cannot load.
      });
    }, { rootMargin: '400px 0px' });
    observer.observe(start);
    return () => { disposed = true; observer.disconnect(); revert(); };
  }, []);
  return null;
}


