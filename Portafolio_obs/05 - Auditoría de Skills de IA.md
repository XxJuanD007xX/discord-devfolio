---
title: Auditoría de Skills de IA
tags:
  - skills
  - ia
  - agentes
  - workflow
updated: 2026-12-19
---

# 🧠 Auditoría del Uso de Skills de IA

Volver a [[00 - Inicio (MOC)]] · Anterior: [[04 - Auditoría Técnica (Bugs, Rendimiento y Seguridad)]] · Siguiente: [[06 - Roadmap y Plan de Mejoras]]

---

## 1. Transición Detectada en el Repositorio

Al revisar `git status` y `skills-lock.json` (versión 2), se observa una migración reciente de skills:

- **Skills eliminadas recientemente (pendientes de commit `D`)**:
  - `.agent/skills/animations/gsap-lenis.md`
  - `.agent/skills/ui/discord-theme.md`
  - `.agent/skills/ui/shadcn-usage.md`
  - `.agents/skills/expo-tailwind-setup`, `gsap-scrolltrigger`, `shadcn-ui`, `suggest-lucide-icons`, `typescript-advanced-types`
- **5 nuevas skills instaladas en `.agents/skills/`**:
  1. `emil-design-eng` (`emilkowalski/skills`)
  2. `frontend-design` (`anthropics/skills`)
  3. `impeccable` (`pbakaus/impeccable` v4.13.16)
  4. `modern-web-guidance` (`GoogleChrome/modern-web-guidance`)
  5. `ui-ux-pro-max` (`nextlevelbuilder/ui-ux-pro-max-skill`)

---

## 2. Evaluación Individual de las 5 Skills Actuales

| Skill | Qué aporta realmente | ¿Se aplicó ya en el código? | Valor para Discord DevFolio |
| :--- | :--- | :---: | :---: |
| **`emil-design-eng`** | Reglas tácticas ultra-concretas de micro-interacciones: evitar `transition: all`, nunca `scale(0)`, `transform-origin` en popovers, `< 300ms`, solo GPU (`transform`/`opacity`), `@media (hover: hover)`, `prefers-reduced-motion`, `:active { scale(0.97) }`. | 🔴 **No** (el código infringe casi todo su checklist: `transition-all`, `height` en ecualizador, `blur` rotando, sin `reduced-motion`). | ⭐⭐⭐⭐⭐ **Altísimo** |
| **`impeccable`** | Dirección de arte y sistema de comandos (`init`, `document`, `audit`, `critique`, `polish`, `optimize`, `adapt`, `harden`) respaldado por `PRODUCT.md` y `DESIGN.md`. | 🔴 **No** (no existen aún `PRODUCT.md` ni `DESIGN.md` en el repo). | ⭐⭐⭐⭐⭐ **Altísimo** |
| **`modern-web-guidance`** | CLI con `npx` para estándares web modernos (Baseline, `popover`, `dialog`, `@starting-style`, CWV, accesibilidad, `legacy-scan`). | 🔴 **No** (se corrió por primera vez en esta auditoría). | ⭐⭐⭐⭐ **Alto** |
| **`ui-ux-pro-max`** | Base de datos local en Python (80 estilos, 194 paletas, 141 reglas UX, 20 presets GSAP, 23 stacks incluyendo `react`, `shadcn`, `html-tailwind`) + `MASTER.md`. | 🔴 **No** (no existe `design-system/*/MASTER.md` ni se usaron sus presets GSAP/accesibilidad). | ⭐⭐⭐⭐ **Alto** |
| **`frontend-design`** | Guía de criterio visual distintivo, tipografía, copywriting limpio y evitar exceso de decoración ("quitar un accesorio antes de salir"). | 🔴 **No** (el portafolio actual aún tiene ruido visual de 12+ animaciones infinitas y placeholders). | ⭐⭐⭐ **Medio** (solapa con `impeccable`) |

---

## 3. Problemas y Solapamientos Detectados

> [!warning] Riesgo de Conflicto entre Skills de Diseño
> Tienes **3 skills de dirección estética simultáneas** (`impeccable`, `ui-ux-pro-max` y `frontend-design`):
> - `impeccable` espera como fuente de verdad `PRODUCT.md` + `DESIGN.md`.
> - `ui-ux-pro-max` espera como fuente de verdad `design-system/<slug>/MASTER.md`.
> - `frontend-design` propone un flujo propio de plan en 2 pasadas.
>
> Si un agente intenta obedecer las 3 a la vez en un mismo cambio, puede generar **inconsistencia de tokens**, **consumo extra de contexto** o **rediseños no deseados** que rompan tu identidad Discord.

> [!info] Pérdida de contexto específico del proyecto
> Al borrar `.agent/skills/ui/discord-theme.md` y `.agent/skills/animations/gsap-lenis.md`, se perdió la documentación corta específica de cómo funciona *tu* tema Discord y *tu* integración GSAP + Lenis. Parte de eso ahora queda documentado en esta bóveda de Obsidian (`Portafolio_obs/`) y conviene consolidarlo también en `DESIGN.md` / `AGENTS.md`.

---

## 4. Estrategia Recomendada de Uso de Skills

Para sacarle el 100% de provecho sin conflictos, asigna un **rol claro** a cada skill (y documéntalo en un archivo `AGENTS.md` en la raíz del proyecto):

1. **Fuente de verdad del proyecto (`impeccable`)**:
   - Corre primero `impeccable init` y `impeccable document` para fijar tu identidad visual Discord en `PRODUCT.md` y `DESIGN.md` (*"The brief wins"*: así ningún agente te cambia el look Discord).
   - Usa sus comandos puntuales: `audit`, `optimize`, `adapt`, `polish`, `harden`.
2. **Micro-interacciones y animaciones (`emil-design-eng`)**:
   - Úsala como checklist obligatorio al tocar cualquier botón, modal, popover, transición, ecualizador o hover.
3. **Estándares de plataforma web (`modern-web-guidance`)**:
   - Consúltala antes de refactorizar formularios, modales, optimización de imágenes (CWV), `@starting-style` o accesibilidad.
4. **Consultas puntuales de GSAP / React / Paletas (`ui-ux-pro-max`)**:
   - Úsala en modo consulta puntual (`--domain gsap`, `--domain ux`, `--stack react` o `--stack shadcn`) en lugar de generar un `MASTER.md` paralelo que compita con `DESIGN.md`.
5. **`frontend-design`**:
   - Úsala solo como criterio de moderación visual (evitar excesos, pulir copy y tipografía) o considera removerla del proyecto para reducir ruido de contexto si ya adoptas `impeccable` como principal.
