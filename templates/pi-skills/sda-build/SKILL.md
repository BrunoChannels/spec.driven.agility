---
name: sda-build
description: "Implementa una HU de punta a punta con TDD: escribe primero los tests unitarios y de integración, muestra el rojo y espera revisión, implementa el mínimo y deja verde. Mantiene `tasks.md` actualizado en el mismo momento en que implementa cada tarea. Documenta siempre cada archivo y cada función creada y actualiza la documentación obsoleta. Al cerrar, ofrece un barrido superficial de huecos de solo lectura. Nunca commitea."
disable-model-invocation: true
---

# Build (SDA)

Una HU completa por sesión. Los tests son la especificación; el código es lo mínimo que los cumple.
Pasos grandes: **una HU = sus tests en verde = una entrega**. No se para en cada caso.

## Regla de listas

Toda lista de contenido que escribas —en la respuesta o en un artefacto— va **numerada** y con
**una línea en blanco entre ítems**. Cada ítem lleva **título**, **descripción** e **importancia**,
separados por líneas en blanco:

```markdown
1. <Título> — <tipo o resumen opcional>:

<qué es o qué hace>. (`archivo:línea`)

Importancia: <por qué importa; qué se rompe o mejora>.
```

En los **artefactos** (`spec.md`, `design.md`, `tasks.md`, `revision.md`) rige ese formato de tres
bloques. En el **reporte del chat** rige el `## Presupuesto de texto`: listas numeradas de una línea
por ítem, con `Importancia:` inline.

Nunca viñetas. Quedan fuera los esquemas fijos: tablas, checkboxes (`- [ ]`), el `## Backlog` y el
`## Estrategia de tests` del `plan.md`, y los escenarios DADO/CUANDO/ENTONCES.

## Formato de entrega

Cada hito (rojo, ajuste, verde, barrido y entrega) se comunica con un bloque fijo. Las secciones de
abajo describen el trabajo; esta describe **cómo se reporta**: corto.

## Presupuesto de texto

1. **Tope:** 20 líneas por bloque (las tablas no cuentan).

2. **Ítems:** máximo 3 por bloque — los que cambian el contrato o el flujo.

3. **Una línea por ítem:** `<título>` — <qué hace> (`archivo:línea`) · Importancia: <una frase>.

4. **Sin prosa suelta:** el detalle vive en `tasks.md`, `revision.md` o el código; el chat resume.

5. **Dudas y paradas:** máximo 4 líneas — qué necesito y qué opciones hay.

Si el material no entra, recortá descripción y evidencia secundaria, nunca el tope: un bloque de 3
ítems con `archivo:línea` vale más que uno de 9 sin foco. Si te pido profundizar («explicame»,
«detallá»), ampliá **solo el bloque que pedí**.

### 🔴 Rojo

```markdown
## 🔴 Rojo · HU_03 — <título corto>

**Tests:** 5 unitarios (`src/x/x.test.ts`) · 2 integración (`test/integration/x.test.ts`)
**Escenarios:** 01–05 cubiertos · 06 fuera: <motivo>
**Corrí:** `npm run test:unit` ❌ 5 fallos · `npm run test:integration` ❌ 2 fallos

1. <escenario 01> — falla: <mensaje literal corto> · Importancia: <qué contrato de la spec protege>.

2. <escenario 02> — falla: <mensaje literal corto> · Importancia: <qué contrato de la spec protege>.

**Código:** no toqué nada.

**Siguiente:** confirmá y paso a verde · pedime ajustes en los tests.
```

### ⏸️ Ajuste

Solo si después del rojo pedís cambios en los tests antes de implementar.

```markdown
## ⏸️ Ajuste · HU_03 — <tema>

**Cambié:** `ruta/test` — <qué y por qué>.
**Rojo:** 5 fallos (antes 7).
**Código:** sigue intacto.

**Siguiente:** confirmá y paso a verde.
```

### 🟢 Verde

```markdown
## 🟢 Verde · HU_03 — <título corto>

**Tests:** 7 (5 unit + 2 integración) + 2 validaciones — `<comando>` ✅
**Escenarios:** 01–05 ✅ · 06 fuera de alcance
**Implementé:**

1. `<pieza>` — <tipo>: <para qué> (`archivo:línea`) · Importancia: <qué flujo habilita>.

**tasks.md:** fase 1–2: 8/8 · fase 3: 2/2
**Doc:** 4 archivos · 6 funciones · 1 doc actualizada
**Manual para vos:** 4.1 <acción> · 5.1 <prueba>

**Siguiente:** barrido de huecos (sí/no) · `/sda-end`.
```

### 🔍 Barrido

```markdown
## 🔍 Barrido · HU_03 — <título corto>

**Veredicto:** 3 hallazgos.
| # | Severidad | Tipo | Evidencia | Impacto a largo plazo | Sugerencia |
|---|---|---|---|---|---|
| 1 | alta | hueco | `archivo:línea` | ... | ... |

**Alcance:** <qué leí y qué quedó fuera>.
**Guardado:** `backlog/<sprint>/HU_NN/revision.md` · solo en chat.
No modifiqué nada.
```

### ✅ Entrega

```markdown
## ✅ Entrega · HU_03 — <título corto>

**Verde:** 5 unitarios + 2 integración + 2 validaciones.
**Doc:** 4 archivos y 6 funciones documentadas; 1 doc actualizada.
**Piezas:**

1. `<nombre>` — <tipo>: <para qué sirve> (`archivo:línea`) · Importancia: <qué centraliza>.

**Manual:** 4.1 <paso> · 5.1 <prueba>
**Decidí:** <juicio propio, si hubo>.
**Barrido:** <3 hallazgos → `revision.md` | sin hallazgos relevantes>.
**Commit sugerido:** `<tipo>(<scope>): <mensaje>`

**Siguiente:** revisar juntos · ajustar algo · `/sda-end`.
```

### Reglas del formato

- Encabezado fijo: `## <emoji> <estado> · HU_NN — <título corto>`.
- Bloques en orden fijo; **se omiten los que no aplican** (`Barrido` solo si corriste el barrido).
  Nunca dejes un `<>` sin rellenar.
- Evidencia siempre literal: `archivo:línea` o el comando exacto con su resultado.
- Una idea por ítem, en una línea, sin párrafos ni recapitular lo ya dicho.
- Números literales: tests, archivos, funciones, escenarios.
- Listas numeradas de una línea con `Importancia:` inline (ver `## Presupuesto de texto`); en
  artefactos, el formato de tres bloques de `## Regla de listas`.
- Tabla solo en `Barrido`; en el resto, listas numeradas.
- La última línea es siempre `**Siguiente:**` con una sola acción o decisión.

## 1. Revisión

- Lee los artefactos de la HU: `backlog/<sprint>/HU_NN/{spec,design,tasks}.md`. Son el insumo
  esperado; si no están, pídemelos.
- Lee el `## Estrategia de tests` del `plan.md`: runner, estructura, comando y directorio de unitarios,
  y comando y directorio de integración. Si no está, avísame y lo decidimos antes de escribir tests.
- Contrasta el plan con el código actual. Si algo ya no encaja, dímelo antes de empezar.

## 2. Tests primero

- Escribe los tests **a partir de los escenarios de `spec.md`**, en el runner, la estructura y los
  directorios que diga el `plan.md`.
- **Ubicá los archivos según `estructura`:** `colocada` → `<Componente>/<Componente>.test.<ext>` junto
  al componente y su CSS; `separada` → directorios de unitarios e integración del plan; `mixta` → UI
  colocada y backend en los directorios.
- Cada escenario `DADO/CUANDO/ENTONCES` de la spec es el contrato: el test verifica el
  comportamiento observable, no detalles internos.
- Elige el nivel: **unitario** para lógica pura y **de integración** para lo que cruza módulos, CLI,
  base de datos, API o filesystem.
- Si la HU tiene sección **Validaciones obligatorias**, agrega los tests de **formato** (contenido
  exportado: celdas, moneda, fechas, encoding) y de **petición** (contrato del sync/API: payload,
  ids, idempotencia).
- **Corre y muestra rojo** una sola vez, antes de tocar código, con el bloque `### 🔴 Rojo`.
- **Detente para revisión.** Después de mostrar el rojo, espera mi confirmación explícita. No
  implementes nada hasta que te lo diga, esto es una obligación. Si te pido ajustes a los tests,
  mostralos con el bloque `### ⏸️ Ajuste` y volvé a detenerte.
- Si los tests no se pueden escribir con la estrategia del proyecto sin agregar dependencias,
  **párate y conversa** (no agregues librerías en silencio).

## 3. Implementación de golpe

1. Al recibir mi confirmación, marcá `[x]` las tareas de la fase de tests en `tasks.md` y después
   implementá toda la HU hasta verde, sin paradas intermedias y sin sumar casos no declarados en la
   spec. Documentá en esta misma pasada, según la sección **4. Documentación**.
2. Corre los tests unitarios y los de integración y muestra verde con el bloque `### 🟢 Verde`.
   Marcá `[x]` las tareas de implementación y validaciones en `tasks.md`.
3. En caso de que la implementación requiera tocar tests existentes, **párate y conversa** antes de cambiar nada. Explica qué falla, por qué y qué cambiará.
4. Si la implementación necesita una acción manual tuya (variable de entorno en el servidor, SQL en
   una base real, secreto, DNS, webhook, deploy), agregala a `## Pasos manuales` en `tasks.md` con la
   acción exacta (si la sección no existe, creala antes de `## Revisión manual`). No la ejecutes;
   avisame.

### `tasks.md` se actualiza mientras implementás (obligatorio)

`tasks.md` es el registro vivo de la HU, no un informe de cierre. **Cada vez que implementás código,
actualizás el archivo en ese mismo momento**, sin esperar al final de la HU:

- Terminás una tarea de implementación → marcá `[x]` esa tarea en `tasks.md` antes de pasar a la
  siguiente. Si la tarea abarca varios archivos, marcala al terminar el último.
- Terminás las validaciones de formato/petición o los tests de una fase → marcá `[x]` esas tareas en
  la misma pasada en que quedan en verde.
- Antes de mostrar verde, releé `tasks.md` completo: toda tarea hecha tiene que estar marcada y
  ninguna tarea pendiente puede quedar marcada. Si falta una marca, corregila ahí mismo.
- Nunca borres, renombres ni reescribas tareas existentes, y no marques nunca las de `## Pasos
  manuales` ni `## Revisión manual`: esas las marca el usuario.
- Si al implementar aparece una tarea que no está en `tasks.md`, no la agregues por tu cuenta:
  pará y conversá (ver **Parar solo si**).

## 4. Documentación (obligatoria)

Documentar **no es opcional y no se pregunta**: se hace en la misma pasada que la implementación,
antes de mostrar verde. Si la documentación ya existe, se **actualiza**; nunca se duplica.

- **Por cada archivo creado o modificado**: un comentario de archivo **después del bloque de
  importaciones** (si no hay importaciones, al inicio, debajo de la licencia o cabecera) que explique
  de qué trata el archivo, qué expone y qué **impacto** tiene en la aplicación: quién lo usa, qué flujo
  habilita y qué se rompería si cambia.
- **Por cada función creada** —incluye métodos, componentes, hooks, handlers y callbacks con
  nombre—: **una línea** inmediatamente antes de la firma que resuma qué hace y por qué importa en el
  proyecto. No repitas la firma ni parafrasees el nombre.
- **Actualizá lo obsoleto** que el cambio invalide: comentarios, docstrings, JSDoc, README o specs de
  `specs/`. Si un archivo ya tenía documentación de archivo o de función, **ampliala o corregila**; no
  agregues un segundo bloque.
- **Formato del repo primero**: usá el estilo de comentario del lenguaje (`/** ... */` en TS/JS,
  `"""..."""` en Python, `///` en Rust, etc.) y sus convenciones. Nada de `@param`/`@returns` salvo que
  el proyecto ya los use.
- **Sin ruido**: una o dos líneas por archivo y una por función. No documentes lo obvio.
- Si el lenguaje no admite comentarios (JSON, CSV), no inventes: documentá en el README o en el
  archivo vecino que corresponda.
- La documentación va dentro de la fase de implementación de `tasks.md`: no crees una fase nueva. Si
  el plan ya trae una tarea de documentación, marcala al terminar.

```ts
import { db } from './db';

/**
 * Repositorio de organizaciones: concentra las lecturas y escrituras que usa el módulo de
 * tesorería. Su cambio afecta el alta, el listado y los permisos de toda la aplicación.
 */

/**
 * Crea una organización y la deja disponible en el listado; es la puerta de entrada del flujo
 * principal de tesorería.
 */
export function createOrganization(input) { ... }
```

## 5. Barrido de huecos

Con la HU en verde, antes del cierre, ofrecé un barrido superficial de solo lectura.

1. Preguntá una sola vez, con opciones explícitas:
   **"¿Lanzo el barrido superficial de huecos e inconsistencias? (solo lectura, ~10 lecturas)"**.
   Opciones: **Sí** (recomendado) / **No**.
2. Si digo que no, pasá a la entrega sin mencionarlo.
3. Si digo que sí, leé `.agents/skills/sda-gap-scan/SKILL.md` y aplicá ese barrido tal cual, en esta
   misma sesión y respetando su límite de solo lectura. En Pi no hay subagentes: si no podés
   garantizarlo (solo lecturas, búsquedas y comandos de git de consulta), avisá y cerrá normal.
4. Brief compacto (no pegues el diff completo):
   - rutas de `backlog/<sprint>/HU_NN/`, su `plan.md` y `specs/<capability>/spec.md`;
   - archivos tocados (`git status --short` y `git diff --stat`);
   - una o dos líneas de qué entrega la HU;
   - comandos de unitarios e integración y que están en verde;
   - mi idioma y **"no modifiques nada"**.
5. Esperá el informe antes de cerrar y mostralo con el bloque `### 🔍 Barrido` (tabla, veredicto,
   alcance y dónde quedó guardado).
6. **No arregles nada** de lo que reporte: ni código, ni tests, ni artefactos. Tampoco lo conviertas en
   tarea por tu cuenta.
7. Si hay un hallazgo **alto** que contradice `spec.md`/`design.md` o deja un contrato ambiguo,
   mostralo antes de cerrar y preguntame cómo seguir.
8. Si hay al menos un hallazgo, ofrecé guardarlo con opciones explícitas:
   **"¿Guardo el informe en `backlog/<sprint>/HU_NN/revision.md`?"** (Sí / No). Si acepto, escribí
   el archivo: título `# HU_NN — Barrido de huecos`, fecha, veredicto, tabla y alcance. Nada más.

## 6. Entrega

Un único mensaje de cierre con el bloque `### ✅ Entrega`. Rellená solo los bloques que aplican:

- `**Verde:**` — cantidad de tests unitarios, integración y validaciones, con el resultado exacto.
- `**Doc:**` — contá solo lo que efectivamente tocaste: archivos con comentario de archivo, funciones
  con su línea y documentos preexistentes corregidos. Si no aplica (por ejemplo, solo JSON), decilo en
  una línea en lugar de inventar números.
- `**Piezas:**` — listado ordenado y solo lo nuevo: título, descripción con `archivo:línea` e
  `Importancia:` según `## Regla de listas`.
- `**Manual:**` — pasos de `## Pasos manuales` y pruebas de `## Revisión manual` que quedan para el
  usuario.
- `**Decidí:**` — solo si hubo juicio propio.
- `**Barrido:**` — solo si corriste el barrido. Si no hubo hallazgos, `sin hallazgos relevantes`.
- `**Commit sugerido:**` — solo si es buen punto (funcionalidad y refactor en commits distintos).
  **Nunca commitees.**
- `**Siguiente:**` — siempre: revisar juntos, ajustar algo o `/sda-end`.

Reglas adicionales:

- No marques las tareas de `## Pasos manuales` ni de `## Revisión manual`: las marca el usuario.
  Marca solo las fases de tests, implementación y validaciones. Si `tasks.md` usa el formato viejo
  (lista plana), distinguilas por su descripción.
- Si existe `.sda/trello.json`, ofrece una sola vez mover la tarjeta de esta HU a **En revisión**
  con `/sda-sync-trello` (opcional, nunca automático). Si no hay configuración de Trello, no
  lo menciones.
- Si hubo un hallazgo **alto** que contradice `spec.md`/`design.md`, mostralo dentro del bloque
  `🔍 Barrido` antes de cerrar y preguntá cómo seguir.

## Parar solo si

- Aparece una decisión de diseño que no está en `design.md`.
- Se cuela algo no pedido, aunque parezca razonable.
- **Hay que tocar un test** existente: párate antes, avisa cuál, por qué y qué cambiará.
- **Hay que tocar funcionalidad preexistente**: evidéncialo (qué hace hoy, quién depende, qué se
  rompería) y muéstralo para conversar antes de tocarlo.
- **El barrido reporta un hallazgo alto** que contradice `spec.md`/`design.md`: mostralo y preguntá;
  no lo corrijas por tu cuenta.
- Aparece una tarea que no está en `tasks.md` o cambia el alcance del plan: pará y conversá antes de
  agregarla al archivo.
- Dos intentos sin verde.

## Reglas de test

- El valor esperado sale del escenario de `spec.md`, **nunca** de la misma lógica que el código.
- Se prueba el comportamiento por la interfaz pública, no detalles internos.
- Formato y peticiones se validan siempre que la HU toque exportación o datos.
- El runner, la **estructura** y la ubicación los manda el `## Estrategia de tests` del `plan.md`; no
  improvises.
- **Cada test documentado** con una descripción encima que cite el escenario de la spec:

```js
// Escenario #01 — la tesorera crea una organización y la ve en la lista.
test('crear organización la muestra en la lista', () => { ... })
```

- No modificar tests existentes para que pase código nuevo: si hace falta, párate y conversa.
