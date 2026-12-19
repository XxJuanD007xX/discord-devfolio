---
title: Sistema de Diseño, Colores, Responsive y Animaciones
tags:
  - diseño
  - colores
  - animaciones
  - responsive
  - ux
updated: 2026-12-19
---

# 🎨 Sistema de Diseño, Colores, Responsive y Animaciones

Volver a [[00 - Inicio (MOC)]] · Anterior: [[02 - Arquitectura y Estructura de Archivos]] · Siguiente: [[04 - Auditoría Técnica (Bugs, Rendimiento y Seguridad)]]

---

## 1. Paleta de Colores y Tokens (Diagnóstico)

El proyecto ofrece **9 paletas dinámicas** en `ColorPalettePicker.tsx` persistidas en `localStorage`:

| ID | Nombre | Primary (HSL) | Gradiente | Fondo Principal | Contraste botón `text-white` |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `magenta` | Magenta (Default) | `330 85% 60%` | `#ff0080 → #7928ca` | `#1e1f22` | 🟡 Borderline (~3.5:1) |
| `blurple` | Blurple | `235 86% 65%` | `#5865F2 → #3b43a4` | `#1a1b2e` | ✅ Bueno (~4.6:1) |
| `emerald` | Esmeralda | `160 70% 45%` | `#00c2a8 → #005c4f` | `#1a2420` | 🟡 Borderline (~3.4:1) |
| `ocean` | Océano | `195 90% 50%` | `#00dfd8 → #007cf0` | `#141e24` | 🔴 Falla (~2.4:1) |
| `cyberpunk` | Cyber Neón | `50 98% 52%` | `#facc15 → #ec4899` | `#201424` | 🔴 Crítico (~1.5:1) |
| `crimson` | Carmesí | `345 88% 58%` | `#f43f5e → #881337` | `#241416` | 🟡 Borderline (~3.8:1) |
| `midnight` | Medianoche | `260 90% 66%` | `#8b5cf6 → #4338ca` | `#151728` | 🟡 Borderline (~3.9:1) |
| `mint` | Menta | `155 75% 52%` | `#34d399 → #818cf8` | `#162422` | 🔴 Falla (~2.1:1) |
| `solar` | Ráfaga Solar | `24 95% 53%` | `#f97316 → #d97706` | `#241d14` | 🔴 Falla (~2.8:1) |

> [!warning] Problema #1: Sistema de color fragmentado en 3 capas incompatibles
> 1. **Tokens HSL de shadcn** (`--background`, `--card`, `--secondary`, `--muted`, `--border`) definidos en `index.css` pero **nunca actualizados** por `ColorPalettePicker`.
> 2. **Tokens Hex de `ColorPalettePicker`** (`--bg-main`, `--bg-secondary`, `--bg-tertiary`, `--fg-main`, `--fg-muted`, `--border-palette`) mezclados con variables huérfanas que nada consume (`--discord-bg-*`, `--app-bg-gradient`).
> 3. **Colores hardcodeados** que rompen el theming al cambiar de paleta:
>    - Glow radial de `Index.tsx:105` siempre es `hsl(330, 85%, 50%, 0.15)` (magenta fijo).
>    - Degradado del banner (`from-[#2b2d31]`) y anillo del status (`ring-[#2b2d31]`) en `ProfileCard.tsx:86, 155`.
>    - Botón "Descargar CV" (`bg-[#5865F2]`), badge `BOT` y toda la paleta interna de `HobbiesWidget.tsx` (`#2b2d31`, `#383a40`, `#2e3035`, `#5865F2`).
>    - Scrollbars globales en `index.css:304-372` fijas en `#1a1b1e` / `#2b2d31`.

> [!bug] Problema #2: Contraste ilegible en `--primary-foreground`
> `ColorPalettePicker` nunca actualiza `--primary-foreground`. En paletas luminosas como **Cyber Neón** (amarillo `#facc15`), **Menta** o **Océano**, el texto blanco sobre botones `bg-primary` cae hasta **1.5:1** (WCAG AA requiere mínimo **4.5:1**). Cada paleta debería definir su propio `primaryForeground` (oscuro en amarillo/menta/cyan, blanco en tonos oscuros).

> [!warning] Problema #3: FOUC (Flash of Unstyled/Wrong Palette)
> La paleta guardada en `localStorage` se aplica dentro de un `useEffect` en `ColorPalettePicker.tsx:302-316`, después del primer pintado del DOM. Si el usuario eligió *Océano* o *Esmeralda*, al recargar ve un destello de *Magenta* antes de cambiar. Solución: mover la lectura inicial a un pequeño `<script>` inline en `index.html` antes de cargar React.

---

## 2. Animaciones y Transiciones (Evaluación según `emil-design-eng`)

### Resumen del Stack de Motion
- **Scroll suave**: Lenis (`duration: 1.2`) acoplado a `gsap.ticker`.
- **Orquestación de entrada**: GSAP `fromTo` en `useGSAPAnimations.ts` + `ScrollTrigger.batch`.
- **Micro-interacciones y efectos continuos**: CSS Keyframes en `src/index.css` (979 líneas) + `tailwind.config.ts`.

### Tabla de Hallazgos (Formato Before / After / Why)

| Ubicación | Before (Actual) | After (Recomendado) | Why |
| :--- | :--- | :--- | :--- |
| `index.css:125, 145, 187` y múltiples widgets | `transition: all 0.3s` / `transition-all` | `transition: transform 180ms var(--ease-out), border-color 180ms ease, background-color 180ms ease` | `transition: all` observa propiedades costosas y genera glitches al cambiar tema. |
| `index.css:770-798` (`SpotifyActivity`) | `@keyframes eq-bar` anima `height: 20% → 100%` con `will-change: height` | Animar `transform: scaleY(0.2) → scaleY(1)` con `transform-origin: bottom` | Animar `height` en 11 barras causa **Layout Thrashing** a 60fps; `scaleY` corre en GPU. |
| `ProfileCard.tsx:99-137` | 4 capas simultáneas animadas en el avatar con `filter: blur(14px/6px/2px)` + `conic-gradient` rotando | Reducir a 1 anillo rotatorio nítido + 1 glow estático (o pausar en hover/reduced-motion) | 3 capas con `blur` rotando a 60fps consumen GPU y batería en móvil y Safari. |
| `HobbiesWidget.tsx:288-296` | Añade clase `.animate-pop-reaction` **Y** llama `gsap.to(el, { scale: 1.25 })` al mismo clic | Usar una sola transición CSS o un solo tween GSAP (interrumpible) | CSS keyframes y GSAP pelean por el mismo `transform: scale`. |
| `ProjectModal.tsx:22` + `dialog.tsx:40` | `DialogContent` usa `translate-x-[-50%] translate-y-[-50%]` + `animate-slide-up-fade` | Eliminar `animate-slide-up-fade` y confiar en las animaciones `data-[state=open/closed]` de Radix | `slide-up-fade` sobrescribe `transform` y descentra el modal durante 250ms. |
| `ColorPalettePicker.tsx:341` | Popover aparece con `animate-slide-up-fade` sin `transform-origin` | `transform-origin: bottom right` + transición `scale(0.95) + opacity` en `180ms` con `--ease-out` | Los popovers deben escalar desde su disparador, nunca desde `center`. |
| `index.css` & `tailwind.config.ts` | 6 keyframes duplicados (`pulse-glow`, `wobble`, `particle-float`, `slide-up-fade`, `message-appear`, `pop-reaction`) | Mantener una única fuente de verdad (preferiblemente en `tailwind.config.ts`) | Elimina colisiones (los dos `pulse-glow` son distintos) y reduce el CSS final (92.6 KB). |
| `useGSAPAnimations.ts` + `index.css` | Sin soporte para `prefers-reduced-motion` | Media query `@media (prefers-reduced-motion: reduce)` + check `window.matchMedia` antes de iniciar Lenis y GSAP | Requisito crítico de accesibilidad (WCAG 2.3.3) para evitar mareos vestibulares. |
| `useGSAPAnimations.ts:24-76` | Delays secuenciales hasta `1.2s` en la carga inicial | Compactar secuencia inicial a `0–350ms` con stagger de `40–60ms` | Delays `> 800ms` hacen que el portafolio se perciba lento aunque ya cargó. |
| Efectos hover globales | `:hover` sin media query táctil | Envolver elevaciones/escalas hover en `@media (hover: hover) and (pointer: fine)` | En móvil, el toque dispara "sticky hover" no deseado. |

### Sobrecarga de Animaciones Infinitas
Actualmente hay **~12+ animaciones infinitas simultáneas** visibles en pantalla (4 capas del halo, `animate-breathe` en la ciudad, `animate-pulse` en emoji 💻, 11 barras de ecualizador, cambio de status cada 4–8s, burbuja `AvatarSpeech` cada 12s, `animate-pulse-glow` en reacciones, `shimmer` + `pulse` en barra de XP y llama, punto del footer y botón hamburguesa).
> [!tip] Principio de diseño (`frontend-design` / `emil-design-eng`)
> **Gasta tu audacia en un solo punto focal** (por ejemplo, el halo del avatar + el ecualizador cuando está en play) y mantén el resto tranquilo y reactivo solo a la interacción del usuario.

---

## 3. Análisis Responsive y Touch

| Breakpoint / Área | Problema Detectado | Archivo y Línea | Solución Recomendada |
| :--- | :--- | :--- | :--- |
| **Móvil (`< 1024px`) — Navegación** | El botón hamburguesa `fixed top-4 left-4` flota encima de la esquina superior izquierda del banner de `ProfileCard` y del contenido al scrollear. | `ServerSidebar.tsx:136-152` | Crear una barra superior compacta (mobile header bar) o reservar `pt-16` / navbar sticky limpia en `< lg`. |
| **Móvil (`320px–420px`) — Contacto** | Los inputs "Tu Nombre" y "Tu Email" están en `flex gap-2` horizontal sin wrap ni `min-w-0`, comprimiéndose demasiado en pantallas estrechas. | `ContactWidget.tsx:156-171` | Cambiar a `flex-col sm:flex-row gap-2` y añadir `min-w-0`. |
| **Móvil — Burbuja `AvatarSpeech`** | Posicionada en `left-[85%] min-w-[120px] max-w-[220px]` dentro de `ProfileCard` con `overflow-hidden`: puede recortarse en pantallas angostas. | `AvatarSpeech.tsx:60` | Ajustar posición responsiva o usar `max-w-[calc(100vw-160px)]`. |
| **Móvil — `city.webp` innecesario** | El comentario dice *"Solo en desktop"*, pero no tiene `hidden lg:block`, descargando 350 KB y animando `breathe` también en móvil. | `ProfileCard.tsx:62-74` | Añadir `hidden lg:block` o evitar cargar el background en móvil. |
| **Móvil / Tablet — Overflow de Glow** | El div de glow superior tiene ancho fijo `w-[800px]` sin `overflow-x-hidden` en el wrapper principal. | `Index.tsx:102-107` | Añadir `overflow-x-clip` al contenedor raíz y `max-w-full` al glow. |
| **Touch — Controles ocultos en hover** | Botones de acción y añadir reacción en `#mis-hobbies` usan `hidden group-hover:flex` / `opacity-0 group-hover:opacity-100`; inaccesibles en pantalla táctil. | `HobbiesWidget.tsx:306, 314` | Mostrarlos siempre en móvil (`opacity-100 sm:opacity-0 sm:group-hover:opacity-100`) o al tocar el mensaje. |
| **Touch — Tooltips en Workflow** | Las tarjetas de `ActivityWidget` muestran info extra solo en hover (`Tooltip`). En móvil el tap puede quedar ambiguo. | `ActivityWidget.tsx:262-374` | Hacer que el tap abra un popover/estado expandido o mostrar el nivel directamente en la tarjeta. |
| **Touch Targets & Legibilidad** | Controles de Spotify (~26px), botón de estado (24px) y reacciones (~28px) están bajo el mínimo recomendado de **44×44px**; múltiples textos usan `9px–10px`. | `SpotifyActivity.tsx`, `ProfileCard.tsx`, `ProjectsWidget.tsx` | Aumentar área táctil (padding o pseudo-elemento) y subir microcopy mínimo a `11px–12px`. |
| **Tablet (`768px–1023px`) — Jerarquía** | `ProfileCard` completo (~950px de alto) empuja `StatsWidget` y `ProjectsWidget` muy abajo del fold. | `Index.tsx:57-64` | Considerar layout compacto del perfil en móvil/tablet (ej. colapsar Spotify o Bio bajo un acordeón opcional). |
