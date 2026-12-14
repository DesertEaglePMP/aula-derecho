---
curso: "Derecho Civil VI: Obligaciones"
bloque: "Extinción, inejecución y mora"
articulos: "1341-1350"
tags: [derecho/civil, obligaciones, penal]
estado: por-estudiar
---
# Cláusula penal

**Arts. 1341-1350 CC** · Bloque: Extinción, inejecución y mora · [[00 Mapa del curso]] · ← [[16 La mora]]

> [!abstract] Concepto
> Pacto accesorio que fija de antemano la prestación que pagará el deudor si incumple. Funciones: resarcitoria (liquida daños), compulsiva (presiona a cumplir) y probatoria (exime de probar el daño).

## Mapa mental
```mermaid
mindmap
  root((Cláusula penal))
    Clases
      Compensatoria · 1341: sustituye la indemnización; el acreedor cobra la pena y la devolución de la contraprestación
      Daño ulterior solo si se pactó: se paga la pena y el exceso probado
      Moratoria o en seguridad de un pacto · 1342: pena MÁS cumplimiento
    Exigibilidad
      No hay que probar daños · 1343
      Solo si el incumplimiento es imputable, salvo pacto · 1343
      Puede pactarse con la obligación o después · 1344
    Accesoriedad
      Nulidad de la pena no afecta la obligación principal · 1345
      Nulidad de la principal arrastra la pena
    Reducción · 1346
      A pedido del deudor
      Si es manifiestamente excesiva
      O si hubo cumplimiento parcial o irregular
      No hay aumento simétrico salvo daño ulterior pactado
    Pluralidad de deudores
      Pena divisible: cada uno su parte, aunque la obligación sea indivisible · 1347
      Pena indivisible: se exige por el íntegro · 1348
      Pena solidaria: cualquiera paga todo · 1349
      Los no culpables repiten contra el culpable · 1350
```

## Esquema
- **Clases**
  - Compensatoria (1341): sustituye la indemnización; el acreedor cobra la pena y la devolución de la contraprestación
  - Daño ulterior solo si se pactó: se paga la pena y el exceso probado
  - Moratoria o en seguridad de un pacto (1342): pena MÁS cumplimiento
- **Exigibilidad**
  - No hay que probar daños (1343)
  - Solo si el incumplimiento es imputable, salvo pacto (1343)
  - Puede pactarse con la obligación o después (1344)
- **Accesoriedad**
  - Nulidad de la pena no afecta la obligación principal (1345)
  - Nulidad de la principal arrastra la pena
- **Reducción (1346)**
  - A pedido del deudor
  - Si es manifiestamente excesiva
  - O si hubo cumplimiento parcial o irregular
  - No hay aumento simétrico salvo daño ulterior pactado
- **Pluralidad de deudores**
  - Pena divisible: cada uno su parte, aunque la obligación sea indivisible (1347)
  - Pena indivisible: se exige por el íntegro (1348)
  - Pena solidaria: cualquiera paga todo (1349)
  - Los no culpables repiten contra el culpable (1350)

## Cuadro comparativo
| Clase | Supuesto | Qué exige el acreedor | Art. |
| --- | --- | --- | --- |
| Compensatoria | Inejecución total | La pena (y devolución de contraprestación); con daño ulterior pactado, el exceso | 1341 |
| Moratoria | Retraso o incumplimiento de un pacto | La pena más el cumplimiento | 1342 |

## Diagrama de flujo: ¿Qué puede cobrar el acreedor por la pena?
```mermaid
flowchart TD
  a{"¿El incumplimiento es<br>imputable al deudor?"}
  c{"¿Se pactó que la pena se debe<br>aun sin culpa?"}
  b{"¿Qué clase de penalidad es?"}
  d{"¿Se pactó indemnización del<br>daño ulterior?"}
  r1(["No se debe la pena.<br><b>Art. 1343</b>"])
  r2(["La pena (sin probar daños) y la<br>devolución de la contraprestación;<br>nada más. Si es excesiva, el deudor<br>puede pedir reducción.<br><b>Art. 1341, 1343, 1346</b>"])
  r3(["La pena más el cumplimiento de la<br>obligación.<br><b>Art. 1342, 1343</b>"])
  r4(["La pena íntegra y, si prueba daños<br>mayores, el exceso (la pena se computa<br>dentro de ellos).<br><b>Art. 1341</b>"])
  a -->|"Sí"| b
  a -->|"No, fue caso fortuito"| c
  c -->|"Sí"| b
  c -->|"No"| r1
  b -->|"Compensatoria (por<br>incumplimiento total)"| d
  b -->|"Moratoria o en seguridad<br>de un pacto"| r3
  d -->|"Sí"| r4
  d -->|"No"| r2
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4 res
```

## Ejemplo práctico
> [!example]
> Contrato de obra por S/ 200,000 con penalidad de S/ 500 por día de retraso. La obra se entrega con 20 días de atraso: el comitente exige la obra y S/ 10,000 sin probar daños (1342, 1343). Si la penalidad fuera de S/ 5,000 diarios, el contratista puede pedir su reducción por excesiva (1346). Si el retraso se debió a un evento imprevisible e irresistible, no se debe la pena (1343).

## Fichas de recuerdo activo
#flashcards/obligaciones/penal

Pena compensatoria (1341)::Limita el resarcimiento a la pena y a la devolución de la contraprestación, salvo pacto de daño ulterior.

Pena moratoria (1342)::El acreedor exige la pena más el cumplimiento.

¿Hay que probar daños para cobrar la pena? (1343)::No. Pero solo se exige si el incumplimiento es imputable, salvo pacto.

Reducción judicial (1346)::A pedido del deudor, si la pena es manifiestamente excesiva o hubo cumplimiento parcial o irregular.

Accesoriedad (1345)::La nulidad de la cláusula penal no origina la de la obligación principal.

Cláusula penal frente a arras::La pena se paga ante el incumplimiento; las arras se entregan al celebrar el contrato (1477-1483).

## Test
> [!question] Pregunta 1
> **Contrato de obra con penalidad de S/ 500 por día de retraso. La obra llega 20 días tarde. El comitente exige:**
> a) Solo la obra
> b) La obra y S/ 10,000 sin probar daños
> c) Solo S/ 10,000
> d) La resolución
>
> > [!success]- Ver respuesta
> > **b)** La obra y S/ 10,000 sin probar daños. Pena moratoria: pena más cumplimiento (1342, 1343).

> [!question] Pregunta 2
> **La penalidad se pactó en S/ 5,000 diarios para una obra de S/ 200,000. El contratista puede:**
> a) Nada
> b) Pedir reducción por excesiva (1346)
> c) Anular el contrato
> d) Pagar en especie
>
> > [!success]- Ver respuesta
> > **b)** Pedir reducción por excesiva (1346). El juez puede reducirla equitativamente a pedido del deudor si es manifiestamente excesiva.

> [!question] Pregunta 3
> **Si el retraso se debió a un evento extraordinario, imprevisible e irresistible, sin pacto especial:**
> a) Se debe la pena
> b) No se debe la pena (1343)
> c) Se debe la mitad
> d) Se debe más daños
>
> > [!success]- Ver respuesta
> > **b)** No se debe la pena (1343). La pena solo se exige si el incumplimiento es imputable, salvo pacto en contrario.

> [!question] Pregunta 4
> **La cláusula penal es nula. La obligación principal:**
> a) También es nula
> b) Subsiste (1345)
> c) Se vuelve natural
> d) Se resuelve
>
> > [!success]- Ver respuesta
> > **b)** Subsiste (1345). Lo accesorio sigue a lo principal, no al revés: la nulidad de la pena no afecta la obligación.


## Casos prácticos
> [!question] Caso 1
> Una empresa compra maquinaria con cláusula penal compensatoria de S/ 50,000 por no entrega, sin pacto de daño ulterior. El vendedor no entrega y la empresa prueba daños por S/ 120,000.
>
> **¿Cuánto cobra?**
> a) S/ 120,000
> b) S/ 50,000 y la devolución del precio pagado
> c) S/ 170,000
> d) Nada sin probar culpa
>
> > [!success]- Ver respuesta
> > **b)** S/ 50,000 y la devolución del precio pagado. 1341: la pena limita el resarcimiento salvo daño ulterior pactado. La culpa leve se presume.

