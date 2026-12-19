import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const safeFromTo = (
  selector: string,
  fromVars: gsap.TweenVars,
  toVars: gsap.TweenVars
) => {
  const elements = document.querySelectorAll(selector);
  if (elements.length > 0) {
    gsap.fromTo(elements, fromVars, toVars);
  }
};

export const useGSAPAnimations = (activeTab: string) => {
  const globalInitialized = useRef(false);

  // Secuencia inicial única: snappy (<= 550ms total), respetando reduced-motion
  useEffect(() => {
    if (globalInitialized.current) return;
    globalInitialized.current = true;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      safeFromTo(
        '.profile-card',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
          ease: 'power3.out',
          delay: 0.04,
          clearProps: 'transform',
        }
      );

      safeFromTo(
        '.widget-animate',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.07,
          ease: 'power3.out',
          delay: 0.08,
          clearProps: 'transform',
        }
      );

      safeFromTo(
        '.role-tag-animate',
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.28,
          stagger: 0.03,
          ease: 'power3.out',
          delay: 0.2,
          clearProps: 'transform',
        }
      );

      safeFromTo(
        '.social-animate',
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.05,
          ease: 'power2.out',
          delay: 0.26,
          clearProps: 'transform',
        }
      );
    });

    return () => ctx.revert();
  }, []);

  // Animaciones de scroll al cambiar de pestaña
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const batchConfig = {
        once: true,
        start: 'top 90%',
      };

      if (document.querySelectorAll('.scroll-widget').length > 0) {
        ScrollTrigger.batch('.scroll-widget', {
          onEnter: (elements) => {
            gsap.fromTo(
              elements,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                duration: 0.42,
                stagger: 0.07,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform',
              }
            );
          },
          ...batchConfig,
        });
      }

      if (document.querySelectorAll('.timeline-animate').length > 0) {
        ScrollTrigger.batch('.timeline-animate', {
          onEnter: (elements) => {
            gsap.fromTo(
              elements,
              { opacity: 0, x: -16 },
              {
                opacity: 1,
                x: 0,
                duration: 0.35,
                stagger: 0.08,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform',
              }
            );
          },
          ...batchConfig,
        });
      }

      if (document.querySelectorAll('.project-animate').length > 0) {
        ScrollTrigger.batch('.project-animate', {
          onEnter: (elements) => {
            gsap.fromTo(
              elements,
              { opacity: 0, scale: 0.97, y: 12 },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.38,
                stagger: 0.07,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'transform',
              }
            );
          },
          ...batchConfig,
        });
      }

      ScrollTrigger.refresh();
    });

    return () => {
      ctx.revert();
    };
  }, [activeTab]);
};
