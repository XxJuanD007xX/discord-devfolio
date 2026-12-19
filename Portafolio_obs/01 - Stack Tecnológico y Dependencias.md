---
title: Stack Tecnológico y Dependencias
tags:
  - stack
  - frontend
  - backend
  - dependencias
  - tooling
updated: 2026-12-19
---

# 🛠️ Stack Tecnológico y Dependencias

Volver a [[00 - Inicio (MOC)]] · Siguiente: [[02 - Arquitectura y Estructura de Archivos]]

Este documento detalla **todas las tecnologías** presentes en el repositorio (`package.json`, configuraciones y código fuente), diferenciando entre lo que está **activo en producción**, lo que está **preparado/parcial** y lo que está **instalado sin uso**.

---

## 1. Frontend (Core & UI)

| Capa | Tecnología | Versión | Rol en el proyecto | Estado |
| :--- | :--- | :--- | :--- | :---: |
| **Librería UI** | React + React DOM | `^18.3.1` | Renderizado de componentes y manejo de estado local (`useState`, `useEffect`, `useRef`). | ✅ Activo |
| **Lenguaje** | TypeScript | `^5.8.3` | Tipado estático (actualmente configurado en modo relajado: `strict: false`). | ⚠️ Relajado |
| **Enrutamiento** | React Router DOM | `^6.30.1` | Rutas `/` (`Index`) y `*` (`NotFound`) con flags futuros v7 habilitados. | ✅ Activo |
| **Estilado** | Tailwind CSS | `^3.4.17` | Clases utilitarias + configuración extendida de colores/keyframes en `tailwind.config.ts`. | ✅ Activo |
| **Animaciones CSS** | `tailwindcss-animate` | `^1.0.7` | Utilidades `animate-in` / `animate-out` usadas por diálogos y dropdowns de Radix. | ✅ Activo |
| **Tipografía** | `@tailwindcss/typography` | `^0.5.16` | Instalado en `devDependencies`, **no está registrado** en `plugins` de `tailwind.config.ts`. | ❌ Sin uso |
| **Componentes UI** | shadcn/ui + Radix UI | Varias | Base de componentes accesibles (`Button`, `Dialog`, `DropdownMenu`, `Tooltip`, `Toast`). | ⚠️ 6 de 48 usados |
| **Utilidades CSS** | `clsx`, `tailwind-merge`, `class-variance-authority` | `2.1.1` / `2.6.0` / `0.7.1` | Composición condicional de clases (`cn()` en `src/lib/utils.ts`) y variantes de `Button`. | ✅ Activo |
| **Iconografía** | `lucide-react` + `BrandIcons.tsx` | `^0.462.0` | Iconos de interfaz (`lucide-react`) + 35+ iconos SVG de marca (`BrandIcons.tsx`, Simple Icons / LobeHub). | ✅ Activo |
| **Notificaciones** | `sonner` + Radix `Toast` | `^1.7.4` | `ContactWidget` dispara toasts vía `sonner`; el `<Toaster />` de Radix también está montado sin uso. | ⚠️ Duplicado |
| **Tipografía Web** | Google Fonts (`Inter`) | Weights 300–800 | Cargada doblemente en `index.html` y en `src/index.css` (`@import`). | ⚠️ Duplicado |

---

## 2. Animación, Scroll y Audio (Experiencia Interactiva)

| Tecnología | Versión | Uso real en el código | Observaciones |
| :--- | :--- | :--- | :--- |
| **GSAP (`gsap` + `ScrollTrigger`)** | `^3.14.2` | Animaciones de entrada global (`useGSAPAnimations.ts`), triggers en scroll (`ScrollTrigger.batch`), burbuja `AvatarSpeech`, mensajes en `HobbiesWidget` y sincronización con Lenis. | ✅ Activo (ver mejoras en [[03 - Sistema de Diseño, Colores y Animaciones]]) |
| **Lenis (`@studio-freight/lenis`)** | `^1.0.42` | Smooth scroll global conectado al `gsap.ticker` (`useLenis.ts`) + navegación suave a anclas (`lenisScrollTo`). | ⚠️ Paquete legacy; el paquete oficial actual es `lenis`. |
| **Web Audio API (Nativo)** | Browser API | Hook `src/hooks/useSound.ts` sintetiza sonidos procedurales (`OscillatorNode` + `GainNode`) para `playClick()` y `playHover()` sin archivos `.mp3`. | ✅ Activo (optimizable en listeners globales) |
| **ResizeObserver API (Nativo)** | Browser API | Hook `src/hooks/useFollowSticky.ts` recalcula `top` negativo dinámico de `ProfileCard` cuando supera el alto del viewport. | ✅ Activo |

---

## 3. Backend, Datos y Servicios Externos

> [!important] Arquitectura actual: 100% Frontend Estático (Sin Backend Propio)
> El proyecto **no cuenta actualmente con servidor backend, base de datos ni API routes**. Toda la información (proyectos, experiencia, educación, workflow, hobbies, playlist de Spotify y métricas) está **hardcodeada en arrays locales dentro de los componentes React**.

| Servicio / Capa | Tecnología | Estado Actual | Detalle |
| :--- | :--- | :---: | :--- |
| **Envío de correos** | `@emailjs/browser` (`^4.4.1`) | 🟠 Comentado | Instalado en `package.json` y referenciado en `ContactWidget.tsx`, pero las llamadas están comentadas y reemplazadas por un `setTimeout(1500)` simulado. |
| **Estado del servidor / Cache** | `@tanstack/react-query` (`^5.83.0`) | ❌ Sin uso | `<QueryClientProvider>` envuelve la app en `App.tsx`, pero no existe ningún `useQuery` ni `useMutation` en el proyecto. |
| **Persistencia en cliente** | `localStorage` (Nativo) | ✅ Activo | Solo guarda la preferencia de paleta seleccionada bajo la clave `'portfolio-palette'`. |
| **Imágenes externas** | Unsplash CDN (`images.unsplash.com`) | 🟡 Placeholder | Las 3 imágenes de `ProjectsWidget.tsx` apuntan a URLs externas de Unsplash. |
| **Spotify Activity** | Simulado en cliente | 🟠 Simulado | `SpotifyActivity.tsx` usa un `setInterval` de 1s sobre 3 canciones locales fijas (no consume Spotify Web API ni Lanyard). |
| **Reacciones y Chat** | Estado efímero (`useState`) | 🟠 Simulado | Las reacciones de proyectos usan contadores `Math.random()` en cada recarga; los mensajes enviados en `#mis-hobbies` se pierden al refrescar. |

### Opciones recomendadas si decides añadir Backend real
- **Contacto real sin servidor**: Configurar **EmailJS** (ya instalado) o una Serverless Function con **Resend** / **Formspree** / **Web3Forms** (usando variables de entorno `VITE_*` o backend proxy para proteger credenciales).
- **Datos dinámicos / Reacciones persistentes / Visitas**: **InsForge**, **Supabase** o **Convex** (todos aparecen en tu propio stack de `ActivityWidget`).
- **Presencia real de Discord & Spotify**: API pública de **Lanyard** (`https://api.lanyard.rest/v1/users/<DISCORD_ID>`) para mostrar tu estado real de Discord + Spotify en vivo sin exponer tokens privados.
- **Stats reales de GitHub**: GitHub GraphQL/REST API (o caché en edge function) para commits/repositorios reales en `StatsWidget`.

---

## 4. Build, Tooling, Calidad y Testing

| Herramienta | Versión | Archivo de Config | Estado / Notas |
| :--- | :--- | :--- | :--- |
| **Vite** | `^7.3.1` | `vite.config.ts` | Bundler y dev server en puerto `8080` (`host: "::"`). Incluye `manualChunks` (`vendor-react`, `vendor-gsap`, `vendor-icons`). |
| **SWC (`@vitejs/plugin-react-swc`)** | `^3.11.0` | `vite.config.ts` | Compilador rápido de React/TSX en Rust. |
| **PostCSS + Autoprefixer** | `^8.5.6` / `^10.4.21` | `postcss.config.js` | Pipeline CSS para Tailwind. |
| **ESLint (Flat Config)** | `^9.32.0` | `eslint.config.js` | Reglas de `typescript-eslint`, `react-hooks` y `react-refresh`. **Desactiva** `no-unused-vars`. Actualmente falla por `node_modules` corrupto. |
| **Vitest + Testing Library + jsdom** | `^3.2.4` / `^16.0.0` / `^20.0.3` | `vitest.config.ts` | Entorno configurado, pero solo existe un test dummy (`example.test.ts`). Actualmente falla por `node_modules` corrupto. |
| **Lovable Tagger** | `^1.1.13` | `vite.config.ts` | Remanente de la plantilla inicial de Lovable (solo activo en `mode === "development"`). |
| **Gestores de paquetes** | `npm` + `bun` | `package-lock.json` + `bun.lockb` | ⚠️ **Conflicto**: coexisten dos lockfiles distintos. Conviene estandarizar a uno solo (p.ej. `pnpm` o `npm` o `bun`). |

---

## 5. Auditoría de Dependencias (`package.json`)

De las **45 dependencias de producción** declaradas en `package.json`:

### ✅ Realmente usadas en el código activo (14)
- `react`, `react-dom`, `react-router-dom`
- `gsap`, `@studio-freight/lenis`
- `lucide-react`, `sonner`
- `clsx`, `tailwind-merge`, `class-variance-authority`, `tailwindcss-animate`
- `@radix-ui/react-dialog`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-tooltip`, `@radix-ui/react-slot`

### ⚠️ Montadas o importadas sin uso funcional real (5)
- `@tanstack/react-query` (solo Provider vacío)
- `@radix-ui/react-toast` (duplicado con `sonner`, nunca llamado)
- `next-themes` (usado solo en `sonner.tsx` sin `ThemeProvider`)
- `@emailjs/browser` (comentado en `ContactWidget.tsx`)
- `lovable-tagger` (en `devDependencies`, residuo de scaffold)

### ❌ Completamente sin uso en la app activa (27+)
- **22 paquetes `@radix-ui/react-*`**: `accordion`, `alert-dialog`, `aspect-ratio`, `avatar`, `checkbox`, `collapsible`, `context-menu`, `hover-card`, `label`, `menubar`, `navigation-menu`, `popover`, `progress`, `radio-group`, `scroll-area`, `select`, `separator`, `slider`, `switch`, `tabs`, `toggle`, `toggle-group`.
- **Formularios y validación sin usar**: `react-hook-form`, `@hookform/resolvers`, `zod`.
- **Layout sin usar**: `react-resizable-panels`.

> [!tip] Impacto de limpieza
> Aunque Vite hace tree-shaking de lo que no se importa, eliminar los ~41 componentes `src/components/ui/*` no usados y las ~27 dependencias sobrantes reducirá drásticamente el tiempo de instalación, los errores de TypeScript/ESLint y el ruido en `node_modules`.
