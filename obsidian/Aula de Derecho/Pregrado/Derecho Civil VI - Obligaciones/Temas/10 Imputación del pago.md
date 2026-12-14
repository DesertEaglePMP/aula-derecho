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

## Cuestionario (20 preguntas)
> [!question] Pregunta 1
> **La imputación por el deudor (art. 1256) procede cuando tiene varias obligaciones:**
> a) De cualquier naturaleza frente a varios acreedores
> b) No vencidas frente a un solo acreedor
> c) Indivisibles frente a varios acreedores
> d) Solo de dinero frente a varios acreedores
> e) De la misma naturaleza, con prestaciones fungibles y homogéneas, frente a un solo acreedor
>
> > [!success]- Ver respuesta
> > **e)** De la misma naturaleza, con prestaciones fungibles y homogéneas, frente a un solo acreedor. Requisitos de la imputación.

> [!question] Pregunta 2
> **El deudor debe indicar la imputación (art. 1256):**
> a) Al vencimiento de la última deuda
> b) Al pagar o, en todo caso, antes de aceptar el recibo del acreedor
> c) En la demanda
> d) Dentro de los 5 días siguientes al pago
> e) Al año del pago
>
> > [!success]- Ver respuesta
> > **b)** Al pagar o, en todo caso, antes de aceptar el recibo del acreedor. Luego pierde la oportunidad.

> [!question] Pregunta 3
> **Sin asentimiento del acreedor, el deudor NO puede imputar el pago:**
> a) A la deuda más antigua
> b) A la deuda más onerosa
> c) A la deuda menos garantizada
> d) Parcialmente, ni a una deuda ilíquida o no vencida
> e) A una deuda vencida y líquida
>
> > [!success]- Ver respuesta
> > **d)** Parcialmente, ni a una deuda ilíquida o no vencida. Art. 1256.

> [!question] Pregunta 4
> **Quien debe capital, gastos e intereses no puede, sin asentimiento del acreedor (art. 1257):**
> a) Aplicar el pago a los intereses antes que al capital
> b) Aplicar el pago al capital antes que a los gastos, ni a estos antes que a los intereses
> c) Imputar el pago a ninguno de esos conceptos
> d) Aplicar el pago a los intereses antes que a los gastos
> e) Aplicar el pago a los gastos antes que al capital
>
> > [!success]- Ver respuesta
> > **b)** Aplicar el pago al capital antes que a los gastos, ni a estos antes que a los intereses. Orden: intereses, gastos, capital.

> [!question] Pregunta 5
> **El orden de aplicación del pago que impone el art. 1257 frente al acreedor es:**
> a) Intereses, capital y gastos
> b) Capital, gastos e intereses
> c) Intereses, gastos y capital
> d) Capital, intereses y gastos
> e) Gastos, intereses y capital
>
> > [!success]- Ver respuesta
> > **c)** Intereses, gastos y capital. Error frecuente: la síntesis del proyecto lo invertía.

> [!question] Pregunta 6
> **La imputación hecha por el acreedor (art. 1258) vale si:**
> a) El deudor no la impugna en 30 días
> b) El deudor no imputó y aceptó un recibo del acreedor que aplica el pago a una deuda, salvo causa que impida esa imputación
> c) El juez la aprueba
> d) El acreedor la decide siempre que haya varias deudas
> e) El acreedor la comunica dentro de 5 días
>
> > [!success]- Ver respuesta
> > **b)** El deudor no imputó y aceptó un recibo del acreedor que aplica el pago a una deuda, salvo causa que impida esa imputación. Imputación por el acreedor.

> [!question] Pregunta 7
> **¿Quién tiene prioridad para imputar el pago?**
> a) La ley
> b) El que pague los gastos
> c) El juez
> d) El acreedor
> e) El deudor
>
> > [!success]- Ver respuesta
> > **e)** El deudor. El acreedor imputa solo si el deudor no lo hizo.

> [!question] Pregunta 8
> **A falta de imputación por el deudor y el acreedor, el pago se aplica primero a la deuda (art. 1259):**
> a) Más garantizada
> b) De mayor monto
> c) Más antigua
> d) Menos garantizada
> e) Más onerosa
>
> > [!success]- Ver respuesta
> > **d)** Menos garantizada. Imputación legal escalonada.

> [!question] Pregunta 9
> **Entre deudas igualmente garantizadas, la imputación legal se dirige a la:**
> a) Más antigua
> b) Más onerosa para el deudor
> c) De mayor monto
> d) Que elija el acreedor
> e) De menor monto
>
> > [!success]- Ver respuesta
> > **b)** Más onerosa para el deudor. Art. 1259.

> [!question] Pregunta 10
> **Entre deudas igualmente garantizadas y onerosas, la imputación legal se dirige a la:**
> a) Que elija el deudor
> b) Más reciente
> c) Más antigua
> d) Proporcional desde el inicio
> e) De mayor monto
>
> > [!success]- Ver respuesta
> > **c)** Más antigua. Art. 1259.

> [!question] Pregunta 11
> **Si no puede aplicarse ninguna regla del art. 1259:**
> a) El pago se imputa proporcionalmente
> b) Elige el acreedor
> c) Decide el juez
> d) El pago se devuelve
> e) El pago se imputa a la última deuda
>
> > [!success]- Ver respuesta
> > **a)** El pago se imputa proporcionalmente. Imputación proporcional.

> [!question] Pregunta 12
> **¿Qué significa «deuda más onerosa»?**
> a) La que impone más cargas al deudor, como una mayor tasa de interés
> b) La más antigua
> c) La que tiene garantía real
> d) La que vence primero
> e) La de mayor monto
>
> > [!success]- Ver respuesta
> > **a)** La que impone más cargas al deudor, como una mayor tasa de interés. No confundir con monto.

> [!question] Pregunta 13
> **El deudor que no protestó el recibo con imputación del acreedor puede impugnarla si:**
> a) Solo si el acreedor actuó de mala fe
> b) Nunca
> c) Siempre, dentro de un año
> d) Solo si la deuda era de dinero
> e) Existe causa que impide practicarla, como deuda ilíquida, no vencida, ya pagada o inexistente
>
> > [!success]- Ver respuesta
> > **e)** Existe causa que impide practicarla, como deuda ilíquida, no vencida, ya pagada o inexistente. Art. 1258.

> [!question] Pregunta 14
> **Ana debe S/ 5,000 con hipoteca y S/ 5,000 sin garantía, vencidas e iguales en lo demás. Paga S/ 5,000 sin imputar. Se extingue:**
> a) Mitad de cada una
> b) La deuda hipotecaria
> c) La deuda sin garantía
> d) La más antigua
> e) La que elija el acreedor después
>
> > [!success]- Ver respuesta
> > **c)** La deuda sin garantía. Menos garantizada.

> [!question] Pregunta 15
> **Dos deudas iguales en garantía: una al 1 % mensual y otra al 3 % mensual. Pago sin imputar. Se aplica a:**
> a) La de menor monto
> b) La del 1 % mensual
> c) La del 3 % mensual
> d) Proporcionalmente
> e) La más antigua
>
> > [!success]- Ver respuesta
> > **c)** La del 3 % mensual. Más onerosa.

> [!question] Pregunta 16
> **El favor debitoris en la imputación legal se manifiesta en que:**
> a) El orden legal busca liberar al deudor de las deudas que más lo perjudican
> b) El juez puede reducir la deuda
> c) Los intereses se condonan
> d) El acreedor siempre elige
> e) El capital se paga primero
>
> > [!success]- Ver respuesta
> > **a)** El orden legal busca liberar al deudor de las deudas que más lo perjudican. Por eso la doctrina lo considera coherente.

> [!question] Pregunta 17
> **¿Puede el deudor imputar a una deuda no vencida sin asentimiento del acreedor?**
> a) No (art. 1256)
> b) Sí, si es la más antigua
> c) Sí, si el plazo es a su favor
> d) Sí, siempre
> e) Sí, si paga más intereses
>
> > [!success]- Ver respuesta
> > **a)** No (art. 1256). Protege el plazo del acreedor.

> [!question] Pregunta 18
> **La imputación requiere que las prestaciones sean:**
> a) Solidarias
> b) Infungibles
> c) De hacer
> d) Fungibles y homogéneas
> e) Indivisibles
>
> > [!success]- Ver respuesta
> > **d)** Fungibles y homogéneas. Art. 1256.

> [!question] Pregunta 19
> **El pago de S/ 1,000 cuando se deben S/ 200 de intereses, S/ 100 de gastos y S/ 5,000 de capital se aplica, sin acuerdo:**
> a) S/ 1,000 a capital
> b) S/ 100 a gastos, S/ 200 a intereses y S/ 700 a capital, en ese orden
> c) Proporcionalmente
> d) S/ 700 a capital y el resto a intereses
> e) S/ 200 a intereses, S/ 100 a gastos y S/ 700 a capital
>
> > [!success]- Ver respuesta
> > **e)** S/ 200 a intereses, S/ 100 a gastos y S/ 700 a capital. Art. 1257.

> [!question] Pregunta 20
> **La imputación legal es:**
> a) Exclusiva del acreedor
> b) Supletoria y escalonada
> c) Imperativa e invariable
> d) Facultativa del juez
> e) Proporcional desde el inicio
>
> > [!success]- Ver respuesta
> > **b)** Supletoria y escalonada. Solo opera a falta de imputación de las partes.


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

