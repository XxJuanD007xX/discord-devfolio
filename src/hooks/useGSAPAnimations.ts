import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Helper helper to run gsap.fromTo safely only if elements exist
const safeFromTo = (selector: string, fromVars: gsap.TweenVars, toVars: gsap.TweenVars) => {
  const elements = document.querySelectorAll(selector);
  if (elements.length > 0) {
    gsap.fromTo(elements, fromVars, toVars);
  }
};

export const useGSAPAnimations = (deps: any[] = []) => {
  const globalInitialized = useRef(false);

  // Global initial animations (Sidebar, Profile, etc.) - Run ONCE
  useEffect(() => {
    if (globalInitialized.current) return;
    globalInitialized.current = true;

    // Animate profile card
    safeFromTo(
      '.profile-card',
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.2,
      }
    );

    // Animate widgets container / tabs
    safeFromTo(
      '.widget-animate',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.4,
      }
    );

    // Animate role tags
    safeFromTo(
      '.role-tag-animate',
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        stagger: 0.05,
        ease: 'back.out(1.7)',
        delay: 0.8,
      }
    );

    // Animate social links
    safeFromTo(
      '.social-animate',
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.4,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 1,
      }
    );
  }, []); // Empty deps = run once

  // Dynamic Content Animations - Run on deps change (tabs)
  useEffect(() => {
    // Kill previous ScrollTriggers to avoid duplicates/memory leaks
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    ScrollTrigger.refresh();

    const batchConfig = {
      once: true,
      start: 'top 85%',
    };

    // Scroll animations for widgets in right column
    if (document.querySelectorAll('.scroll-widget').length > 0) {
      ScrollTrigger.batch('.scroll-widget', {
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power2.out',
              overwrite: 'auto',
            }
          );
        },
        ...batchConfig
      });
    }

    // Timeline items
    if (document.querySelectorAll('.timeline-animate').length > 0) {
      ScrollTrigger.batch('.timeline-animate', {
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { opacity: 0, x: -30 },
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              stagger: 0.15,
              ease: 'power2.out',
              overwrite: 'auto',
            }
          );
        },
        ...batchConfig
      });
    }

    // Project cards
    if (document.querySelectorAll('.project-animate').length > 0) {
      ScrollTrigger.batch('.project-animate', {
        onEnter: (elements) => {
          gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.95 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.5,
              stagger: 0.1,
              ease: 'power2.out',
              overwrite: 'auto',
            }
          );
        },
        ...batchConfig
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, deps); // Run when deps change
};

