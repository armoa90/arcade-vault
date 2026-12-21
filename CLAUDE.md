# CLAUDE.md

Este archivo proporciona orientación a Claude Code (claude.ai/code) al trabajar con el código de este repositorio.

## Proyecto

Arcade Vault: una plataforma en línea para jugar y competir por la mayor cantidad de puntos. El README indica que el proyecto sigue un diseño guiado por especificaciones (flujos `/spec` y `/spec-impl`, skills de `Klerith/fernando-skills`, instalados con `npx skills@latest add Klerith/fernando-skills`). Todavía no existe un directorio `spec/`. El código sigue siendo el scaffold sin modificar de Create Next App (`app/page.tsx` es la página de inicio por defecto).

## Comandos

- `npm run dev`: inicia el servidor de desarrollo
- `npm run build`: build de producción
- `npm run start`: sirve el build de producción
- `npm run lint`: ESLint (v10, configuración flat en `eslint.config.mjs`, con `eslint-config-next`)

No hay ningún test runner configurado.

## Advertencia sobre la versión de Next.js

`AGENTS.md` indica que esta versión de Next.js (16.x con React 19) tiene cambios incompatibles respecto a versiones anteriores. Antes de escribir código de Next.js, lee la guía correspondiente en `node_modules/next/dist/docs/` (`app/`, `architecture/`, `pages/`, entre otras, indexadas en `index.md`). Presta atención a los avisos de deprecación.

## Arquitectura y configuración

- Solo App Router (`app/`). El alias de ruta `@/*` apunta a la raíz del repositorio.
- `next.config.ts` activa funciones no predeterminadas: `cacheComponents: true`, `partialPrefetching: true` y `experimental.agentFeedback`. `cacheComponents` y `partialPrefetching` cambian la semántica de caché y renderizado, así que consulta la documentación antes de escribir código de obtención de datos o código dinámico.
- Tailwind CSS v4 corre a través de Turbopack. `next.config.ts` tiene una regla en `turbopack.rules` que envía los `*.css` por `@tailwindcss/turbopack`, por lo que no hace falta configuración de PostCSS. Los estilos están en `app/globals.css`.
- TypeScript está en modo estricto.

## Feedback del agente

`AGENTS.md` (reescrito por `next dev`) define un flujo de feedback. Antes de la respuesta final, ejecuta `npx --no-install next internal agent-feedback-instructions` si hay problemas de Next.js que valga la pena reportar. No incluyas código, rutas ni datos del proyecto.
