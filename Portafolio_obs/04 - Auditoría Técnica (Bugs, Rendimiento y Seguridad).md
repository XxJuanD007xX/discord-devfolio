---
title: Auditoría Técnica - Bugs, Rendimiento y Seguridad
tags:
  - auditoria
  - bugs
  - rendimiento
  - performance
  - accesibilidad
updated: 2026-12-19
---

# 🔍 Auditoría Técnica: Bugs, Rendimiento, Accesibilidad y Entorno

Volver a [[00 - Inicio (MOC)]] · Anterior: [[03 - Sistema de Diseño, Colores y Animaciones]] · Siguiente: [[05 - Auditoría de Skills de IA]]

---

## 1. Bugs Verificados en el Código

### 🔴 Severidad Crítica / Alta

| # | Archivo y Línea | Bug Detectado | Impacto |
| :-: | :--- | :--- | :--- |
| **B1** | `BrandIcons.tsx:12-17` | `BrandIcons.Antigravity` renderiza `<img src="/antigravity-color.svg" />`, pero `public/antigravity-color.svg` fue eliminado (`D` en `git status`). | Imagen rota (HTTP 404) en la tarjeta de Antigravity en "Mi Workflow". |
| **B2** | `ContactWidget.tsx:110, 162, 169, 173, 192` | Usa `bg-[var(--primary)]`, `focus:ring-[var(--primary)]`, `text-[var(--primary)]`, `hover:bg-[var(--primary)]`. Pero `--primary` almacena canales HSL crudos (`330 85% 60%`), no un color CSS válido. | El navegador ignora las reglas: el avatar `JD`, el anillo de foco y el botón de enviar quedan sin color/transparentes. Debe ser `hsl(var(--primary))`. |
| **B3** | `StatsWidget.tsx:140-141` | Concatena sufijos hex (`88`, `40`) a un string `hsl(...)`: `` `${stat.bgGlow}88` `` → `hsl(var(--accent-cyan))88`. | Sintaxis CSS inválida; las barras de progreso de las 3 stat cards pierden gradiente y glow. |
| **B4** | `ProjectModal.tsx:46` | `linear-gradient(to top, var(--bg-tertiary, #232428), var(--bg-tertiary, #232428)66, transparent)` concatena `66` a `var(...)`. | Gradiente del banner del modal completamente descartado por el navegador. Usar `color-mix(in srgb, var(--bg-tertiary) 40%, transparent)`. |
| **B5** | `ServerSidebar.tsx:76` | Clase Tailwind dinámica `` group-hover:${server.bgColor} ``. | Tailwind JIT no escanea strings concatenados; el color de fondo en hover de los íconos del sidebar nunca se compila. |
| **B6** | `node_modules` / `package-lock.json` + `bun.lockb` | `npm run lint` falla (`Cannot find module 'acorn/dist/acorn.js'`) y `npm run test` falla (`Cannot find module './abort.js'` en `asynckit`). | Imposible ejecutar linter o tests hasta reinstalar limpiamente con un único gestor de paquetes. |
| **B7** | `ProfileCard.tsx:215-222` & `ServerSidebar.tsx:222, 272` | Botones **"Descargar CV"** (3 ubicaciones) y botón **Home** no tienen `href` ni lógica de descarga/navegación. | Acciones principales de un portafolio completamente muertas al hacer clic. |

### 🟡 Severidad Media

| # | Archivo y Línea | Bug Detectado | Impacto |
| :-: | :--- | :--- | :--- |
| **B8** | `ContactWidget.tsx:81-82, 115, 122` | `ChatMessage` no guarda `senderName`; renderiza el estado `name` del input. Al enviar, `setName('')` borra el input. | El mensaje recién enviado cambia instantáneamente su avatar a `"TÚ"` y su autor a `"Visitante"`. |
| **B9** | `HobbiesWidget.tsx:125-153` | Al enviar un mensaje nuevo, cambia `messagesList.length` → el `useEffect` ejecuta `gsap.set(messages, { autoAlpha: 0 })` sobre **todos** los mensajes (incluso los ya visibles) y reprograma `setTimeout` sin cleanup. | Parpadeo molesto de todo el historial al enviar un mensaje + memory leak de timers. |
| **B10** | `HobbiesWidget.tsx:286-297` | Hacer clic en una reacción de `#mis-hobbies` solo anima el botón (con CSS + GSAP simultáneos) y **no cambia el contador** ni guarda estado `reacted`. | Interacción engañosa frente a `ProjectsWidget`, donde sí funciona el toggle. |
| **B11** | `ProfileCard.tsx:45-58` | El `useEffect` cambia `status` aleatoriamente cada 4–8s sin detenerse cuando el usuario elige un estado en el dropdown. | La selección manual del usuario se sobrescribe sola segundos después. |
| **B12** | `Index.tsx:26-42` | `useEffect` busca `.h-2.bg-secondary .h-full` con GSAP para animar barras de progreso, pero ese selector no existe en ningún componente actual. | Código muerto ejecutándose en cada montaje. |
| **B13** | `StatsWidget.tsx:51-74` | `useCountUp` inicia bucles `requestAnimationFrame` sin guardar/cancelar el `rafId` en el cleanup. | Posible actualización sobre componente desmontado si cambias de tab rápidamente. |
| **B14** | `AvatarSpeech.tsx:32-42` | `setTimeout` interno de 4000ms sin cleanup + selector global `.speech-bubble` en vez de `useRef`. | Memory leak al desmontar y animaciones GSAP sin `gsap.context()`. |
| **B15** | `App.tsx:14-15` + `sonner.tsx:7` | Se montan 2 sistemas de toast (`<Toaster />` + `<Sonner />`) y `sonner.tsx` llama `useTheme()` de `next-themes` sin `<ThemeProvider>`. | Overhead innecesario y posible desincronización de tema en los toasts. |
| **B16** | `UserArea.tsx:2` | Importa `@/assets/avatar.png`, archivo que no existe en el repo. | Componente muerto y roto si se intenta importar. |

### 🟢 Severidad Baja / Consistencia

- **Inconsistencia de nivel**: `ProfileCard.tsx:204` muestra `LVL 99` mientras `StatsWidget.tsx:211` muestra `Nivel 42`.
- **Enlaces y textos placeholder**: `ProfileCard.tsx:34-37` (`@tuusuario`, `hola@tudominio.com`), `ProjectsWidget.tsx` (`https://proyecto.com`), `PortfolioFooter.tsx:37` (`https://github.com`), `README.md` (plantilla de Lovable con `REPLACE_WITH_PROJECT_ID`).
- **Botones decorativos sin acción**: `+` y `Smile` en `ContactWidget.tsx:174, 186`; botón "Show all reactions" en `ProjectsWidget.tsx:149`; barra hover de acciones en `HobbiesWidget.tsx:306, 314`.
- **Import sin usar**: `Paperclip` en `ContactWidget.tsx:1`.
- **Archivos huérfanos en repo**: `src/App.css`, `src/components/NavLink.tsx`, `src/components/portfolio/ActivityTabs.tsx`, `src/components/portfolio/UserArea.tsx`, `tmp/get_icons.js`.

---

## 2. Auditoría de Rendimiento y Pesos (`dist/`)

### Medición real del último Build de Producción

| Archivo en `dist/` | Tamaño (KB) | Diagnóstico |
| :--- | :---: | :--- |
| **`pato-*.webp`** | **4,026.16 KB (4.03 MB)** | 🔴 **CRÍTICO**: Representa ~85% del peso total del sitio para un avatar de 96×96px (y se renderiza ~8 veces en `#mis-hobbies`). |
| `index-*.js` | 389.21 KB | 🟠 Muy grande: incluye `BrandIcons.tsx` (58 KB), `ActivityWidget`, `HobbiesWidget`, `@tanstack/react-query`, Lenis y ambos toasters en el chunk inicial. |
| `city-*.webp` | 350.56 KB | 🟡 Alto para fondo decorativo con opacidad 60% (y además carga en móvil). |
| `banner-*.webp` | 160.48 KB | 🟡 Optimizable a `< 60 KB` con compresión WebP/AVIF. |
| `vendor-react-*.js` | 145.66 KB | 🟢 Aceptable (React + ReactDOM + React Router). |
| `index-*.css` | 92.62 KB | 🟡 Inflado por 979 líneas en `index.css` + keyframes duplicados + clases de 48 componentes UI no purgados por estar presentes en `src/`. |
| `vendor-gsap-*.js` | 68.25 KB | 🟢 Separado correctamente en `manualChunks`. |
| `vendor-icons-*.js` | 20.54 KB | 🟢 Correcto. |
| **Total JS** | **623.66 KB** | Reducible fácilmente a `< 350 KB` inicial con `React.lazy()` + limpieza. |
| **Total Imágenes locales** | **4,537.20 KB (4.54 MB)** | Reducible a `< 350 KB` optimizando `pato.webp`, `city.webp` y `banner.webp`. |

### Otros Cuellos de Botella de Runtime
1. **Doble petición de Google Fonts (`Inter`)**: Se carga en `index.html:14` y se vuelve a importar vía `@import url(...)` en `src/index.css:1` (bloquea el parser CSS).
2. **Listeners duplicados en `useSound.ts`**: Cada instancia del hook registra 3 listeners globales (`click`, `touchstart`, `keydown`) en `window` → 15+ listeners activos simultáneamente.
3. **Re-renders completos de `ProfileCard` cada 4–8s**: El `setStatus` aleatorio vive en el componente raíz `ProfileCard`, forzando reconciliación de todo el perfil y `SpotifyActivity`.
4. **Layout Thrashing en `SpotifyActivity`**: 11 barras animando `height` continuamente (`animate-eq-bar`).
5. **GPU Churn en `ProfileCard`**: 3 capas con `filter: blur(...)` rotando a 60fps sobre el avatar.
6. **Imágenes sin `width`, `height`, `decoding="async"` ni `loading="lazy"`**: En `ProjectsWidget.tsx` (Unsplash) y `ProfileCard.tsx`, afectando CLS y LCP.

---

## 3. Accesibilidad (a11y), SEO y Calidad de Código

### Accesibilidad
- ❌ **Sin `prefers-reduced-motion`** en CSS, GSAP ni Lenis.
- ❌ **Contraste fallido** en paletas `Cyber Neón`, `Océano`, `Menta` y `Ráfaga Solar` (`--primary-foreground` siempre blanco).
- ❌ **Cursor SVG forzado con `!important`** (`index.css:108, 114`): sobrescribe `cursor-not-allowed`, `cursor-text` y `cursor-help`.
- ❌ **Controles sin `aria-label` / semántica**:
  - `ServerSidebar.tsx:67`: los íconos de desktop son `<div>` clickeables en vez de `<button>` (inaccesibles por teclado `Tab`/`Enter`!).
  - `ColorPalettePicker.tsx:320`: falta `aria-expanded`, `aria-label` y cierre con tecla `Escape`.
  - `ContactWidget.tsx`: los inputs solo tienen `placeholder` sin `<label>` (ni `sr-only`).
  - `ProfileCard.tsx:155`: tiene `outline-none focus:outline-none` sin reemplazo `focus-visible:ring-2`.

### SEO & Seguridad
- **Meta tags Open Graph / Twitter**: `index.html` tiene `og:title` y `og:description`, pero falta `og:image`, `og:url`, `canonical` y `twitter:image`.
- **Seguridad en enlaces externos**: `ProjectModal.tsx:180, 195` usa `rel="noreferrer"` (correcto), el resto usa `rel="noopener noreferrer"`.
- **Calidad TypeScript / ESLint**: `tsconfig.app.json` tiene `strict: false`, `noImplicitAny: false`, `noUnusedLocals: false` y `eslint.config.js` tiene `@typescript-eslint/no-unused-vars: "off"`, lo que permitió acumular código muerto e imports rotos sin alertas.
- **Resultado de `modern-web-guidance legacy-scan src`**: `0` hallazgos de patrones legacy de APIs web en los 80 archivos escaneados (cubre ~20% del catálogo con reglas deterministas).
