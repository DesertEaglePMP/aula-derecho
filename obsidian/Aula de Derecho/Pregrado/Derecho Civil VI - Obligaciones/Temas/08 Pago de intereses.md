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

## Test
> [!question] Pregunta 1
> **Préstamo de S/ 10,000 al 2 % mensual compensatorio, sin moratorio pactado. Tras la mora corre:**
> a) Nada
> b) El interés legal
> c) El 2 % como interés por la mora
> d) El doble
>
> > [!success]- Ver respuesta
> > **c)** El 2 % como interés por la mora. Art. 1246.

> [!question] Pregunta 2
> **Un préstamo pacta capitalizar intereses desde la firma, entre particulares. Esa cláusula:**
> a) Es válida
> b) Es nula, pero el préstamo y los intereses simples subsisten
> c) Anula todo el préstamo
> d) Es válida si es por escrito
>
> > [!success]- Ver respuesta
> > **b)** Es nula, pero el préstamo y los intereses simples subsisten. Art. 1249: nulidad parcial de la cláusula.

> [!question] Pregunta 3
> **¿Cuándo es válido pactar capitalización de intereses entre particulares?**
> a) Nunca
> b) Al firmar, por escrito
> c) Después de contraída la obligación, por escrito, con un año o más de intereses atrasados
> d) Con escritura pública
>
> > [!success]- Ver respuesta
> > **c)** Después de contraída la obligación, por escrito, con un año o más de intereses atrasados. Art. 1250.

> [!question] Pregunta 4
> **El interés moratorio en deudas de dinero exige probar el daño:**
> a) Sí
> b) No (1324)
> c) Solo si es legal
> d) Solo en dólares
>
> > [!success]- Ver respuesta
> > **b)** No (1324). Se debe desde la mora sin prueba; solo el daño ulterior pactado se prueba.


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

