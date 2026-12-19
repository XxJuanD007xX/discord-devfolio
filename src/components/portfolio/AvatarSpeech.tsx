import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const speeches = [
  "Today's agenda: Coding",
  'Escuchando Lo-fi Beats',
  'Aprendiendo algo nuevo hoy',
  'React + TypeScript',
  'Construyendo el futuro',
  'El código limpio es clave',
  'Scrollea para ver más',
  '¿Tienes un proyecto en mente?',
  'Full Stack Developer',
];

export const AvatarSpeech = () => {
  const [currentSpeech, setCurrentSpeech] = useState('');
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let hideTimeoutId: number | undefined;
    let currentIndex = -1;
    const bubbleNode = bubbleRef.current;

    const showSpeech = () => {
      const el = bubbleRef.current;
      if (!el) return;

      // Pick a different phrase each time
      let nextIdx = Math.floor(Math.random() * speeches.length);
      if (nextIdx === currentIndex) {
        nextIdx = (nextIdx + 1) % speeches.length;
      }
      currentIndex = nextIdx;
      setCurrentSpeech(speeches[nextIdx]);

      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.92, y: 6, display: 'block' },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.28,
          ease: 'power3.out',
        }
      );

      if (hideTimeoutId) window.clearTimeout(hideTimeoutId);
      hideTimeoutId = window.setTimeout(() => {
        if (!bubbleRef.current) return;
        gsap.to(bubbleRef.current, {
          opacity: 0,
          scale: 0.95,
          y: -4,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            if (bubbleRef.current) {
              gsap.set(bubbleRef.current, { display: 'none' });
            }
          },
        });
      }, 4200);
    };

    const initialTimeoutId = window.setTimeout(showSpeech, 2400);
    const intervalId = window.setInterval(showSpeech, 14000);

    return () => {
      window.clearTimeout(initialTimeoutId);
      if (hideTimeoutId) window.clearTimeout(hideTimeoutId);
      window.clearInterval(intervalId);
      if (bubbleNode) gsap.killTweensOf(bubbleNode);
    };
  }, []);

  return (
    <div
      ref={bubbleRef}
      aria-live="polite"
      className="absolute top-3 left-[80%] sm:left-[86%] z-20 pointer-events-none hidden origin-left"
    >
      <div className="relative bg-white text-[#111214] rounded-2xl px-3 py-1.5 shadow-xl min-w-[110px] max-w-[175px] sm:max-w-[210px]">
        <div className="absolute -left-1.5 top-1/2 -translate-y-1/2" aria-hidden="true">
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M12 0C12 0 10 0 8 2C6 4 0 6 0 6C0 6 6 8 8 10C10 12 12 12 12 12V0Z" fill="white" />
          </svg>
        </div>
        <p className="text-xs font-semibold leading-snug">{currentSpeech}</p>
      </div>
    </div>
  );
};
