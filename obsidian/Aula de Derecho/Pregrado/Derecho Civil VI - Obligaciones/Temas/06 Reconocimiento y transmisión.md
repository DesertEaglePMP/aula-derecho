---
curso: "Derecho Civil VI: Obligaciones"
bloque: "Modalidades"
articulos: "1205-1219"
tags: [derecho/civil, obligaciones, cesion]
estado: por-estudiar
---
# Reconocimiento y transmisión

**Arts. 1205-1219 CC** · Bloque: Modalidades · [[00 Mapa del curso]] · ← [[05 Mancomunadas y solidarias]] · [[07 Pago - disposiciones generales]] →

> [!abstract] Concepto
> Reconocimiento: el deudor admite una obligación que ya existe; no la crea ni la cambia. Cesión de derechos: el acreedor (cedente) transmite a un tercero (cesionario) el derecho a cobrar al deudor cedido, sin necesitar su asentimiento.

## Mapa mental
```mermaid
mindmap
  root((Reconocimiento y transmisión))
    Reconocimiento · 1205
      Por testamento o entre vivos
      Entre vivos: con la forma exigida para constituir la obligación
      Declarativo: prueba la deuda e interrumpe la prescripción · 1996 inc. 1
      En solidaridad: no perjudica a los otros codeudores · 1199
      No es novación · 1277 ni confirmación · 230
    Cesión: estructura
      Cedente, cesionario y deudor cedido
      Sin asentimiento del deudor · 1206
      Por escrito bajo sanción de nulidad · 1207
      Derechos litigiosos · 1208; herencia ya causada, nunca futura · 1209
      No procede si lo impide la ley, la naturaleza o el pacto; el pacto es oponible si consta en el título o el cesionario lo conocía · 1210
    Cesión: efectos
      Pasan garantías, privilegios y accesorios, salvo pacto · 1211
      Cedente garantiza existencia y exigibilidad · nomen verum, 1212
      No garantiza solvencia salvo pacto · nomen bonum, 1213
      Cesión por ley: no garantiza nada · 1214
    Oponibilidad
      Efecto contra el deudor desde que la acepta o se le comunica fehacientemente · 1215
      Paga al cedente antes de la comunicación: libera, salvo que el cesionario pruebe que conocía la cesión · 1216
      1217 derogado · Ley 28677: hoy prevalece la cesión inscrita · SIGM
    Efectos de las obligaciones
      Se transmiten a los herederos, salvo personalísimas, ley o pacto · 1218
      Derechos del acreedor · 1219: medidas para que cumpla, prestación por otro, indemnización y acción subrogatoria · inc. 4
```

## Esquema
- **Reconocimiento (1205)**
  - Por testamento o entre vivos
  - Entre vivos: con la forma exigida para constituir la obligación
  - Declarativo: prueba la deuda e interrumpe la prescripción (1996 inc. 1)
  - En solidaridad: no perjudica a los otros codeudores (1199)
  - No es novación (1277) ni confirmación (230)
- **Cesión: estructura**
  - Cedente, cesionario y deudor cedido
  - Sin asentimiento del deudor (1206)
  - Por escrito bajo sanción de nulidad (1207)
  - Derechos litigiosos (1208); herencia ya causada, nunca futura (1209)
  - No procede si lo impide la ley, la naturaleza o el pacto; el pacto es oponible si consta en el título o el cesionario lo conocía (1210)
- **Cesión: efectos**
  - Pasan garantías, privilegios y accesorios, salvo pacto (1211)
  - Cedente garantiza existencia y exigibilidad (nomen verum, 1212)
  - No garantiza solvencia salvo pacto (nomen bonum, 1213)
  - Cesión por ley: no garantiza nada (1214)
- **Oponibilidad**
  - Efecto contra el deudor desde que la acepta o se le comunica fehacientemente (1215)
  - Paga al cedente antes de la comunicación: libera, salvo que el cesionario pruebe que conocía la cesión (1216)
  - 1217 derogado (Ley 28677): hoy prevalece la cesión inscrita (SIGM)
- **Efectos de las obligaciones**
  - Se transmiten a los herederos, salvo personalísimas, ley o pacto (1218)
  - Derechos del acreedor (1219): medidas para que cumpla, prestación por otro, indemnización y acción subrogatoria (inc. 4)

## Cuadro comparativo
| Figura | Qué cambia | ¿Se extingue? | Arts. |
| --- | --- | --- | --- |
| Reconocimiento | Nada, solo la prueba | No | 1205 |
| Cesión | El acreedor, por acuerdo con el cedente | No | 1206-1216 |
| Novación subjetiva activa | El acreedor, con asentimiento del deudor | Sí, nace otra | 1280 |
| Subrogación | El acreedor, por efecto de un pago | No para el deudor | 1260-1264 |

## Diagrama de flujo: El deudor cedido pagó: ¿quedó liberado?
```mermaid
flowchart TD
  a{"¿La cesión consta por escrito?"}
  b{"¿El deudor aceptó la cesión o<br>se le comunicó fehacientemente<br>antes de pagar?"}
  c{"¿A quién pagó?"}
  d{"Pagó al cedente. ¿El<br>cesionario puede probar que el<br>deudor conocía la cesión?"}
  r1(["La cesión es nula (forma ad<br>solemnitatem): el acreedor sigue<br>siendo el cedente.<br><b>Art. 1207</b>"])
  r2(["Pago válido: queda liberado.<br><b>Art. 1215</b>"])
  r3(["No queda liberado frente al<br>cesionario: debe pagar de nuevo y<br>repetir contra el cedente.<br><b>Art. 1215, 1216</b>"])
  r4(["Queda liberado: pagó de buena fe al<br>cedente. El cesionario se dirige<br>contra el cedente.<br><b>Art. 1216</b>"])
  a -->|"Sí"| b
  a -->|"No"| r1
  b -->|"Sí"| c
  b -->|"No"| d
  c -->|"Al cesionario"| r2
  c -->|"Al cedente"| r3
  d -->|"Sí"| r3
  d -->|"No"| r4
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4 res
```

## Ejemplo práctico
> [!example]
> Una empresa tiene una factura impaga de S/ 100,000 contra un cliente y la cede por escrito a una financiera por S/ 92,000 (1207). Si el cliente paga a la empresa antes de ser notificado, queda liberado (1216); notificado, debe pagar a la financiera (1215). Si el crédito ya estaba pagado, la empresa responde (1212); si el cliente quiebra, no responde salvo pacto (1213).

## Fichas de recuerdo activo
#flashcards/obligaciones/cesion

¿El reconocimiento crea una nueva obligación?::No. Es declarativo: admite la existente sin modificarla. Prueba e interrumpe la prescripción.

Forma del reconocimiento entre vivos (1205)::La misma que se exigió para constituir la obligación.

Forma de la cesión (1207)::Por escrito, bajo sanción de nulidad.

¿Desde cuándo la cesión surte efecto contra el deudor? (1215)::Desde que la acepta o le es comunicada fehacientemente. La aceptación no es requisito de validez.

Nomen verum y nomen bonum::El cedente garantiza la existencia y exigibilidad (1212), no la solvencia del deudor salvo pacto (1213).

¿Qué pasa con las garantías del crédito cedido? (1211)::Pasan al cesionario con los privilegios y accesorios, salvo pacto.

Concurrencia de cesionarios::El 1217 fue derogado por la Ley 28677: prevalece la cesión inscrita en el registro de garantías mobiliarias (SIGM).

Pacto de no cesión (1210)::Oponible al cesionario de buena fe solo si consta en el título o se prueba que lo conocía.

## Cuestionario (21 preguntas)
> [!question] Pregunta 1
> **El reconocimiento de una obligación (art. 1205):**
> a) Nova la obligación anterior
> b) Extingue la obligación primitiva
> c) Es declarativo: admite una obligación preexistente sin modificarla
> d) Crea una nueva obligación
> e) Confirma un acto anulable
>
> > [!success]- Ver respuesta
> > **c)** Es declarativo: admite una obligación preexistente sin modificarla. No es novación (1277) ni confirmación (230).

> [!question] Pregunta 2
> **Si para constituir la obligación se exigió una forma, el reconocimiento entre vivos:**
> a) Debe hacerse por testamento
> b) Debe inscribirse
> c) Puede hacerse en cualquier forma
> d) Debe hacerse en esa misma forma
> e) Debe hacerse por escritura pública siempre
>
> > [!success]- Ver respuesta
> > **d)** Debe hacerse en esa misma forma. Art. 1205.

> [!question] Pregunta 3
> **¿Quién realiza el reconocimiento del art. 1205?**
> a) El deudor
> b) El juez
> c) Cualquiera de las partes
> d) Un tercero interesado
> e) El acreedor
>
> > [!success]- Ver respuesta
> > **a)** El deudor. Es acto del deudor.

> [!question] Pregunta 4
> **Efecto práctico principal del reconocimiento, además de la prueba:**
> a) Extingue las garantías
> b) Suspende la prescripción
> c) Convierte la deuda en solidaria
> d) Constituye en mora al deudor
> e) Interrumpe la prescripción (art. 1996 inc. 1)
>
> > [!success]- Ver respuesta
> > **e)** Interrumpe la prescripción (art. 1996 inc. 1). Art. 1996 inc. 1.

> [!question] Pregunta 5
> **La cesión de derechos requiere el asentimiento del deudor cedido:**
> a) Sí, si el crédito supera cierta cuantía
> b) Sí, si hay garantías
> c) Solo si la cesión es gratuita
> d) Sí, siempre
> e) No (art. 1206), salvo pacto de no cesión u obligación intuitu personae respecto del acreedor
>
> > [!success]- Ver respuesta
> > **e)** No (art. 1206), salvo pacto de no cesión u obligación intuitu personae respecto del acreedor. Basta comunicársela para que le sea oponible.

> [!question] Pregunta 6
> **La forma de la cesión de derechos (art. 1207) es:**
> a) Escrita, solo como prueba
> b) Libre
> c) Escrita, bajo sanción de nulidad
> d) Escritura pública, bajo sanción de nulidad
> e) Inscripción registral obligatoria
>
> > [!success]- Ver respuesta
> > **c)** Escrita, bajo sanción de nulidad. Forma ad solemnitatem.

> [!question] Pregunta 7
> **¿Pueden cederse derechos litigiosos?**
> a) Solo después de la sentencia
> b) Solo con autorización del juez
> c) No, nunca
> d) Sí (art. 1208)
> e) Solo si el deudor consiente
>
> > [!success]- Ver respuesta
> > **d)** Sí (art. 1208). El cesionario asume las resultas del proceso.

> [!question] Pregunta 8
> **¿Puede cederse el derecho a una herencia futura?**
> a) No: solo la herencia ya causada (art. 1209; 678 y 1405)
> b) Sí, por escrito
> c) Sí, si se inscribe
> d) Sí, entre herederos forzosos
> e) Sí, con consentimiento del causante
>
> > [!success]- Ver respuesta
> > **a)** No: solo la herencia ya causada (art. 1209; 678 y 1405). El pacto sobre herencia futura es nulo.

> [!question] Pregunta 9
> **El pacto que prohíbe la cesión es oponible al cesionario de buena fe (art. 1210):**
> a) Si consta en el instrumento constitutivo de la obligación o se prueba que el cesionario lo conocía
> b) Solo si el deudor lo comunicó por carta notarial
> c) Solo si se inscribió
> d) Nunca
> e) Siempre
>
> > [!success]- Ver respuesta
> > **a)** Si consta en el instrumento constitutivo de la obligación o se prueba que el cesionario lo conocía. Protege la circulación del crédito.

> [!question] Pregunta 10
> **La cesión comprende (art. 1211):**
> a) Solo las garantías personales
> b) El capital y los intereses, sin garantías
> c) Las garantías solo si el garante consiente
> d) Solo el capital
> e) Los privilegios, las garantías reales y personales y los accesorios, salvo pacto
>
> > [!success]- Ver respuesta
> > **e)** Los privilegios, las garantías reales y personales y los accesorios, salvo pacto. La prenda en poder del cedente se entrega al cesionario.

> [!question] Pregunta 11
> **Salvo pacto, el cedente garantiza (art. 1212):**
> a) La existencia, pero no la exigibilidad
> b) Nada
> c) La solvencia futura del deudor
> d) La solvencia del deudor
> e) La existencia y exigibilidad del derecho cedido
>
> > [!success]- Ver respuesta
> > **e)** La existencia y exigibilidad del derecho cedido. Nomen verum.

> [!question] Pregunta 12
> **Si el cedente garantiza la solvencia del deudor (art. 1213), responde:**
> a) Por el doble de lo recibido
> b) Solo por los intereses
> c) Por el valor nominal del crédito
> d) Hasta lo recibido, más intereses y gastos de la cesión y de la ejecución, salvo pacto
> e) Ilimitadamente
>
> > [!success]- Ver respuesta
> > **d)** Hasta lo recibido, más intereses y gastos de la cesión y de la ejecución, salvo pacto. Nomen bonum, solo si se pacta.

> [!question] Pregunta 13
> **En la cesión por ministerio de la ley (art. 1214), el cedente:**
> a) Responde de la existencia del derecho
> b) No responde de la realidad del derecho ni de la solvencia del deudor
> c) Responde de la solvencia
> d) Responde de todo
> e) Responde solo si actuó de mala fe
>
> > [!success]- Ver respuesta
> > **b)** No responde de la realidad del derecho ni de la solvencia del deudor. Cesión legal inter vivos.

> [!question] Pregunta 14
> **La cesión produce efecto contra el deudor cedido (art. 1215):**
> a) Desde que se firma el contrato de cesión
> b) Desde que el cesionario la publica
> c) Desde que este la acepta o le es comunicada fehacientemente
> d) Desde que el deudor paga
> e) Desde que se inscribe
>
> > [!success]- Ver respuesta
> > **c)** Desde que este la acepta o le es comunicada fehacientemente. La aceptación no es requisito de validez.

> [!question] Pregunta 15
> **El deudor que, antes de la comunicación, paga al cedente (art. 1216):**
> a) Queda liberado solo si el pago fue parcial
> b) Queda liberado siempre
> c) Queda liberado, salvo que el cesionario pruebe que el deudor conocía la cesión
> d) Debe pagar dos veces
> e) Nunca queda liberado
>
> > [!success]- Ver respuesta
> > **c)** Queda liberado, salvo que el cesionario pruebe que el deudor conocía la cesión. Regla implícita: el pago de buena fe al cedente libera.

> [!question] Pregunta 16
> **Si un crédito se cede dos veces, hoy prevalece:**
> a) La primera celebrada
> b) La de mayor precio
> c) La que elija el deudor
> d) La cesión inscrita en el registro de garantías mobiliarias (SIGM), pues el art. 1217 fue derogado
> e) La primera comunicada al deudor (art. 1217)
>
> > [!success]- Ver respuesta
> > **d)** La cesión inscrita en el registro de garantías mobiliarias (SIGM), pues el art. 1217 fue derogado. Ley 28677 y D. Leg. 1400.

> [!question] Pregunta 17
> **¿La cesión interrumpe la prescripción del crédito?**
> a) Sí, siempre
> b) Sí, si el deudor la acepta
> c) Sí, desde la comunicación al deudor
> d) Solo si es gratuita
> e) No: el cambio de acreedor es irrelevante para la prescripción
>
> > [!success]- Ver respuesta
> > **e)** No: el cambio de acreedor es irrelevante para la prescripción. Sí la interrumpe el reconocimiento del deudor.

> [!question] Pregunta 18
> **¿Qué figura cambia de acreedor como efecto de un pago y limita el cobro a lo pagado?**
> a) La cesión de derechos
> b) La subrogación
> c) La novación subjetiva activa
> d) La delegación
> e) El reconocimiento
>
> > [!success]- Ver respuesta
> > **b)** La subrogación. La cesión puede ser especulativa; la subrogación no.

> [!question] Pregunta 19
> **¿Qué figura cambia de acreedor, extingue la obligación y requiere asentimiento del deudor?**
> a) La consolidación
> b) La cesión de derechos
> c) La novación por cambio de acreedor (art. 1280)
> d) La subrogación legal
> e) El reconocimiento
>
> > [!success]- Ver respuesta
> > **c)** La novación por cambio de acreedor (art. 1280). En la cesión la obligación no se extingue.

> [!question] Pregunta 20
> **Según el art. 1218, la obligación se transmite a los herederos:**
> a) Salvo que sea inherente a la persona, lo prohíba la ley o se haya pactado en contrario
> b) Solo si consta por escrito
> c) Solo si es de dar
> d) Siempre, sin excepción
> e) Nunca
>
> > [!success]- Ver respuesta
> > **a)** Salvo que sea inherente a la persona, lo prohíba la ley o se haya pactado en contrario. Transmisibilidad mortis causa.

> [!question] Pregunta 21
> **La acción subrogatoria u oblicua del art. 1219 inc. 4 permite al acreedor:**
> a) Anular los actos del deudor
> b) Ceder el crédito sin comunicación
> c) Constituir en mora al tercero
> d) Ejercer los derechos del deudor que este omite, salvo los inherentes a su persona
> e) Cobrar directamente al tercero para sí, sin concurrencia
>
> > [!success]- Ver respuesta
> > **d)** Ejercer los derechos del deudor que este omite, salvo los inherentes a su persona. Lo cobrado entra al patrimonio del deudor.


## Casos prácticos
> [!question] Caso 1
> Una empresa cede a una financiera, por escrito, una factura impaga de S/ 100,000 contra un cliente, por S/ 92,000. Nadie avisa al cliente, que paga a la empresa. Luego el cliente quiebra.
>
> **¿Qué consecuencias hay?**
> a) El cliente debe pagar de nuevo a la financiera
> b) El pago al cedente libera al cliente (1216); la empresa responde ante la financiera por lo cobrado; por la quiebra no responde salvo pacto (1213)
> c) La cesión es nula
> d) La empresa responde por la quiebra del cliente
>
> > [!success]- Ver respuesta
> > **b)** El pago al cedente libera al cliente (1216); la empresa responde ante la financiera por lo cobrado; por la quiebra no responde salvo pacto (1213). Sin comunicación y sin prueba de que conocía la cesión, el pago al cedente libera. La solvencia solo se garantiza si se pacta.

