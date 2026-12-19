import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenisInstance: Lenis | null = null;

export const getLenis = (): Lenis | null => lenisInstance;

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Smooth scroll hacia un elemento o coordenada Y usando Lenis.
 * Respeta `prefers-reduced-motion: reduce` haciendo salto inmediato.
 */
export const lenisScrollTo = (
  target: HTMLElement | number,
  options?: { duration?: number; offset?: number }
) => {
  const { duration = 1.1, offset = -16 } = options ?? {};

  if (prefersReducedMotion()) {
    if (typeof target === 'number') {
      window.scrollTo({ top: Math.max(0, target + offset), behavior: 'auto' });
    } else {
      const rect = target.getBoundingClientRect();
      window.scrollTo({
        top: Math.max(0, window.scrollY + rect.top + offset),
        behavior: 'auto',
      });
    }
    return;
  }

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { duration, offset });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: Math.max(0, target + offset), behavior: 'smooth' });
  } else {
    const rect = target.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, window.scrollY + rect.top + offset),
      behavior: 'smooth',
    });
  }
};

export const useLenis = () => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;
    lenisInstance = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);

  return lenisRef;
};
