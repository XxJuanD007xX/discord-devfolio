# AGENTS.md — Coordinación de Skills y Convenciones

Este repositorio tiene 5 skills instaladas en `.agents/skills/`. Para evitar solapamientos o contradicciones, aplica este reparto de responsabilidades:

1. **`impeccable`** *(Fuente de verdad de diseño)*:
   - Respetar siempre `PRODUCT.md` y `DESIGN.md` (*the brief wins*: mantener identidad Discord).
   - Usar para auditorías visuales, polish, hardening, adaptación responsive y verificación con screenshots.
2. **`emil-design-eng`** *(Craft de micro-interacciones y motion)*:
   - Checklist obligatorio en botones, popovers, modales, transiciones y hovers (`transition` explícito, `< 300ms`, `transform-origin`, `:active { scale(0.97) }`, solo GPU, `@media (hover: hover)`).
3. **`modern-web-guidance`** *(Estándares de plataforma web)*:
   - Consultar antes de tocar HTML semántico, formularios, imágenes/CWV (`fetchPriority`, `loading`), accesibilidad o animaciones CSS (`@media (prefers-reduced-motion: no-preference)`).
4. **`ui-ux-pro-max`** *(Consultas puntuales de base de datos)*:
   - Usar solo con `--domain` (`gsap`, `ux`, `color`) o `--stack` (`react`, `shadcn`, `html-tailwind`). No generar `design-system/*/MASTER.md` paralelo para no duplicar `DESIGN.md`.
5. **`frontend-design`** *(Criterio editorial y moderación)*:
   - Usar como filtro de sobriedad visual y copywriting limpio (evitar sobrecarga de animaciones simultáneas).

## Convenciones técnicas
- **Gestor de paquetes**: `npm` (`package-lock.json` único).
- **Datos del portafolio**: centralizar en `src/data/portfolio.ts` y `src/data/palettes.ts`.
- **Documentación**: mantener actualizada la bóveda de Obsidian en `Portafolio_obs/`.
- **Quality Gates antes de commit**: `npm run typecheck && npm run lint && npm run test && npm run build`.
