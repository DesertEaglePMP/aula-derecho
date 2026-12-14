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

## Cuestionario (20 preguntas)
> [!question] Pregunta 1
> **La cláusula penal compensatoria (art. 1341) tiene el efecto de:**
> a) Exonerar al deudor del cumplimiento
> b) Exigir el cumplimiento más la penalidad
> c) Sustituir el cumplimiento y además la indemnización
> d) Sumarse siempre a la indemnización probada
> e) Limitar el resarcimiento a la penalidad y a la devolución de la contraprestación, salvo pacto de daño ulterior
>
> > [!success]- Ver respuesta
> > **e)** Limitar el resarcimiento a la penalidad y a la devolución de la contraprestación, salvo pacto de daño ulterior. Sustituye la indemnización.

> [!question] Pregunta 2
> **Si se pactó la indemnización del daño ulterior (art. 1341):**
> a) La penalidad se reduce a la mitad
> b) El deudor paga la penalidad más todos los daños sin descontarla
> c) El deudor solo paga los daños probados
> d) No se aplica la penalidad
> e) El deudor paga la penalidad íntegra, y esta se computa como parte de los daños si estos fueran mayores
>
> > [!success]- Ver respuesta
> > **e)** El deudor paga la penalidad íntegra, y esta se computa como parte de los daños si estos fueran mayores. El exceso se prueba.

> [!question] Pregunta 3
> **La cláusula penal moratoria o en seguridad de un pacto (art. 1342) permite exigir:**
> a) Solo el cumplimiento
> b) Solo la penalidad
> c) La penalidad además del cumplimiento
> d) La penalidad o el cumplimiento, a elección del deudor
> e) La penalidad y la resolución
>
> > [!success]- Ver respuesta
> > **c)** La penalidad además del cumplimiento. Pena más cumplimiento.

> [!question] Pregunta 4
> **Para exigir la pena (art. 1343):**
> a) No es necesario probar los daños; solo puede exigirse si el incumplimiento es imputable, salvo pacto
> b) Hay que probar el dolo
> c) Hay que probar los daños
> d) Hay que probar la culpa inexcusable
> e) No importa si el incumplimiento es imputable
>
> > [!success]- Ver respuesta
> > **a)** No es necesario probar los daños; solo puede exigirse si el incumplimiento es imputable, salvo pacto. Función probatoria.

> [!question] Pregunta 5
> **La cláusula penal puede estipularse (art. 1344):**
> a) Conjuntamente con la obligación o por acto posterior
> b) Solo por escritura pública
> c) Solo al celebrar el contrato
> d) Solo en contratos de obra
> e) Solo después del incumplimiento
>
> > [!success]- Ver respuesta
> > **a)** Conjuntamente con la obligación o por acto posterior. Flexibilidad temporal.

> [!question] Pregunta 6
> **La nulidad de la cláusula penal (art. 1345):**
> a) No origina la de la obligación principal
> b) Reduce la obligación principal
> c) Convierte la obligación en natural
> d) Obliga a pactar otra
> e) Origina la nulidad de la obligación principal
>
> > [!success]- Ver respuesta
> > **a)** No origina la de la obligación principal. Accesoriedad.

> [!question] Pregunta 7
> **El juez puede reducir equitativamente la pena (art. 1346):**
> a) De oficio, siempre que lo considere
> b) A solicitud del acreedor
> c) Solo si el deudor actuó sin culpa
> d) Solo en contratos de consumo
> e) A solicitud del deudor, cuando sea manifiestamente excesiva o la obligación se cumplió en parte o irregularmente
>
> > [!success]- Ver respuesta
> > **e)** A solicitud del deudor, cuando sea manifiestamente excesiva o la obligación se cumplió en parte o irregularmente. No hay aumento simétrico.

> [!question] Pregunta 8
> **Si la cláusula penal es divisible (art. 1347), cada deudor o heredero:**
> a) Debe la pena íntegra
> b) Debe la pena íntegra si la obligación es indivisible
> c) Debe la pena solidariamente
> d) No debe nada si no fue culpable
> e) Queda obligado a satisfacerla en proporción a su parte, aunque la obligación sea indivisible
>
> > [!success]- Ver respuesta
> > **e)** Queda obligado a satisfacerla en proporción a su parte, aunque la obligación sea indivisible. Importa la naturaleza de la pena.

> [!question] Pregunta 9
> **Si la cláusula penal es indivisible (art. 1348):**
> a) Solo el culpable la paga
> b) Cada deudor y cada heredero queda obligado a satisfacerla íntegramente
> c) Cada deudor la paga en proporción
> d) Se divide entre los herederos
> e) Se extingue con la muerte del deudor
>
> > [!success]- Ver respuesta
> > **b)** Cada deudor y cada heredero queda obligado a satisfacerla íntegramente. Los no culpables repiten contra el culpable (1350).

> [!question] Pregunta 10
> **Si la cláusula penal es solidaria pero divisible (art. 1349):**
> a) Cada deudor la paga en proporción a su parte
> b) Cada deudor queda obligado a satisfacerla íntegramente; muerto uno, sus herederos solo en proporción a su participación
> c) No es exigible
> d) Solo la paga el culpable
> e) Los herederos la pagan íntegra
>
> > [!success]- Ver respuesta
> > **b)** Cada deudor queda obligado a satisfacerla íntegramente; muerto uno, sus herederos solo en proporción a su participación. Combina solidaridad y divisibilidad.

> [!question] Pregunta 11
> **Los deudores no culpables del incumplimiento que pagaron la pena (art. 1350):**
> a) Reclaman en partes iguales a todos
> b) Pueden reclamar contra quien dio lugar a su aplicación
> c) Pierden su derecho
> d) No pueden reclamar a nadie
> e) Reclaman al acreedor
>
> > [!success]- Ver respuesta
> > **b)** Pueden reclamar contra quien dio lugar a su aplicación. Acción de regreso.

> [!question] Pregunta 12
> **La cláusula penal cumple funciones:**
> a) Novatoria y extintiva
> b) Solo sancionatoria pública
> c) Solo compulsiva
> d) Resarcitoria, compulsiva y probatoria
> e) Solo resarcitoria
>
> > [!success]- Ver respuesta
> > **d)** Resarcitoria, compulsiva y probatoria. Liquida daños, presiona y exime de prueba.

> [!question] Pregunta 13
> **Contrato con penalidad compensatoria de S/ 50,000 sin daño ulterior; el acreedor prueba daños por S/ 120,000. Cobra:**
> a) S/ 170,000
> b) Nada sin probar dolo
> c) S/ 120,000
> d) S/ 70,000
> e) S/ 50,000 y la devolución de la contraprestación
>
> > [!success]- Ver respuesta
> > **e)** S/ 50,000 y la devolución de la contraprestación. Art. 1341.

> [!question] Pregunta 14
> **Penalidad de S/ 500 por día de retraso en una obra; entrega con 20 días de atraso. El comitente exige:**
> a) La resolución y S/ 10,000
> b) S/ 10,000 solo si prueba daños
> c) Solo S/ 10,000
> d) Solo la obra
> e) La obra y S/ 10,000, sin probar daños
>
> > [!success]- Ver respuesta
> > **e)** La obra y S/ 10,000, sin probar daños. Pena moratoria.

> [!question] Pregunta 15
> **Si el retraso se debió a un evento extraordinario, imprevisible e irresistible y no hay pacto especial:**
> a) Se debe la pena íntegra
> b) No se debe la pena (art. 1343)
> c) Se debe la pena más intereses
> d) Se debe la mitad de la pena
> e) Se debe la pena si es moratoria
>
> > [!success]- Ver respuesta
> > **b)** No se debe la pena (art. 1343). Exige imputabilidad.

> [!question] Pregunta 16
> **Diferencia entre cláusula penal y arras:**
> a) Las arras son siempre moratorias
> b) Las arras se pagan solo ante incumplimiento
> c) La pena se debe ante el incumplimiento; las arras se entregan al celebrar el contrato (arts. 1477-1483)
> d) Son lo mismo
> e) La pena se entrega al celebrar el contrato
>
> > [!success]- Ver respuesta
> > **c)** La pena se debe ante el incumplimiento; las arras se entregan al celebrar el contrato (arts. 1477-1483). No confundirlas.

> [!question] Pregunta 17
> **¿Puede el acreedor pedir que se aumente una pena insuficiente?**
> a) Sí, si es moratoria
> b) Sí, siempre
> c) Sí, por equidad (1346)
> d) No, salvo que se haya pactado el daño ulterior
> e) Sí, si prueba dolo
>
> > [!success]- Ver respuesta
> > **d)** No, salvo que se haya pactado el daño ulterior. No hay remedio simétrico a la reducción.

> [!question] Pregunta 18
> **La nulidad de la obligación principal:**
> a) Arrastra la nulidad de la cláusula penal
> b) Convierte la pena en obligación principal
> c) Obliga al juez a fijar otra pena
> d) Reduce la pena a la mitad
> e) No afecta a la cláusula penal
>
> > [!success]- Ver respuesta
> > **a)** Arrastra la nulidad de la cláusula penal. Lo accesorio sigue a lo principal.

> [!question] Pregunta 19
> **Una pena pactada de S/ 5,000 diarios para una obra de S/ 200,000 puede:**
> a) Reducirse por el juez a pedido del deudor, por manifiestamente excesiva
> b) Aumentarse por el acreedor
> c) Convertirse en arras
> d) Anularse por usura
> e) Reducirse de oficio por el juez
>
> > [!success]- Ver respuesta
> > **a)** Reducirse por el juez a pedido del deudor, por manifiestamente excesiva. Art. 1346.

> [!question] Pregunta 20
> **La cláusula penal que se pacta «aunque no haya culpa del deudor»:**
> a) Solo vale si es divisible
> b) Es nula por el 1328
> c) Solo vale si es moratoria
> d) Es nula por el 1346
> e) Es válida: el 1343 permite pactar que la pena se deba sin imputabilidad
>
> > [!success]- Ver respuesta
> > **e)** Es válida: el 1343 permite pactar que la pena se deba sin imputabilidad. «Salvo pacto en contrario».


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

