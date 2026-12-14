---
tema: S02-T02-C04
articulos: 1256-1259
tags: [obligaciones, pago, imputacion]
aliases: [Imputación del pago, Imputación]
---
# C04 · Imputación del pago (arts. 1256-1259)

← [[C03 Pago por consignación]] · [[00 Inicio]] · Siguiente: [[C05 Pago con subrogación]]

> [!summary] En 30 segundos
> ¿Qué deuda se extingue con un pago que no alcanza para todas? Orden: **1.º deudor** (1256) → **2.º acreedor** por recibo aceptado (1258) → **3.º ley** (1259): menos garantizada → más onerosa → más antigua → proporcional. Dentro de una deuda, sin asentimiento del acreedor: **intereses → gastos → capital** (1257).

> [!danger] Corrección importante
> El art. 1257 imputa **primero a INTERESES, luego a GASTOS y al final a CAPITAL**. La síntesis del proyecto (`Sintesis_Obligaciones_Examen_Final.docx`) dice "gastos, intereses, capital": **está mal**. El texto legal dice que el deudor no puede aplicar el pago "al capital antes que a los gastos, ni a estos antes que a los intereses".

## Mapa mental
```mermaid
mindmap
  root((Imputación del pago))
    Presupuestos
      Mismo deudor y acreedor
      Varias deudas homogéneas
      Pago insuficiente
      No cabe en no hacer
    1 Por el deudor - 1256
      Al pagar o antes de aceptar recibo
      No a deuda ilíquida o no vencida sin asentimiento
      Respeta el 1257
    Orden interno - 1257
      1 Intereses
      2 Gastos
      3 Capital
    2 Por el acreedor - 1258
      Recibo aceptado por el deudor
    3 Legal - 1259
      Menos garantizada
      Más onerosa
      Más antigua
      Proporcional
```

## Diagrama de flujo
```mermaid
flowchart TD
    A["Pago insuficiente para todas las deudas"] --> B{"¿El deudor indicó a qué deuda?<br/>(1256)"}
    B -- Sí --> B1["Se respeta, pero dentro de la deuda:<br/>INTERESES → GASTOS → CAPITAL (1257)"]
    B -- No --> C{"¿Aceptó un recibo del acreedor<br/>con imputación? (1258)"}
    C -- Sí --> C1["Vale la del acreedor<br/>(salvo causa que la impida)"]
    C -- No --> D["Imputación legal (1259)"]
    D --> D1["1. Menos garantizada"]
    D1 --> D2["2. Más onerosa"]
    D2 --> D3["3. Más antigua"]
    D3 --> D4["4. Proporcional"]
```

## Base normativa
| Art. | Regla | Ojo |
|---|---|---|
| [[Art. 1256]] | Imputa el deudor al pagar o antes de aceptar recibo | No a deuda ilíquida o no vencida sin asentimiento |
| [[Art. 1257]] | **Intereses → gastos → capital** | Salvo asentimiento del acreedor |
| [[Art. 1258]] | Imputación del acreedor por recibo aceptado | Puede impugnarse si hay causa que la impida |
| [[Art. 1259]] | Legal: menos garantizada → más onerosa → más antigua → proporcional | "Más onerosa" ≠ mayor monto |

## Casos
> [!example]- Caso 1 · Dos préstamos (Piura)
> Ana debe S/ 10,000 con hipoteca y S/ 8,000 sin garantía; paga S/ 8,000 sin imputar.
> **Solución:** imputación legal a la menos garantizada: se extingue la de S/ 8,000 sin garantía (1259).

> [!example]- Caso 2 · "Para el capital" (Chiclayo)
> Debe S/ 50,000 de capital, S/ 2,000 de gastos y S/ 6,000 de intereses; paga S/ 50,000 "para el capital".
> **Solución:** sin asentimiento del acreedor: S/ 6,000 a intereses, S/ 2,000 a gastos, S/ 42,000 a capital. Quedan S/ 8,000 de capital (1257).

## Trampas de examen
- ❌ "Orden: capital, gastos, intereses" o "gastos, intereses, capital" → **intereses, gastos, capital** (1257).
- ❌ "La más onerosa es la de mayor monto" → la que impone más cargas (tasa mayor).
- ❌ "El acreedor tiene prioridad para imputar" → primero el deudor (1256).
- ❌ "La legal empieza por la más antigua" → empieza por la menos garantizada.

## Fichas #flashcards/S02/imputacion
¿En qué orden se imputa un pago entre capital, gastos e intereses sin asentimiento del acreedor (1257)?::Primero intereses, luego gastos y al final capital.
¿Quién tiene prioridad para imputar el pago?::El deudor (1256); luego el acreedor mediante recibo aceptado (1258); si ninguno, la ley (1259).
¿Cuál es el orden de la imputación legal (1259)?::Deuda menos garantizada; entre igualmente garantizadas, la más onerosa; entre iguales, la más antigua; si no, proporcionalmente.
¿Puede el deudor imputar a una deuda no vencida sin asentimiento del acreedor?::No. Sin asentimiento del acreedor no se imputa el pago parcialmente ni a una deuda ilíquida o no vencida (1256).
