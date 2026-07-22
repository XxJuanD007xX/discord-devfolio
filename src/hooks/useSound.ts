import { useCallback, useEffect } from 'react';

// Singleton para el AudioContext para no exceder el límite del navegador
let audioCtx: AudioContext | null = null;

const getAudioContext = (createIfMissing = false): AudioContext | null => {
    if (typeof window !== 'undefined') {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContextClass) return null;

        if (!audioCtx && createIfMissing) {
            audioCtx = new AudioContextClass();
        }

        // Solo intentar reanudar si existe y se especificó permiso explícito de gesto de usuario
        if (audioCtx && audioCtx.state === 'suspended' && createIfMissing) {
            audioCtx.resume().catch(() => { });
        }
    }
    return audioCtx;
};

export const useSound = () => {
    // Inicializar el contexto cuando el usuario interactúa por primera vez en toda la app
    useEffect(() => {
        const unlockAudio = () => {
            getAudioContext(true);
            window.removeEventListener('click', unlockAudio);
            window.removeEventListener('touchstart', unlockAudio);
            window.removeEventListener('keydown', unlockAudio);
        };

        window.addEventListener('click', unlockAudio, { passive: true });
        window.addEventListener('touchstart', unlockAudio, { passive: true });
        window.addEventListener('keydown', unlockAudio, { passive: true });

        return () => {
            window.removeEventListener('click', unlockAudio);
            window.removeEventListener('touchstart', unlockAudio);
            window.removeEventListener('keydown', unlockAudio);
        };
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
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.05);

            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.05);
        } catch (e) {
            // Silenciosamente ignorar si falla
        }
    }, []);

    const playHover = useCallback(() => {
        try {
            // Hover no cuenta como gesto de usuario, por lo que solo se reproduce si audioCtx ya está activo
            const ctx = getAudioContext(false);
            if (!ctx || ctx.state !== 'running') return;

            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.02);

            gain.gain.setValueAtTime(0.02, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02);

            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.02);
        } catch (e) {
            // Silenciosamente ignorar
        }
    }, []);

    return { playClick, playHover };
};

