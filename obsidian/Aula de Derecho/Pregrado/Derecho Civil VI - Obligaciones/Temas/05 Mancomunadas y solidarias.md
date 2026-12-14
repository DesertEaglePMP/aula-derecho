---
curso: "Derecho Civil VI: Obligaciones"
bloque: "Modalidades"
articulos: "1182-1204"
tags: [derecho/civil, obligaciones, solid]
estado: por-estudiar
---
# Mancomunadas y solidarias

**Arts. 1182-1204 CC** · Bloque: Modalidades · [[00 Mapa del curso]] · ← [[04 Divisibles e indivisibles]] · [[06 Reconocimiento y transmisión]] →

> [!abstract] Concepto
> La solidaridad mira el vínculo: cada deudor debe el todo (pasiva) o cada acreedor puede cobrar el todo (activa). No se presume: la regla es la mancomunidad.

## Mapa mental
```mermaid
mindmap
  root((Mancomunadas y solidarias))
    Fuente
      Mancomunada = reglas de las divisibles · 1182
      Solidaridad: no se presume; solo ley o título expreso · 1183
      No se excluye por modalidades distintas de cada deudor · 1184
      El juez no la crea: solo la declara
    Relación externa
      El deudor puede pagar a cualquier acreedor, aun si lo demandó solo uno · 1185
      El acreedor cobra a cualquiera o a todos · 1186
      Muere un deudor: la deuda se divide entre sus herederos · 1187
      Novación, compensación, condonación o transacción sobre el total: libera a todos · 1188; sobre una parte: solo esa parte · 1189
    Efectos personales y comunes
      Excepciones comunes y personales · 1192
      Sentencia contra uno no afecta a los demás · 1193
      Mora: personal · 1194
      Incumple uno: todos deben el valor; daños solo el culpable · 1195
    Prescripción
      Interrupción contra uno: afecta a todos · 1196
      Suspensión: personal · 1197
      Renuncia a la prescripción: personal · 1198
      Reconocimiento de un deudor: no afecta a los demás · 1199
    Renuncia y relación interna
      Renuncia a favor de uno: sigue solidaria para los otros · 1200
      Insolvente: su parte se reparte incluido el liberado · 1201
      Cobrar frutos o intereses sin reserva: pierde la solidaridad contra ese deudor · 1202
      Internamente se divide en partes iguales, salvo interés exclusivo · 1203
      Cuota del insolvente se reparte entre los demás · 1204
```

## Esquema
- **Fuente**
  - Mancomunada = reglas de las divisibles (1182)
  - Solidaridad: no se presume; solo ley o título expreso (1183)
  - No se excluye por modalidades distintas de cada deudor (1184)
  - El juez no la crea: solo la declara
- **Relación externa**
  - El deudor puede pagar a cualquier acreedor, aun si lo demandó solo uno (1185)
  - El acreedor cobra a cualquiera o a todos (1186)
  - Muere un deudor: la deuda se divide entre sus herederos (1187)
  - Novación, compensación, condonación o transacción sobre el total: libera a todos (1188); sobre una parte: solo esa parte (1189)
- **Efectos personales y comunes**
  - Excepciones comunes y personales (1192)
  - Sentencia contra uno no afecta a los demás (1193)
  - Mora: personal (1194)
  - Incumple uno: todos deben el valor; daños solo el culpable (1195)
- **Prescripción**
  - Interrupción contra uno: afecta a todos (1196)
  - Suspensión: personal (1197)
  - Renuncia a la prescripción: personal (1198)
  - Reconocimiento de un deudor: no afecta a los demás (1199)
- **Renuncia y relación interna**
  - Renuncia a favor de uno: sigue solidaria para los otros (1200)
  - Insolvente: su parte se reparte incluido el liberado (1201)
  - Cobrar frutos o intereses sin reserva: pierde la solidaridad contra ese deudor (1202)
  - Internamente se divide en partes iguales, salvo interés exclusivo (1203)
  - Cuota del insolvente se reparte entre los demás (1204)

## Diagrama de flujo: ¿Este acto de un codeudor solidario afecta a los demás?
```mermaid
flowchart TD
  a{"¿Qué ocurrió?"}
  b{"¿Sobre el total o solo sobre<br>su parte?"}
  r1(["Sí: surte efecto respecto de todos los<br>codeudores.<br><b>Art. 1196</b>"])
  r2(["No: la mora es personal.<br><b>Art. 1194</b>"])
  r3(["No produce efecto respecto de los<br>demás. (En solidaridad activa, el<br>reconocimiento ante un acreedor<br>favorece a los otros.)<br><b>Art. 1199</b>"])
  r4(["No: es personal, y quien renunció no<br>puede repetir contra los liberados por<br>prescripción.<br><b>Art. 1198</b>"])
  r5(["Extingue la obligación para todos los<br>codeudores; luego se ajusta la<br>relación interna.<br><b>Art. 1188</b>"])
  r6(["Los demás quedan liberados solo en<br>cuanto a esa parte.<br><b>Art. 1189</b>"])
  r7(["Todos siguen debiendo solidariamente<br>el valor de la prestación; los daños<br>adicionales solo el culpable.<br><b>Art. 1195</b>"])
  a -->|"El acreedor interrumpió la<br>prescripción contra uno"| r1
  a -->|"Un codeudor fue<br>constituido en mora"| r2
  a -->|"Un codeudor reconoció la<br>deuda"| r3
  a -->|"Un codeudor renunció a la<br>prescripción ganada"| r4
  a -->|"Novación, compensación,<br>condonación o transacción<br>con uno"| b
  a -->|"Un codeudor hizo imposible<br>la prestación"| r7
  b -->|"Sobre el total"| r5
  b -->|"Solo sobre su parte"| r6
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4,r5,r6,r7 res
```

## Ejemplo práctico
> [!example]
> Tres amigos firman un préstamo de S/ 30,000 con cláusula expresa de solidaridad. El banco cobra el total a uno (1186); este repite S/ 10,000 contra cada uno de los otros (1203, 1263). Si uno es insolvente, los dos restantes asumen S/ 15,000 cada uno (1204). Sin la cláusula, cada uno debía solo S/ 10,000 (1172, 1173 y 1183).

## Fichas de recuerdo activo
#flashcards/obligaciones/solid

¿Se presume la solidaridad?::No (1183). Solo la ley o el título la establecen en forma expresa. Se presume la mancomunidad.

¿A quién puede pagar el deudor en la solidaridad activa? (1185)::A cualquiera de los acreedores solidarios, aun cuando lo haya demandado solo alguno.

¿Qué acto contra uno afecta a todos?::La interrupción de la prescripción (1196). Mora, suspensión, renuncia y reconocimiento son personales (1194, 1197-1199).

Muerte de un deudor solidario (1187)::La deuda se divide entre sus herederos según sus participaciones; pasa como mancomunada, salvo indivisibilidad (1177).

Incumplimiento culpable de uno (1195)::Todos deben solidariamente el valor de la prestación; los daños y perjuicios, solo el o los responsables.

Relación interna (1203)::La obligación se divide en partes iguales, salvo que se contrajo en interés exclusivo de alguno o la ley, el título o las circunstancias digan otra cosa.

Insolvencia de un codeudor (1204)::Su porción se distribuye entre los demás según su interés. El que pagó cobra a cada uno su parte, sin solidaridad (1263).

1202: cobrar intereses sin reserva::El acreedor que recibe de un deudor parte de frutos o intereses sin reserva pierde contra él la acción solidaria por el saldo, pero la conserva para los futuros.

## Cuestionario (21 preguntas)
> [!question] Pregunta 1
> **Según el art. 1183, la solidaridad:**
> a) Se presume cuando varios deudores firman el mismo documento
> b) Se presume si la prestación es indivisible
> c) Se presume en las obligaciones mercantiles del Código Civil
> d) Puede crearla el juez en la sentencia
> e) No se presume; solo la ley o el título la establecen en forma expresa
>
> > [!success]- Ver respuesta
> > **e)** No se presume; solo la ley o el título la establecen en forma expresa. La regla es la mancomunidad.

> [!question] Pregunta 2
> **El deudor de una obligación con solidaridad activa (art. 1185) puede pagar:**
> a) Solo al acreedor que lo demandó
> b) A cualquiera de los acreedores solidarios, aun cuando hubiese sido demandado solo por alguno
> c) A todos conjuntamente
> d) A cualquiera, mientras ninguno lo haya demandado
> e) Al acreedor de mayor cuota
>
> > [!success]- Ver respuesta
> > **b)** A cualquiera de los acreedores solidarios, aun cuando hubiese sido demandado solo por alguno. El Código de 1984 eliminó el principio de prevención del de 1936.

> [!question] Pregunta 3
> **El acreedor de una obligación solidaria pasiva (art. 1186):**
> a) Solo puede cobrar a cada uno su parte
> b) Debe demandar a todos conjuntamente
> c) Puede dirigirse contra cualquiera o contra todos, y las reclamaciones contra uno no impiden las posteriores contra los demás
> d) Debe dirigirse primero contra el deudor principal
> e) Pierde la acción contra los demás si demanda a uno
>
> > [!success]- Ver respuesta
> > **c)** Puede dirigirse contra cualquiera o contra todos, y las reclamaciones contra uno no impiden las posteriores contra los demás. Mientras no se pague todo.

> [!question] Pregunta 4
> **Muere un codeudor solidario. Sus herederos (art. 1187):**
> a) Responden solo con los bienes propios de cada heredero
> b) Quedan liberados
> c) Responden cada uno por el total
> d) Se dividen la deuda en proporción a sus participaciones en la herencia
> e) Responden solidariamente entre sí por la cuota del causante
>
> > [!success]- Ver respuesta
> > **d)** Se dividen la deuda en proporción a sus participaciones en la herencia. La solidaridad no se hereda, salvo indivisibilidad (1177).

> [!question] Pregunta 5
> **La novación entre el acreedor y un codeudor solidario sobre la totalidad de la deuda (art. 1188):**
> a) Exige el asentimiento de todos los codeudores
> b) Extingue la obligación respecto de los demás codeudores
> c) Solo extingue la parte del codeudor que novó
> d) Convierte a los demás en deudores mancomunados
> e) No afecta a los demás codeudores
>
> > [!success]- Ver respuesta
> > **b)** Extingue la obligación respecto de los demás codeudores. Igual la compensación, la condonación y la transacción sobre el total.

> [!question] Pregunta 6
> **Si el acreedor condona solo la parte de un codeudor solidario (art. 1189):**
> a) La condonación es nula
> b) Los demás quedan liberados solo en cuanto a esa parte
> c) La obligación se vuelve mancomunada
> d) Los demás siguen debiendo el total
> e) Los demás quedan liberados totalmente
>
> > [!success]- Ver respuesta
> > **b)** Los demás quedan liberados solo en cuanto a esa parte. Si además es indivisible, el 1189 no se aplica.

> [!question] Pregunta 7
> **La consolidación en uno de los codeudores solidarios (art. 1191):**
> a) Convierte a ese codeudor en acreedor solidario de los demás por el total
> b) Extingue toda la obligación
> c) Libera a todos si es parcial
> d) No produce efecto alguno
> e) Solo extingue la obligación en la parte de ese codeudor
>
> > [!success]- Ver respuesta
> > **e)** Solo extingue la obligación en la parte de ese codeudor. Relaciones internas.

> [!question] Pregunta 8
> **A un codeudor solidario se le pueden oponer (art. 1192):**
> a) Solo las excepciones personales
> b) Las excepciones personales de cualquier codeudor
> c) Las excepciones personales y las comunes a todos
> d) Solo las excepciones comunes
> e) Ninguna excepción
>
> > [!success]- Ver respuesta
> > **c)** Las excepciones personales y las comunes a todos. Las personales de otro no.

> [!question] Pregunta 9
> **La sentencia dictada en el juicio entre el acreedor y un deudor solidario (art. 1193):**
> a) Convierte la obligación en mancomunada
> b) Surte efecto contra todos solo si es condenatoria
> c) Surte efecto contra todos
> d) No surte efecto contra los demás codeudores
> e) Surte efecto contra todos si fueron notificados
>
> > [!success]- Ver respuesta
> > **d)** No surte efecto contra los demás codeudores. Concordar con la cosa juzgada y la intervención de terceros.

> [!question] Pregunta 10
> **La constitución en mora de un codeudor solidario (art. 1194):**
> a) No surte efecto respecto de los demás
> b) Constituye en mora a todos
> c) Libera a los demás
> d) Constituye en mora a todos si la deuda es dineraria
> e) Constituye en mora a todos si la intimación es judicial
>
> > [!success]- Ver respuesta
> > **a)** No surte efecto respecto de los demás. Efecto personal.

> [!question] Pregunta 11
> **Un codeudor solidario hace imposible la prestación por su culpa (art. 1195). Los demás:**
> a) Siguen obligados solidariamente al valor de la prestación; los daños solo los paga el culpable
> b) Quedan liberados
> c) Pagan solo su parte del valor
> d) Pagan solo los daños
> e) Pagan el valor y los daños solidariamente
>
> > [!success]- Ver respuesta
> > **a)** Siguen obligados solidariamente al valor de la prestación; los daños solo los paga el culpable. Excedente indemnizatorio: solo los responsables.

> [!question] Pregunta 12
> **Los actos con que el acreedor interrumpe la prescripción contra un deudor solidario (art. 1196):**
> a) Afectan a los demás solo si son notificados
> b) Suspenden la prescripción de los demás
> c) Surten efecto respecto de los demás
> d) Afectan a los demás solo si son judiciales
> e) Solo afectan a ese deudor
>
> > [!success]- Ver respuesta
> > **c)** Surten efecto respecto de los demás. Excepción a la regla de efectos personales.

> [!question] Pregunta 13
> **La suspensión de la prescripción respecto de un codeudor solidario (art. 1197):**
> a) Surte efecto para todos si es por incapacidad
> b) Interrumpe la de los demás
> c) Extingue la solidaridad
> d) Surte efecto para todos
> e) No surte efecto para los demás
>
> > [!success]- Ver respuesta
> > **e)** No surte efecto para los demás. Las causas de suspensión son personales.

> [!question] Pregunta 14
> **Un codeudor solidario renuncia a la prescripción ya ganada (art. 1198):**
> a) Es nula
> b) No surte efecto para los demás, pero puede repetir contra ellos
> c) Surte efecto para todos
> d) No surte efecto para los demás, y quien renunció no puede repetir contra los liberados por prescripción
> e) Interrumpe la prescripción de todos
>
> > [!success]- Ver respuesta
> > **d)** No surte efecto para los demás, y quien renunció no puede repetir contra los liberados por prescripción. Efecto personal.

> [!question] Pregunta 15
> **El reconocimiento de la deuda por un codeudor solidario (art. 1199):**
> a) No produce efecto respecto de los demás codeudores
> b) Interrumpe la prescripción para todos
> c) Obliga a todos al pago inmediato
> d) Libera a los demás
> e) Nova la obligación
>
> > [!success]- Ver respuesta
> > **a)** No produce efecto respecto de los demás codeudores. En la solidaridad activa, el reconocimiento ante un acreedor favorece a los otros.

> [!question] Pregunta 16
> **El acreedor renuncia a la solidaridad en favor de un codeudor (art. 1200):**
> a) Conserva la acción solidaria contra los demás
> b) Pierde la solidaridad respecto de todos
> c) Convierte la obligación en indivisible
> d) Libera totalmente al favorecido
> e) Debe reducir la deuda a la parte de los demás
>
> > [!success]- Ver respuesta
> > **a)** Conserva la acción solidaria contra los demás. Renuncia individual, no general.

> [!question] Pregunta 17
> **El acreedor renunció a la solidaridad respecto de A; luego B resulta insolvente. La parte de B (art. 1201):**
> a) La soporta solo el codeudor que pague
> b) Se extingue
> c) Se reparte a prorrata entre todos los codeudores, incluido A
> d) Se reparte entre los demás, excluido A
> e) La soporta el acreedor
>
> > [!success]- Ver respuesta
> > **c)** Se reparte a prorrata entre todos los codeudores, incluido A. El liberado de la solidaridad no lo es de la insolvencia ajena.

> [!question] Pregunta 18
> **El acreedor recibe sin reserva de un codeudor su parte de los intereses vencidos (art. 1202):**
> a) Pierde la solidaridad frente a ese codeudor también para el futuro
> b) Pierde contra él la acción solidaria por el saldo vencido, pero la conserva para los futuros
> c) No pierde nada
> d) Pierde el derecho a los intereses futuros
> e) Pierde toda la solidaridad frente a todos
>
> > [!success]- Ver respuesta
> > **b)** Pierde contra él la acción solidaria por el saldo vencido, pero la conserva para los futuros. De ahí la reserva de solidaridad en los recibos.

> [!question] Pregunta 19
> **En las relaciones internas (art. 1203), la obligación solidaria:**
> a) Se divide en proporción al patrimonio de cada uno
> b) La soporta íntegramente quien pagó
> c) Se mantiene solidaria entre los codeudores
> d) Se divide según el orden de firma
> e) Se divide entre los codeudores en partes que se presumen iguales, salvo que se contrajo en interés exclusivo de alguno
>
> > [!success]- Ver respuesta
> > **e)** Se divide entre los codeudores en partes que se presumen iguales, salvo que se contrajo en interés exclusivo de alguno. Presunción iuris tantum.

> [!question] Pregunta 20
> **Tres codeudores solidarios deben S/ 90,000; A paga todo y C es insolvente. A puede cobrar a B:**
> a) S/ 30,000
> b) S/ 45,000
> c) S/ 60,000
> d) S/ 90,000
> e) S/ 15,000
>
> > [!success]- Ver respuesta
> > **b)** S/ 45,000. B debe su tercio más la mitad de la cuota de C (1203, 1204).

> [!question] Pregunta 21
> **¿Se excluye la solidaridad porque los codeudores estén obligados con modalidades diferentes (plazo, condición)?**
> a) Sí, siempre
> b) Solo si lo pactaron expresamente
> c) No (art. 1184); pero la obligación sujeta a condición o plazo suspensivo no es exigible hasta que se cumpla o venza
> d) Sí, si un deudor tiene plazo y otro no
> e) No, y además todos pueden ser demandados de inmediato
>
> > [!success]- Ver respuesta
> > **c)** No (art. 1184); pero la obligación sujeta a condición o plazo suspensivo no es exigible hasta que se cumpla o venza. Art. 1184.


## Casos prácticos
> [!question] Caso 1
> Ana, Beto y Carla firman un préstamo de S/ 30,000 con cláusula expresa de solidaridad. El banco cobra todo a Ana. Carla es insolvente.
>
> **¿Cuánto recupera Ana de Beto?**
> a) S/ 10,000
> b) S/ 15,000
> c) S/ 20,000
> d) S/ 30,000
>
> > [!success]- Ver respuesta
> > **b)** S/ 15,000. Ana repite por partes (1203); la cuota de la insolvente se reparte entre Ana y Beto (1204): cada uno asume S/ 15,000.

> [!question] Caso 2
> El acreedor, sin reserva, recibe de Beto (codeudor solidario) los intereses de su parte durante un año.
>
> **¿Qué pierde el acreedor?**
> a) Nada
> b) La acción solidaria contra Beto por el saldo vencido; la conserva para los futuros
> c) Toda la solidaridad
> d) El capital
>
> > [!success]- Ver respuesta
> > **b)** La acción solidaria contra Beto por el saldo vencido; la conserva para los futuros. Art. 1202. Por eso los recibos llevan reserva de solidaridad.

