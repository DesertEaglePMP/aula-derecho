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
> Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial: desde ese día hay mora (1333). Si el 20 un incendio fortuito destruye las cajas, el proveedor responde, salvo que pruebe que se habrían quemado igual de haber entregado a tiempo (1336). Si entrega el 30, la tienda puede rechazarlas por inútiles y pedir daños compensatorios (1337).

## Fichas de recuerdo activo
#flashcards/obligaciones/mora

Regla de constitución en mora (1333)::El deudor incurre en mora desde que el acreedor le exige el cumplimiento, judicial o extrajudicialmente.

Cuatro supuestos de mora automática (1333)::1) Ley o pacto. 2) Tiempo como motivo determinante. 3) Negativa escrita del deudor. 4) Intimación imposible por causa del deudor.

Mora en obligaciones recíprocas (1335)::Ninguno incurre en mora sino desde que alguno cumple o garantiza su prestación.

Efectos de la mora del deudor (1336)::Responde por los daños del retraso y por la imposibilidad sobreviniente aunque sea fortuita (perpetuatio obligationis), salvo prueba de que no tuvo culpa o que igual se habría perdido.

Prestación inútil por la mora (1337)::El acreedor puede rehusarla y exigir daños compensatorios.

Mora del acreedor (1338-1340)::Se negó sin motivo o no cooperó. Indemniza al deudor y asume el riesgo, salvo dolo o culpa inexcusable del deudor.

Dinero de monto judicial (1334)::La mora corre desde la citación con la demanda.

## Cuestionario (20 preguntas)
> [!question] Pregunta 1
> **Según el art. 1333, el obligado incurre en mora:**
> a) Desde el vencimiento del plazo
> b) Desde los 5 días siguientes al vencimiento
> c) Desde que el acreedor le exija, judicial o extrajudicialmente, el cumplimiento
> d) Desde la sentencia
> e) Desde que se celebra el contrato
>
> > [!success]- Ver respuesta
> > **c)** Desde que el acreedor le exija, judicial o extrajudicialmente, el cumplimiento. Dies non interpellat pro homine.

> [!question] Pregunta 2
> **NO es necesaria la intimación para que exista mora cuando:**
> a) La deuda es de dinero
> b) El deudor manifiesta por escrito su negativa a cumplir la obligación
> c) El deudor manifiesta verbalmente que no puede pagar
> d) El acreedor es una empresa
> e) El plazo vence en día inhábil
>
> > [!success]- Ver respuesta
> > **b)** El deudor manifiesta por escrito su negativa a cumplir la obligación. También ley o pacto, tiempo determinante e intimación imposible por causa del deudor.

> [!question] Pregunta 3
> **También hay mora automática cuando:**
> a) La prestación es de hacer
> b) De la naturaleza y circunstancias resulta que el tiempo fue motivo determinante para contraer la obligación
> c) El deudor es comerciante
> d) El acreedor envía un correo informal
> e) El contrato tiene plazo cierto, siempre
>
> > [!success]- Ver respuesta
> > **b)** De la naturaleza y circunstancias resulta que el tiempo fue motivo determinante para contraer la obligación. Art. 1333 inc. 2.

> [!question] Pregunta 4
> **En las obligaciones de dar sumas de dinero cuyo monto requiere determinación judicial, la mora existe (art. 1334):**
> a) Desde la sentencia firme
> b) Desde la intimación extrajudicial
> c) Desde el vencimiento
> d) Desde que el juez liquida
> e) Desde la fecha de la citación con la demanda
>
> > [!success]- Ver respuesta
> > **e)** Desde la fecha de la citación con la demanda. Excepto en el daño extracontractual.

> [!question] Pregunta 5
> **En las obligaciones recíprocas (art. 1335):**
> a) Incurre en mora quien primero fue intimado
> b) Ambos incurren en mora al vencimiento
> c) Incurre en mora el que debía cumplir primero, aunque el otro no cumpla
> d) Ninguno incurre en mora sino desde que alguno cumple su obligación o garantiza su cumplimiento
> e) No hay mora posible
>
> > [!success]- Ver respuesta
> > **d)** Ninguno incurre en mora sino desde que alguno cumple su obligación o garantiza su cumplimiento. Se articula con el 1426.

> [!question] Pregunta 6
> **El deudor en mora (art. 1336) responde:**
> a) De los daños del retraso y de la imposibilidad sobreviniente, aun por causa no imputable, salvo que pruebe retraso sin culpa o que el daño se habría producido igual
> b) Solo de la imposibilidad culposa
> c) Solo de los daños del retraso
> d) De los daños del retraso, solo si hubo dolo
> e) De nada si prueba caso fortuito
>
> > [!success]- Ver respuesta
> > **a)** De los daños del retraso y de la imposibilidad sobreviniente, aun por causa no imputable, salvo que pruebe retraso sin culpa o que el daño se habría producido igual. Perpetuatio obligationis.

> [!question] Pregunta 7
> **Si por efecto de la mora la obligación resulta sin utilidad para el acreedor (art. 1337):**
> a) El acreedor puede rehusar su ejecución y exigir daños compensatorios
> b) La obligación se extingue sin daños
> c) El acreedor debe aceptarla con rebaja
> d) El deudor puede imponer el cumplimiento
> e) El acreedor solo cobra daños moratorios
>
> > [!success]- Ver respuesta
> > **a)** El acreedor puede rehusar su ejecución y exigir daños compensatorios. La mora se convierte en incumplimiento definitivo.

> [!question] Pregunta 8
> **El acreedor incurre en mora (art. 1338) cuando:**
> a) Sin motivo legítimo se niega a aceptar la prestación ofrecida o no practica los actos necesarios para que se ejecute
> b) Rechaza una prestación distinta de la debida
> c) Pide recibo
> d) Rechaza un pago parcial
> e) No reclama el pago al vencimiento
>
> > [!success]- Ver respuesta
> > **a)** Sin motivo legítimo se niega a aceptar la prestación ofrecida o no practica los actos necesarios para que se ejecute. El rechazo legítimo no es mora.

> [!question] Pregunta 9
> **El acreedor en mora (art. 1339):**
> a) Debe pagar intereses dobles
> b) Debe consignar
> c) Pierde su crédito
> d) Queda obligado a indemnizar los daños derivados de su retraso
> e) No responde de nada
>
> > [!success]- Ver respuesta
> > **d)** Queda obligado a indemnizar los daños derivados de su retraso. Indemniza al deudor.

> [!question] Pregunta 10
> **El acreedor en mora asume los riesgos de la imposibilidad (art. 1340):**
> a) Salvo culpa leve del deudor
> b) En todos los casos
> c) Solo si la imposibilidad es parcial
> d) Solo si hubo consignación
> e) Salvo que obedezca a dolo o culpa inexcusable del deudor
>
> > [!success]- Ver respuesta
> > **e)** Salvo que obedezca a dolo o culpa inexcusable del deudor. Inversión del riesgo.

> [!question] Pregunta 11
> **La constitución en mora de un codeudor solidario:**
> a) No surte efecto respecto de los demás (art. 1194)
> b) Constituye en mora a todos si es judicial
> c) Constituye en mora a todos
> d) Libera a los demás
> e) Convierte la deuda en mancomunada
>
> > [!success]- Ver respuesta
> > **a)** No surte efecto respecto de los demás (art. 1194). Efecto personal.

> [!question] Pregunta 12
> **La mora del deudor exige, entre otros elementos:**
> a) Obligación exigible, retraso imputable, intimación (o supuesto automático) y prestación aún posible y útil
> b) Sentencia judicial
> c) Solo el vencimiento del plazo
> d) Solo la intimación
> e) Daño probado
>
> > [!success]- Ver respuesta
> > **a)** Obligación exigible, retraso imputable, intimación (o supuesto automático) y prestación aún posible y útil. Si la prestación ya es inútil, hay incumplimiento definitivo.

> [!question] Pregunta 13
> **Una boda el 20 de diciembre; la orquesta no llega. No hubo intimación. La orquesta:**
> a) Está en mora automática porque el tiempo fue motivo determinante, y la prestación ya es inútil
> b) Está en mora desde la demanda
> c) Está en mora solo si había cláusula penal
> d) No está en mora porque faltó la intimación
> e) No puede estar en mora porque es obligación de hacer
>
> > [!success]- Ver respuesta
> > **a)** Está en mora automática porque el tiempo fue motivo determinante, y la prestación ya es inútil. Arts. 1333 inc. 2 y 1337.

> [!question] Pregunta 14
> **Proveedor intimado el 3; incendio fortuito el 20 destruye la mercadería. El proveedor:**
> a) Queda liberado por caso fortuito
> b) Comparte el riesgo con el acreedor
> c) Responde solo si actuó con dolo
> d) Responde, salvo que pruebe retraso sin culpa o que el incendio habría afectado igual a la prestación oportuna
> e) Responde solo por los daños moratorios
>
> > [!success]- Ver respuesta
> > **d)** Responde, salvo que pruebe retraso sin culpa o que el incendio habría afectado igual a la prestación oportuna. Art. 1336.

> [!question] Pregunta 15
> **La intimación del art. 1333 puede ser:**
> a) Solo verbal
> b) Solo notarial
> c) Judicial o extrajudicial
> d) Solo por escrito con firma legalizada
> e) Solo judicial
>
> > [!success]- Ver respuesta
> > **c)** Judicial o extrajudicial. La carta notarial es el medio usual, no el único.

> [!question] Pregunta 16
> **¿Desde cuándo devenga interés legal una deuda de dinero sin intereses pactados?**
> a) Desde la sentencia
> b) Nunca
> c) Desde el nacimiento de la deuda
> d) Desde el vencimiento, siempre
> e) Desde que el deudor está en mora (art. 1324)
>
> > [!success]- Ver respuesta
> > **e)** Desde que el deudor está en mora (art. 1324). Sin probar daño.

> [!question] Pregunta 17
> **La consignación respecto de la mora del acreedor:**
> a) Es requisito para que exista mora del acreedor
> b) Es el medio para que el deudor se libere, no un requisito de la mora del acreedor
> c) Solo procede si no hay mora del acreedor
> d) Sustituye a la mora del acreedor
> e) No guarda relación
>
> > [!success]- Ver respuesta
> > **b)** Es el medio para que el deudor se libere, no un requisito de la mora del acreedor. Sistema de ofertas reales (1338).

> [!question] Pregunta 18
> **La mora en el daño extracontractual corre:**
> a) Desde la liquidación
> b) Desde el momento en que se produce el daño (art. 1985), no desde la citación con la demanda
> c) Desde la sentencia
> d) Desde la citación con la demanda (art. 1334)
> e) Desde la intimación
>
> > [!success]- Ver respuesta
> > **b)** Desde el momento en que se produce el daño (art. 1985), no desde la citación con la demanda. Excepción expresa del 1334.

> [!question] Pregunta 19
> **El acreedor que se niega a recibir un pago parcial:**
> a) Incurre en mora siempre
> b) Incurre en mora si el pago es más de la mitad
> c) Debe indemnizar al deudor
> d) No incurre en mora, porque su rechazo es legítimo (art. 1221)
> e) Pierde el crédito
>
> > [!success]- Ver respuesta
> > **d)** No incurre en mora, porque su rechazo es legítimo (art. 1221). Motivo legítimo.

> [!question] Pregunta 20
> **Se ha propuesto reformar el art. 1333 para:**
> a) Aplicar la mora solo al dinero
> b) Invertir la regla en las obligaciones con plazo cierto, haciendo automática la mora
> c) Eliminar la mora del acreedor
> d) Eliminar los supuestos de mora automática
> e) Exigir siempre intimación judicial
>
> > [!success]- Ver respuesta
> > **b)** Invertir la regla en las obligaciones con plazo cierto, haciendo automática la mora. Crítica del curso.


## Casos prácticos
> [!question] Caso 1
> Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial. El 20 un incendio fortuito destruye las cajas.
>
> **¿Responde el proveedor?**
> a) No, fue caso fortuito
> b) Sí: estaba en mora desde el 3 y asume el riesgo, salvo que pruebe que las cajas se habrían perdido igual (1336)
> c) Solo si hubo culpa
> d) No, porque no hubo pacto
>
> > [!success]- Ver respuesta
> > **b)** Sí: estaba en mora desde el 3 y asume el riesgo, salvo que pruebe que las cajas se habrían perdido igual (1336). Además, si entregara el 30, la tienda podría rechazar por inutilidad y pedir daños (1337).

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

