# Discord DevFolio — Juan Diego Sierra Moreno

Portafolio Full Stack interactivo inspirado en la interfaz de escritorio de **Discord**, construido con React, TypeScript, Vite, Tailwind CSS, GSAP y Lenis.

## Características principales

- **Diseño estilo Discord**: Rail de servidores sticky en desktop, barra superior + drawer en móvil, tarjeta de perfil con follow-sticky, presencia interactiva, actividad de Spotify y canales tipo chat (`#contacto` y `#mis-hobbies`).
- **9 Paletas de colores dinámicas**: Selector flotante con persistencia en `localStorage`, boot script anti-FOUC y contraste WCAG AA en botones.
- **Stack & Workflow interactivo**: Catálogo filtrable por categorías con iconos vectoriales (`BrandIcons`) y tooltips accesibles.
- **Animaciones fluidas y accesibles**: GSAP + ScrollTrigger + Lenis con soporte completo para `prefers-reduced-motion` y efectos hover aislados a punteros finos.
- **Rendimiento optimizado**: Lazy loading de pestañas secundarias (`React.lazy`), imágenes WebP optimizadas y audio procedural vía Web Audio API sin archivos externos.

## Stack Tecnológico

- **Frontend**: React 18, TypeScript (strict), React Router 6, Tailwind CSS 3, Radix UI, Lucide Icons, Sonner
- **Animaciones y Scroll**: GSAP 3 (`ScrollTrigger`), Lenis
- **Build & Calidad**: Vite 7 (SWC), ESLint 9, Vitest + Testing Library

## Comandos

```bash
npm install        # Instalar dependencias
npm run dev        # Servidor local en http://localhost:8080
npm run typecheck  # Verificación estricta de TypeScript
npm run lint       # Linter ESLint
npm run test       # Suite de pruebas Vitest
npm run build      # Build de producción en dist/
```

## Personalización rápida

- **Datos del perfil, proyectos, experiencia, educación y playlist**: editar [src/data/portfolio.ts](src/data/portfolio.ts).
- **Paletas de colores**: editar [src/data/palettes.ts](src/data/palettes.ts).
- **CV en PDF**: colocar tu archivo en `public/cv-juan-diego.pdf`.
- **Correo real (EmailJS)**: activar el bloque de EmailJS en `src/components/portfolio/ContactWidget.tsx` con variables `VITE_EMAILJS_*` en `.env`.
- **Documentación completa**: consultar la bóveda de Obsidian en `Portafolio_obs/`.
