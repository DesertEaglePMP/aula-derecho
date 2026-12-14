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

## Test
> [!question] Pregunta 1
> **Tres personas firman un préstamo sin mencionar solidaridad. El banco puede cobrar a cada una:**
> a) El total
> b) Su parte, presumida igual
> c) Lo que elija el banco
> d) Nada sin pacto
>
> > [!success]- Ver respuesta
> > **b)** Su parte, presumida igual. 1183: la solidaridad no se presume. Rigen 1172, 1173 y 1182.

> [!question] Pregunta 2
> **El acreedor envía carta notarial a un codeudor solidario y lo constituye en mora. Los otros codeudores:**
> a) También están en mora
> b) No están en mora (1194)
> c) Quedan liberados
> d) Pierden la solidaridad
>
> > [!success]- Ver respuesta
> > **b)** No están en mora (1194). La mora es personal.

> [!question] Pregunta 3
> **Una demanda contra un codeudor solidario interrumpe la prescripción:**
> a) Solo para él
> b) Para todos (1196)
> c) Para nadie
> d) Solo si se notifica a todos
>
> > [!success]- Ver respuesta
> > **b)** Para todos (1196). Es la excepción a los efectos personales.

> [!question] Pregunta 4
> **Un codeudor solidario paga S/ 60,000 de una deuda de tres. ¿Cuánto puede cobrar a cada codeudor?**
> a) S/ 60,000 a cualquiera
> b) S/ 40,000 a uno
> c) S/ 20,000 a cada uno
> d) Nada
>
> > [!success]- Ver respuesta
> > **c)** S/ 20,000 a cada uno. En la relación interna se divide (1203) y se subroga sin solidaridad (1263).

> [!question] Pregunta 5
> **Muere un codeudor solidario con dos herederos. ¿Cuánto debe cada heredero?**
> a) El total, cada uno
> b) Una parte de la deuda proporcional a su participación en la herencia, sin solidaridad entre ellos (1187)
> c) Nada hasta la partición
> d) El total entre ambos, solidariamente
>
> > [!success]- Ver respuesta
> > **b)** Una parte de la deuda proporcional a su participación en la herencia, sin solidaridad entre ellos (1187). La deuda se divide entre los herederos según sus participaciones: la solidaridad no se hereda (salvo prestación indivisible, 1177).

> [!question] Pregunta 6
> **El acreedor condona a un codeudor solo su parte. Los demás:**
> a) Quedan liberados del todo
> b) Quedan liberados solo en cuanto a esa parte (1189)
> c) Siguen debiendo el total
> d) Pasan a ser mancomunados
>
> > [!success]- Ver respuesta
> > **b)** Quedan liberados solo en cuanto a esa parte (1189). Art. 1189.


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

