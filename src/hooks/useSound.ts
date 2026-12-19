import { useCallback, useEffect } from 'react';

type AudioContextConstructor = typeof AudioContext;

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: AudioContextConstructor;
}

// Singleton global: un solo AudioContext y un solo set de listeners en toda la app
let audioCtx: AudioContext | null = null;
let unlockRegistered = false;

const getAudioContext = (createIfMissing = false): AudioContext | null => {
  if (typeof window === 'undefined') return null;

  const AudioContextClass =
    window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx && createIfMissing) {
    audioCtx = new AudioContextClass();
  }

  if (audioCtx && audioCtx.state === 'suspended' && createIfMissing) {
    audioCtx.resume().catch(() => {});
  }

  return audioCtx;
};

const registerGlobalUnlockOnce = () => {
  if (typeof window === 'undefined' || unlockRegistered) return;
  unlockRegistered = true;

  const unlockAudio = () => {
    getAudioContext(true);
    window.removeEventListener('click', unlockAudio);
    window.removeEventListener('touchstart', unlockAudio);
    window.removeEventListener('keydown', unlockAudio);
  };

  window.addEventListener('click', unlockAudio, { passive: true });
  window.addEventListener('touchstart', unlockAudio, { passive: true });
  window.addEventListener('keydown', unlockAudio, { passive: true });
};

export const useSound = () => {
  useEffect(() => {
    registerGlobalUnlockOnce();
  }, []);

  const playClick = useCallback(() => {
    try {
      const ctx = getAudioContext(true);
      if (!ctx || ctx.state !== 'running') return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(760, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.045);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.045);
    } catch {
      // Ignorar si Web Audio está restringido
    }
  }, []);

  const playHover = useCallback(() => {
    try {
      const ctx = getAudioContext(false);
      if (!ctx || ctx.state !== 'running') return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.02);

      gain.gain.setValueAtTime(0.018, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.02);
    } catch {
      // Ignorar si Web Audio está restringido
    }
  }, []);

  return { playClick, playHover };
};
