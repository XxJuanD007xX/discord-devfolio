import { Palette, Check } from 'lucide-react';
import { useState, useEffect } from 'react';

interface PaletteConfig {
  id: string;
  name: string;
  primary: string;
  gradientStart: string;
  gradientEnd: string;
  glow: string;
  // Extended tokens
  accentCyan: string;
  accentGreen: string;
  accentPink: string;
  accentBlue: string;
  accentYellow: string;
  accentOrange: string;
  accentPurple: string;
  accentRed: string;
  backgroundMain: string;
  backgroundSecondary: string;
  backgroundTertiary: string;
  backgroundCard: string;
  foreground: string;
  foregroundMuted: string;
  borderColor: string;
}

const palettes: PaletteConfig[] = [
  {
    id: 'magenta',
    name: 'Magenta',
    primary: '330 85% 60%',
    gradientStart: '#ff0080',
    gradientEnd: '#7928ca',
    glow: '330 85% 60%',
    accentCyan: '180 70% 50%',
    accentGreen: '140 70% 45%',
    accentPink: '330 85% 60%',
    accentBlue: '210 100% 60%',
    accentYellow: '45 95% 55%',
    accentOrange: '30 90% 55%',
    accentPurple: '270 70% 60%',
    accentRed: '0 70% 55%',
    backgroundMain: '#1e1f22',
    backgroundSecondary: '#2b2d31',
    backgroundTertiary: '#232428',
    backgroundCard: '#2b2d31',
    foreground: '#dbdee1',
    foregroundMuted: '#949ba4',
    borderColor: '#3f4147',
  },
  {
    id: 'blurple',
    name: 'Blurple',
    primary: '235 86% 65%',
    gradientStart: '#5865F2',
    gradientEnd: '#3b43a4',
    glow: '235 86% 65%',
    accentCyan: '200 80% 55%',
    accentGreen: '160 60% 45%',
    accentPink: '280 70% 65%',
    accentBlue: '235 86% 65%',
    accentYellow: '50 90% 55%',
    accentOrange: '25 80% 55%',
    accentPurple: '260 75% 60%',
    accentRed: '355 70% 55%',
    backgroundMain: '#1a1b2e',
    backgroundSecondary: '#252740',
    backgroundTertiary: '#1e2035',
    backgroundCard: '#252740',
    foreground: '#dcdff5',
    foregroundMuted: '#8b8fc7',
    borderColor: '#3a3d5c',
  },
  {
    id: 'emerald',
    name: 'Esmeralda',
    primary: '160 70% 45%',
    gradientStart: '#00c2a8',
    gradientEnd: '#005c4f',
    glow: '160 70% 45%',
    accentCyan: '175 80% 45%',
    accentGreen: '160 70% 45%',
    accentPink: '340 60% 60%',
    accentBlue: '200 70% 55%',
    accentYellow: '55 85% 50%',
    accentOrange: '35 75% 50%',
    accentPurple: '280 50% 55%',
    accentRed: '5 60% 50%',
    backgroundMain: '#1a2420',
    backgroundSecondary: '#243530',
    backgroundTertiary: '#1e2d27',
    backgroundCard: '#243530',
    foreground: '#d1e8df',
    foregroundMuted: '#7faa98',
    borderColor: '#375549',
  },
  {
    id: 'ocean',
    name: 'Océano',
    primary: '195 90% 50%',
    gradientStart: '#00dfd8',
    gradientEnd: '#007cf0',
    glow: '195 90% 50%',
    accentCyan: '195 90% 50%',
    accentGreen: '170 70% 45%',
    accentPink: '320 60% 60%',
    accentBlue: '210 90% 60%',
    accentYellow: '50 80% 55%',
    accentOrange: '30 70% 55%',
    accentPurple: '260 60% 55%',
    accentRed: '355 65% 55%',
    backgroundMain: '#141e24',
    backgroundSecondary: '#1c2f3a',
    backgroundTertiary: '#18262e',
    backgroundCard: '#1c2f3a',
    foreground: '#c8e6f0',
    foregroundMuted: '#6da4b8',
    borderColor: '#2e4f5e',
  },
  {
    id: 'cyberpunk',
    name: 'Cyber Neón',
    primary: '50 98% 52%',
    gradientStart: '#facc15',
    gradientEnd: '#ec4899',
    glow: '50 98% 52%',
    accentCyan: '185 95% 50%',
    accentGreen: '140 80% 50%',
    accentPink: '325 95% 60%',
    accentBlue: '210 95% 65%',
    accentYellow: '50 98% 52%',
    accentOrange: '28 95% 55%',
    accentPurple: '275 85% 65%',
    accentRed: '350 90% 60%',
    backgroundMain: '#201424',
    backgroundSecondary: '#301e36',
    backgroundTertiary: '#27182d',
    backgroundCard: '#301e36',
    foreground: '#f3e8f8',
    foregroundMuted: '#b689c8',
    borderColor: '#542e61',
  },
  {
    id: 'crimson',
    name: 'Carmesí',
    primary: '345 88% 58%',
    gradientStart: '#f43f5e',
    gradientEnd: '#881337',
    glow: '345 88% 58%',
    accentCyan: '180 65% 50%',
    accentGreen: '145 60% 45%',
    accentPink: '345 88% 58%',
    accentBlue: '215 70% 55%',
    accentYellow: '45 90% 55%',
    accentOrange: '20 85% 55%',
    accentPurple: '270 50% 55%',
    accentRed: '345 88% 58%',
    backgroundMain: '#241416',
    backgroundSecondary: '#381e22',
    backgroundTertiary: '#2d181b',
    backgroundCard: '#381e22',
    foreground: '#f8e6e8',
    foregroundMuted: '#c58b93',
    borderColor: '#5c2d34',
  },
  {
    id: 'midnight',
    name: 'Medianoche',
    primary: '260 90% 66%',
    gradientStart: '#8b5cf6',
    gradientEnd: '#4338ca',
    glow: '260 90% 66%',
    accentCyan: '190 85% 55%',
    accentGreen: '155 65% 50%',
    accentPink: '315 80% 65%',
    accentBlue: '230 85% 65%',
    accentYellow: '45 85% 55%',
    accentOrange: '25 80% 55%',
    accentPurple: '260 90% 66%',
    accentRed: '0 75% 58%',
    backgroundMain: '#151728',
    backgroundSecondary: '#20243d',
    backgroundTertiary: '#1a1d33',
    backgroundCard: '#20243d',
    foreground: '#e2e5f8',
    foregroundMuted: '#868cb8',
    borderColor: '#373c66',
  },
  {
    id: 'mint',
    name: 'Menta',
    primary: '155 75% 52%',
    gradientStart: '#34d399',
    gradientEnd: '#818cf8',
    glow: '155 75% 52%',
    accentCyan: '170 80% 50%',
    accentGreen: '155 75% 52%',
    accentPink: '330 70% 65%',
    accentBlue: '220 80% 65%',
    accentYellow: '50 90% 60%',
    accentOrange: '30 80% 55%',
    accentPurple: '250 70% 65%',
    accentRed: '355 70% 55%',
    backgroundMain: '#162422',
    backgroundSecondary: '#203633',
    backgroundTertiary: '#1b2d2a',
    backgroundCard: '#203633',
    foreground: '#e0f5f0',
    foregroundMuted: '#7ebfb2',
    borderColor: '#315750',
  },
  {
    id: 'solar',
    name: 'Ráfaga Solar',
    primary: '24 95% 53%',
    gradientStart: '#f97316',
    gradientEnd: '#d97706',
    glow: '24 95% 53%',
    accentCyan: '185 70% 50%',
    accentGreen: '145 65% 45%',
    accentPink: '340 75% 60%',
    accentBlue: '210 75% 55%',
    accentYellow: '45 95% 55%',
    accentOrange: '24 95% 53%',
    accentPurple: '275 60% 60%',
    accentRed: '10 85% 55%',
    backgroundMain: '#241d14',
    backgroundSecondary: '#362b1e',
    backgroundTertiary: '#2c2318',
    backgroundCard: '#362b1e',
    foreground: '#f8eedd',
    foregroundMuted: '#c5aa85',
    borderColor: '#5c4831',
  },
];

export const ColorPalettePicker = () => {
  const [activePalette, setActivePalette] = useState('magenta');
  const [isOpen, setIsOpen] = useState(false);

  const applyPalette = (palette: PaletteConfig) => {
    const root = document.documentElement;

    // Primary & glow
    root.style.setProperty('--primary', palette.primary);
    root.style.setProperty('--primary-glow', palette.glow);
    root.style.setProperty('--ring', palette.primary);
    root.style.setProperty('--sidebar-primary', palette.primary);
    root.style.setProperty('--sidebar-ring', palette.primary);

    // Gradients
    root.style.setProperty('--gradient-start', palette.gradientStart);
    root.style.setProperty('--gradient-end', palette.gradientEnd);

    // Accent colors
    root.style.setProperty('--accent-cyan', palette.accentCyan);
    root.style.setProperty('--accent-green', palette.accentGreen);
    root.style.setProperty('--accent-pink', palette.accentPink);
    root.style.setProperty('--accent-blue', palette.accentBlue);
    root.style.setProperty('--accent-yellow', palette.accentYellow);
    root.style.setProperty('--accent-orange', palette.accentOrange);
    root.style.setProperty('--accent-purple', palette.accentPurple);
    root.style.setProperty('--accent-red', palette.accentRed);

    // Backgrounds — using raw hex into CSS property for body & inline usages
    root.style.setProperty('--bg-main', palette.backgroundMain);
    root.style.setProperty('--bg-secondary', palette.backgroundSecondary);
    root.style.setProperty('--bg-tertiary', palette.backgroundTertiary);
    root.style.setProperty('--bg-card', palette.backgroundCard);

    // Apply background to body directly
    document.body.style.backgroundColor = palette.backgroundMain;

    // Foreground colors
    root.style.setProperty('--fg-main', palette.foreground);
    root.style.setProperty('--fg-muted', palette.foregroundMuted);

    // Apply text color to body
    document.body.style.color = palette.foreground;

    // Border
    root.style.setProperty('--border-palette', palette.borderColor);

    // Apply to all discord-card, widget, bg-[#2b2d31], bg-[#1e1f22], bg-[#1e1f22] etc.
    // We override the most used hardcoded colors via CSS custom properties
    root.style.setProperty('--discord-bg-primary', palette.backgroundMain);
    root.style.setProperty('--discord-bg-secondary', palette.backgroundSecondary);
    root.style.setProperty('--discord-bg-tertiary', palette.backgroundTertiary);
    root.style.setProperty('--discord-text-normal', palette.foreground);
    root.style.setProperty('--discord-text-muted', palette.foregroundMuted);
    root.style.setProperty('--discord-border', palette.borderColor);

    // Dynamic bg gradient for page
    root.style.setProperty('--app-bg-gradient', `radial-gradient(ellipse at top, ${palette.gradientStart}1A, transparent 50%), radial-gradient(ellipse at bottom right, ${palette.gradientEnd}1A, transparent 50%)`);

    setActivePalette(palette.id);
    localStorage.setItem('portfolio-palette', palette.id);
  };

  useEffect(() => {
    const savedPalette = localStorage.getItem('portfolio-palette');
    if (savedPalette) {
      const palette = palettes.find(p => p.id === savedPalette);
      if (palette) {
        applyPalette(palette);
        return;
      }
    }
    // Si no hay guardada, aplicar la por defecto
    const defaultPalette = palettes.find(p => p.id === 'magenta');
    if (defaultPalette) {
      applyPalette(defaultPalette);
    }
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.5)] hover:scale-110 transition-all duration-200 group border backdrop-blur-md"
        style={{ 
          background: 'var(--bg-secondary, rgba(43, 45, 49, 0.85))',
          borderColor: 'hsl(var(--primary) / 0.5)',
          boxShadow: '0 0 15px hsl(var(--primary) / 0.25)'
        }}
        title="Cambiar paleta de colores"
      >
        <Palette className="w-5 h-5 text-white drop-shadow-md group-hover:rotate-12 transition-transform" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="absolute bottom-14 right-0 p-3 rounded-xl border border-white/10 shadow-xl min-w-[220px] animate-slide-up-fade z-50"
            style={{ background: 'var(--bg-secondary, #2b2d31)' }}
          >
            <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--fg-muted, #949ba4)' }}>
              🎨 Paleta de colores
            </p>
            <div className="grid grid-cols-3 gap-2">
              {palettes.map((palette) => (
                <button
                  key={palette.id}
                  onClick={() => applyPalette(palette)}
                  className={`relative flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all duration-200 ${activePalette === palette.id
                    ? 'ring-2 ring-primary scale-105'
                    : 'hover:scale-105'
                    }`}
                  style={{
                    background: activePalette === palette.id
                      ? 'var(--bg-tertiary, #232428)'
                      : 'transparent',
                  }}
                  title={palette.name}
                >
                  <div
                    className="w-9 h-9 rounded-full shadow-lg ring-2 ring-white/10"
                    style={{
                      background: `linear-gradient(135deg, ${palette.gradientStart}, ${palette.gradientEnd})`,
                    }}
                  />
                  <span className="text-[10px] font-medium" style={{ color: 'var(--fg-muted, #949ba4)' }}>
                    {palette.name}
                  </span>
                  {activePalette === palette.id && (
                    <Check className="absolute top-1 right-1 w-3.5 h-3.5 text-primary drop-shadow-lg" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
