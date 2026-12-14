---
curso: "Derecho Civil VI: Obligaciones"
bloque: "El pago"
articulos: "1256-1259"
tags: [derecho/civil, obligaciones, imput]
estado: por-estudiar
---
# Imputación del pago

**Arts. 1256-1259 CC** · Bloque: El pago · [[00 Mapa del curso]] · ← [[09 Pago por consignación]] · [[11 Pago con subrogación]] →

> [!abstract] Concepto
> Decide a qué deuda se aplica un pago cuando el deudor tiene varias de la misma naturaleza frente al mismo acreedor y lo pagado no alcanza para todas. Orden de prioridad: deudor, acreedor, ley.

## Mapa mental
```mermaid
mindmap
  root((Imputación del pago))
    Por el deudor · 1256
      Varias deudas de la misma naturaleza, fungibles y homogéneas, con un solo acreedor
      Indica al pagar, o antes de aceptar el recibo, a cuál se aplica
      Sin asentimiento del acreedor no puede imputar a deuda ilíquida o no vencida, ni parcialmente
    Orden imperativo · 1257
      Primero intereses
      Luego gastos
      Al final capital
      Salvo asentimiento del acreedor
    Por el acreedor · 1258
      Si el deudor no imputó y aceptó un recibo que aplica el pago a una deuda
      No puede reclamar, salvo causa que impida esa imputación · deuda ilíquida, no vencida, ya pagada
    Legal · 1259
      1 - Deuda menos garantizada
      2 - Entre igualmente garantizadas, la más onerosa
      3 - Entre igual garantía y onerosidad, la más antigua
      4 - Si nada aplica, proporcionalmente
```

## Esquema
- **Por el deudor (1256)**
  - Varias deudas de la misma naturaleza, fungibles y homogéneas, con un solo acreedor
  - Indica al pagar, o antes de aceptar el recibo, a cuál se aplica
  - Sin asentimiento del acreedor no puede imputar a deuda ilíquida o no vencida, ni parcialmente
- **Orden imperativo (1257)**
  - Primero intereses
  - Luego gastos
  - Al final capital
  - Salvo asentimiento del acreedor
- **Por el acreedor (1258)**
  - Si el deudor no imputó y aceptó un recibo que aplica el pago a una deuda
  - No puede reclamar, salvo causa que impida esa imputación (deuda ilíquida, no vencida, ya pagada)
- **Legal (1259)**
  - 1. Deuda menos garantizada
  - 2. Entre igualmente garantizadas, la más onerosa
  - 3. Entre igual garantía y onerosidad, la más antigua
  - 4. Si nada aplica, proporcionalmente

## Diagrama de flujo: ¿A qué deuda se aplica el pago?
```mermaid
flowchart TD
  a{"¿El deudor indicó la deuda al<br>pagar (o antes de aceptar el<br>recibo)?"}
  b{"¿Eligió capital antes que<br>intereses o gastos, o una<br>deuda ilíquida o no vencida?"}
  c{"¿Aceptó un recibo del acreedor<br>que imputa el pago?"}
  d{"Imputación legal: ¿las deudas<br>tienen distinta garantía?"}
  e{"¿Tienen distinta onerosidad<br>(tasa, cargas)?"}
  f{"¿Tienen distinta antigüedad?"}
  r1(["Vale la imputación del deudor.<br><b>Art. 1256</b>"])
  r2(["No vale contra el acreedor: se aplica<br>primero a intereses, luego a gastos,<br>luego a capital; y no a deuda ilíquida<br>o no vencida.<br><b>Art. 1256, 1257</b>"])
  r3(["Vale la imputación del acreedor, salvo<br>causa que la impida.<br><b>Art. 1258</b>"])
  r4(["A la deuda menos garantizada.<br><b>Art. 1259</b>"])
  r5(["A la más onerosa para el deudor (no la<br>de mayor monto).<br><b>Art. 1259</b>"])
  r6(["A la más antigua.<br><b>Art. 1259</b>"])
  r7(["Proporcionalmente entre todas.<br><b>Art. 1259</b>"])
  a -->|"Sí"| b
  a -->|"No"| c
  b -->|"No"| r1
  b -->|"Sí, sin asentimiento del<br>acreedor"| r2
  c -->|"Sí"| r3
  c -->|"No"| d
  d -->|"Sí"| r4
  d -->|"No, igual garantía"| e
  e -->|"Sí"| r5
  e -->|"No"| f
  f -->|"Sí"| r6
  f -->|"No"| r7
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4,r5,r6,r7 res
```

## Ejemplo práctico
> [!example]
> Ana debe a un mismo acreedor S/ 5,000 con hipoteca y S/ 5,000 sin garantía. Paga S/ 5,000 sin indicar nada: se aplica a la deuda sin garantía (1259). Si además debía S/ 300 de intereses y S/ 100 de gastos, y no hay asentimiento del acreedor, el pago va primero a intereses, luego a gastos y al final a capital (1257).

## Fichas de recuerdo activo
#flashcards/obligaciones/imput

Orden del 1257::Intereses, luego gastos, luego capital, salvo asentimiento del acreedor. (Ojo: la síntesis del proyecto dice «gastos, intereses, capital»; el texto del 1257 da intereses primero.)

¿Quién tiene prioridad para imputar?::El deudor (1256). El acreedor imputa solo si el deudor no lo hizo y aceptó su recibo (1258).

Orden de la imputación legal (1259)::Menos garantizada, más onerosa, más antigua y, si nada aplica, proporcional.

¿Qué es la deuda «más onerosa»?::La que impone más cargas al deudor (por ejemplo, mayor tasa), no la de mayor monto.

Límites del deudor al imputar (1256)::Sin asentimiento del acreedor no puede imputar a deuda ilíquida o no vencida, ni hacer imputación parcial.

## Test
> [!question] Pregunta 1
> **El deudor paga S/ 1,000 y pide aplicarlo al capital, pero debe intereses y gastos. Sin asentimiento del acreedor, se aplica primero a:**
> a) Capital
> b) Gastos
> c) Intereses
> d) Proporcionalmente
>
> > [!success]- Ver respuesta
> > **c)** Intereses. Art. 1257: intereses, gastos y capital.

> [!question] Pregunta 2
> **La imputación legal empieza por la deuda:**
> a) Más antigua
> b) Más onerosa
> c) Menos garantizada
> d) De mayor monto
>
> > [!success]- Ver respuesta
> > **c)** Menos garantizada. Art. 1259.

> [!question] Pregunta 3
> **Si el deudor no protestó el recibo del acreedor que imputa el pago...**
> a) Nunca puede impugnar
> b) Puede impugnar si hay causa que impida esa imputación
> c) Puede impugnar siempre
> d) La deuda se nova
>
> > [!success]- Ver respuesta
> > **b)** Puede impugnar si hay causa que impida esa imputación. Art. 1258.


## Casos prácticos
> [!question] Caso 1
> Ana debe a un mismo acreedor S/ 5,000 con hipoteca y S/ 5,000 sin garantía, ambas vencidas, al mismo interés. Paga S/ 5,000 sin indicar nada y no recibe recibo con imputación.
>
> **¿Qué deuda se extingue?**
> a) La hipotecaria
> b) La sin garantía
> c) Mitad y mitad
> d) La más antigua
>
> > [!success]- Ver respuesta
> > **b)** La sin garantía. Imputación legal: la menos garantizada (1259).

