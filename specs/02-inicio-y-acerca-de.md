# SPEC 02 — Página de inicio y "Acerca de"

> **Status:** aprobado
> **Depends on:** SPEC 01
> **Date:** 2026-12-31
> **Objective:** Añadir una página de inicio en `/` y una página "Acerca de", accesibles junto con Biblioteca y Salón de la Fama desde la barra de navegación.

## Por qué

Hoy `/` abre directamente la biblioteca y no hay ninguna portada que presente el proyecto. La referencia de diseño es `references/templates/home-about/` (`home.jsx`, `about.jsx`, `nav.jsx`, `styles.css` y `arcade-vault-standalone.html`).

## Alcance

**Incluye:**

- Rutas:

  | Ruta     | Pantalla   | Plantilla                        |
  | -------- | ---------- | -------------------------------- |
  | `/`      | Inicio     | `home.jsx`                       |
  | `/games` | Biblioteca | La actual, movida desde `/`      |
  | `/about` | Acerca de  | `about.jsx`, sin contacto        |

- El inicio completo, con sus siete bloques:
  1. Hero con siluetas flotantes, "EXPLORAR JUEGOS" y "CREAR CUENTA".
  2. "¿POR QUÉ ARCADE VAULT?", con cuatro tarjetas e iconos.
  3. "JUEGOS DISPONIBLES AHORA", con los 6 primeros juegos de `GAMES` y "VER TODOS LOS JUEGOS".
  4. Franja de cifras.
  5. "ACTIVIDAD EN VIVO", con últimas puntuaciones y top de jugadores.
  6. "PRECIOS", con el plan único y tres preguntas frecuentes.
  7. Llamada final "¿LISTO PARA JUGAR?".
- "Acerca de" con el título, la misión y los tres destacados.
- Aparición de secciones al hacer scroll.
- Barra de navegación y menú móvil con cuatro enlaces: Inicio, Biblioteca, Salón de la Fama y Acerca de.
- Ajuste de los enlaces y redirecciones que hoy apuntan a `/`.
- Los textos visibles se copian tal como están en la plantilla.

**Destinos de los botones del inicio:**

| Elemento                                         | Sin sesión      | Con sesión      |
| ------------------------------------------------ | --------------- | --------------- |
| "EXPLORAR JUEGOS"                                | `/games`        | `/games`        |
| "CREAR CUENTA"                                   | `/auth`         | No se muestra   |
| Tarjeta de juego                                 | `/games/[id]`   | `/games/[id]`   |
| "VER TODOS LOS JUEGOS" e "INSERTAR MONEDA"       | `/games`        | `/games`        |
| "VER SALÓN"                                      | `/hall-of-fame` | `/hall-of-fame` |
| "EMPEZAR GRATIS"                                 | `/auth`         | `/games`        |

**Fuera de alcance (para specs futuras):**

- El formulario y la sección de contacto de "Acerca de", incluido el envío de mensajes.
- El separador de píxeles que la plantilla pone antes del contacto.
- Actividad y clasificaciones reales. Las del inicio son texto fijo.
- Abrir `/auth` directamente en la pestaña "CREAR CUENTA".
- Autenticación real, backend y base de datos.
- Los estilos de `styles.css` que no usan el inicio ni "Acerca de", como el gamepad.
- Tests automatizados.

## Modelo de datos

No hay estructuras persistentes nuevas. Se reutilizan `GAMES` (`lib/games.ts`) y `useUser` (`lib/session.ts`) de SPEC 01.

`lib/home.ts` contiene los datos fijos del inicio, copiados de `home.jsx`:

```ts
type Accent = "cyan" | "magenta" | "yellow" | "green";

type RecentScore = {
  player: string; // "NEONFOX"
  game: string; // "Caída"
  score: number;
  ago: string; // "hace 2 min"
  color: Accent;
};

type TopPlayer = { rank: number; player: string; score: number };

const RECENT_SCORES: RecentScore[]; // 7 filas
const TOP_PLAYERS: TopPlayer[]; // 5 filas
```

## Plan de implementación

Antes de escribir código hay que leer la guía correspondiente en `node_modules/next/dist/docs/`. La interfaz se construye con la skill `frontend-design`, con la plantilla como diseño de referencia.

1. Crear `app/games/page.tsx` con la biblioteca. `/games` muestra lo mismo que `/`.
2. Cambiar a `/games` los enlaces "VOLVER" de `GamePlayer`, `HallOfFame`, `app/games/[id]/page.tsx` y `app/not-found.tsx`, y las dos redirecciones de `AuthForm`.
3. Copiar de `styles.css` a `app/globals.css` los bloques del hero del inicio, las siluetas, `.reveal` y las clases de botón que falten.
4. Crear `components/Home.tsx` con el hero y las siluetas, y mostrarlo en `app/page.tsx`. "CREAR CUENTA" se oculta con sesión.
5. Crear `components/Reveal.tsx`, un envoltorio cliente que añade la clase `in` al entrar en pantalla.
6. Añadir al inicio "¿POR QUÉ ARCADE VAULT?" y sus iconos, con sus estilos.
7. Añadir "JUEGOS DISPONIBLES AHORA" con `components/MiniCard.tsx`, y la franja de cifras, con sus estilos.
8. Crear `lib/home.ts` y añadir "ACTIVIDAD EN VIVO", con sus estilos.
9. Añadir "PRECIOS" y la llamada final, con sus estilos. "EMPEZAR GRATIS" cambia de destino según la sesión.
10. Crear `components/About.tsx` y `app/about/page.tsx`, con sus estilos.
11. Actualizar `components/Nav.tsx`: cuatro enlaces en la barra y en el menú móvil, y el logo hacia `/`. "Biblioteca" queda activo en `/games` y sus subrutas.

Reglas de estilo para todos los pasos:

- Las clases de la plantilla se copian a `app/globals.css` con el mismo nombre.
- Los estilos `style={{ ... }}` de la plantilla se escriben con utilidades de Tailwind. Los retardos de animación calculados pueden seguir en `style`.

## Criterios de aceptación

La verificación visual y de navegación se hace con el MCP de Playwright contra la app en ejecución.

**Comprobaciones generales**

- [ ] `npm run lint` termina sin errores.
- [ ] `npm run build` termina sin errores.
- [ ] `/`, `/games` y `/about` cargan sin errores ni avisos de hidratación en la consola.
- [ ] `/` coincide visualmente con la plantilla a 1280 px y a 390 px de ancho.
- [ ] `/about` coincide con la plantilla, sin separador ni contacto, a 1280 px y a 390 px.

**Inicio**

- [ ] Se ven los siete bloques en el orden indicado en el alcance.
- [ ] Cada sección bajo el hero aparece al entrar en pantalla.
- [ ] Se muestran 6 tarjetas de juego y pulsar una abre su detalle.
- [ ] Sin sesión, cada botón lleva al destino de la columna "Sin sesión" de la tabla.
- [ ] Con sesión, "CREAR CUENTA" no se muestra y "EMPEZAR GRATIS" abre `/games`.

**Acerca de**

- [ ] Se muestran el título, la misión y tres destacados.
- [ ] No hay ningún campo de formulario.

**Navegación**

- [ ] La barra muestra Inicio, Biblioteca, Salón de la Fama y Acerca de.
- [ ] Inicio está activo en `/`, Biblioteca en `/games`, detalle y reproductor, y Acerca de en `/about`.
- [ ] Por debajo de 840 px el menú `≡` muestra los cuatro enlaces y se cierra al elegir uno.
- [ ] El logo abre `/`.
- [ ] La barra no provoca scroll horizontal a 841 px ni a 1280 px.

**Sin regresiones**

- [ ] En `/games` la búsqueda y los filtros funcionan como antes.
- [ ] Entrar, registrarse o jugar como invitado lleva a `/games`.
- [ ] Todos los enlaces "VOLVER" llevan a `/games`.

## Decisiones

- **Sí:** la "grilla" de secciones es la barra de navegación, como en la plantilla.
- **No:** un bloque de tarjetas de acceso en el inicio. No está en la plantilla.
- **Sí:** la biblioteca pasa a `/games`. Encaja con `/games/[id]`.
- **No:** `/library`.
- **Sí:** el inicio completo, con datos ficticios.
- **No:** formulario de contacto. "Acerca de" queda solo informativo.
- **Sí:** "CREAR CUENTA" abre `/auth` sin cambios, en "Iniciar sesión". El usuario elige la pestaña.
- **Sí:** tras entrar se va a `/games`, para llegar directo a jugar.
- **Sí:** con sesión se oculta "CREAR CUENTA" y "EMPEZAR GRATIS" lleva a `/games`.
- **Sí:** mantener los textos de la plantilla aunque sean ficticios, como "12+ JUEGOS" cuando hay 8 en `GAMES`.
- **Sí:** copiar las clases de `styles.css` a `app/globals.css`, siguiendo la convención de SPEC 01.
- **No:** reescribir la plantilla entera con utilidades de Tailwind.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Con cuatro enlaces, la barra puede no caber justo por encima de 840 px | Comprobar a 841 px y ajustar el espaciado o el punto de corte |
| `.reveal` deja las secciones invisibles si el observador no se activa, por ejemplo al volver a una pantalla conservada por `cacheComponents` | Crear el observador en un efecto de `Reveal` y probar el ir y volver |
| La sesión solo se conoce en el cliente, así que "CREAR CUENTA" puede verse un instante antes de ocultarse | Renderizar como invitado en el servidor, como en SPEC 01, y aceptar el parpadeo |
| Copiar bloques de `styles.css` puede pisar clases ya existentes | Copiar solo selectores que no estén en `app/globals.css` y revisar las pantallas de SPEC 01 |

## Qué **no** incluye este spec

- Contacto ni envío de mensajes.
- Actividad o clasificaciones reales.
- Autenticación real, backend o base de datos.
- Tests automatizados.

Cada uno, si se hace, va en su propio spec.
