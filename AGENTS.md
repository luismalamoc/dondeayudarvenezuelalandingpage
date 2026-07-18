# AGENTS.md

Guía para agentes de IA que trabajan en este repositorio. Léela completa antes de
hacer cambios. Complementa a [CLAUDE.md](CLAUDE.md) (principios generales) con las
convenciones **específicas** de este proyecto.

## Qué es este proyecto

Meta-sitio **estático y open source** que reúne plataformas verificadas de ayuda tras
el **terremoto de Venezuela (24 de junio de 2026)**: dónde donar, reportar daños,
denunciar, buscar personas e información oficial. **No recibe ni gestiona donaciones**;
solo enlaza a canales oficiales de terceros.

- Producción: https://dondeayudarvenezuela.com
- Es una sola página (`src/pages/index.astro`) alimentada por datos en `src/data/directory.ts`.

## Stack

- **Astro 7** (`output: 'static'`) + `@astrojs/sitemap` + `@astrojs/react` (una isla: `Directory.tsx`)
- **Tailwind CSS 4** vía `@tailwindcss/vite`
- **TypeScript** (`astro/tsconfigs/strict`)
- **@astrojs/cloudflare** — se despliega como **Worker** de Cloudflare (no Pages)
- Gestor de paquetes: **pnpm 11** (Node 24, ver `.nvmrc`)

## Comandos (siempre pnpm, nunca npx)

```bash
pnpm install      # instalar dependencias
pnpm dev          # servidor de desarrollo (http://localhost:4321)
pnpm build        # generar sitio estático en dist/
pnpm preview      # previsualizar el build de Astro
pnpm preview:cf   # build + previsualizar en el runtime de Cloudflare (Wrangler)
pnpm deploy       # build + desplegar en Cloudflare (Wrangler)
pnpm check        # validación de tipos y diagnósticos de Astro
pnpm format       # formatear con Prettier
```

Para binarios sin script propio usa `pnpm exec <bin>`, **no** `npx`.

## Antes de cada commit (obligatorio)

Ejecuta y deja en verde:

```bash
pnpm check   # 0 errors
pnpm build   # debe completar
```

Si tocaste datos o componentes, verifica también que `/directory.json`, `/llms.txt`
y `/sitemap-index.xml` sigan generándose en `dist/client/`.

## Conventional Commits (obligatorio)

**Todos los commits DEBEN seguir [Conventional Commits](https://www.conventionalcommits.org/).**
El historial del proyecto los usa (`feat: ...`); respétalo siempre.

Formato:

```
<tipo>(<ámbito opcional>): <descripción en español, minúscula, imperativo>

<cuerpo opcional>
```

Tipos permitidos:

- `feat:` — nueva funcionalidad o **nuevo contenido del directorio** (medios, campañas, enlaces).
- `fix:` — corrección de errores.
- `docs:` — documentación (README, AGENTS.md, comentarios).
- `style:` — formato/estilo sin cambio de lógica (Prettier, clases).
- `refactor:` — reestructuración sin cambiar comportamiento.
- `chore:` — configuración, dependencias, tooling, build.
- `a11y:` — mejoras de accesibilidad (o usar `feat`/`fix` con ámbito).

Reglas:

- Descripción **en español**, en minúscula, modo imperativo, sin punto final.
- Ámbitos útiles: `prensa`, `donaciones`, `directorio`, `sitemap`, `seo`, `deploy`.
- Un commit = un cambio lógico coherente.

Ejemplos (buenos):

```
feat(prensa): agrega EVTV y Miguel Contigo
fix(directorio): corrige handle de Instagram de NASA
chore(sitemap): activa lastmod con la fecha del build
docs: documenta scripts pnpm de despliegue
```

Ejemplos (a evitar — así NO):

```
Agregar EVTV y Miguel Contigo a prensa          # sin tipo
Usar scripts pnpm para preview/deploy           # sin tipo
```

## Convenciones de contenido

El contenido está en **español neutro o venezolano**. Enfoca siempre las descripciones
al **terremoto de junio de 2026**.

- **Evitar** anglicismos y regionalismos de otros países: no usar "bulos", "boteo",
  "donativos" (usar "donaciones"), "top" (usar "destacado"), "matching".
- OK: términos técnicos ("doblete sísmico"), "Pago Móvil", "kits", nombres propios en
  inglés (Charity Navigator, GlobalGiving, etc.).
- **Nunca inventar handles de redes.** Verifícalos desde el sitio oficial. Si no se
  puede verificar, omítelos. Este es un sitio anti-fraude: la precisión es crítica.
- Al pegar URLs de redes, limpia parámetros de tracking (p. ej. `?s=46` en enlaces de X).

## Estructura de datos (`src/data/directory.ts`)

Los enlaces viven en arreglos tipados exportados:

- `acciones` (`AccionRaw`): botones principales (6, siempre visibles). `{ title, description, href, instagram?, x?, youtube?, website?, socials? }`. Renderizan todas las redes disponibles, no solo una.
- `portales` (`PortalRaw`): "Plataformas de ayuda". `{ tag, title, description, href, grupo?, instagram?, socials?, keywords? }`. El campo `grupo` agrupa las tarjetas en subsecciones con título (ver `helpGroups` en `i18n/ui.ts`).
- `campanasDeDonacion` (`PortalRaw`): "Elige una causa y dona". Solo campañas cuya ayuda llega a Venezuela. También usa `grupo` para subsecciones (ver `donateGroups` en `i18n/ui.ts`).
  En estas campañas, `tag` es una clasificación visible del tipo de ayuda o canal (p. ej. "Respuesta integral", "Protección infantil", "Fondo humanitario"), no el nombre corto de la organización, la plataforma de pago ni keywords de búsqueda.
- `advertencias` (`PortalRaw`): "Dónde NO donar" (se renderiza con `variant="alerta"`).
- `periodismoYVerificacion` (`PeriodistaRaw`): "Periodismo y verificación". Organizaciones de periodismo independiente y verificación; `href` apunta al perfil/sitio, no a un artículo puntual.
- `comunicadores` (`PeriodistaRaw`): "Quién lo está contando". **Solo personas reales** (periodistas, comunicadores, voces individuales). Agrega `x?`, `youtube?`, `website?`.
- `buildDirectory()` normaliza y ordena todo para el buscador; no la edites para agregar contenido.

Notas:

- El dominio mostrado se deriva de `href`; no lo escribas a mano.
- Para varias redes en una tarjeta, usa `socials: [...]` (o los campos `x`/`youtube`/`website` en `comunicadores`/`periodismoYVerificacion`).
  El componente detecta el ícono (Instagram, X, YouTube, sitio) automáticamente.
- `PortalCard.astro` acepta `variant="alerta"` (rojo) para "Dónde NO donar".
- Las secciones con `grupo` (`portales`, `campanasDeDonacion`) se renderizan en subsecciones con `h3`
  y cada una tiene su botón "Ver más / Ocultar" (muestra 3 tarjetas por defecto). Un ítem sin
  `grupo` válido no se muestra: asigna siempre un grupo del orden definido en `Landing.astro`.

### `keywords` (búsqueda del directorio)

Campo **opcional** `keywords?: string[]` que **solo alimenta el buscador** local
(`buildDirectory()`); no se muestra en las tarjetas ni en los endpoints. El buscador
indexa `título + tag + keywords + handles` (la descripción **no** se indexa, para no
recargar el filtrado en el navegador del cliente).

- Usa **1 a 4 keywords** por recurso; nunca más de 4.
- **No repitas** palabras que ya estén en el título (ya se indexan).
- **Evita genéricos** (`venezuela`, `terremoto`, `ayuda`, `donación`).
- Prioriza **sinónimos que no aparecen** en el texto (p. ej. `sismo`, `mascotas`,
  `psicólogo`) para mejorar la búsqueda sin inflar el índice.
- Localiza los keywords por idioma (es: `mascotas`; en: `pets`).

### `comunicadores` vs `periodismoYVerificacion` (regla)

Distingue el tipo de enlace antes de agregarlo:

- `comunicadores` ("Quién lo está contando"): **solo personas reales** (periodistas, comunicadores,
  voces individuales) que informan sobre la emergencia. `href` apunta a su **perfil** (X, YouTube,
  Instagram, sitio). **No** van medios, portales, canales, podcasts, redes ni organizaciones.
- `periodismoYVerificacion` ("Periodismo y verificación"): **todo lo que no sea una persona**: medios,
  portales, canales de TV/noticias, podcasts, redes y organizaciones de periodismo y verificación
  (Armando.info, Cazadores de Fake News, Guacamaya, NTN24, EVTV, VPItv, etc.). `href` va a su
  **perfil o sitio**, no a un artículo puntual. Sin medios comerciales arbitrarios.

Regla práctica: ¿es una **persona con nombre y apellido** (o un individuo)? → `comunicadores`.
¿Es una **marca/medio/canal/organización**? → `periodismoYVerificacion`. No se enlazan notas sueltas.

## Endpoints generados (mantener sincronizados con los datos)

- `/directory.json` — datos máquina-legibles (`src/pages/directory.json.ts`).
- `/llms.txt` — resumen para LLMs, formato llmstxt.org (`src/pages/llms.txt.ts`).

Ambos se **generan desde `src/data/directory.ts`** (vía `src/lib/feeds.ts`); al añadir/editar
contenido se actualizan solos en el build. No dupliques datos en ellos manualmente.

## Accesibilidad (mantener)

- `<html lang="es">`, jerarquía de encabezados H1→H2→H3, landmarks (`header`/`main`/`footer`).
- Skip link "Ir al contenido" → `#contenido` en `<main>`.
- Grillas de tarjetas con `role="list"` y cada tarjeta con `role="listitem"`.
- Iconos SVG decorativos con `aria-hidden="true"`; enlaces con `aria-label`.
- `focus-visible` en todos los interactivos. Contraste mínimo AA (texto pequeño ≥ 4.5:1).

## Estilo de código

- Prettier: **sin punto y coma**, comillas simples, `printWidth: 100` (`.prettierrc.json`).
- Corre `pnpm format` antes de commitear si tocaste muchos archivos.
- TypeScript en modo estricto; mantén los `satisfies XxxRaw[]` en los arreglos de datos.

## Principios de código limpio (referencia)

Guía rápida y **agnóstica del lenguaje** para futuras iteraciones (basada en "10 Timeless
Clean Code Rules" de Kristijan Kralj). Aplica a cualquier función, módulo o componente:

1. **Nombra las cosas por lo que hacen** — `calcularTotal()` en vez de `procesarDatos()`.
2. **Una función, una tarea** — separa `crearUsuario()` y `enviarBienvenida()`; no las mezcles.
3. **Funciones cortas** — divide una función que valida, guarda y notifica en partes claras.
4. **No sobre-abstraigas** — prefiere piezas simples y específicas a jerarquías o genéricos forzados.
5. **Escribe para el próximo dev** — nombres y pasos claros por encima de one-liners densos.
6. **Maneja los errores donde ocurren** — no los silencies devolviendo `null` sin contexto.
7. **Evita el anidamiento profundo** — usa retornos tempranos y encadenamiento opcional (`?.`).
8. **Las dependencias fluyen en un sentido** — no mezcles IO/datos externos dentro de la lógica de dominio.
9. **Prueba el comportamiento, no la implementación** — asevera resultados, no llamadas internas.
10. **Borra el código que no necesitas** — el historial de Git lo recuerda; no dejes `TODO` muertos.

## Dependencias y seguridad

- Versiones **fijas, sin caret** en `package.json`. No introduzcas rangos `^`/`~`.
- `pnpm-workspace.yaml` controla `allowBuilds` y `minimumReleaseAge`; no lo relajes sin motivo.
- No agregues dependencias nuevas sin necesidad clara.

## Despliegue

- Es un **Worker** de Cloudflare (servicio `dondeayudarvenezuela`), no Pages.
- Deploy: `pnpm deploy` (que hace `astro build && wrangler deploy`).
- `wrangler.jsonc` usa `assets.directory = "./dist"`. **No** uses `wrangler pages deploy`.

## Git

- Verifica en qué rama estás antes de commitear (`git branch --show-current`).
- No hagas `push`, `merge` ni operaciones destructivas sin que el usuario lo pida.
- Nunca uses `git commit --amend` ni reescribas commits existentes; si hace falta, crea un commit nuevo.
