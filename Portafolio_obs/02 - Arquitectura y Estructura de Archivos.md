---
title: Arquitectura y Estructura de Archivos
tags:
  - arquitectura
  - componentes
  - hooks
  - estructura
updated: 2026-12-19
---

# 🏛️ Arquitectura y Estructura de Archivos

Volver a [[00 - Inicio (MOC)]] · Anterior: [[01 - Stack Tecnológico y Dependencias]] · Siguiente: [[03 - Sistema de Diseño, Colores y Animaciones]]

---

## 1. Árbol del Proyecto

```text
discord-devfolio-main/
├── .agents/skills/               # 5 skills de IA instaladas (ver [[05 - Auditoría de Skills de IA]])
├── Portafolio_obs/               # Esta bóveda de Obsidian
├── public/                       # Assets estáticos (favicon.ico, placeholder.svg, robots.txt)
│                                 # ⚠️ FALTA: antigravity-color.svg (eliminado en git status)
├── src/
│   ├── assets/                   # Imágenes procesadas por Vite
│   │   ├── banner.webp           # 160.48 KB — Banner del perfil
│   │   ├── city.webp             # 350.56 KB — Fondo decorativo cyberpunk del ProfileCard
│   │   └── pato.webp             # 4,026.16 KB (4.03 MB!) — Avatar WebP animado
│   ├── components/
│   │   ├── portfolio/            # 17 componentes de dominio (15 activos, 2 sin uso)
│   │   ├── ui/                   # 48 componentes shadcn/ui (solo ~6 en uso real)
│   │   └── NavLink.tsx           # ❌ Sin uso
│   ├── hooks/                    # 6 hooks personalizados
│   ├── lib/utils.ts              # Helper cn() (clsx + tailwind-merge)
│   ├── pages/
│   │   ├── Index.tsx             # Página principal (layout 3 zonas + tabs)
│   │   └── NotFound.tsx          # Página 404
│   ├── test/                     # Configuración Vitest + test dummy
│   ├── App.tsx                   # Providers + Router
│   ├── App.css                   # ❌ Boilerplate Vite sin importar
│   ├── index.css                 # 979 líneas: variables CSS, utilidades, scrollbars, keyframes
│   └── main.tsx                  # Entry point ReactDOM
├── tmp/get_icons.js              # ❌ Script temporal de descarga de SVGs (debe borrarse)
├── dist/                         # Último build de producción
├── package.json                  # Dependencias y scripts
├── skills-lock.json              # Lockfile de skills v2
├── tailwind.config.ts            # Tema Tailwind + animaciones (varias duplicadas con index.css)
├── tsconfig*.json                # Configuración TypeScript (strict: false)
├── vite.config.ts                # Config Vite + manualChunks
└── vitest.config.ts              # Config Vitest (jsdom)
```

---

## 2. Inventario de Componentes de Dominio (`src/components/portfolio/`)

| Componente | Líneas / Tamaño | Estado | Responsabilidad y Notas Técnicas |
| :--- | :---: | :---: | :--- |
| `ProfileCard.tsx` | 331 líneas (16.7 KB) | ✅ Activo | Tarjeta izquierda fija (`340px` en desktop). Banner, avatar con 4 capas de halo, dropdown de estado (con cambio aleatorio cada 4–8s), `AvatarSpeech`, botones de acción, bio, `SpotifyActivity`, chips de tecnologías y enlaces sociales. |
| `ServerSidebar.tsx` | 291 líneas (16.2 KB) | ✅ Activo | Barra lateral estilo servidores de Discord (`72px` sticky en desktop, drawer `280px` + botón hamburguesa fijo en móvil). Controla `activeTab` y scroll a anclas (`#proyectos`, `#experiencia`, `#educacion`, `#contacto`). |
| `SpotifyActivity.tsx` | 315 líneas (14.8 KB) | ✅ Activo | Simulador de reproducción Spotify con 3 pistas, barra de progreso cada 1s, controles prev/play/next, ecualizador animado y cola "Up Next". |
| `AvatarSpeech.tsx` | 72 líneas (2.2 KB) | ✅ Activo | Burbuja de diálogo animada con GSAP que rota 9 frases aleatorias cada 12s. |
| `StatsWidget.tsx` | 220 líneas (8.2 KB) | ✅ Activo | Tarjetas de métricas animadas con `useCountUp` (Proyectos, Commits, Clientes) y barra de experiencia global (`Nivel 42` vs `LVL 99` en ProfileCard). |
| `ProjectsWidget.tsx` | 265 líneas (11.4 KB) | ✅ Activo | Grid vertical de 3 proyectos placeholder con imágenes de Unsplash, subcomponente `ProjectReactions` (reacciones tipo Discord con conteos aleatorios) y apertura de `ProjectModal`. |
| `ProjectModal.tsx` | 221 líneas (11.2 KB) | ✅ Activo | Modal Radix Dialog estilo perfil de Discord con banner, miniatura, duración/equipo, descripción larga, grid de características, stack como roles y CTAs. |
| `ExperienceWidget.tsx` | 55 líneas (2.0 KB) | ✅ Activo | Timeline vertical de experiencia laboral (actualmente 3 roles placeholder). |
| `EducationWidget.tsx` | 56 líneas (1.7 KB) | ✅ Activo | Lista de formación académica y certificaciones (actualmente 3 ítems placeholder). |
| `ContactWidget.tsx` | 202 líneas (9.5 KB) | ✅ Activo | Simulador de canal `#contacto` con historial de mensajes y formulario (Nombre, Email, Mensaje). EmailJS está comentado; actualmente simula respuesta del bot. |
| `ActivityWidget.tsx` | 412 líneas (19.9 KB) | ✅ Activo | Pestaña "Mi Workflow": 7 categorías (Fundamentos, Entorno, IA, Frontend, Backend & DevOps, Productividad & Diseño, Testing) con 43 herramientas, ratings de estrellas y tooltips. |
| `BrandIcons.tsx` | 347 líneas (**58 KB**) | ✅ Activo | Diccionario de SVGs inline (Simple Icons + LobeHub) + un `<img>` hacia `/antigravity-color.svg` (actualmente roto 404). |
| `HobbiesWidget.tsx` | 365 líneas (15.1 KB) | ✅ Activo | Pestaña "Mis Hobbies": canal `#mis-hobbies` con 6 mensajes iniciales, indicador "escribiendo...", reacciones y formulario para añadir mensajes en sesión. |
| `ColorPalettePicker.tsx` | 383 líneas (13.0 KB) | ✅ Activo | Botón flotante inferior derecho con selector de 9 paletas. Inyecta variables CSS en `:root` y persiste en `localStorage`. |
| `PortfolioFooter.tsx` | 49 líneas (2.6 KB) | ✅ Activo | Cierre visual que abarca ambas columnas (Profile + Content) con copyright y link a GitHub. |
| `ActivityTabs.tsx` | 148 líneas (6.4 KB) | ❌ Muerto | Antiguo selector horizontal de pestañas reemplazado por `ServerSidebar`. |
| `UserArea.tsx` | 50 líneas (3.3 KB) | ❌ Muerto y roto | Panel inferior estilo Discord (Mute/Deafen/Settings). Importa `@/assets/avatar.png` que **no existe**. |

---

## 3. Hooks Personalizados (`src/hooks/`)

```mermaid
flowchart LR
    IDX["Index.tsx"] --> L["useLenis()"]
    IDX --> G["useGSAPAnimations([activeTab])"]
    IDX --> FS["useFollowSticky({ margin: 32 })"]
    L -->|gsap.ticker + scroll event| ST["GSAP ScrollTrigger"]
    SB["ServerSidebar"] -->|lenisScrollTo()| L
    SB --> S["useSound()"]
    SP["SpotifyActivity"] --> S
    PR["ProjectReactions (x3)"] --> S
```

| Hook | Archivo | Qué hace | Observaciones |
| :--- | :--- | :--- | :--- |
| `useLenis` | `src/hooks/useLenis.ts` | Crea singleton de Lenis (`duration: 1.2`), lo vincula al `gsap.ticker` con `lagSmoothing(0)` y exporta `lenisScrollTo()`. | No desactiva smooth scroll cuando el usuario tiene `prefers-reduced-motion: reduce`. |
| `useGSAPAnimations` | `src/hooks/useGSAPAnimations.ts` | Ejecuta animaciones iniciales una sola vez (`.profile-card`, `.widget-animate`, `.role-tag-animate`, `.social-animate`) y recrea `ScrollTrigger.batch` al cambiar `activeTab`. | Mata todos los `ScrollTrigger` globales en cada cambio de tab; no usa `gsap.context()` ni respeta `prefers-reduced-motion`. |
| `useFollowSticky` | `src/hooks/useFollowSticky.ts` | Calcula dinámicamente `top` negativo cuando `ProfileCard` es más alto que el viewport (`>= 1024px`), reaccionando a `ResizeObserver` y `window.resize`. | Bien planteado arquitectónicamente; limpia inline styles al bajar a móvil. |
| `useSound` | `src/hooks/useSound.ts` | Singleton de `AudioContext` para síntesis procedural (`playClick`, `playHover`). | ⚠️ Registra 3 `window.addEventListener` cada vez que se invoca el hook (15+ listeners duplicados en toda la app). |
| `use-toast` | `src/hooks/use-toast.ts` | Estado interno del `<Toaster />` de Radix UI. | ❌ Sin llamadas activas (la app usa `sonner`). |
| `use-mobile` | `src/hooks/use-mobile.tsx` | Media query helper `< 768px`. | ❌ Solo usado por `ui/sidebar.tsx` (que no se usa). |

---

## 4. Flujo de Navegación y Estado

- **Estado principal**: Vive únicamente en `Index.tsx` como `const [activeTab, setActiveTab] = useState('board')`.
  - `'board'`: Renderiza `StatsWidget`, `ProjectsWidget`, `ExperienceWidget`, `EducationWidget` y `ContactWidget`.
  - `'activity'`: Renderiza `ActivityWidget` (Mi Workflow).
  - `'hobbies'`: Renderiza `HobbiesWidget` (`#mis-hobbies`).
- **Limitación actual**: El tab activo **no se sincroniza con la URL** (query param o hash como `/#workflow` o `/#hobbies`), por lo que no soporta deep-linking ni botón Atrás/Adelante del navegador.
- **Carga síncrona**: Los 3 tabs se importan estáticamente en `Index.tsx`. Al cargar `/` por primera vez, el navegador descarga también todo `ActivityWidget` + los **58 KB** de `BrandIcons.tsx` + `HobbiesWidget`.
