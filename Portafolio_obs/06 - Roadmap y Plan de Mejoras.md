---
title: Roadmap y Plan de Mejoras
tags:
  - roadmap
  - tareas
  - mejoras
  - plan
updated: 2026-12-19
status: fase-1-a-3-completadas
---

# 🗺️ Roadmap y Plan de Mejoras

Volver a [[00 - Inicio (MOC)]] · Anterior: [[05 - Auditoría de Skills de IA]]

> [!success] Progreso Actual — Fases 1, 2, 3 y Setup de Skills Completadas
> Se completaron todas las mejoras técnicas, correcciones de bugs, optimización de assets, refactor arquitectónico, sistema de diseño unificado y verificación en vivo (desktop + móvil). Solo queda pendiente la carga de tu **contenido real** (proyectos, experiencia, educación, workflow, hobbies, CV PDF y credenciales EmailJS) en la Fase 4.

### 📈 Métricas Verificadas (Antes vs. Después)

| Métrica | Antes | Después | Mejora |
| :--- | :---: | :---: | :---: |
| **`pato.webp` (avatar animado)** | 4,026.2 KB | **260.8 KB** | **-93.5%** |
| **Avatar en `#mis-hobbies`** | `4,026.2 KB` × 8 | **`260.8 KB`** (`pato.webp` animado en caché) | **-93.5%** |
| **`city.webp` (desktop only)** | 350.6 KB | **286.3 KB** (`hidden lg:block`) | **-18.3%** (0 KB en móvil) |
| **CSS de producción (`index.css`)** | 92.62 KB | **48.74 KB** (`9.41 KB` gzip) | **-47.4%** |
| **Chunk principal (`index.js`)** | 389.21 KB | **193.01 KB** (`57.78 KB` gzip) | **-50.4%** |
| **Tabs secundarias (lazy)** | Síncronas en bundle inicial | `ActivityWidget` (`59.5 KB`) + `HobbiesWidget` (`12.8 KB`) lazy | **Code-split** |
| **Dependencias producción** | 45 paquetes | **16 paquetes** activos | **-64.4%** |
| **Componentes `src/components/ui/`** | 48 archivos | **5 archivos** activos | **-89.6%** |
| **Quality Gates** | Lint y tests rotos | `tsc --noEmit` (strict) · `eslint` · `vitest` (5/5) · `vite build` · `impeccable detect` (`[]`) | **100% verde** |
| **Verificación en Navegador** | 404 + CSS inválido | `0` errores consola · `0` 404s · Contraste AA en Cyber Neón · `0` overflow móvil | **Verificado** |

---

## 🔴 Fase 1 — Entorno y Bugs Críticos (Completada)

- [x] **Reparar `node_modules` y unificar lockfile**: eliminado `bun.lockb`, reinstalación limpia con `npm` y scripts de Vite directos en `package.json`; `typecheck`, `lint`, `test` y `build` pasan en verde.
- [x] **Restaurar icono de Antigravity**: restaurado `public/antigravity-color.svg` (verificado HTTP 200 en navegador).
- [x] **Optimizar assets WebP**: `pato.webp` bajó de **4.03 MB → 260.8 KB (-93.5%)** (reutilizado animado en `ProfileCard` y `#mis-hobbies`), y `city.webp` bajó a **286.3 KB** (oculto en móvil).
- [x] **Corregir CSS inválido de variables HSL**:
  - `ContactWidget.tsx`: migrado a `bg-primary text-primary-foreground focus:ring-primary`.
  - `StatsWidget.tsx`: corregido gradiente con sintaxis `hsl(var(--accent-...) / 0.55)`.
  - `ProjectModal.tsx`: corregido gradiente del banner con `color-mix(in srgb, var(--bg-tertiary) 45%, transparent)`.
- [x] **Corregir hover dinámico en `ServerSidebar.tsx`**: reemplazado por clases estáticas `activeClass` y `hoverClass` compiladas por Tailwind JIT.
- [x] **Corregir estado en `ContactWidget.tsx`**: `senderName` ahora se guarda en cada `ChatMessage` para conservar nombre e iniciales tras limpiar el formulario.
- [x] **Corregir parpadeo en `HobbiesWidget.tsx`**: eliminados `gsap.set(..., { autoAlpha: 0 })` globales y timers sin cleanup; las reacciones ahora incrementan/decrementan estado interactivamente.
- [x] **Eliminar `@import` duplicado de Google Fonts** en `src/index.css` y migrada la tipografía a **Figtree + JetBrains Mono** en `index.html`.

---

## 🟠 Fase 2 — Limpieza, Arquitectura y Rendimiento (Completada)

- [x] **Lazy loading de pestañas pesadas**: `ActivityWidget` (con `BrandIcons.tsx` de 58 KB) y `HobbiesWidget` ahora cargan bajo demanda con `React.lazy()` + `<Suspense fallback={<TabLoadingSkeleton />}>`.
- [x] **Eliminar código muerto y roto**: eliminados `UserArea.tsx`, `ActivityTabs.tsx`, `NavLink.tsx`, `App.css`, `use-toast.ts`, `use-mobile.tsx`, `tmp/get_icons.js` y el `useEffect` muerto de `Index.tsx`.
- [x] **Purgar componentes UI y dependencias sin usar**:
  - Reducido `src/components/ui/` de 48 a 5 archivos (`button`, `dialog`, `dropdown-menu`, `tooltip`, `sonner`).
  - Reducido `package.json` de 45 a 16 dependencias; removidos `QueryClientProvider`, `<Toaster />` duplicado, `next-themes` y `lovable-tagger`.
  - Actualizado `@studio-freight/lenis` al paquete oficial `lenis` (`^1.3.1`).
- [x] **Optimizar `useSound.ts` y `ProfileCard.tsx`**:
  - Un único unlock listener global a nivel de módulo en `useSound.ts`.
  - Extraído `ProfileStatusPicker` (`React.memo`) en `ProfileCard.tsx`; pausa la rotación automática cuando el usuario elige manualmente un estado.
- [x] **Corregir cleanup en `StatsWidget` (`useCountUp`) y `AvatarSpeech`**: cancelación segura de `requestAnimationFrame` y `setTimeout`; `gsap.context()` en `useGSAPAnimations.ts`.
- [x] **Endurecer TypeScript, ESLint y Testing**: activado `strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true` en `tsconfig.app.json`, `@typescript-eslint/no-unused-vars: "warn"` en ESLint y creados 5 tests reales en `src/test/portfolio.test.tsx`.

---

## 🟡 Fase 3 — Diseño, Colores, Animaciones y Responsive (Completada)

- [x] **Unificar el sistema de paletas (`src/data/palettes.ts`)**:
  - Actualiza simultáneamente variables hex (`--bg-*`, `--fg-*`) y canales HSL (`--background`, `--card`, `--secondary`, `--border`, `--primary-foreground`) + `<meta name="theme-color">`.
  - Garantizado contraste **WCAG AA (≥ 4.5:1)** en las 9 paletas (incluyendo texto oscuro sobre botones en `Cyber Neón`, `Océano`, `Menta`, `Esmeralda` y `Ráfaga Solar`).
  - Añadido micro-script anti-FOUC inline en `index.html`.
- [x] **Pulir animaciones y UI/UX (`emil-design-eng` + `impeccable` + `modern-web-guidance`)**:
  - Ecualizador `.animate-eq-bar` migrado de `height` a GPU `transform: scaleY(...)`.
  - Halo del avatar simplificado a 2 capas ligeras GPU-friendly.
  - Eliminado conflicto `animate-slide-up-fade` en `ProjectModal.tsx` y doble disparo CSS+GSAP en `HobbiesWidget`.
  - Reemplazado `animate-bounce` por onda suave `.animate-typing-dot` (0 hallazgos en `impeccable detect`).
  - Opt-in de animaciones continuas bajo `@media (prefers-reduced-motion: no-preference)` y hover lifts bajo `@media (hover: hover) and (pointer: fine)`; eliminado cursor SVG `!important`.
  - Añadidos filtros rápidos por categoría en `ActivityWidget` y botones interactivos de emoji/plantillas en `ContactWidget` y `ProjectsWidget`.
- [x] **Corregir Responsive y Accesibilidad**:
  - Ítems desktop de `ServerSidebar` convertidos a `<button>` accesibles por teclado con `aria-current`.
  - Reemplazado el botón hamburguesa flotante por una **barra superior fija (`fixed`) estilo canal Discord** que acompaña el scroll en móvil/tablet (`< lg`) sin solapar el banner.
  - Inputs de Nombre/Email en `ContactWidget.tsx` con `flex-col sm:flex-row` y `<label className="sr-only">`.
  - `city.webp` oculto en móvil (`hidden lg:block`), `overflow-x-clip` en raíz y acciones táctiles visibles en `HobbiesWidget`.

---

## 🟢 Fase 4 — Contenido Real, Skills y Funcionalidades

- [x] **Configurar Skills del proyecto**: creados `PRODUCT.md`, `DESIGN.md` y `AGENTS.md` en la raíz del repositorio coordinando las 5 skills sin conflictos.
- [x] **Separar datos en `src/data/`**: creados `src/data/portfolio.ts` y `src/data/palettes.ts`, unificado `LVL 42` y actualizado `README.md`.
- [x] **Conectar controles base y navegación por URL**:
  - Sincronizado `activeTab` con hash de URL (`#inicio`, `#workflow`, `#hobbies`) y soporte Atrás/Adelante.
  - Conectado botón **Home** de `ProfileCard` y los 3 botones de **Descargar CV** (`src/lib/cv.ts` con detección segura de PDF y aviso elegante).
- [ ] **Cargar tu contenido real en `src/data/portfolio.ts` y widgets**:
  - [ ] Reemplazar proyectos placeholder por tus proyectos reales, capturas WebP/AVIF locales y URLs reales de demo/GitHub.
  - [ ] Actualizar experiencia laboral, educación, certificaciones y enlaces sociales reales (`ProfileCard.tsx` / `portfolio.ts`).
  - [ ] Ajustar tu lista real en **Mi Workflow** (`ActivityWidget.tsx`) y tus mensajes en **`#mis-hobbies`** (`HobbiesWidget.tsx`).
- [ ] **Activar integraciones externas (opcional/cuando tengas credenciales)**:
  - [ ] Colocar tu archivo `cv-juan-diego.pdf` dentro de `public/` para activar descarga directa.
  - [ ] Configurar variables `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` y `VITE_EMAILJS_PUBLIC_KEY` en `.env` y descomentar el envío en `ContactWidget.tsx`.
  - [ ] *(Opcional)* Integrar **Lanyard API** para presencia real de Discord + Spotify en vivo.
