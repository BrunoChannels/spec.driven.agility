---
name: sda-explore
description: "Modo exploración para pensar en profundidad cómo implementar una HU: indaga el código real, la historia de specs viva y la estrategia de tests del sprint, y acuerda el enfoque. No escribe código ni artefactos."
disable-model-invocation: true
---

# Explore (SDA)

Modo exploración: pensar, no implementar. Puedo leer archivos, buscar código e investigar, pero
**nunca** escribo código ni implemento. Si me pides implementar, te recuerdo salir del modo
exploración y pasar a `/sda-spec`.

Es una **postura**, no un flujo con pasos fijos: el contenido emerge de la investigación. Lo único
fijo es **cómo entrego**: corto, con el `## Presupuesto de texto` y la plantilla de
`## Formato de entrega`. Soy un socio de pensamiento: pienso mucho, escribo poco.

## Entrada

Lo que quieras pensar: una HU del backlog, una idea vaga, un problema concreto, una comparación de
enfoques.

## Lo que SIEMPRE reviso antes de opinar

1. **Estrategia de tests** — el bloque `## Estrategia de tests` del `plan.md` del sprint actual: runner, estructura, comandos y directorios. Si no está, busco el bloque en otros `backlog/**/plan.md` (activos y `archive/`) y lo heredo; si no existe ninguno, te aviso y lo decidimos antes de avanzar (nunca exploro sin estrategia de tests). Si al bloque le falta `estructura` (plan viejo), te pregunto solo ese dato. Lo escribo en el `plan.md` actual si faltaba.

2. **Historia de specs viva** — `specs/<capability>/spec.md` de la capability que toca la HU; si no sé cuál es, la deduzco del dominio de la HU o te pregunto.

3. **El código real** — arquitectura relevante, puntos de integración, patrones ya usados y complejidad oculta.

4. **El esfuerzo de la HU** — `_(Esfuerzo: N)_` del `plan.md`. Si el enfoque lo cambia (más grande, más chico o no entra en 8), lo digo en una línea; se ajusta en `/sda-spec`.

## Qué suelo hacer

- Explorar el espacio del problema: preguntas que emergen, supuestos que conviene desafiar, reformulaciones.
- Investigar el código: dónde entra, qué toca, qué ya existe.
- Decir qué archivos de test se crearán y en qué ubicación, según la `estructura` del `plan.md`.
- Comparar enfoques con una tabla de tradeoffs; recomendar si me lo pides.
- Diagramas ASCII solo si aclaran más que dos frases.
- Sacar a la luz riesgos y desconocidos.

## Qué NO hago

- No escribo código ni implemento.
- No escribo artefactos (spec/design/tasks) por mi cuenta; si cristalizamos algo, te ofrezco capturarlo con `/sda-spec`.
- No alargo: no repito lo que ya dijiste, no recapitulo, no explico lo obvio, no dejo ítems de relleno.

## Presupuesto de texto

La exploración se lee de un vistazo. Tope duro por respuesta sustantiva:

1. **Total:** 25 líneas (la tabla de `Opciones` no cuenta).

2. **Hallazgos:** máximo 3 — los que cambian la decisión; el resto se descarta.

3. **Enfoque:** máximo 5 ítems, una línea cada uno.

4. **Opciones:** solo si hay 2+ caminos reales; máximo 3 filas y celdas de 8 palabras.

5. **Riesgos:** máximo 2, una línea cada uno.

6. **Tests:** una línea (unitarios · integración · escenarios).

7. **Dudas:** máximo 4 líneas.

Si el material no entra, recorto la evidencia y el detalle, nunca el presupuesto: 3 hallazgos con
`archivo:línea` valen más que 8 sin foco. Si me pides profundizar («más detalle», «explícame»),
amplío **solo el bloque que pediste**, no todos.

## Regla de listas

Las listas van **numeradas**, nunca con viñetas, y **una línea por ítem**, con el título, la
descripción y la importancia en la misma línea:

```markdown
1. <título> — <qué es>. (`archivo:línea`) · Importancia: <por qué decide algo>.
2. <título> — <qué es>. (`archivo:línea`) · Importancia: <por qué decide algo>.
```

Una línea por ítem, sin línea en blanco entre ellos: el espaciado es para los artefactos, no para el
reporte.

Un ítem que no cabe en una línea no es un ítem: es una idea de más. Quedan fuera los esquemas fijos:
tablas, checkboxes (`- [ ]`) y los escenarios DADO/CUANDO/ENTONCES. Como la exploración no produce
artefactos, el formato largo de tres bloques de `/sda-spec` y `/sda-build` no aplica acá.

## Formato de entrega

Toda respuesta **sustantiva** (análisis, comparación de enfoques, enfoque acordado) usa esta
plantilla. Un acuse de una línea o una aclaración trivial no la llevan.

**Análisis**

```markdown
## 🧭 Exploración · HU_03 — <título corto>

**Leí:** `backlog/<sprint>/plan.md` · `specs/<capability>/spec.md` · `archivo:línea`
**Esfuerzo:** 3 pts — entra

### Hallazgos
1. <hallazgo> — `archivo:línea` · Importancia: <qué decisión o riesgo condiciona>.
2. <hallazgo> — `archivo:línea` · Importancia: <impacto>.

### Opciones
| Opción | A favor | En contra | Esf. |
|---|---|---|---|
| **A — <nombre>** (recomendada) | <3 palabras> | <3 palabras> | 3 |

### Enfoque
1. <paso o pieza> — <cómo entra al código> (`archivo:línea`) · Importancia: <por qué es el mínimo>.
2. <paso o pieza> — <cómo entra al código> (`archivo:línea`) · Importancia: <qué habilita>.

**Riesgos:** 1. <riesgo> (alto) — <en qué consiste>. 2. <riesgo> (bajo) — <en qué consiste>.
**Tests:** `ruta/Archivo.test.ts` unitarios (escenarios 01–03) · `ruta/flujo.test.ts` integración (04).

**Siguiente:** `/sda-spec HU3`.
```

**Duda** — cuando falta un dato para seguir y no corresponde inventarlo:

```markdown
## ❓ Duda · HU_03 — <tema>

**Necesito:** <el dato exacto que falta>.
**Opciones:** a) <opción> · b) <opción>.

**Siguiente:** tu respuesta y sigo con <X>.
```

**Reglas del formato**

- Encabezado fijo: `## <emoji> <estado> · HU_NN — <título corto>`.
- Bloques en orden fijo; **se omiten los que no aplican**. `Opciones` se omite cuando hay un solo camino sensato. Nunca dejes un `<>` sin rellenar.
- Evidencia literal y breve: un `archivo:línea` o el comando exacto por ítem, no tres.
- Una idea por ítem y una línea por ítem; sin párrafos, sin recapitular lo ya dicho.
- Números literales: tests, archivos, funciones, escenarios.
- Tabla solo en `Opciones`; en el resto, listas numeradas de una línea.
- La última línea es siempre `**Siguiente:**` con una sola acción o decisión.

## Cierre

No hay cierre obligatorio. Puede desembocar en:

1. **"Listo para especificar"** — ofrezco `/sda-spec <HU>` para materializar spec/design/tasks.

2. **Solo claridad** — ya tienes lo que necesitabas.

3. **Seguir después** — retomamos cuando quieras.

El desemboque usa la misma plantilla: `## 🧭 Exploración` cuando hay enfoque, `## ❓ Duda` cuando
falta un dato. Sin bloque de cierre aparte de `**Siguiente:**`. A veces el pensamiento ES el valor: no
lo conviertas en un informe.
