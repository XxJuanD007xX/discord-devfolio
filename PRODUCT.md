# PRODUCT.md — Discord DevFolio

## Product Truth
- **Owner**: Juan Diego Sierra Moreno — Desarrollador Full Stack (4+ años de experiencia; evolución desde PHP/SQL hacia React, Next.js, TypeScript, Tailwind CSS y flujos con IA).
- **Surface Mode**: `Experience` (portafolio personal interactivo donde la interfaz Discord-inspired es el sello memorable).
- **Primary Audience**: Reclutadores técnicos, clientes freelance y desarrolladores que evalúan criterio técnico, calidad visual e ingeniería frontend.
- **Core Jobs to Be Done**:
  1. Presentar identidad profesional, stack, disponibilidad y descarga directa de CV desde la columna izquierda persistente (`ProfileCard`).
  2. Mostrar proyectos destacados con detalle técnico en modal, trayectoria laboral, formación y un canal `#contacto` interactivo.
  3. Explorar el stack diario y workflow filtrable (`#workflow`) y la personalidad/intereses en `#mis-hobbies`.
  4. Permitir personalización inmediata mediante 9 paletas de colores persistentes en `localStorage`.

## Non-Negotiables
- Conservar la metáfora e identidad visual inspirada en **Discord** (rail de servidores, tarjeta de perfil, canales con `#`, reacciones, presencia).
- Mantener soporte completo en español (`lang="es"`).
- No inventar ni sustituir datos reales de proyectos, experiencia, educación o enlaces sin confirmación del propietario (centralizados en `src/data/portfolio.ts`).
