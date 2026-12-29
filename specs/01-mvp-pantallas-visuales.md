# SPEC 01 — MVP visual de Arcade Vault

> **Status:** implementado
> **Depends on:** Ninguna
> **Date:** 2026-12-28
> **Objective:** Llevar a Next.js todas las pantallas de `references/templates/` como MVP visual navegable, con datos ficticios y sin implementar ningún juego.

## Alcance

**Incluye:**

- Cinco pantallas, cada una con su ruta:

  | Ruta               | Pantalla          | Plantilla         |
  | ------------------ | ----------------- | ----------------- |
  | `/`                | Biblioteca        | `biblioteca.jsx`  |
  | `/games/[id]`      | Detalle del juego | `detalle.jsx`     |
  | `/games/[id]/play` | Reproductor       | `reproductor.jsx` |
  | `/auth`            | Autenticación     | `auth.jsx`        |
  | `/hall-of-fame`    | Salón de la Fama  | `salon.jsx`       |

- Barra de navegación con menú móvil (`nav.jsx`) y pie de página (`app.jsx`), presentes en todas las rutas.
- Todo el comportamiento simulado de la plantilla:
  - Búsqueda y filtro por categoría en la biblioteca.
  - Efecto de inclinación de las tarjetas al mover el ratón.
  - Login, registro, modo invitado y cierre de sesión ficticios.
  - Reproductor con puntuación que sube sola, nivel, pausa, fin de juego y reinicio.
  - Pestañas por juego en el Salón de la Fama.
- Persistencia de la sesión simulada en `localStorage`, clave `av_user`.
- Página 404 con estilo arcade para rutas e IDs de juego inexistentes.
- Los textos visibles se mantienen en español, tal como están en la plantilla.

**Fuera de alcance (para specs futuras):**

- La lógica de cualquier juego.
- Autenticación real, incluidos Google y GitHub.
- Backend, base de datos o API.
- Guardar puntuaciones. La plantilla usa `av_scores`, pero ninguna pantalla lo lee.
- Sistema de créditos. "CRÉDITOS · 03" es texto fijo.
- Tests automatizados e instalación de un test runner.
- Migrar a Tailwind las clases que ya existen en `app/globals.css`.

## Modelo de datos

`lib/games.ts` contiene los datos de `data.jsx`: los 8 juegos, las categorías y los nombres de jugadores.

```ts
type GameCategory = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";

type Game = {
  id: string; // "bloque-buster", "caida", ...
  title: string;
  short: string;
  long: string;
  cat: GameCategory;
  cover: string; // clase CSS: "cover-bricks", ...
  color: "cyan" | "magenta" | "yellow" | "green";
  best: number;
  plays: string; // "12.4K"
};

const GAMES: Game[];
const CATS: ("TODOS" | GameCategory)[];
const PLAYERS: string[];
```

`lib/scores.ts` contiene el generador de clasificaciones. Con la misma semilla devuelve siempre las mismas filas.

```ts
type ScoreRow = { rank: number; name: string; score: number; date: string };

function seededScores(seed: number, count?: number): ScoreRow[];
```

`lib/session.ts` contiene la sesión simulada, compartida entre la barra de navegación y las pantallas.

```ts
type User = { name: string }; // mayúsculas, máximo 10 caracteres
```

Convenciones:

- La sesión se guarda como JSON en `localStorage` bajo `av_user`. Cerrar sesión o entrar como invitado borra la clave.
- Si `localStorage` no está disponible o el JSON es inválido, se trata como invitado.
- Las semillas son las de la plantilla. Detalle: `id.length * 17 + 3`, 10 filas. Salón: `id.length * 23 + 7`, 12 filas.

## Plan de implementación

Antes de escribir código hay que leer la guía correspondiente en `node_modules/next/dist/docs/`. La interfaz se construye con la skill `frontend-design`, con la plantilla como diseño de referencia.

1. Crear `lib/games.ts` y `lib/scores.ts` con los datos y tipos. La app sigue compilando.
2. Crear `lib/session.ts` con la lectura, el guardado y el borrado de `av_user`, y un hook que actualice a todos los componentes que lo usan.
3. Crear `components/Nav.tsx` y `components/Footer.tsx`, y montarlos en `app/layout.tsx` junto a `<main className="av-main">`. Los enlaces usan `next/link`.
4. Crear `components/GameCard.tsx` y `components/Library.tsx`, y sustituir el contenido de `app/page.tsx`. La biblioteca muestra los 8 juegos con búsqueda y filtros.
5. Crear `components/Leaderboard.tsx` y `app/games/[id]/page.tsx`, con `generateStaticParams` para los 8 juegos y `notFound()` para el resto.
6. Crear `app/not-found.tsx` con el estilo arcade y un botón hacia `/`.
7. Crear `components/GamePlayer.tsx` con el HUD, la pantalla CRT y la pausa, y `app/games/[id]/play/page.tsx`.
8. Añadir a `GamePlayer` la puntuación simulada, el modal de fin de juego, "Guardar puntuación" (solo confirmación visual) y el reinicio.
9. Crear `components/AuthForm.tsx` y `app/auth/page.tsx`. Al entrar o continuar como invitado se vuelve a `/`.
10. Crear `components/HallOfFame.tsx` y `app/hall-of-fame/page.tsx`, con pestañas, podio, tabla y la fila del usuario con sesión.

Reglas de estilo para todos los pasos:

- Las clases que ya existen en `app/globals.css` se reutilizan tal cual.
- Los estilos `style={{ ... }}` de la plantilla y cualquier estilo nuevo se escriben con utilidades de Tailwind.
- `app/globals.css` solo se toca si al comparar con la plantilla falta o falla algo.

## Criterios de aceptación

**Comprobaciones generales**

- [x] `npm run lint` termina sin errores.
- [x] `npm run build` termina sin errores.
- [x] Las cinco rutas cargan sin errores ni avisos de hidratación en la consola.
- [x] Cada pantalla coincide visualmente con la plantilla a 1280 px y a 390 px de ancho.

**Navegación**

- [x] El enlace activo de la barra es "Biblioteca" en `/`, detalle y reproductor, y "Salón de la Fama" en `/hall-of-fame`.
- [x] Por debajo de 840 px el botón `≡` abre el menú lateral, y este se cierra al elegir un enlace o pulsar el fondo.
- [x] El botón atrás del navegador vuelve a la pantalla anterior.

**Biblioteca y detalle**

- [x] Se muestran 8 tarjetas sin filtros.
- [x] El filtro PUZZLE deja solo "CAÍDA".
- [x] Buscar "zzz" muestra "NO HAY RESULTADOS".
- [x] Pulsar una tarjeta o su botón "JUGAR" abre `/games/[id]`.
- [x] El detalle muestra 10 filas de clasificación, iguales tras recargar.
- [x] `/games/no-existe` y `/games/no-existe/play` muestran el 404 arcade.

**Reproductor**

- [x] La puntuación sube sola.
- [x] "PAUSA" detiene la puntuación y "REANUDAR" la continúa.
- [x] "FIN" abre el modal con la puntuación final.
- [x] "GUARDAR PUNTUACIÓN" muestra "PUNTUACIÓN GUARDADA" y no escribe en `localStorage`.
- [x] "JUGAR DE NUEVO" deja puntuación 0, 3 vidas y nivel 01.
- [x] "SALIR" vuelve al detalle del juego.

**Sesión**

- [x] Entrar con usuario `px_kai` muestra "PX_KAI" en la barra y en el HUD del reproductor.
- [x] La sesión se mantiene tras recargar.
- [x] Pulsar el nombre en la barra cierra la sesión.
- [x] Sin sesión, el HUD muestra "INVITADO" y el Salón de la Fama no muestra "TU MEJOR MARCA".

## Decisiones

- **Sí:** rutas reales del App Router con segmentos en inglés. Dan URLs compartibles y botón atrás nativo.
- **No:** navegación por estado y hash como en la plantilla. Habría que rehacerla después.
- **Sí:** simular todo el comportamiento de la plantilla. El MVP permite recorrer el flujo completo.
- **Sí:** persistir solo `av_user`.
- **No:** persistir `av_scores`. Nada lo lee todavía.
- **Sí:** reutilizar las clases de `app/globals.css` y usar Tailwind para lo demás.
- **Sí:** componentes en `components/` y datos en `lib/`.
- **No:** `app/_components` y `app/_lib`.
- **Sí:** 404 propio. La plantilla deja la pantalla en blanco con un ID inválido.
- **No:** añadir un test runner. Se verifica con lint, build y revisión visual.
- **Sí:** la tarjeta entera es un enlace y "JUGAR" es solo visual. Evita anidar un botón dentro de un enlace.

Añadidas durante la implementación:

- **Sí:** excluir `references/**` del lint. Son plantillas de diseño, no código de la app.
- **Sí:** el nivel es `1 + floor(puntuación / 2500)`. La regla de la plantilla subía a 02 con los primeros puntos.
- **Sí:** por debajo de 480 px, el campo y "GUARDAR PUNTUACIÓN" se apilan. En la plantilla el botón se sale del modal.
- **Sí:** al salir de una pantalla se reinicia su estado en el reproductor, el acceso y el Salón de la Fama, como en la plantilla. La biblioteca conserva la búsqueda y el filtro.
- **No:** corregir el desborde de unos 6 px del botón `≡` a 390 px. La plantilla mide lo mismo.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| `cacheComponents` exige `Suspense` para datos de URL o de petición, y el build falla si no está | `generateStaticParams` en las rutas `[id]`. Envolver en `Suspense` lo que lea la ruta actual, como `Nav` con `usePathname`, si el build lo pide |
| Con `cacheComponents`, el estado de una pantalla puede conservarse al navegar y volver | Comprobar que al salir del reproductor la puntuación no sigue subiendo, y revisar cómo queda al volver a entrar |
| `localStorage` no existe en el servidor y puede causar errores de hidratación | Renderizar como invitado en el servidor y leer la sesión solo en el cliente |
| Sin preflight de Tailwind, los elementos conservan los estilos por defecto del navegador | Comparar cada pantalla con la plantilla |

## Qué **no** incluye este spec

- Juegos jugables.
- Autenticación real.
- Backend, base de datos o API.
- Puntuaciones guardadas.
- Créditos.
- Tests automatizados.

Cada uno, si se hace, va en su propio spec.
