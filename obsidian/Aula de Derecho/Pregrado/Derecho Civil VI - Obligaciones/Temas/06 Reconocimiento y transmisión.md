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

## Test
> [!question] Pregunta 1
> **La cesión de derechos requiere:**
> a) Consentimiento del deudor
> b) Forma escrita bajo nulidad
> c) Escritura pública
> d) Inscripción registral para su validez
>
> > [!success]- Ver respuesta
> > **b)** Forma escrita bajo nulidad. 1206 (sin asentimiento del deudor) y 1207 (escrito ad solemnitatem).

> [!question] Pregunta 2
> **El reconocimiento de la deuda por un codeudor solidario:**
> a) Interrumpe la prescripción contra todos
> b) No produce efecto respecto de los demás (1199)
> c) Nova la obligación
> d) Libera a los otros
>
> > [!success]- Ver respuesta
> > **b)** No produce efecto respecto de los demás (1199). Lo que se propaga son los actos del acreedor (1196), no el reconocimiento.

> [!question] Pregunta 3
> **¿Puede cederse la herencia de un padre vivo?**
> a) Sí, por escrito
> b) No: solo la herencia ya causada (1209; 678 y 1405)
> c) Sí, con su consentimiento
> d) Solo a otro heredero
>
> > [!success]- Ver respuesta
> > **b)** No: solo la herencia ya causada (1209; 678 y 1405). El pacto sobre herencia futura es nulo.

> [!question] Pregunta 4
> **El cedente vendió un crédito que ya había sido pagado. Responde por:**
> a) Nada
> b) La existencia del crédito (1212)
> c) La solvencia del deudor
> d) Solo si pactó garantía
>
> > [!success]- Ver respuesta
> > **b)** La existencia del crédito (1212). Nomen verum: garantiza existencia y exigibilidad, salvo pacto distinto.

> [!question] Pregunta 5
> **La cesión interrumpe la prescripción del crédito:**
> a) Sí
> b) No
> c) Solo si se notifica
> d) Solo si el deudor acepta
>
> > [!success]- Ver respuesta
> > **b)** No. El cambio de acreedor es irrelevante para la prescripción; sí la interrumpe el reconocimiento del deudor.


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

