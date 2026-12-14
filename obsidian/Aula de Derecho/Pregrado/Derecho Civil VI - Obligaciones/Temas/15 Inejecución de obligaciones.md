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
      Más de dos cuotas impagas, sucesivas o no: se acelera el saldo · 1323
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
  - Más de dos cuotas impagas, sucesivas o no: se acelera el saldo (1323)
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

Aceleración de cuotas (1323)::Si se incumplen más de dos cuotas, sucesivas o no, el acreedor puede exigir el saldo, salvo pacto.

Pactos de exoneración (1328)::Nula toda estipulación que excluya o limite la responsabilidad por dolo o culpa inexcusable del deudor o de sus auxiliares.

Imposibilidad temporal (1316)::No responde por el retardo mientras dure; se extingue si persiste hasta que el acreedor pierde justificadamente el interés.

Causalidad contractual (1321)::Consecuencias inmediatas y directas, frente a la causalidad adecuada del 1985 extracontractual.

## Test
> [!question] Pregunta 1
> **Una empresa de transporte pierde un equipaje por descuido común. Responde por:**
> a) Todo daño, incluido el moral
> b) El daño previsible al contraer (culpa leve)
> c) Nada
> d) Solo el flete
>
> > [!success]- Ver respuesta
> > **b)** El daño previsible al contraer (culpa leve). Culpa leve presumida (1329) y límite del 1321.

> [!question] Pregunta 2
> **Una cláusula exonera al deudor de responder por culpa inexcusable. Es:**
> a) Válida
> b) Nula (1328)
> c) Anulable
> d) Válida si es por escrito
>
> > [!success]- Ver respuesta
> > **b)** Nula (1328). El 1328 declara nula toda estipulación que excluya o limite la responsabilidad por dolo o culpa inexcusable.

> [!question] Pregunta 3
> **Un préstamo en 12 cuotas: el deudor deja de pagar la 3.ª, la 6.ª y la 9.ª. El acreedor:**
> a) Solo cobra esas cuotas
> b) Puede exigir el saldo (1323)
> c) Debe esperar al final
> d) Debe resolver
>
> > [!success]- Ver respuesta
> > **b)** Puede exigir el saldo (1323). Más de dos cuotas, sucesivas o no.

> [!question] Pregunta 4
> **El acreedor pudo evitar parte del daño con diligencia ordinaria y no lo hizo. Esa parte:**
> a) Se indemniza
> b) No se indemniza (1327)
> c) Se indemniza al doble
> d) Se presume culpa del deudor
>
> > [!success]- Ver respuesta
> > **b)** No se indemniza (1327). Salvo pacto en contrario.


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

