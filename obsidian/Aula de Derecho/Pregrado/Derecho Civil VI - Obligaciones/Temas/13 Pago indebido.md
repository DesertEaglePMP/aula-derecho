---
curso: "Derecho Civil VI: Obligaciones"
bloque: "El pago"
articulos: "1267-1276"
tags: [derecho/civil, obligaciones, indebido]
estado: por-estudiar
---
# Pago indebido

**Arts. 1267-1276 CC** · Bloque: El pago · [[00 Mapa del curso]] · ← [[12 Dación en pago]] · [[14 Otros medios extintivos]] →

> [!abstract] Concepto
> Quien por error de hecho o de derecho entrega algo en pago que no debía puede exigir su restitución (condictio indebiti). Es una especie de enriquecimiento sin causa. El régimen depende de la buena o mala fe de quien recibió.

## Mapa mental
```mermaid
mindmap
  root((Pago indebido))
    Requisitos · 1267
      Entrega a título de pago
      Que no se debía
      Error de hecho o de derecho del que pagó
    Prueba · 1273
      El que pagó prueba el error
      Se presume el error si pagó lo que nunca debió o lo ya pagado
      El que recibió puede probar liberalidad u otra causa justificada
    Accipiens de buena fe
      Exento si inutilizó el título, canceló garantías o dejó prescribir la acción contra el verdadero deudor · 1268
      Restituye frutos o intereses; responde por pérdida solo en lo que se enriqueció · 1271
      Si vendió a tercero de buena fe: devuelve el precio o cede la acción · 1272
    Accipiens de mala fe
      Debe interés legal o frutos desde el pago; responde por pérdida por cualquier causa · 1269
      Si enajena a tercero de mala fe: restitución del bien y, de ambos, indemnización solidaria · 1270
      Si enajena a título oneroso a tercero de buena fe: devuelve el valor del bien más la indemnización · 1270
    Límites
      Prescribe a los 5 años del pago · 1274
      No se repite: deuda prescrita, deberes morales o de solidaridad social, fin inmoral o ilícito · 1275
      Se aplica, en lo pertinente, a hacer y no hacer · 1276
```

## Esquema
- **Requisitos (1267)**
  - Entrega a título de pago
  - Que no se debía
  - Error de hecho o de derecho del que pagó
- **Prueba (1273)**
  - El que pagó prueba el error
  - Se presume el error si pagó lo que nunca debió o lo ya pagado
  - El que recibió puede probar liberalidad u otra causa justificada
- **Accipiens de buena fe**
  - Exento si inutilizó el título, canceló garantías o dejó prescribir la acción contra el verdadero deudor (1268)
  - Restituye frutos o intereses; responde por pérdida solo en lo que se enriqueció (1271)
  - Si vendió a tercero de buena fe: devuelve el precio o cede la acción (1272)
- **Accipiens de mala fe**
  - Debe interés legal o frutos desde el pago; responde por pérdida por cualquier causa (1269)
  - Si enajena a tercero de mala fe: restitución del bien y, de ambos, indemnización solidaria (1270)
  - Si enajena a título oneroso a tercero de buena fe: devuelve el valor del bien más la indemnización (1270)
- **Límites**
  - Prescribe a los 5 años del pago (1274)
  - No se repite: deuda prescrita, deberes morales o de solidaridad social, fin inmoral o ilícito (1275)
  - Se aplica, en lo pertinente, a hacer y no hacer (1276)

## Diagrama de flujo: ¿Puede recuperar lo que pagó?
```mermaid
flowchart TD
  a{"¿Han pasado más de 5 años<br>desde el pago?"}
  b{"¿Qué pagó?"}
  c{"¿Quien recibió actuó de buena<br>fe?"}
  r1(["La acción prescribió.<br><b>Art. 1274</b>"])
  r2(["No hay repetición.<br><b>Art. 1275</b>"])
  r3(["El que recibió queda exento de<br>restituir; el que pagó solo se dirige<br>contra el verdadero deudor.<br><b>Art. 1268</b>"])
  r4(["Restituye lo recibido con frutos o<br>intereses; responde por pérdida solo<br>en lo que se enriqueció. El error se<br>presume.<br><b>Art. 1267, 1271, 1273</b>"])
  r5(["Restituye con interés legal o frutos<br>desde el pago y responde por pérdida o<br>deterioro por cualquier causa. Si<br>enajenó: a tercero de mala fe,<br>restitución y ambos indemnizan<br>solidariamente; a tercero de buena fe<br>a título oneroso, devuelve el valor<br>más la indemnización.<br><b>Art. 1269, 1270</b>"])
  r6(["Falta el error, requisito del pago<br>indebido: no hay repetición. Quien<br>recibió puede alegar liberalidad u<br>otra causa justificada.<br><b>Art. 1267, 1273</b>"])
  a -->|"Sí"| r1
  a -->|"No"| b
  b -->|"Una deuda prescrita"| r2
  b -->|"Un deber moral o un fin<br>ilícito"| r2
  b -->|"Algo que nunca debió o que<br>ya había pagado"| c
  b -->|"Algo que sabía que no<br>debía"| r6
  c -->|"Sí, y creyendo cobrar un<br>crédito legítimo inutilizó<br>el título o dejó<br>prescribir la acción"| r3
  c -->|"Sí, sin eso"| r4
  c -->|"No, sabía que no se le<br>debía"| r5
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4,r5,r6 res
```

## Ejemplo práctico
> [!example]
> Luis paga dos veces, por error, la misma cuota de S/ 800. Se presume el error porque pagó lo ya pagado (1273). Si el acreedor no lo notó, restituye los S/ 800 (1267); si sabía que ya se le había pagado, es de mala fe y debe además interés legal desde el pago (1269). Luis tiene 5 años para reclamar (1274).

## Fichas de recuerdo activo
#flashcards/obligaciones/indebido

Requisitos del pago indebido (1267)::Entrega en pago de algo no debido, por error de hecho o de derecho.

Plazo de prescripción (1274)::5 años desde el pago (plazo especial frente a los 10 años del 2001).

¿Cuándo no hay repetición? (1275)::Deuda prescrita, deberes morales o de solidaridad social, fin inmoral o ilícito.

¿Cuándo se presume el error? (1273)::Si se pagó lo que nunca se debió o lo ya pagado.

Accipiens de mala fe (1269)::Interés legal o frutos desde el pago; responde por pérdida o deterioro por cualquier causa, salvo prueba de que igual se habría perdido.

Accipiens de buena fe (1271)::Restituye frutos o intereses y responde por pérdida solo en la medida en que se enriqueció.

## Cuestionario (20 preguntas)
> [!question] Pregunta 1
> **Requisitos del pago indebido (art. 1267):**
> a) Entrega de algo debido por error
> b) Entrega de algo no debido, solo por error de hecho
> c) Entrega de algo no debido, sabiendo que no se debía
> d) Entrega en pago de algo no debido, por error de hecho o de derecho
> e) Entrega gratuita de un bien
>
> > [!success]- Ver respuesta
> > **d)** Entrega en pago de algo no debido, por error de hecho o de derecho. Condictio indebiti.

> [!question] Pregunta 2
> **Quien paga por error de derecho algo que no debía:**
> a) No puede repetir, porque el error de derecho es inexcusable
> b) Puede exigir la restitución (art. 1267)
> c) Solo puede repetir la mitad
> d) Debe esperar 10 años
> e) Solo puede repetir si hubo dolo del que recibió
>
> > [!success]- Ver respuesta
> > **b)** Puede exigir la restitución (art. 1267). El 1267 comprende el error de hecho y de derecho.

> [!question] Pregunta 3
> **Queda exento de restituir (art. 1268) quien:**
> a) Recibió el pago de mala fe
> b) Recibió de buena fe, sin haber hecho nada con el título
> c) Creyendo de buena fe que se le pagaba un crédito legítimo y subsistente, inutilizó el título, limitó o canceló garantías o dejó prescribir la acción
> d) Gastó el dinero recibido
> e) Recibió un pago parcial
>
> > [!success]- Ver respuesta
> > **c)** Creyendo de buena fe que se le pagaba un crédito legítimo y subsistente, inutilizó el título, limitó o canceló garantías o dejó prescribir la acción. El que pagó se dirige contra el verdadero deudor.

> [!question] Pregunta 4
> **El que recibe de mala fe un pago indebido de dinero (art. 1269) debe:**
> a) El doble de lo recibido
> b) El interés legal desde el pago y responde por pérdida o deterioro por cualquier causa
> c) Solo los frutos percibidos
> d) El interés legal desde la demanda
> e) Solo el capital, sin intereses
>
> > [!success]- Ver respuesta
> > **b)** El interés legal desde el pago y responde por pérdida o deterioro por cualquier causa. Salvo prueba de que igual se habría perdido.

> [!question] Pregunta 5
> **El accipiens de buena fe (art. 1271):**
> a) Responde por pérdida por cualquier causa
> b) Queda exento de restituir siempre
> c) Debe intereses legales desde el pago
> d) No restituye frutos
> e) Restituye los intereses o frutos percibidos y responde por pérdida o deterioro en cuanto se hubiese enriquecido
>
> > [!success]- Ver respuesta
> > **e)** Restituye los intereses o frutos percibidos y responde por pérdida o deterioro en cuanto se hubiese enriquecido. Responsabilidad atenuada.

> [!question] Pregunta 6
> **El accipiens de buena fe que enajenó el bien a un tercero de buena fe a título oneroso (art. 1272):**
> a) Debe recuperar el bien del tercero
> b) No restituye nada
> c) Paga el valor más indemnización
> d) Restituye el precio o cede la acción para hacerlo efectivo
> e) Devuelve el doble del precio
>
> > [!success]- Ver respuesta
> > **d)** Restituye el precio o cede la acción para hacerlo efectivo. Si el tercero es de mala fe o adquirió gratis, puede exigirse la restitución.

> [!question] Pregunta 7
> **El accipiens de mala fe que enajena a un tercero de mala fe (art. 1270):**
> a) Solo responde el tercero
> b) Solo debe el precio
> c) Puede exigirse la restitución y, a ambos, solidariamente, la indemnización
> d) Solo responde el accipiens
> e) No hay responsabilidad
>
> > [!success]- Ver respuesta
> > **c)** Puede exigirse la restitución y, a ambos, solidariamente, la indemnización. Agravamiento por mala fe.

> [!question] Pregunta 8
> **La prueba del error en el pago indebido (art. 1273) corresponde:**
> a) Al juez
> b) Siempre a quien recibió
> c) A quien pagó, salvo que el demandado niegue haber recibido el bien
> d) A nadie: se presume siempre
> e) A ambos por mitades
>
> > [!success]- Ver respuesta
> > **c)** A quien pagó, salvo que el demandado niegue haber recibido el bien. Y se presume el error en ciertos casos.

> [!question] Pregunta 9
> **Se presume que hubo error en el pago (art. 1273) cuando:**
> a) Se cumple una prestación que nunca se debió o que ya estaba pagada
> b) Se paga a un acreedor aparente
> c) Se paga antes del plazo
> d) Se paga en moneda extranjera
> e) Se paga una deuda prescrita
>
> > [!success]- Ver respuesta
> > **a)** Se cumple una prestación que nunca se debió o que ya estaba pagada. El accipiens puede probar liberalidad u otra causa justificada.

> [!question] Pregunta 10
> **La acción para recuperar lo indebidamente pagado prescribe (art. 1274):**
> a) A los 5 años de efectuado el pago
> b) A los 15 años
> c) A los 2 años
> d) A los 5 años desde que se descubre el error
> e) A los 10 años, como toda acción personal
>
> > [!success]- Ver respuesta
> > **a)** A los 5 años de efectuado el pago. Plazo especial.

> [!question] Pregunta 11
> **No hay repetición (art. 1275) de lo pagado:**
> a) Por un tercero sin interés
> b) Por error de derecho
> c) A un acreedor aparente
> d) En moneda extranjera
> e) En virtud de una deuda prescrita, para cumplir deberes morales o de solidaridad social, o para obtener un fin inmoral o ilícito
>
> > [!success]- Ver respuesta
> > **e)** En virtud de una deuda prescrita, para cumplir deberes morales o de solidaridad social, o para obtener un fin inmoral o ilícito. Lo pagado con fin ilícito va a la institución de bienestar familiar.

> [!question] Pregunta 12
> **Lo pagado para obtener un fin inmoral o ilícito:**
> a) Se repite la mitad
> b) Se repite íntegramente
> c) No se repite y corresponde a la institución encargada del bienestar familiar
> d) Queda para quien lo recibió sin más
> e) Se devuelve al Estado como multa
>
> > [!success]- Ver respuesta
> > **c)** No se repite y corresponde a la institución encargada del bienestar familiar. Art. 1275.

> [!question] Pregunta 13
> **Las reglas del pago indebido se aplican también (art. 1276):**
> a) En lo pertinente, a las obligaciones de hacer en que no proceda restituir la prestación y a las de no hacer
> b) Solo a las obligaciones de dar bienes ciertos
> c) Solo a las obligaciones de dar dinero
> d) A ninguna otra obligación
> e) A las obligaciones naturales
>
> > [!success]- Ver respuesta
> > **a)** En lo pertinente, a las obligaciones de hacer en que no proceda restituir la prestación y a las de no hacer. Quien aceptó de buena fe solo indemniza lo que le benefició.

> [!question] Pregunta 14
> **Quien paga por error antes del plazo:**
> a) Solo puede repetir si ignoraba la existencia del plazo (art. 180)
> b) Puede repetir en 10 años
> c) Siempre puede repetir
> d) Nunca puede repetir
> e) Puede repetir los intereses del período
>
> > [!success]- Ver respuesta
> > **a)** Solo puede repetir si ignoraba la existencia del plazo (art. 180). Error frecuente.

> [!question] Pregunta 15
> **Quien paga sabiendo que no debía:**
> a) No tiene la acción de pago indebido, porque falta el error
> b) Puede repetir si el accipiens fue de buena fe
> c) Puede repetir dentro de 5 años
> d) Puede repetir siempre
> e) Puede repetir con intereses
>
> > [!success]- Ver respuesta
> > **a)** No tiene la acción de pago indebido, porque falta el error. El accipiens puede alegar liberalidad.

> [!question] Pregunta 16
> **El pago indebido es una especie de:**
> a) Donación
> b) Transacción
> c) Novación
> d) Enriquecimiento sin causa
> e) Responsabilidad extracontractual
>
> > [!success]- Ver respuesta
> > **d)** Enriquecimiento sin causa. Fundamento de la condictio indebiti.

> [!question] Pregunta 17
> **El art. 1271 constituye una excepción al art. 908 porque:**
> a) El poseedor de buena fe restituye frutos, pero el accipiens no
> b) Ambos hacen suyos los frutos
> c) El 908 se refiere a la mala fe
> d) Ninguno restituye frutos
> e) El poseedor de buena fe hace suyos los frutos, pero el accipiens de buena fe debe restituirlos
>
> > [!success]- Ver respuesta
> > **e)** El poseedor de buena fe hace suyos los frutos, pero el accipiens de buena fe debe restituirlos. Comentario del curso.

> [!question] Pregunta 18
> **Si el accipiens de buena fe transfirió el bien a título gratuito a un tercero de buena fe:**
> a) Nadie responde
> b) El solvens pierde su acción
> c) El tercero conserva el bien
> d) El accipiens paga el doble
> e) Puede exigirse la restitución al tercero, pero solo el de mala fe indemnizaría
>
> > [!success]- Ver respuesta
> > **e)** Puede exigirse la restitución al tercero, pero solo el de mala fe indemnizaría. Art. 1272.

> [!question] Pregunta 19
> **Un banco abona por error S/ 8,000 en la cuenta de un cliente, que lo nota y gasta el dinero. El cliente:**
> a) Debe restituir sin intereses
> b) Es accipiens de mala fe: restituye con interés legal desde el pago
> c) Es de buena fe y responde solo por lo enriquecido
> d) Queda exento de restituir
> e) Debe restituir el doble
>
> > [!success]- Ver respuesta
> > **b)** Es accipiens de mala fe: restituye con interés legal desde el pago. Art. 1269.

> [!question] Pregunta 20
> **La acción de pago indebido frente al plazo general de las acciones personales:**
> a) Prescribe a los 2 años
> b) Tiene un plazo especial de 5 años (art. 1274) frente a los 10 del art. 2001
> c) Es imprescriptible
> d) Se rige por los 10 años del art. 2001
> e) Prescribe a los 15 años desde la Ley 30179
>
> > [!success]- Ver respuesta
> > **b)** Tiene un plazo especial de 5 años (art. 1274) frente a los 10 del art. 2001. La Ley 30179 cambió la pensión alimenticia, no el 1274.


## Casos prácticos
> [!question] Caso 1
> Luis paga a Marta S/ 3,000 creyendo que la deuda era suya, pero era de su hermano. Marta, de buena fe, rompe el pagaré y deja vencer el plazo de prescripción contra el hermano.
>
> **¿Puede Luis recuperar el dinero de Marta?**
> a) Sí, siempre
> b) No: Marta queda exenta; Luis solo puede dirigirse contra el verdadero deudor
> c) Sí, con intereses
> d) Solo la mitad
>
> > [!success]- Ver respuesta
> > **b)** No: Marta queda exenta; Luis solo puede dirigirse contra el verdadero deudor. Art. 1268.

