# DESIGN.md — Discord DevFolio Design System

## Visual Direction
- **Aesthetic**: Dark-mode developer workspace inspirado en Discord Desktop, con superficies estratificadas (`--bg-main`, `--bg-secondary`, `--bg-tertiary`) y 9 paletas dinámicas intercambiables en tiempo real.
- **Typography**: `Figtree` (weights 400–800, geométrica-humanista cercana a `gg sans` de Discord) + `JetBrains Mono` (badges/contadores), escala clara (`24px` display, `14px` body, `12px` labels/meta), `tabular-nums` en contadores/tiempos/XP y tracking `-0.02em` en títulos.

## Token Architecture (`src/data/palettes.ts` + `src/index.css`)
- **Single source of truth**: Cada paleta define canales HSL (`--primary`, `--primary-foreground`, `--background`, `--card`, `--secondary`, `--border`, `--accent-*`) y hex equivalentes (`--bg-main`, `--bg-secondary`, `--bg-tertiary`, `--fg-main`, `--fg-muted`, `--border-palette`).
- **Anti-FOUC**: Un micro-script inline en `index.html` aplica la paleta guardada en `localStorage` antes del primer pintado.
- **Contrast Floor (WCAG AA >= 4.5:1)**: Toda paleta declara su propio `--primary-foreground` (oscuro en tonos luminosos como `Cyber Neón`, `Océano`, `Menta` y `Ráfaga Solar`; blanco en tonos profundos como `Magenta`, `Blurple`, `Carmesí` y `Medianoche`).

## Layout & Responsive Rules
- **Desktop (`>= 1024px`)**: Rail de servidores sticky (`72px`) + `ProfileCard` follow-sticky (`340px`, vía `useFollowSticky`) + columna principal fluida (`flex-1 min-w-0`) + `PortfolioFooter` a ancho completo.
- **Mobile / Tablet (`< 1024px`)**: Barra superior fija (`fixed top-0`) estilo canal Discord (`#inicio-portafolio`, `#stack-y-workflow`, `#mis-hobbies`) que acompaña el scroll con spacer dedicado para no solapar el banner, acceso al drawer y switcher rápido.

## Motion & Interaction Craft
- **Curves**: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` para entradas/controles (`150–260ms`); `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` para drawers.
- **Tactile press**: `.pressable` aplica `scale(0.97)` en `:active`.
- **GPU Compositor Only**: Animaciones continuas limitadas a `transform` y `opacity` (ecualizador con `scaleY`, halo de avatar con `rotate`).
- **Accessibility**: Animaciones continuas opt-in con `@media (prefers-reduced-motion: no-preference)`; elevaciones hover aisladas con `@media (hover: hover) and (pointer: fine)`; foco visible (`focus-visible:ring-2`) en todos los controles.
