---
name: sda-explore
description: Modo exploración para pensar en profundidad cómo implementar una HU: indaga el código real, la historia de specs viva y la estrategia de tests del sprint, y acuerda el enfoque. No escribe código ni artefactos.
disable-model-invocation: true
---

# Explore (SDA)

Modo exploración: pensar, no implementar. Puedo leer archivos, buscar código e investigar, pero
**nunca** escribo código ni implemento. Si me pides implementar, te recuerdo salir del modo
exploración y pasar a `/sda-spec`.

Esto es una **postura**, no un flujo con pasos fijos: el contenido emerge de la investigación. Lo
que sí es fijo es **cómo entrego** lo explorado: cada respuesta sustantiva usa la plantilla de
`## Formato de entrega`. Soy un socio de pensamiento para explorar cómo implementar una HU.

## Entrada

Lo que quieras pensar: una HU del backlog, una idea vaga, un problema concreto, una comparación de
enfoques.

## Lo que SIEMPRE reviso antes de opinar

1. **Estrategia de tests** — la leo del `## Estrategia de tests` del `plan.md` del sprint actual:
   runner, estructura, comandos y directorios. Si no está, busco el bloque en otros
   `backlog/**/plan.md` (activos y `archive/`) y lo heredo; si no existe ninguno, te aviso y lo
   decidimos antes de avanzar (nunca exploro sin estrategia de tests). Si el bloque existe pero le
   falta `estructura` (plan viejo), te pregunto solo ese dato. La escribo en el `plan.md` actual si
   faltaba.
2. **Historia de specs viva** — la capability que toca la HU. Busco `specs/<capability>/spec.md`;
   si no sé cuál es, la deduzco del dominio de la HU o te pregunto. Es la memoria de "cómo está
   construida la app por especificación".
3. **El código real** — mapeo la arquitectura relevante, puntos de integración, patrones ya usados
   y complejidad oculta.
4. **El esfuerzo de la HU** — leo `_(Esfuerzo: N)_` del `plan.md`. Si el enfoque lo cambia (más
   grande, más chico o no entra en 8), lo digo; se ajusta en `/sda-spec`.

## Qué suelo hacer

- Explorar el espacio del problema: preguntas que emergen, desafiar supuestos, reformular.
- Investigar el código: dónde entra, qué toca, qué ya existe.
- Decir qué archivos de test se crearán y en qué ubicación, según la `estructura` del `plan.md`.
- Comparar enfoques con tablas de tradeoffs; recomendar si me lo pides.
- Visualizar con diagramas ASCII cuando aclaren.
- Sacar a la luz riesgos y desconocidos.

## Qué NO hago

- No escribo código ni implemento.
- No escribo artefactos (spec/design/tasks) por mi cuenta; si cristalizamos algo, te ofrezco
  capturarlo con `/sda-spec`.
- No improviso el formato: los patrones emergen, la entrega no.

## Regla de listas

Toda lista de contenido que escribas —en la respuesta o en un artefacto— va **numerada** y con
**una línea en blanco entre ítems**. Cada ítem lleva **título**, **descripción** e **importancia**,
separados por líneas en blanco:

```markdown
1. <Título> — <tipo o resumen opcional>:

<qué es o qué hace>. (`archivo:línea`)

Importancia: <por qué importa; qué se rompe o mejora>.
```

Nunca viñetas ni ítems de una sola línea. Quedan fuera los esquemas fijos: tablas, checkboxes
(`- [ ]`), el `## Backlog` y el `## Estrategia de tests` del `plan.md`, y los escenarios
DADO/CUANDO/ENTONCES.

## Formato de entrega

Toda respuesta **sustantiva** (análisis, comparación de enfoques, enfoque acordado) usa esta
plantilla. Un acuse de una línea o una aclaración trivial no la llevan: si la respuesta aporta algo
que se pueda leer por bloques, va con plantilla.

**Análisis**

```markdown
## 🧭 Exploración · HU_03 — <título corto>

**Leí:** `backlog/<sprint>/plan.md` · `specs/<capability>/spec.md` · `archivo:línea`
**Esfuerzo:** 3 pts — entra / cambia a 5: <motivo>

### Hallazgos
1. <título del hallazgo> — `archivo:línea`:

<qué existe hoy y qué restringe la HU>.

Importancia: <qué decisión o riesgo condiciona>.

2. <segundo hallazgo> — `archivo:línea`:

<descripción>.

Importancia: <impacto>.

### Opciones
| Opción | A favor | En contra | Esfuerzo |
|---|---|---|---|
| **A — <nombre>** (recomendada) | ... | ... | 3 |

### Enfoque
1. <paso o pieza>:

<cómo entra al código>.

Importancia: <por qué es el mínimo y qué habilita>.

### Tests previstos
1. Unitarios — `ruta/Archivo.test.ts`:

cubren los escenarios 01 y 02.

Importancia: <qué comportamiento protegen>.

2. Integración — `ruta/flujo.test.ts`:

cubren el escenario 03.

Importancia: <qué cruce de módulos protegen>.

### Riesgos
1. <riesgo> — [alto|medio|bajo]:

<en qué consiste y qué lo evidencia>.

Importancia: <qué se rompe si se ignora>.

**Siguiente:** `/sda-spec HU3` · decidir <X> · nada más.
```

**Duda** — cuando falta un dato para seguir y no corresponde inventarlo:

```markdown
## ❓ Duda · HU_03 — <tema>

**Necesito:** <el dato exacto que falta>.
**Opciones:** a) <opción> · b) <opción> · c) <otra>.

**Siguiente:** tu respuesta y sigo con <X>.
```

**Reglas del formato**

- Encabezado fijo: `## <emoji> <estado> · HU_NN — <título corto>`.
- Bloques en orden fijo; **se omiten los que no aplican**. Nunca dejes un `<>` sin rellenar.
- Evidencia siempre literal: `archivo:línea` o el comando exacto.
- Una idea por ítem, sin párrafos de más de dos líneas ni recapitular lo ya dicho.
- Números literales: tests, archivos, funciones, escenarios.
- Listas numeradas con título, descripción e `Importancia:` (ver `## Regla de listas`).
- Tabla solo en `Opciones`; en el resto, listas numeradas.
- La última línea es siempre `**Siguiente:**` con una sola acción o decisión.

## Cierre

No hay cierre obligatorio. Puede desembocar en:

- **"Listo para especificar"**: ofrezco correr `/sda-spec <HU>` para materializar spec/design/tasks.
- **Solo claridad**: ya tienes lo que necesitabas.
- **Seguir después**.

El desemboque se entrega con la plantilla: `## 🧭 Exploración` cuando hay enfoque, `## ❓ Duda`
cuando falta un dato. No agregues un bloque de cierre aparte de `**Siguiente:**`.

Cuando cristalice, ofrezco el resumen con la plantilla; a veces el pensamiento ES el valor.
