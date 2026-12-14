---
curso: "Derecho Civil VI: Obligaciones"
bloque: "El pago"
articulos: "1242-1250"
tags: [derecho/civil, obligaciones, interes]
estado: por-estudiar
---
# Pago de intereses

**Arts. 1242-1250 CC** · Bloque: El pago · [[00 Mapa del curso]] · ← [[07 Pago - disposiciones generales]] · [[09 Pago por consignación]] →

> [!abstract] Concepto
> Los intereses son prestaciones accesorias. Compensatorio: retribuye el uso del dinero o de otro bien. Moratorio: indemniza la mora. El BCRP fija la tasa máxima convencional y la tasa legal.

## Mapa mental
```mermaid
mindmap
  root((Pago de intereses))
    Clases · 1242
      Compensatorio: precio del uso del capital
      Moratorio: indemniza la mora
    Tasas
      Máxima convencional: la fija el BCRP; el exceso se devuelve o se imputa al capital, a elección del deudor · 1243
      Ley 31143: también topes para créditos de consumo, bajo monto y mypes
      Legal: la fija el BCRP · 1244
      Interés pactado sin tasa: se paga el legal · 1245
    Sin moratorio pactado · 1246
      Por la mora se paga el compensatorio pactado
      A falta de este, el legal
      En deudas de dinero se debe sin probar daño · 1324
    Bienes y títulos
      Obligaciones no pecuniarias: sobre el valor del bien en la plaza de pago · 1247
      Títulos valores: su renta o el interés legal · 1248
    Anatocismo
      Prohibido pactarlo al contraer la obligación · 1249
      Excepción: cuentas mercantiles, bancarias o similares
      Válido después, por escrito, con al menos un año de intereses atrasados · 1250
```

## Esquema
- **Clases (1242)**
  - Compensatorio: precio del uso del capital
  - Moratorio: indemniza la mora
- **Tasas**
  - Máxima convencional: la fija el BCRP; el exceso se devuelve o se imputa al capital, a elección del deudor (1243)
  - Ley 31143: también topes para créditos de consumo, bajo monto y mypes
  - Legal: la fija el BCRP (1244)
  - Interés pactado sin tasa: se paga el legal (1245)
- **Sin moratorio pactado (1246)**
  - Por la mora se paga el compensatorio pactado
  - A falta de este, el legal
  - En deudas de dinero se debe sin probar daño (1324)
- **Bienes y títulos**
  - Obligaciones no pecuniarias: sobre el valor del bien en la plaza de pago (1247)
  - Títulos valores: su renta o el interés legal (1248)
- **Anatocismo**
  - Prohibido pactarlo al contraer la obligación (1249)
  - Excepción: cuentas mercantiles, bancarias o similares
  - Válido después, por escrito, con al menos un año de intereses atrasados (1250)

## Cuadro comparativo
| Clase | Función | Base |
| --- | --- | --- |
| Compensatorio | Retribuye el uso del dinero o bien | 1242 |
| Moratorio | Indemniza la mora | 1242, 1246, 1324 |
| Convencional | Pactado, con tope del BCRP | 1243 |
| Legal | Tasa del BCRP si no hay tasa pactada | 1244, 1245 |

## Diagrama de flujo: ¿Qué interés se debe por la mora?
```mermaid
flowchart TD
  a{"¿Se pactó interés moratorio?"}
  b{"¿La tasa supera el máximo del<br>BCRP?"}
  c{"¿Se pactó interés<br>compensatorio?"}
  r1(["Se paga el moratorio pactado desde la<br>mora.<br><b>Art. 1242, 1333</b>"])
  r2(["Vale hasta el tope; el exceso se<br>devuelve o se imputa al capital, a<br>elección del deudor.<br><b>Art. 1243</b>"])
  r3(["Por la mora sigue corriendo el<br>compensatorio pactado.<br><b>Art. 1246</b>"])
  r4(["Se paga el interés legal desde la<br>mora, sin necesidad de probar daño<br>(deuda de dinero).<br><b>Art. 1246, 1324</b>"])
  a -->|"Sí"| b
  a -->|"No"| c
  b -->|"No"| r1
  b -->|"Sí"| r2
  c -->|"Sí"| r3
  c -->|"No"| r4
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4 res
```

## Ejemplo práctico
> [!example]
> Préstamo de S/ 10,000 al 2 % mensual compensatorio, sin moratorio pactado: tras la mora sigue corriendo el 2 % como interés por la mora (1246). Si la tasa pactada supera el tope del BCRP, el exceso se devuelve o se imputa al capital (1243). Capitalizar intereses solo vale si se pacta por escrito después, con un año o más de intereses atrasados (1250).

## Fichas de recuerdo activo
#flashcards/obligaciones/interes

Compensatorio y moratorio (1242)::Compensatorio: retribuye el uso del dinero o bien. Moratorio: indemniza la mora en el pago.

Exceso sobre la tasa máxima (1243)::No anula el pacto: el exceso se devuelve o se imputa al capital, a voluntad del deudor.

¿Qué dice el 1245?::Si debe pagarse interés sin haberse fijado la tasa, se paga el legal. No crea intereses donde no se pactaron.

Mora sin moratorio pactado (1246)::Se paga el compensatorio pactado y, en su defecto, el legal.

Anatocismo (1249-1250)::No puede pactarse al contraer la obligación, salvo cuentas mercantiles o bancarias. Después: por escrito y con al menos un año de intereses atrasados.

Ley 31143::Extendió los topes del BCRP a ciertos créditos del sistema financiero (consumo, bajo monto, mypes).

## Cuestionario (20 preguntas)
> [!question] Pregunta 1
> **El interés es compensatorio cuando (art. 1242):**
> a) Se capitaliza
> b) Lo fija el BCRP como tasa legal
> c) Constituye la contraprestación por el uso del dinero o de cualquier otro bien
> d) Indemniza la mora en el pago
> e) Se pacta después de contraída la obligación
>
> > [!success]- Ver respuesta
> > **c)** Constituye la contraprestación por el uso del dinero o de cualquier otro bien. El moratorio indemniza la mora.

> [!question] Pregunta 2
> **La tasa máxima del interés convencional compensatorio y moratorio la fija (art. 1243):**
> a) El Poder Ejecutivo por decreto
> b) Las partes libremente
> c) La SBS
> d) El Banco Central de Reserva del Perú
> e) El juez en cada caso
>
> > [!success]- Ver respuesta
> > **d)** El Banco Central de Reserva del Perú. Desde la Ley 31143 también para ciertos créditos del sistema financiero.

> [!question] Pregunta 3
> **Si se cobra un interés que excede la tasa máxima (art. 1243):**
> a) Todo el pacto de intereses es nulo
> b) El exceso se devuelve, a voluntad del acreedor
> c) El exceso queda como pago indebido prescrito
> d) El exceso se devuelve o se imputa al capital, a voluntad del deudor
> e) El contrato entero es nulo
>
> > [!success]- Ver respuesta
> > **d)** El exceso se devuelve o se imputa al capital, a voluntad del deudor. Nulidad parcial.

> [!question] Pregunta 4
> **La tasa del interés legal la fija (art. 1244):**
> a) El Indecopi
> b) El BCRP
> c) La SBS
> d) El juez
> e) El Congreso
>
> > [!success]- Ver respuesta
> > **b)** El BCRP. TIPMN y TIPMEX.

> [!question] Pregunta 5
> **Si debe pagarse interés pero no se fijó la tasa (art. 1245):**
> a) Lo fija el juez
> b) No se paga interés
> c) Se paga el promedio del mercado
> d) Se paga la tasa máxima convencional
> e) Se paga el interés legal
>
> > [!success]- Ver respuesta
> > **e)** Se paga el interés legal. No crea intereses donde no se pactaron.

> [!question] Pregunta 6
> **Si no se pactó interés moratorio (art. 1246), por la mora se debe:**
> a) Nada
> b) El doble del compensatorio
> c) La tasa máxima convencional
> d) Solo el interés legal
> e) El interés compensatorio pactado y, en su defecto, el legal
>
> > [!success]- Ver respuesta
> > **e)** El interés compensatorio pactado y, en su defecto, el legal. Concordar con el 1324.

> [!question] Pregunta 7
> **En las obligaciones no pecuniarias, el interés se calcula (art. 1247):**
> a) Sobre el valor fijado por el acreedor
> b) Sobre el valor al día de la demanda
> c) Sobre el valor al día de celebración
> d) Sobre el valor de los bienes en la plaza donde deba pagarse, al día siguiente del vencimiento
> e) No hay intereses en esas obligaciones
>
> > [!success]- Ver respuesta
> > **d)** Sobre el valor de los bienes en la plaza donde deba pagarse, al día siguiente del vencimiento. O por peritos si el bien pereció.

> [!question] Pregunta 8
> **Si la obligación consiste en títulos valores, el interés (art. 1248):**
> a) Es igual a la renta que devenguen o, a falta de ella, al interés legal
> b) Es siempre el legal
> c) Es el máximo convencional
> d) Lo fija la bolsa
> e) No se debe
>
> > [!success]- Ver respuesta
> > **a)** Es igual a la renta que devenguen o, a falta de ella, al interés legal. Si se aplica el interés legal, el valor del título se fija por su cotización en bolsa o, en su defecto, por su valor en plaza al día siguiente del vencimiento.

> [!question] Pregunta 9
> **El pacto de capitalización de intereses al momento de contraer la obligación (art. 1249):**
> a) Está prohibido, salvo en cuentas mercantiles, bancarias o similares
> b) Es válido si consta por escrito
> c) Está prohibido sin excepción
> d) Es válido si no supera la tasa máxima
> e) Es válido entre comerciantes
>
> > [!success]- Ver respuesta
> > **a)** Está prohibido, salvo en cuentas mercantiles, bancarias o similares. Norma de orden público.

> [!question] Pregunta 10
> **Es válido el convenio de capitalización de intereses (art. 1250) si:**
> a) Se celebra por escritura pública en cualquier momento
> b) Lo autoriza el juez
> c) Se celebra por escrito después de contraída la obligación y hay no menos de un año de atraso en el pago de intereses
> d) Se celebra por escrito al contraer la obligación
> e) Se celebra verbalmente con seis meses de atraso
>
> > [!success]- Ver respuesta
> > **c)** Se celebra por escrito después de contraída la obligación y hay no menos de un año de atraso en el pago de intereses. Solo alcanza a intereses ya devengados.

> [!question] Pregunta 11
> **Una cláusula de anatocismo nula en un préstamo entre particulares:**
> a) Solo anula esa cláusula; el préstamo y los intereses simples subsisten
> b) Anula los intereses, pero no el capital
> c) Convierte la deuda en sin intereses
> d) Obliga a devolver el doble
> e) Anula todo el préstamo
>
> > [!success]- Ver respuesta
> > **a)** Solo anula esa cláusula; el préstamo y los intereses simples subsisten. Nulidad parcial.

> [!question] Pregunta 12
> **¿Exige probar el daño el interés moratorio legal en una deuda de dinero?**
> a) Solo si hay cláusula penal
> b) Sí, si supera la tasa legal
> c) Sí, siempre
> d) Solo si el acreedor es comerciante
> e) No: se devenga desde la mora sin prueba del daño (art. 1324)
>
> > [!success]- Ver respuesta
> > **e)** No: se devenga desde la mora sin prueba del daño (art. 1324). Solo el daño ulterior pactado se prueba.

> [!question] Pregunta 13
> **«Tasa de interés legal» e «intereses legales» son:**
> a) Conceptos distintos: la primera la fija el BCRP; los segundos los impone la ley en ciertos supuestos
> b) Sinónimos
> c) La misma tasa con distinto plazo
> d) Ambos fijados por el juez
> e) Ambos pactados por las partes
>
> > [!success]- Ver respuesta
> > **a)** Conceptos distintos: la primera la fija el BCRP; los segundos los impone la ley en ciertos supuestos. Error frecuente.

> [!question] Pregunta 14
> **Préstamo al 2 % mensual compensatorio, sin moratorio pactado. Tras la mora:**
> a) Corre solo el interés legal
> b) Corre el 4 % mensual
> c) Sigue corriendo el 2 % como interés por la mora
> d) Corre la tasa máxima del BCRP
> e) No corre interés alguno
>
> > [!success]- Ver respuesta
> > **c)** Sigue corriendo el 2 % como interés por la mora. Art. 1246.

> [!question] Pregunta 15
> **La Ley 31143 (2021):**
> a) Derogó el art. 1243
> b) Fijó la tasa legal en 2 % anual
> c) Facultó al BCRP a fijar topes para créditos de consumo, de bajo monto y a mypes del sistema financiero
> d) Permitió el anatocismo entre particulares
> e) Prohibió los intereses moratorios
>
> > [!success]- Ver respuesta
> > **c)** Facultó al BCRP a fijar topes para créditos de consumo, de bajo monto y a mypes del sistema financiero. Circular 0008-2021-BCRP.

> [!question] Pregunta 16
> **¿Puede el acreedor elegir entre devolver o imputar al capital el exceso de intereses?**
> a) Sí, si el deudor está en mora
> b) No: la elección corresponde al deudor (art. 1243)
> c) Sí, si el pacto lo dice
> d) La decide el juez
> e) Sí, siempre
>
> > [!success]- Ver respuesta
> > **b)** No: la elección corresponde al deudor (art. 1243). Protege al deudor.

> [!question] Pregunta 17
> **El interés moratorio pactado que supera la tasa máxima:**
> a) Se reduce a la mitad
> b) Se convierte en cláusula penal
> c) Vale íntegramente
> d) Vale hasta el tope y el exceso se devuelve o imputa al capital
> e) Es nulo y se sustituye por cero
>
> > [!success]- Ver respuesta
> > **d)** Vale hasta el tope y el exceso se devuelve o imputa al capital. Art. 1243 cubre compensatorio y moratorio.

> [!question] Pregunta 18
> **El art. 1245 aplicado a una deuda dineraria sin pacto de intereses significa que:**
> a) Se debe interés legal desde el nacimiento de la deuda
> b) El juez fija el interés
> c) Se debe la tasa máxima
> d) No se debe interés ni siquiera por la mora
> e) No hay interés compensatorio; solo habrá interés legal por la mora (1324)
>
> > [!success]- Ver respuesta
> > **e)** No hay interés compensatorio; solo habrá interés legal por la mora (1324). El 1245 solo suple la tasa de un interés pactado sin tasa.

> [!question] Pregunta 19
> **Las cuentas mercantiles y bancarias, respecto del anatocismo:**
> a) Están sujetas a la misma prohibición
> b) Requieren autorización judicial
> c) Son la excepción que permite pactarlo al contraer la obligación
> d) Requieren un año de atraso
> e) Solo pueden capitalizar intereses moratorios
>
> > [!success]- Ver respuesta
> > **c)** Son la excepción que permite pactarlo al contraer la obligación. Art. 1249.

> [!question] Pregunta 20
> **El interés compensatorio pactado en dólares sin tasa fijada se paga:**
> a) A la tasa que elija el acreedor
> b) Al interés legal en moneda extranjera fijado por el BCRP
> c) Al interés legal en moneda nacional
> d) A la tasa máxima en soles
> e) A cero
>
> > [!success]- Ver respuesta
> > **b)** Al interés legal en moneda extranjera fijado por el BCRP. Arts. 1244 y 1245; el BCRP fija tasas en ambas monedas.


## Casos prácticos
> [!question] Caso 1
> Rosa presta S/ 20,000 a su vecino con un interés que excede la tasa máxima del BCRP.
>
> **¿Qué pasa con el exceso cobrado?**
> a) Todo el pacto de intereses es nulo
> b) El exceso se devuelve o se imputa al capital, a elección del deudor
> c) Rosa pierde el capital
> d) Es válido entre particulares
>
> > [!success]- Ver respuesta
> > **b)** El exceso se devuelve o se imputa al capital, a elección del deudor. Art. 1243.

