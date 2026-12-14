---
curso: "Derecho Civil VI: Obligaciones"
bloque: "Extinción, inejecución y mora"
articulos: "1333-1340"
tags: [derecho/civil, obligaciones, mora]
estado: por-estudiar
---
# La mora

**Arts. 1333-1340 CC** · Bloque: Extinción, inejecución y mora · [[00 Mapa del curso]] · ← [[15 Inejecución de obligaciones]] · [[17 Cláusula penal]] →

> [!abstract] Concepto
> Retraso imputable en cumplir una obligación exigible, cuando la prestación aún es posible y útil. Del deudor (mora solvendi) o del acreedor (mora accipiendi). Regla: el solo vencimiento no constituye en mora.

## Mapa mental
```mermaid
mindmap
  root((La mora))
    Mora del deudor: constitución · 1333
      Regla: desde que el acreedor lo intima, judicial o extrajudicialmente
      Automática si: 1 la ley o el pacto lo dicen; 2 el tiempo fue motivo determinante; 3 el deudor se niega por escrito; 4 la intimación es imposible por causa del deudor
    Casos especiales
      Dinero cuyo monto fija el juez: desde la citación con la demanda · 1334
      Recíprocas: nadie está en mora hasta que el otro cumpla o garantice · 1335
      Solidaridad: la mora es personal · 1194
    Efectos de la mora del deudor
      Indemniza los daños del retraso y responde aun por la imposibilidad fortuita · 1336
      Salvo que pruebe retraso sin culpa o que el daño se habría producido igual · 1336
      Si la prestación pierde utilidad, el acreedor la rechaza y pide daños compensatorios · 1337
      Intereses sin probar daño en deudas de dinero · 1324
    Mora del acreedor
      Rechazo sin motivo legítimo o no hace lo necesario para que se cumpla · 1338
      Indemniza al deudor · 1339
      Asume el riesgo de la imposibilidad, salvo dolo o culpa inexcusable del deudor · 1340
      Habilita la consignación · 1251
```

## Esquema
- **Mora del deudor: constitución (1333)**
  - Regla: desde que el acreedor lo intima, judicial o extrajudicialmente
  - Automática si: 1) la ley o el pacto lo dicen; 2) el tiempo fue motivo determinante; 3) el deudor se niega por escrito; 4) la intimación es imposible por causa del deudor
- **Casos especiales**
  - Dinero cuyo monto fija el juez: desde la citación con la demanda (1334)
  - Recíprocas: nadie está en mora hasta que el otro cumpla o garantice (1335)
  - Solidaridad: la mora es personal (1194)
- **Efectos de la mora del deudor**
  - Indemniza los daños del retraso y responde aun por la imposibilidad fortuita (1336)
  - Salvo que pruebe retraso sin culpa o que el daño se habría producido igual (1336)
  - Si la prestación pierde utilidad, el acreedor la rechaza y pide daños compensatorios (1337)
  - Intereses sin probar daño en deudas de dinero (1324)
- **Mora del acreedor**
  - Rechazo sin motivo legítimo o no hace lo necesario para que se cumpla (1338)
  - Indemniza al deudor (1339)
  - Asume el riesgo de la imposibilidad, salvo dolo o culpa inexcusable del deudor (1340)
  - Habilita la consignación (1251)

## Cuadro comparativo
| Criterio | Mora del deudor | Mora del acreedor |
| --- | --- | --- |
| Conducta | No cumple a tiempo | No recibe o no coopera |
| Constitución | Intimación o casos automáticos (1333) | Rechazo o falta de cooperación (1338) |
| Riesgo | Del deudor (1336) | Del acreedor (1340) |
| Indemniza | El deudor (1336) | El acreedor (1339) |

## Diagrama de flujo: ¿Está el deudor en mora?
```mermaid
flowchart TD
  a{"¿La obligación ya es exigible<br>(venció el plazo)?"}
  b{"¿Es una obligación recíproca<br>en la que la otra parte no<br>cumplió ni garantizó?"}
  c{"¿El acreedor lo intimó<br>judicial o extrajudicialmente?"}
  d{"¿Se da algún supuesto de mora<br>automática?"}
  r1(["No hay mora: la obligación no es<br>exigible.<br><b>Art. 1333</b>"])
  r2(["No hay mora: nadie incurre en ella<br>hasta que el otro cumpla o garantice.<br><b>Art. 1335</b>"])
  r3(["Está en mora desde la intimación.<br><b>Art. 1333</b>"])
  r4(["Está en mora sin necesidad de<br>intimación.<br><b>Art. 1333 incs. 1-4</b>"])
  r5(["No está en mora: el solo vencimiento<br>no basta (dies non interpellat pro<br>homine).<br><b>Art. 1333</b>"])
  a -->|"Sí"| b
  a -->|"No"| r1
  b -->|"Sí"| r2
  b -->|"No"| c
  c -->|"Sí"| r3
  c -->|"No"| d
  d -->|"Ley o pacto de mora<br>automática"| r4
  d -->|"El tiempo fue motivo<br>determinante"| r4
  d -->|"Negó cumplir por escrito"| r4
  d -->|"No se le pudo intimar por<br>su causa"| r4
  d -->|"Ninguno"| r5
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4,r5 res
```

## Ejemplo práctico
> [!example]
> Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial: desde ese día hay mora (1333). Si el 20 un incendio fortuito destruye las cajas, el proveedor responde (1336). Si entrega el 30, la tienda puede rechazarlas por inútiles y pedir daños compensatorios (1337).

## Fichas de recuerdo activo
#flashcards/obligaciones/mora

Regla de constitución en mora (1333)::El deudor incurre en mora desde que el acreedor le exige el cumplimiento, judicial o extrajudicialmente.

Cuatro supuestos de mora automática (1333)::1) Ley o pacto. 2) Tiempo como motivo determinante. 3) Negativa escrita del deudor. 4) Intimación imposible por causa del deudor.

Mora en obligaciones recíprocas (1335)::Ninguno incurre en mora sino desde que alguno cumple o garantiza su prestación.

Efectos de la mora del deudor (1336)::Responde por los daños del retraso y por la imposibilidad sobreviniente aunque sea fortuita (perpetuatio obligationis), salvo prueba de que no tuvo culpa o que igual se habría perdido.

Prestación inútil por la mora (1337)::El acreedor puede rehusarla y exigir daños compensatorios.

Mora del acreedor (1338-1340)::Se negó sin motivo o no cooperó. Indemniza al deudor y asume el riesgo, salvo dolo o culpa inexcusable del deudor.

Dinero de monto judicial (1334)::La mora corre desde la citación con la demanda.

## Test
> [!question] Pregunta 1
> **Un deudor no paga en la fecha pactada, sin pacto de mora automática ni intimación. Está en mora:**
> a) Sí, desde el vencimiento
> b) No, falta la intimación (1333)
> c) Sí, si es dinero
> d) Solo si hay interés
>
> > [!success]- Ver respuesta
> > **b)** No, falta la intimación (1333). El solo vencimiento no constituye en mora.

> [!question] Pregunta 2
> **Estando en mora el deudor, un incendio fortuito destruye el bien. El deudor:**
> a) Queda liberado
> b) Responde, salvo que pruebe que se habría perdido igual (1336)
> c) Comparte el riesgo
> d) Solo devuelve el precio
>
> > [!success]- Ver respuesta
> > **b)** Responde, salvo que pruebe que se habría perdido igual (1336). Perpetuatio obligationis.

> [!question] Pregunta 3
> **El acreedor se niega sin motivo a recibir y luego el bien perece por caso fortuito. El riesgo es:**
> a) Del deudor
> b) Del acreedor (1340)
> c) Compartido
> d) Del Estado
>
> > [!success]- Ver respuesta
> > **b)** Del acreedor (1340). Salvo dolo o culpa inexcusable del deudor.

> [!question] Pregunta 4
> **En una compraventa sin plazos distintos, el vendedor no entrega y el comprador tampoco pagó ni garantizó.**
> a) El vendedor está en mora
> b) Ninguno está en mora (1335)
> c) Ambos están en mora
> d) El comprador está en mora
>
> > [!success]- Ver respuesta
> > **b)** Ninguno está en mora (1335). Se articula con la excepción de incumplimiento (1426).


## Casos prácticos
> [!question] Caso 1
> Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial. El 20 un incendio fortuito destruye las cajas.
>
> **¿Responde el proveedor?**
> a) No, fue caso fortuito
> b) Sí: estaba en mora desde el 3 y asume el riesgo (1336)
> c) Solo si hubo culpa
> d) No, porque no hubo pacto
>
> > [!success]- Ver respuesta
> > **b)** Sí: estaba en mora desde el 3 y asume el riesgo (1336). Además, si entregara el 30, la tienda podría rechazar por inutilidad y pedir daños (1337).

> [!question] Caso 2
> Una orquesta contratada para una boda el 20 de diciembre no llega. No hubo intimación.
>
> **¿Está en mora?**
> a) No, faltó intimar
> b) Sí: el tiempo fue motivo determinante (1333 inc. 2); y la prestación ya es inútil (1337)
> c) Solo si hay cláusula penal
> d) No hay mora en hacer
>
> > [!success]- Ver respuesta
> > **b)** Sí: el tiempo fue motivo determinante (1333 inc. 2); y la prestación ya es inútil (1337). Mora automática por naturaleza y circunstancias.

