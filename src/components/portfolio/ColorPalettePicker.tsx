import { Palette, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import {
  palettes,
  PALETTE_STORAGE_KEY,
  getPaletteById,
  applyPaletteToRoot,
  type PaletteConfig,
} from '@/data/palettes';
import { useSound } from '@/hooks/useSound';

export const ColorPalettePicker = () => {
  const [activePalette, setActivePalette] = useState<string>(() => {
    if (typeof window === 'undefined') return 'magenta';
    return getPaletteById(localStorage.getItem(PALETTE_STORAGE_KEY)).id;
  });
  const [isOpen, setIsOpen] = useState(false);
  const { playClick } = useSound();

  const applyPalette = (palette: PaletteConfig, persist = true) => {
    applyPaletteToRoot(palette);
    setActivePalette(palette.id);
    if (persist) {
      try {
        localStorage.setItem(PALETTE_STORAGE_KEY, palette.id);
      } catch {
        // Ignore storage errors in private mode
      }
    }
  };

  useEffect(() => {
    const saved = getPaletteById(localStorage.getItem(PALETTE_STORAGE_KEY));
    applyPalette(saved, false);
  }, []);

  // Close popover on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        type="button"
        onClick={() => {
          playClick();
          setIsOpen((prev) => !prev);
        }}
        className="pressable w-12 h-12 rounded-full flex items-center justify-center shadow-lg border backdrop-blur-md group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-secondary) 92%, transparent)',
          borderColor: 'hsl(var(--primary) / 0.55)',
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.45)',
        }}
        aria-label="Cambiar paleta de colores"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title="Cambiar paleta de colores"
      >
        <Palette
          className="w-5 h-5 text-foreground transition-transform duration-200 ease-out-expo group-hover:rotate-12"
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            role="dialog"
            aria-label="Selector de paleta de colores"
            className="absolute bottom-14 right-0 p-3.5 rounded-2xl border shadow-2xl w-[256px] origin-bottom-right animate-popover-in z-50"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-palette)',
            }}
          >
            <div className="flex items-center justify-between mb-3 px-0.5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Paleta de colores
              </p>
              <span className="text-[11px] font-medium text-muted-foreground">
                {palettes.find((p) => p.id === activePalette)?.name}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {palettes.map((palette) => {
                const isSelected = activePalette === palette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => {
                      playClick();
                      applyPalette(palette, true);
                    }}
                    aria-pressed={isSelected}
                    className={`pressable relative flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isSelected
                        ? 'border-primary bg-[var(--bg-tertiary)]'
                        : 'border-transparent hover:bg-[var(--bg-tertiary)]'
                    }`}
                  >
                    <span
                      className="w-9 h-9 rounded-full shadow-md ring-2 ring-white/10 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${palette.gradientStart}, ${palette.gradientEnd})`,
                      }}
                    >
                      {isSelected && (
                        <Check
                          className="w-4 h-4 drop-shadow"
                          style={{ color: `hsl(${palette.primaryForeground})` }}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                    <span className="text-[11px] font-medium text-foreground leading-tight">
                      {palette.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
