---
curso: "Derecho Civil VI: Obligaciones"
bloque: "Extinción, inejecución y mora"
articulos: "1314-1332"
tags: [derecho/civil, obligaciones, inejec]
estado: por-estudiar
---
# Inejecución de obligaciones

**Arts. 1314-1332 CC** · Bloque: Extinción, inejecución y mora · [[00 Mapa del curso]] · ← [[14 Otros medios extintivos]] · [[16 La mora]] →

> [!abstract] Concepto
> Falta de ejecución, o ejecución parcial, tardía o defectuosa. Si la causa es imputable (dolo o culpa), el deudor indemniza; si no lo es (diligencia ordinaria, caso fortuito o fuerza mayor), no responde. Sistema subjetivo.

## Mapa mental
```mermaid
mindmap
  root((Inejecución de obligaciones))
    Causas no imputables
      Quien actúa con diligencia ordinaria no responde · 1314
      Caso fortuito o fuerza mayor: extraordinario, imprevisible e irresistible · 1315
      Imposibilidad temporal: no responde por el retardo; definitiva o persistente: se extingue · 1316
      No se indemniza salvo ley o pacto · 1317
    Factores de atribución
      Dolo: no ejecutar deliberadamente · 1318
      Culpa inexcusable: negligencia grave · 1319
      Culpa leve: omitir la diligencia ordinaria · 1320
    Resarcimiento · 1321
      Daño emergente y lucro cesante inmediatos y directos
      Dolo o culpa inexcusable: todo daño directo
      Culpa leve: solo el previsible al contraer la obligación
      Daño moral · 1322; valoración equitativa si no se prueba el monto · 1332
    Supuestos especiales
      Tres cuotas impagas, sucesivas o no: se dan por vencidas las pendientes y se exige el saldo, salvo pacto · 1323
      Deudas de dinero: interés legal desde la mora sin probar daño · 1324
      Responde por los terceros de los que se vale · 1325
    Reducción y nulidad
      Hecho del acreedor reduce el resarcimiento · 1326
      Daños evitables con diligencia ordinaria: no se indemnizan · 1327
      Nula la exoneración por dolo o culpa inexcusable · 1328
    Prueba
      Se presume culpa leve · 1329
      Dolo y culpa inexcusable: los prueba el perjudicado · 1330
      Daños y cuantía: los prueba el perjudicado · 1331
```

## Esquema
- **Causas no imputables**
  - Quien actúa con diligencia ordinaria no responde (1314)
  - Caso fortuito o fuerza mayor: extraordinario, imprevisible e irresistible (1315)
  - Imposibilidad temporal: no responde por el retardo; definitiva o persistente: se extingue (1316)
  - No se indemniza salvo ley o pacto (1317)
- **Factores de atribución**
  - Dolo: no ejecutar deliberadamente (1318)
  - Culpa inexcusable: negligencia grave (1319)
  - Culpa leve: omitir la diligencia ordinaria (1320)
- **Resarcimiento (1321)**
  - Daño emergente y lucro cesante inmediatos y directos
  - Dolo o culpa inexcusable: todo daño directo
  - Culpa leve: solo el previsible al contraer la obligación
  - Daño moral (1322); valoración equitativa si no se prueba el monto (1332)
- **Supuestos especiales**
  - Tres cuotas impagas, sucesivas o no: se dan por vencidas las pendientes y se exige el saldo, salvo pacto (1323)
  - Deudas de dinero: interés legal desde la mora sin probar daño (1324)
  - Responde por los terceros de los que se vale (1325)
- **Reducción y nulidad**
  - Hecho del acreedor reduce el resarcimiento (1326)
  - Daños evitables con diligencia ordinaria: no se indemnizan (1327)
  - Nula la exoneración por dolo o culpa inexcusable (1328)
- **Prueba**
  - Se presume culpa leve (1329)
  - Dolo y culpa inexcusable: los prueba el perjudicado (1330)
  - Daños y cuantía: los prueba el perjudicado (1331)

## Cuadro comparativo
| Factor | Definición | Resarce | Prueba |
| --- | --- | --- | --- |
| Dolo (1318) | No ejecutar deliberadamente | Todo daño directo | Acreedor (1330) |
| Culpa inexcusable (1319) | Negligencia grave | Igual que el dolo | Acreedor (1330) |
| Culpa leve (1320) | Omitir diligencia ordinaria | Solo daño previsible (1321) | Se presume (1329) |

## Diagrama de flujo: ¿Responde el deudor y por cuánto?
```mermaid
flowchart TD
  a{"¿La inejecución se debe a un<br>evento extraordinario,<br>imprevisible e irresistible?"}
  b{"¿El impedimento es temporal o<br>definitivo?"}
  c{"¿El deudor probó que actuó con<br>la diligencia ordinaria?"}
  d{"¿El acreedor probó dolo o<br>culpa inexcusable?"}
  r1(["No responde por el retardo mientras<br>dure.<br><b>Art. 1315, 1316</b>"])
  r2(["La obligación se extingue; no hay<br>indemnización salvo ley o pacto.<br><b>Art. 1316, 1317</b>"])
  r3(["No es imputable: no responde.<br><b>Art. 1314</b>"])
  r4(["Responde por todo daño inmediato y<br>directo, incluido el moral.<br><b>Art. 1318, 1319, 1321, 1322, 1330</b>"])
  r5(["Se presume culpa leve: responde solo<br>por el daño que podía preverse al<br>contraer la obligación.<br><b>Art. 1320, 1321, 1329</b>"])
  a -->|"Sí"| b
  a -->|"No"| c
  b -->|"Temporal"| r1
  b -->|"Definitivo, o persiste<br>hasta que el acreedor<br>pierde interés"| r2
  c -->|"Sí"| r3
  c -->|"No"| d
  d -->|"Sí"| r4
  d -->|"No"| r5
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4,r5 res
```

## Ejemplo práctico
> [!example]
> Culpa leve: una empresa de transporte envía por error el equipaje a otra ciudad; responde por el daño previsible (1321, 1329). Culpa inexcusable: una minera no entrega respiradores y el trabajador contrae neumoconiosis; responde por todo daño directo, incluido el moral (1319, 1321, 1322). Caso fortuito: un huaico extraordinario destruye la única carretera; la entrega se suspende o la obligación se extingue sin indemnización (1315-1317).

## Fichas de recuerdo activo
#flashcards/obligaciones/inejec

Caso fortuito o fuerza mayor (1315)::Evento extraordinario, imprevisible e irresistible. Un incendio común o una lluvia estacional no califican.

Diferencia de resarcimiento por factor (1321)::Dolo y culpa inexcusable: todo daño inmediato y directo. Culpa leve: solo el previsible al tiempo de contraer.

¿Qué culpa se presume? (1329)::La culpa leve. Dolo y culpa inexcusable los prueba el acreedor (1330).

Aceleración de cuotas (1323)::El incumplimiento de tres cuotas, sucesivas o no, permite al acreedor exigir el pago inmediato del saldo, dándose por vencidas las cuotas pendientes, salvo pacto en contrario.

Pactos de exoneración (1328)::Nula toda estipulación que excluya o limite la responsabilidad por dolo o culpa inexcusable del deudor o de sus auxiliares.

Imposibilidad temporal (1316)::No responde por el retardo mientras dure; se extingue si persiste hasta que el acreedor pierde justificadamente el interés.

Causalidad contractual (1321)::Consecuencias inmediatas y directas, frente a la causalidad adecuada del 1985 extracontractual.

## Cuestionario (21 preguntas)
> [!question] Pregunta 1
> **Según el art. 1314, quien actúa con la diligencia ordinaria requerida:**
> a) No es imputable por la inejecución, ni por el cumplimiento parcial, tardío o defectuoso
> b) Responde si no prueba caso fortuito
> c) Responde solo por los daños previsibles
> d) Responde solo por culpa leve
> e) Responde en todo caso
>
> > [!success]- Ver respuesta
> > **a)** No es imputable por la inejecución, ni por el cumplimiento parcial, tardío o defectuoso. Sistema subjetivo.

> [!question] Pregunta 2
> **El caso fortuito o fuerza mayor (art. 1315) es la causa no imputable consistente en un evento:**
> a) Ordinario pero irresistible
> b) Extraordinario o imprevisible
> c) Imprevisible o irresistible
> d) Extraordinario, imprevisible e irresistible
> e) Previsible pero inevitable
>
> > [!success]- Ver respuesta
> > **d)** Extraordinario, imprevisible e irresistible. Los tres requisitos son concurrentes.

> [!question] Pregunta 3
> **Si la causa no imputable es temporal (art. 1316):**
> a) La obligación se extingue de inmediato
> b) El deudor responde por el retardo
> c) El deudor no es responsable por el retardo mientras ella perdure
> d) Se suspende la obligación para siempre
> e) El acreedor debe resolver
>
> > [!success]- Ver respuesta
> > **c)** El deudor no es responsable por el retardo mientras ella perdure. Se extingue si persiste hasta que el acreedor pierde justificadamente el interés.

> [!question] Pregunta 4
> **El deudor no responde de los daños por causas no imputables (art. 1317):**
> a) Salvo culpa leve
> b) Salvo que lo disponga la ley o el título de la obligación
> c) En ningún caso
> d) Salvo que sea una deuda de dinero
> e) Salvo que el acreedor pruebe el daño
>
> > [!success]- Ver respuesta
> > **b)** Salvo que lo disponga la ley o el título de la obligación. Puede pactarse asumir el caso fortuito.

> [!question] Pregunta 5
> **Procede con dolo (art. 1318) quien:**
> a) Omite la diligencia ordinaria
> b) Deliberadamente no ejecuta la obligación
> c) No ejecuta por caso fortuito
> d) Ejecuta tarde por error
> e) No ejecuta por negligencia grave
>
> > [!success]- Ver respuesta
> > **b)** Deliberadamente no ejecuta la obligación. Dolo civil.

> [!question] Pregunta 6
> **Incurre en culpa inexcusable (art. 1319) quien:**
> a) No la ejecuta por hecho de tercero
> b) La ejecuta con un leve retraso
> c) Omite la diligencia ordinaria
> d) Deliberadamente no la ejecuta
> e) Por negligencia grave no ejecuta la obligación
>
> > [!success]- Ver respuesta
> > **e)** Por negligencia grave no ejecuta la obligación. Se equipara al dolo en efectos.

> [!question] Pregunta 7
> **Actúa con culpa leve (art. 1320) quien:**
> a) Actúa con negligencia grave
> b) Actúa deliberadamente
> c) Actúa por caso fortuito
> d) Omite la diligencia ordinaria exigida por la naturaleza de la obligación y que corresponda a las circunstancias de las personas, del tiempo y del lugar
> e) Omite la diligencia extraordinaria
>
> > [!success]- Ver respuesta
> > **d)** Omite la diligencia ordinaria exigida por la naturaleza de la obligación y que corresponda a las circunstancias de las personas, del tiempo y del lugar. Definición legal.

> [!question] Pregunta 8
> **Si la inejecución obedece a culpa leve (art. 1321), el resarcimiento se limita a:**
> a) Todo daño inmediato y directo
> b) El daño moral únicamente
> c) El daño que podía preverse al tiempo en que la obligación fue contraída
> d) El daño previsible al tiempo del incumplimiento
> e) La mitad del daño probado
>
> > [!success]- Ver respuesta
> > **c)** El daño que podía preverse al tiempo en que la obligación fue contraída. Con dolo o culpa inexcusable se indemniza todo daño directo.

> [!question] Pregunta 9
> **El resarcimiento del art. 1321 comprende:**
> a) El daño emergente, el lucro cesante y todo daño indirecto
> b) El daño emergente y el lucro cesante en cuanto sean consecuencia inmediata y directa de la inejecución
> c) Solo el daño emergente
> d) Todo daño, aunque sea mediato
> e) Solo el lucro cesante
>
> > [!success]- Ver respuesta
> > **b)** El daño emergente y el lucro cesante en cuanto sean consecuencia inmediata y directa de la inejecución. Causalidad contractual.

> [!question] Pregunta 10
> **El daño moral en la responsabilidad contractual (art. 1322):**
> a) Solo procede si se pactó
> b) Es resarcible cuando se hubiera irrogado
> c) Solo procede en obligaciones de hacer
> d) No es resarcible
> e) Solo procede con dolo
>
> > [!success]- Ver respuesta
> > **b)** Es resarcible cuando se hubiera irrogado. Valoración equitativa si no se prueba el monto (1332).

> [!question] Pregunta 11
> **En una obligación pagadera por cuotas, el acreedor puede exigir el saldo (art. 1323) cuando el deudor incumple:**
> a) La mitad de las cuotas
> b) Tres cuotas sucesivas, exclusivamente
> c) Una cuota
> d) Tres cuotas, sucesivas o no
> e) Dos cuotas sucesivas
>
> > [!success]- Ver respuesta
> > **d)** Tres cuotas, sucesivas o no. Salvo pacto en contrario.

> [!question] Pregunta 12
> **Las obligaciones de dar sumas de dinero devengan, desde la mora (art. 1324):**
> a) La tasa máxima convencional
> b) El interés legal, si se prueba el daño
> c) Ningún interés si no se pactó
> d) El doble del interés legal
> e) El interés legal, sin necesidad de probar daño
>
> > [!success]- Ver respuesta
> > **e)** El interés legal, sin necesidad de probar daño. Si antes se debían intereses mayores, continúan.

> [!question] Pregunta 13
> **El deudor que se vale de terceros para cumplir (art. 1325):**
> a) Responde solo si el acreedor los conocía
> b) Responde solo si los eligió mal
> c) No responde por ellos
> d) Responde solo por su dolo
> e) Responde por los hechos dolosos o culposos de estos, salvo pacto en contrario
>
> > [!success]- Ver respuesta
> > **e)** Responde por los hechos dolosos o culposos de estos, salvo pacto en contrario. Responsabilidad por auxiliares.

> [!question] Pregunta 14
> **Si el hecho doloso o culposo del acreedor concurrió a ocasionar el daño (art. 1326):**
> a) El resarcimiento se reduce según su gravedad y la importancia de sus consecuencias
> b) El acreedor pierde todo derecho
> c) El deudor queda liberado totalmente
> d) El resarcimiento se duplica
> e) No influye
>
> > [!success]- Ver respuesta
> > **a)** El resarcimiento se reduce según su gravedad y la importancia de sus consecuencias. Concausa.

> [!question] Pregunta 15
> **El resarcimiento por daños que el acreedor habría podido evitar con diligencia ordinaria (art. 1327):**
> a) No procede, salvo pacto en contrario
> b) Procede si el daño es moral
> c) Procede a la mitad
> d) Procede siempre
> e) Procede si el deudor actuó con culpa leve
>
> > [!success]- Ver respuesta
> > **a)** No procede, salvo pacto en contrario. Deber de mitigar.

> [!question] Pregunta 16
> **Es nula la estipulación que excluya o limite la responsabilidad (art. 1328) por:**
> a) Hecho del acreedor
> b) Culpa leve del deudor
> c) Cualquier causa
> d) Dolo o culpa inexcusable del deudor o de los terceros de quien se valga
> e) Caso fortuito
>
> > [!success]- Ver respuesta
> > **d)** Dolo o culpa inexcusable del deudor o de los terceros de quien se valga. También el pacto anticipado de liberación por normas de orden público.

> [!question] Pregunta 17
> **Se presume que la inejecución obedece a (art. 1329):**
> a) Culpa inexcusable
> b) Hecho del acreedor
> c) Caso fortuito
> d) Culpa leve del deudor
> e) Dolo del deudor
>
> > [!success]- Ver respuesta
> > **d)** Culpa leve del deudor. Inversión de la carga de la prueba.

> [!question] Pregunta 18
> **La prueba del dolo o de la culpa inexcusable corresponde (art. 1330) a:**
> a) Nadie, se presumen
> b) El juez de oficio
> c) El deudor
> d) Ambas partes
> e) El perjudicado por la inejecución
>
> > [!success]- Ver respuesta
> > **e)** El perjudicado por la inejecución. También la prueba de los daños y su cuantía (1331).

> [!question] Pregunta 19
> **Si el resarcimiento no puede probarse en su monto preciso (art. 1332):**
> a) Se fija en el valor de la prestación
> b) Lo fija un perito obligatoriamente
> c) No hay resarcimiento
> d) Se fija en el interés legal
> e) El juez lo fija con valoración equitativa
>
> > [!success]- Ver respuesta
> > **e)** El juez lo fija con valoración equitativa. Valoración equitativa.

> [!question] Pregunta 20
> **Una lluvia estacional que impide entregar a tiempo:**
> a) No califica como caso fortuito porque es previsible
> b) Libera al deudor sin más
> c) Es fuerza mayor siempre
> d) Es caso fortuito siempre
> e) Convierte la obligación en natural
>
> > [!success]- Ver respuesta
> > **a)** No califica como caso fortuito porque es previsible. Faltan los requisitos del 1315.

> [!question] Pregunta 21
> **La causalidad del art. 1321 (contractual) se diferencia de la del art. 1985 (extracontractual) en que:**
> a) Ambos adoptan la causalidad adecuada
> b) El 1985 exige consecuencias inmediatas y directas
> c) El 1321 adopta la equivalencia de condiciones
> d) El 1321 exige consecuencias inmediatas y directas; el 1985 adopta la causalidad adecuada
> e) Ninguno regula la causalidad
>
> > [!success]- Ver respuesta
> > **d)** El 1321 exige consecuencias inmediatas y directas; el 1985 adopta la causalidad adecuada. Crítica a la dualidad de regímenes.


## Casos prácticos
> [!question] Caso 1
> Una minera no entrega respiradores a sus trabajadores pese a las advertencias. Un trabajador contrae neumoconiosis.
>
> **¿Qué factor y qué daño se indemniza?**
> a) Culpa leve: daño previsible
> b) Culpa inexcusable o dolo: todo daño directo, incluido el moral
> c) Caso fortuito: nada
> d) Solo daño emergente
>
> > [!success]- Ver respuesta
> > **b)** Culpa inexcusable o dolo: todo daño directo, incluido el moral. Negligencia grave (1319); 1321 y 1322; la prueba es del perjudicado (1330).

> [!question] Caso 2
> Un huaico extraordinario destruye la única carretera y el transportista no puede entregar a tiempo. Se reabre en 10 días.
>
> **¿Responde por el retraso?**
> a) Sí, por culpa leve
> b) No mientras dure el impedimento (1316)
> c) Sí, pero sin daño moral
> d) Se extingue la obligación
>
> > [!success]- Ver respuesta
> > **b)** No mientras dure el impedimento (1316). Impedimento temporal no imputable.

