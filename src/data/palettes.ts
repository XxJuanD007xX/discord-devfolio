export interface PaletteConfig {
  id: string;
  name: string;
  /** HSL channels for Tailwind hsl(var(--primary)) */
  primary: string;
  /** WCAG AA >= 4.5:1 foreground on top of --primary */
  primaryForeground: string;
  gradientStart: string;
  gradientEnd: string;
  glow: string;
  // Extended accent HSL channels
  accentCyan: string;
  accentGreen: string;
  accentPink: string;
  accentBlue: string;
  accentYellow: string;
  accentOrange: string;
  accentPurple: string;
  accentRed: string;
  // Surface hex values (used by CSS vars & meta theme-color)
  backgroundMain: string;
  backgroundSecondary: string;
  backgroundTertiary: string;
  backgroundCard: string;
  foreground: string;
  foregroundMuted: string;
  borderColor: string;
  // Matching HSL channels so Tailwind opacity modifiers (bg-background/80, bg-secondary/50, etc.) stay in sync
  backgroundHsl: string;
  backgroundSecondaryHsl: string;
  backgroundTertiaryHsl: string;
  foregroundHsl: string;
  mutedForegroundHsl: string;
  borderHsl: string;
}

export const PALETTE_STORAGE_KEY = 'portfolio-palette';

export const palettes: PaletteConfig[] = [
  {
    id: 'magenta',
    name: 'Magenta',
    primary: '330 82% 54%',
    primaryForeground: '0 0% 100%',
    gradientStart: '#ff0080',
    gradientEnd: '#7928ca',
    glow: '330 85% 60%',
    accentCyan: '180 70% 50%',
    accentGreen: '142 70% 45%',
    accentPink: '330 85% 60%',
    accentBlue: '210 100% 60%',
    accentYellow: '45 95% 55%',
    accentOrange: '30 90% 55%',
    accentPurple: '270 70% 62%',
    accentRed: '0 72% 58%',
    backgroundMain: '#1e1f22',
    backgroundSecondary: '#2b2d31',
    backgroundTertiary: '#232428',
    backgroundCard: '#2b2d31',
    foreground: '#dbdee1',
    foregroundMuted: '#949ba4',
    borderColor: '#3f4147',
    backgroundHsl: '225 6% 13%',
    backgroundSecondaryHsl: '220 7% 18%',
    backgroundTertiaryHsl: '228 7% 15%',
    foregroundHsl: '210 9% 87%',
    mutedForegroundHsl: '214 8% 61%',
    borderHsl: '225 6% 26%',
  },
  {
    id: 'blurple',
    name: 'Blurple',
    primary: '235 86% 62%',
    primaryForeground: '0 0% 100%',
    gradientStart: '#5865F2',
    gradientEnd: '#3b43a4',
    glow: '235 86% 65%',
    accentCyan: '200 80% 55%',
    accentGreen: '160 60% 45%',
    accentPink: '280 70% 65%',
    accentBlue: '235 86% 65%',
    accentYellow: '50 90% 55%',
    accentOrange: '25 80% 55%',
    accentPurple: '260 75% 62%',
    accentRed: '355 72% 58%',
    backgroundMain: '#1a1b2e',
    backgroundSecondary: '#252740',
    backgroundTertiary: '#1e2035',
    backgroundCard: '#252740',
    foreground: '#e3e6f8',
    foregroundMuted: '#9a9fd1',
    borderColor: '#3a3d5c',
    backgroundHsl: '237 28% 14%',
    backgroundSecondaryHsl: '236 27% 20%',
    backgroundTertiaryHsl: '235 27% 16%',
    foregroundHsl: '231 58% 93%',
    mutedForegroundHsl: '235 37% 71%',
    borderHsl: '235 23% 29%',
  },
  {
    id: 'emerald',
    name: 'Esmeralda',
    primary: '162 72% 42%',
    primaryForeground: '165 40% 6%',
    gradientStart: '#00c2a8',
    gradientEnd: '#005c4f',
    glow: '160 70% 45%',
    accentCyan: '175 80% 48%',
    accentGreen: '160 70% 48%',
    accentPink: '340 65% 62%',
    accentBlue: '200 75% 58%',
    accentYellow: '55 85% 55%',
    accentOrange: '35 78% 55%',
    accentPurple: '280 55% 62%',
    accentRed: '5 68% 58%',
    backgroundMain: '#16201c',
    backgroundSecondary: '#20302b',
    backgroundTertiary: '#1a2723',
    backgroundCard: '#20302b',
    foreground: '#d9eee6',
    foregroundMuted: '#8eb8a8',
    borderColor: '#324d43',
    backgroundHsl: '156 18% 11%',
    backgroundSecondaryHsl: '161 20% 16%',
    backgroundTertiaryHsl: '162 20% 13%',
    foregroundHsl: '157 38% 89%',
    mutedForegroundHsl: '157 22% 64%',
    borderHsl: '158 21% 25%',
  },
  {
    id: 'ocean',
    name: 'Océano',
    primary: '195 92% 52%',
    primaryForeground: '205 55% 8%',
    gradientStart: '#00dfd8',
    gradientEnd: '#007cf0',
    glow: '195 90% 50%',
    accentCyan: '195 90% 52%',
    accentGreen: '170 70% 48%',
    accentPink: '320 65% 62%',
    accentBlue: '210 90% 62%',
    accentYellow: '50 85% 58%',
    accentOrange: '30 78% 58%',
    accentPurple: '260 65% 65%',
    accentRed: '355 70% 60%',
    backgroundMain: '#121b21',
    backgroundSecondary: '#1b2b36',
    backgroundTertiary: '#16232b',
    backgroundCard: '#1b2b36',
    foreground: '#d6edf5',
    foregroundMuted: '#84b4c7',
    borderColor: '#2c4857',
    backgroundHsl: '204 29% 10%',
    backgroundSecondaryHsl: '204 33% 16%',
    backgroundTertiaryHsl: '203 32% 13%',
    foregroundHsl: '195 57% 90%',
    mutedForegroundHsl: '197 37% 65%',
    borderHsl: '201 33% 26%',
  },
  {
    id: 'cyberpunk',
    name: 'Cyber Neón',
    primary: '50 98% 54%',
    primaryForeground: '285 45% 9%',
    gradientStart: '#facc15',
    gradientEnd: '#ec4899',
    glow: '50 98% 52%',
    accentCyan: '185 95% 52%',
    accentGreen: '140 80% 52%',
    accentPink: '325 95% 62%',
    accentBlue: '210 95% 65%',
    accentYellow: '50 98% 54%',
    accentOrange: '28 95% 58%',
    accentPurple: '275 85% 68%',
    accentRed: '350 90% 62%',
    backgroundMain: '#1c1220',
    backgroundSecondary: '#2b1b32',
    backgroundTertiary: '#231528',
    backgroundCard: '#2b1b32',
    foreground: '#f4eaf9',
    foregroundMuted: '#c09ad0',
    borderColor: '#4e2b5a',
    backgroundHsl: '283 28% 10%',
    backgroundSecondaryHsl: '282 30% 15%',
    backgroundTertiaryHsl: '284 31% 12%',
    foregroundHsl: '280 56% 95%',
    mutedForegroundHsl: '282 37% 71%',
    borderHsl: '285 35% 26%',
  },
  {
    id: 'crimson',
    name: 'Carmesí',
    primary: '348 84% 55%',
    primaryForeground: '0 0% 100%',
    gradientStart: '#f43f5e',
    gradientEnd: '#881337',
    glow: '348 88% 58%',
    accentCyan: '180 65% 52%',
    accentGreen: '145 62% 48%',
    accentPink: '345 88% 60%',
    accentBlue: '215 75% 60%',
    accentYellow: '45 92% 58%',
    accentOrange: '20 85% 58%',
    accentPurple: '270 55% 62%',
    accentRed: '348 84% 58%',
    backgroundMain: '#201214',
    backgroundSecondary: '#331c20',
    backgroundTertiary: '#291619',
    backgroundCard: '#331c20',
    foreground: '#f9eaec',
    foregroundMuted: '#cc98a0',
    borderColor: '#562a31',
    backgroundHsl: '351 28% 10%',
    backgroundSecondaryHsl: '349 29% 15%',
    backgroundTertiaryHsl: '351 30% 12%',
    foregroundHsl: '352 54% 95%',
    mutedForegroundHsl: '351 33% 70%',
    borderHsl: '350 34% 25%',
  },
  {
    id: 'midnight',
    name: 'Medianoche',
    primary: '262 86% 64%',
    primaryForeground: '0 0% 100%',
    gradientStart: '#8b5cf6',
    gradientEnd: '#4338ca',
    glow: '260 90% 66%',
    accentCyan: '190 85% 56%',
    accentGreen: '155 65% 50%',
    accentPink: '315 80% 65%',
    accentBlue: '230 85% 66%',
    accentYellow: '45 85% 56%',
    accentOrange: '25 80% 56%',
    accentPurple: '262 86% 68%',
    accentRed: '0 75% 60%',
    backgroundMain: '#141626',
    backgroundSecondary: '#1f233b',
    backgroundTertiary: '#191c30',
    backgroundCard: '#1f233b',
    foreground: '#e4e7f9',
    foregroundMuted: '#949bc4',
    borderColor: '#353a61',
    backgroundHsl: '230 31% 11%',
    backgroundSecondaryHsl: '231 31% 18%',
    backgroundTertiaryHsl: '232 32% 14%',
    foregroundHsl: '231 62% 94%',
    mutedForegroundHsl: '231 29% 67%',
    borderHsl: '233 29% 29%',
  },
  {
    id: 'mint',
    name: 'Menta',
    primary: '158 72% 52%',
    primaryForeground: '165 45% 7%',
    gradientStart: '#34d399',
    gradientEnd: '#818cf8',
    glow: '158 75% 52%',
    accentCyan: '170 80% 52%',
    accentGreen: '158 72% 52%',
    accentPink: '330 70% 65%',
    accentBlue: '220 80% 66%',
    accentYellow: '50 90% 60%',
    accentOrange: '30 80% 56%',
    accentPurple: '250 70% 68%',
    accentRed: '355 70% 58%',
    backgroundMain: '#14211f',
    backgroundSecondary: '#1d322f',
    backgroundTertiary: '#182926',
    backgroundCard: '#1d322f',
    foreground: '#e3f6f2',
    foregroundMuted: '#8cc7bc',
    borderColor: '#2e514b',
    backgroundHsl: '171 25% 10%',
    backgroundSecondaryHsl: '171 27% 15%',
    backgroundTertiaryHsl: '169 26% 13%',
    foregroundHsl: '167 51% 93%',
    mutedForegroundHsl: '169 34% 66%',
    borderHsl: '170 28% 25%',
  },
  {
    id: 'solar',
    name: 'Ráfaga Solar',
    primary: '26 95% 54%',
    primaryForeground: '25 50% 8%',
    gradientStart: '#f97316',
    gradientEnd: '#d97706',
    glow: '24 95% 53%',
    accentCyan: '185 70% 52%',
    accentGreen: '145 65% 48%',
    accentPink: '340 75% 62%',
    accentBlue: '210 75% 60%',
    accentYellow: '45 95% 56%',
    accentOrange: '26 95% 54%',
    accentPurple: '275 60% 65%',
    accentRed: '10 85% 58%',
    backgroundMain: '#211a12',
    backgroundSecondary: '#33281c',
    backgroundTertiary: '#292016',
    backgroundCard: '#33281c',
    foreground: '#f9f0e1',
    foregroundMuted: '#cbb28e',
    borderColor: '#56432d',
    backgroundHsl: '32 29% 10%',
    backgroundSecondaryHsl: '31 29% 15%',
    backgroundTertiaryHsl: '32 30% 12%',
    foregroundHsl: '38 67% 93%',
    mutedForegroundHsl: '35 37% 68%',
    borderHsl: '32 31% 26%',
  },
];

export const getPaletteById = (id: string | null): PaletteConfig =>
  palettes.find((p) => p.id === id) ?? palettes[0];

export const applyPaletteToRoot = (palette: PaletteConfig): void => {
  const root = document.documentElement;

  // Primary & semantic foreground (WCAG AA compliant)
  root.style.setProperty('--primary', palette.primary);
  root.style.setProperty('--primary-foreground', palette.primaryForeground);
  root.style.setProperty('--primary-glow', palette.glow);
  root.style.setProperty('--ring', palette.primary);
  root.style.setProperty('--sidebar-primary', palette.primary);
  root.style.setProperty('--sidebar-ring', palette.primary);

  // Gradients
  root.style.setProperty('--gradient-start', palette.gradientStart);
  root.style.setProperty('--gradient-end', palette.gradientEnd);

  // Accent tokens
  root.style.setProperty('--accent-cyan', palette.accentCyan);
  root.style.setProperty('--accent-green', palette.accentGreen);
  root.style.setProperty('--accent-pink', palette.accentPink);
  root.style.setProperty('--accent-blue', palette.accentBlue);
  root.style.setProperty('--accent-yellow', palette.accentYellow);
  root.style.setProperty('--accent-orange', palette.accentOrange);
  root.style.setProperty('--accent-purple', palette.accentPurple);
  root.style.setProperty('--accent-red', palette.accentRed);

  // Unified surface hex variables
  root.style.setProperty('--bg-main', palette.backgroundMain);
  root.style.setProperty('--bg-secondary', palette.backgroundSecondary);
  root.style.setProperty('--bg-tertiary', palette.backgroundTertiary);
  root.style.setProperty('--bg-card', palette.backgroundCard);
  root.style.setProperty('--fg-main', palette.foreground);
  root.style.setProperty('--fg-muted', palette.foregroundMuted);
  root.style.setProperty('--border-palette', palette.borderColor);

  // Unified shadcn HSL variables so Tailwind opacity utilities stay in sync
  root.style.setProperty('--background', palette.backgroundHsl);
  root.style.setProperty('--background-secondary', palette.backgroundSecondaryHsl);
  root.style.setProperty('--background-tertiary', palette.backgroundTertiaryHsl);
  root.style.setProperty('--card', palette.backgroundSecondaryHsl);
  root.style.setProperty('--card-foreground', palette.foregroundHsl);
  root.style.setProperty('--popover', palette.backgroundSecondaryHsl);
  root.style.setProperty('--popover-foreground', palette.foregroundHsl);
  root.style.setProperty('--secondary', palette.backgroundTertiaryHsl);
  root.style.setProperty('--secondary-foreground', palette.foregroundHsl);
  root.style.setProperty('--muted', palette.backgroundSecondaryHsl);
  root.style.setProperty('--muted-foreground', palette.mutedForegroundHsl);
  root.style.setProperty('--foreground', palette.foregroundHsl);
  root.style.setProperty('--border', palette.borderHsl);
  root.style.setProperty('--input', palette.backgroundTertiaryHsl);

  // Sync mobile browser chrome theme-color
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', palette.backgroundMain);
  }
};
