import { useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music2, ListMusic } from 'lucide-react';
import { useSound } from '@/hooks/useSound';
import { PLAYLIST_DATA } from '@/data/portfolio';

const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, '0')}`;
};

/** GPU-composited Equalizer — barras luminosas reactivas a la paleta */
const Equalizer = ({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) => {
  const bars =
    size === 'lg'
      ? [0, 1, 2, 3, 4, 5, 6, 7]
      : size === 'md'
        ? [0, 1, 2, 3, 4]
        : [0, 1, 2];
  const barWidth = size === 'lg' ? '3.5px' : size === 'md' ? '3px' : '2px';
  const heightClass =
    size === 'lg' ? 'h-7 gap-[4px]' : size === 'md' ? 'h-3.5 gap-[4px]' : 'h-2.5 gap-[3px]';
  const glow =
    size === 'lg'
      ? '0 0 6px hsl(var(--primary) / 0.6)'
      : '0 0 3px hsl(var(--primary) / 0.5)';

  return (
    <div className={`flex items-end justify-center ${heightClass}`} aria-hidden="true">
      {bars.map((i) => (
        <span
          key={i}
          className="block rounded-t-sm animate-eq-bar"
          style={{
            width: barWidth,
            background:
              'linear-gradient(to top, var(--gradient-end), var(--gradient-start))',
            boxShadow: glow,
            animationDelay: `${i * 90}ms`,
            animationDuration: `${0.7 + (i % 4) * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
};

export const SpotifyActivity = () => {
  const [trackIdx, setTrackIdx] = useState(0);
  const [progress, setProgress] = useState(42);
  const [isPlaying, setIsPlaying] = useState(true);
  const { playClick, playHover } = useSound();

  const current = PLAYLIST_DATA[trackIdx];
  const upcoming = [
    ...PLAYLIST_DATA.slice(trackIdx + 1),
    ...PLAYLIST_DATA.slice(0, trackIdx),
  ].slice(0, 3);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((p) => {
        if (p >= current.duration) {
          setTrackIdx((i) => (i + 1) % PLAYLIST_DATA.length);
          return 0;
        }
        return p + 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying, current.duration]);

  const goPrev = () => {
    playClick();
    setTrackIdx((i) => (i - 1 + PLAYLIST_DATA.length) % PLAYLIST_DATA.length);
    setProgress(0);
  };

  const goNext = () => {
    playClick();
    setTrackIdx((i) => (i + 1) % PLAYLIST_DATA.length);
    setProgress(0);
  };

  const togglePlay = () => {
    playClick();
    setIsPlaying((p) => !p);
  };

  const selectTrack = (absoluteIdx: number) => {
    playClick();
    setTrackIdx(absoluteIdx);
    setProgress(0);
    setIsPlaying(true);
  };

  const progressPct = Math.min(100, (progress / current.duration) * 100);

  return (
    <div className="space-y-2.5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            className="inline-flex items-center justify-center w-4 h-4 rounded-full"
            style={{ backgroundColor: '#1DB954' }}
          >
            <Music2 className="w-2.5 h-2.5 text-black" strokeWidth={2.75} aria-hidden="true" />
          </span>
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Listening to Spotify
          </h3>
        </div>
        {isPlaying && <Equalizer size="sm" />}
      </div>

      {/* Current Track Card */}
      <div
        className="relative overflow-hidden rounded-xl p-3 border"
        style={{
          backgroundColor: 'var(--bg-tertiary)',
          borderColor: 'hsl(var(--primary) / 0.22)',
          boxShadow:
            '0 0 0 1px hsl(var(--primary) / 0.06), 0 8px 24px hsl(var(--primary) / 0.10)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle at 20% 0%, hsl(var(--primary) / 0.18), transparent 60%), linear-gradient(135deg, var(--gradient-start) 0%, transparent 50%, var(--gradient-end) 100%)',
            opacity: 0.18,
          }}
        />

        <div className="relative z-10 flex gap-3 items-center">
          <div
            className="shrink-0 w-14 h-14 rounded-lg shadow-lg flex items-center justify-center relative overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
              boxShadow:
                '0 4px 14px hsl(var(--primary) / 0.3), 0 0 0 1px hsl(var(--primary) / 0.2)',
            }}
          >
            <Music2 className="w-6 h-6 text-white/95" aria-hidden="true" />
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm leading-tight truncate text-foreground">
              {current.title}
            </p>
            <p className="text-xs leading-tight truncate mt-0.5 text-muted-foreground">
              by <span className="font-medium text-foreground/85">{current.artist}</span>
            </p>
            <p className="text-[11px] leading-tight truncate mt-0.5 text-muted-foreground">
              on {current.album}
            </p>
          </div>

          {isPlaying && (
            <div className="shrink-0 flex items-center pr-1">
              <Equalizer size="lg" />
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="relative z-10 mt-3">
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ backgroundColor: 'var(--bg-main)' }}
            role="progressbar"
            aria-label="Progreso de canción"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={current.duration}
          >
            <div
              className="h-full rounded-full transition-[width] duration-1000 ease-linear"
              style={{
                width: `${progressPct}%`,
                background:
                  'linear-gradient(90deg, var(--gradient-start), var(--gradient-end))',
                boxShadow: '0 0 10px hsl(var(--primary) / 0.6)',
              }}
            />
          </div>
          <div className="flex items-center justify-between mt-1 text-[11px] font-mono tabular-nums text-muted-foreground">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(current.duration)}</span>
          </div>
        </div>

        {/* Controls — generous touch targets + tactile press */}
        <div className="relative z-10 flex items-center justify-center gap-2 mt-1.5">
          <button
            type="button"
            onClick={goPrev}
            onMouseEnter={playHover}
            className="pressable w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Canción anterior"
          >
            <SkipBack className="w-4 h-4" fill="currentColor" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            onMouseEnter={playHover}
            className="pressable w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-105 shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            style={{
              background:
                'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
              boxShadow: '0 4px 14px hsl(var(--primary) / 0.45)',
            }}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" fill="currentColor" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" fill="currentColor" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={goNext}
            onMouseEnter={playHover}
            className="pressable w-9 h-9 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Siguiente canción"
          >
            <SkipForward className="w-4 h-4" fill="currentColor" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Up Next mini playlist */}
      <div>
        <div className="flex items-center gap-1.5 mb-1.5 px-0.5">
          <ListMusic className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Up Next
          </span>
          <div className="flex-1 h-px bg-border/50" />
        </div>
        <div className="space-y-1">
          {upcoming.map((track) => {
            const absoluteIdx = PLAYLIST_DATA.findIndex(
              (t) => t.title === track.title && t.artist === track.artist
            );
            return (
              <button
                key={`${track.title}-${track.artist}`}
                type="button"
                onClick={() => selectTrack(absoluteIdx)}
                onMouseEnter={playHover}
                className="pressable group w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-left hover:bg-primary/10 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div
                  className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--gradient-start), var(--gradient-end))',
                  }}
                >
                  <Music2
                    className="w-3 h-3 text-white group-hover:opacity-0 transition-opacity duration-150"
                    aria-hidden="true"
                  />
                  <Play
                    className="w-3 h-3 text-white absolute opacity-0 group-hover:opacity-100 transition-opacity duration-150 ml-0.5"
                    fill="currentColor"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold leading-tight truncate text-foreground group-hover:text-primary transition-colors duration-150">
                    {track.title}
                  </p>
                  <p className="text-[11px] leading-tight truncate text-muted-foreground">
                    {track.artist}
                  </p>
                </div>
                <span className="text-[11px] font-mono tabular-nums shrink-0 text-muted-foreground">
                  {formatTime(track.duration)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
