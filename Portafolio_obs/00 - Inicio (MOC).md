---
title: Inicio - Documentación Discord DevFolio
tags:
  - moc
  - portafolio
  - documentacion
  - arquitectura
updated: 2026-12-19
status: auditado
---

# 🚀 Discord DevFolio — Base de Conocimiento

> [!info] Resumen del Proyecto
> **Discord DevFolio** es un portafolio web personal de **Juan Diego Sierra Moreno** construido como una **SPA (Single Page Application)** en React + TypeScript + Vite, con una interfaz inspirada en el cliente de escritorio de **Discord** (sidebar de servidores, tarjeta de perfil sticky, actividad de Spotify, canales tipo chat para hobbies y contacto, reacciones interactivas y selector de 9 paletas de colores en tiempo real).

## 🗺️ Mapa de Contenido (MOC)

1. [[01 - Stack Tecnológico y Dependencias]] — Inventario completo de tecnologías Frontend, estado de Backend/Servicios, Tooling, Build y matriz de dependencias usadas vs. no usadas.
2. [[02 - Arquitectura y Estructura de Archivos]] — Árbol de carpetas, flujo de componentes, hooks personalizados, assets y código muerto detectado.
3. [[03 - Sistema de Diseño, Colores y Animaciones]] — Análisis de las 9 paletas, conflicto de tokens HSL/Hex, contraste WCAG, sistema de animaciones (GSAP + Lenis + CSS) y comportamiento Responsive.
4. [[04 - Auditoría Técnica (Bugs, Rendimiento y Seguridad)]] — Listado exhaustivo de bugs verificados línea por línea, cuellos de botella de rendimiento (`pato.webp` de 4.03 MB, bundle de 623 KB), accesibilidad y estado del entorno.
5. [[05 - Auditoría de Skills de IA]] — Evaluación de las 5 skills instaladas en `.agents/skills/`, solapamientos y guía recomendada de uso.
6. [[06 - Roadmap y Plan de Mejoras]] — Checklist accionable por prioridades antes de cargar tu contenido real (proyectos, experiencia, educación, workflow y hobbies).

---

## 🏗️ Vista General de la Arquitectura

```mermaid
flowchart TD
    HTML["index.html<br/>(Google Fonts Inter + #root)"] --> MAIN["src/main.tsx"]
    MAIN --> APP["src/App.tsx<br/>QueryClientProvider + TooltipProvider + Toasters + BrowserRouter"]
    APP --> IDX["src/pages/Index.tsx"]
    APP --> NF["src/pages/NotFound.tsx"]

    IDX --> HOOKS["Hooks Globales<br/>useLenis · useGSAPAnimations · useFollowSticky"]
    IDX --> SB["ServerSidebar<br/>(Desktop Sticky / Mobile Drawer)"]
    IDX --> PC["ProfileCard<br/>(Banner · Avatar Halo · Status · Spotify · Tech · Socials)"]
    IDX --> CONTENT["Columna Principal (activeTab)"]
    IDX --> FOOTER["PortfolioFooter"]
    IDX --> PICKER["ColorPalettePicker<br/>(9 Paletas en localStorage)"]

    CONTENT -->|tab: board| BOARD["StatsWidget → ProjectsWidget (+ProjectModal)<br/>→ ExperienceWidget → EducationWidget → ContactWidget"]
    CONTENT -->|tab: activity| ACT["ActivityWidget<br/>(Mi Workflow + BrandIcons)"]
    CONTENT -->|tab: hobbies| HOB["HobbiesWidget<br/>(Canal #mis-hobbies interactivo)"]
```

---

## 📊 Semáforo de Estado Actual (Post-Refactor — Fases 1 a 3 Completadas)

| Dimensión | Estado | Resumen rápido |
| :--- | :---: | :--- |
| **Arquitectura Frontend** | 🟢 Optimizada | Datos separados en `src/data/`, tabs secundarias con `React.lazy()`, purgados 43 archivos UI y 29 dependencias sin uso. |
| **Backend / Servicios** | 🟠 Pendiente (Fase 4) | 100% cliente estático. Listo para activar EmailJS vía `.env` y colocar `public/cv-juan-diego.pdf`. |
| **Bugs Funcionales / CSS** | 🟢 Resueltos | Restaurado `antigravity-color.svg`, corregidos todos los CSS HSL/gradientes, hover de sidebar, reacciones, `ContactWidget` y `HobbiesWidget`. |
| **Rendimiento / Assets** | 🟢 Optimizado | `pato.webp` reducido **-93.5%** (`4.03 MB → 260.8 KB`), `index.js` **-50.4%**, `index.css` **-47.4%**, animaciones GPU-only (`scaleY`). |
| **Paleta y Contraste** | 🟢 Unificado | 9 paletas en `src/data/palettes.ts` con contraste WCAG AA (`--primary-foreground`), anti-FOUC en `index.html` y tipografía Figtree + JetBrains Mono. |
| **Responsive & Touch** | 🟢 Verificado | Sticky mobile topbar sin solapamiento, inputs apilados en móvil, `0` overflow horizontal verificado en `390×844`. |
| **Animaciones y Motion** | 🟢 Pulido | `prefers-reduced-motion` completo (CSS + GSAP + Lenis), `@media (hover: hover)`, 0 hallazgos en `impeccable detect`. |
| **Entorno / DevEx** | 🟢 Sano | `npm` único, TypeScript `strict: true`, `eslint`, `vitest` (5/5 tests) y `vite build` pasando en verde. |
| **Skills de IA** | 🟢 Coordinado | Creados `PRODUCT.md`, `DESIGN.md` y `AGENTS.md` definiendo el rol exacto de las 5 skills. |

---

## 🎯 Próximo Enfoque Recomendado

> [!tip] Orden sugerido de trabajo
> Antes de llenar tus proyectos, experiencia, educación, workflow y hobbies reales, conviene ejecutar la **Fase 1 y Fase 2** de [[06 - Roadmap y Plan de Mejoras]]: reparar el entorno (`node_modules`), optimizar `pato.webp`, corregir los bugs de CSS/404 y unificar los tokens de color. Así tu contenido real entrará sobre una base rápida, limpia y sin errores visuales.
