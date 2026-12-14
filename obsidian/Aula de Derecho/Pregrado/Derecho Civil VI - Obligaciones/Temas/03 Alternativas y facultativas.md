---
curso: "Derecho Civil VI: Obligaciones"
bloque: "Modalidades"
articulos: "1161-1171"
tags: [derecho/civil, obligaciones, altern]
estado: por-estudiar
---
# Alternativas y facultativas

**Arts. 1161-1171 CC** · Bloque: Modalidades · [[00 Mapa del curso]] · ← [[02 Obligaciones de no hacer]] · [[04 Divisibles e indivisibles]] →

> [!abstract] Concepto
> Obligaciones de objeto plural. Conjuntiva: se deben todas. Alternativa: se deben varias in obligatione, pero se paga una sola por completo. Facultativa: se debe solo la principal; el deudor puede liberarse con la accesoria.

## Mapa mental
```mermaid
mindmap
  root((Alternativas y facultativas))
    Conjuntivas · doctrina
      Todas las prestaciones se deben
      Pago íntegro de todas
      Si una se vuelve imposible sin culpa, subsisten las demás
    Alternativas: elección
      Unidad de pago: se cumple una por completo · 1161
      Elige el deudor, salvo que se atribuya al acreedor o a un tercero · 1162
      No se elige parte de una y parte de otra · 1162
      Plazo para elegir: 1144
      Se elige ejecutando · solo el deudor o declarando; es irrevocable · 1163
      Prestaciones periódicas: la elección vale para los siguientes períodos · 1164
    Alternativas: imposibilidad
      Elige el deudor · 1165: todas por su culpa, indemniza la última que se hizo imposible; algunas, elige entre las subsistentes; todas sin culpa, se extingue
      Elige acreedor, tercero o juez · 1166: todas por culpa del deudor, indemniza la que señale el acreedor; algunas por culpa, el acreedor elige, pide que elija el tercero o resuelve
      Queda una sola posible sin culpa: obligación simple · 1167
    Facultativas
      Se determina por la prestación principal · 1168
      Principal nula o imposible: se extingue, aunque la accesoria sea posible · 1169
      Accesoria nula o imposible: se vuelve simple · 1170
      En la duda, se presume facultativa · 1171
      El acreedor solo puede exigir la principal
```

## Esquema
- **Conjuntivas (doctrina)**
  - Todas las prestaciones se deben
  - Pago íntegro de todas
  - Si una se vuelve imposible sin culpa, subsisten las demás
- **Alternativas: elección**
  - Unidad de pago: se cumple una por completo (1161)
  - Elige el deudor, salvo que se atribuya al acreedor o a un tercero (1162)
  - No se elige parte de una y parte de otra (1162)
  - Plazo para elegir: 1144
  - Se elige ejecutando (solo el deudor) o declarando; es irrevocable (1163)
  - Prestaciones periódicas: la elección vale para los siguientes períodos (1164)
- **Alternativas: imposibilidad**
  - Elige el deudor (1165): todas por su culpa, indemniza la última que se hizo imposible; algunas, elige entre las subsistentes; todas sin culpa, se extingue
  - Elige acreedor, tercero o juez (1166): todas por culpa del deudor, indemniza la que señale el acreedor; algunas por culpa, el acreedor elige, pide que elija el tercero o resuelve
  - Queda una sola posible sin culpa: obligación simple (1167)
- **Facultativas**
  - Se determina por la prestación principal (1168)
  - Principal nula o imposible: se extingue, aunque la accesoria sea posible (1169)
  - Accesoria nula o imposible: se vuelve simple (1170)
  - En la duda, se presume facultativa (1171)
  - El acreedor solo puede exigir la principal

## Cuadro comparativo
| Criterio | Alternativa | Facultativa |
| --- | --- | --- |
| Qué se debe | Varias in obligatione | Solo la principal |
| Quién elige | Deudor, salvo pacto (1162) | Solo el deudor |
| Qué exige el acreedor | La elegida | Solo la principal |
| Se pierde una sin culpa | Se concentra (1165, 1167) | Si es la principal, se extingue (1169) |
| Duda |  | Se presume facultativa (1171) |

## Diagrama de flujo: Una prestación se volvió imposible: ¿qué se debe ahora?
```mermaid
flowchart TD
  a{"¿Qué tipo de obligación es?"}
  b{"¿Quién tenía la elección?"}
  c{"¿Qué se perdió y por qué?"}
  d{"¿Qué se perdió y por qué?"}
  f{"¿Cuál se perdió?"}
  r1(["El deudor elige entre las<br>subsistentes. Si solo queda una por<br>causas no imputables, la obligación es<br>simple.<br><b>Art. 1165, 1167</b>"])
  r2(["Se resuelve; el deudor devuelve la<br>contraprestación e indemniza por el<br>valor de la ÚLTIMA prestación que se<br>hizo imposible (no la más valiosa).<br><b>Art. 1165.1</b>"])
  r3(["La obligación se extingue.<br><b>Art. 1165, 1166</b>"])
  r4(["Se elige entre las subsistentes (el<br>acreedor, o el tercero o el juez si a<br>ellos les tocaba), o el acreedor<br>resuelve la obligación con daños.<br><b>Art. 1166.2</b>"])
  r5(["Se resuelve y el deudor indemniza por<br>la prestación que señale el acreedor.<br><b>Art. 1166.1</b>"])
  r6(["Se elige entre las subsistentes; si<br>queda una sola, la obligación es<br>simple.<br><b>Art. 1166, 1167</b>"])
  r7(["La obligación se extingue aunque la<br>accesoria siga posible. El acreedor no<br>puede exigir la accesoria; si hubo<br>culpa, cobra daños.<br><b>Art. 1169</b>"])
  r8(["La obligación se vuelve simple: se<br>debe solo la principal.<br><b>Art. 1170</b>"])
  a -->|"Alternativa"| b
  a -->|"Facultativa"| f
  b -->|"El deudor"| c
  b -->|"El acreedor, un tercero o<br>el juez"| d
  c -->|"Algunas, con o sin culpa"| r1
  c -->|"Todas, por culpa del<br>deudor"| r2
  c -->|"Todas, sin culpa"| r3
  d -->|"Algunas, por culpa del<br>deudor"| r4
  d -->|"Todas, por culpa del<br>deudor"| r5
  d -->|"Algunas sin culpa"| r6
  d -->|"Todas sin culpa"| r3
  f -->|"La principal"| r7
  f -->|"La accesoria"| r8
  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f
  class r1,r2,r3,r4,r5,r6,r7,r8 res
```

## Ejemplo práctico
> [!example]
> Conjuntiva: la agencia debe tramitar visa, pasajes y hotel; entregar solo la visa no libera. Alternativa: el deudor debe entregar el auto A o el auto B; el A se incendia sin culpa y la deuda se concentra en el B (1165 y 1167). Facultativa: debe un televisor, pero puede liberarse con una consola; si el televisor se destruye sin culpa, el acreedor no puede exigir la consola (1169).

## Fichas de recuerdo activo
#flashcards/obligaciones/altern

Principio del 1161::Unidad de pago: el obligado alternativamente a varias prestaciones solo debe cumplir por completo una de ellas.

¿Quién elige en la alternativa?::El deudor, salvo que se atribuya al acreedor o a un tercero (1162). Plazo según el 1144.

¿Cómo se elige y cuándo es irrevocable? (1163)::Ejecutando (solo si elige el deudor) o con declaración comunicada. Es irrevocable.

Todas las alternativas se pierden por culpa del deudor que elegía::Indemniza el valor de la última que se hizo imposible (1165.1).

Concentración anormal (1167)::Si todas salvo una son nulas o imposibles sin culpa, la obligación se considera simple.

Facultativa: si cae la principal (1169)::Se extingue aunque la accesoria sea posible.

Facultativa: si cae la accesoria (1170)::Se convierte en obligación simple.

Duda entre alternativa y facultativa (1171)::Se presume facultativa. Favorece al deudor; la doctrina critica la regla.

## Test
> [!question] Pregunta 1
> **En la duda entre alternativa y facultativa, el Código presume que es:**
> a) Alternativa
> b) Facultativa
> c) Conjuntiva
> d) Simple
>
> > [!success]- Ver respuesta
> > **b)** Facultativa. Art. 1171.

> [!question] Pregunta 2
> **El deudor debía el auto A o el auto B, eligiendo él. El A se incendia sin culpa. ¿Qué debe?**
> a) Nada, se extingue
> b) El auto B: la obligación se concentra
> c) El valor del A
> d) Elige el acreedor
>
> > [!success]- Ver respuesta
> > **b)** El auto B: la obligación se concentra. Queda una sola posible: obligación simple (1165 y 1167).

> [!question] Pregunta 3
> **Debe un televisor, pudiendo liberarse con una consola. El televisor se destruye por caso fortuito. ¿El acreedor puede exigir la consola?**
> a) Sí, la accesoria subsiste
> b) No: la obligación facultativa se extingue
> c) Sí, con daños
> d) Solo si lo pactó
>
> > [!success]- Ver respuesta
> > **b)** No: la obligación facultativa se extingue. Art. 1169: cae la principal, se extingue la obligación.

> [!question] Pregunta 4
> **Si todas las prestaciones alternativas se pierden por culpa del deudor que elegía, indemniza:**
> a) La más valiosa
> b) La que elija el acreedor
> c) La última que se hizo imposible
> d) El promedio
>
> > [!success]- Ver respuesta
> > **c)** La última que se hizo imposible. Art. 1165.1. Si elegía el acreedor, la que este señale (1166.1).

> [!question] Pregunta 5
> **¿Puede el deudor pagar mitad de una prestación y mitad de otra?**
> a) Sí, si suman lo mismo
> b) No (1161 y 1162)
> c) Sí, con acuerdo tácito
> d) Solo en prestaciones periódicas
>
> > [!success]- Ver respuesta
> > **b)** No (1161 y 1162). Se cumple una sola, por completo.

> [!question] Pregunta 6
> **La elección por ejecución de la prestación vale...**
> a) Siempre
> b) Solo cuando elige el deudor
> c) Solo cuando elige el acreedor
> d) Solo con un tercero
>
> > [!success]- Ver respuesta
> > **b)** Solo cuando elige el deudor. Si elige el acreedor o un tercero, el deudor no puede adelantarse ejecutando (1163).


## Casos prácticos
> [!question] Caso 1
> Una agencia se obliga a entregar a su cliente, a elección del cliente, un paquete a Cusco o uno a Arequipa. Por descuido de la agencia se pierde la reserva de Cusco.
>
> **¿Qué opciones tiene el cliente?**
> a) Solo Arequipa
> b) Elegir el paquete a Arequipa o dar por resuelta la obligación, con daños
> c) Solo daños
> d) Nada: el riesgo es suyo
>
> > [!success]- Ver respuesta
> > **b)** Elegir el paquete a Arequipa o dar por resuelta la obligación, con daños. Elige el acreedor y una prestación se perdió por culpa del deudor: el acreedor elige entre las subsistentes o resuelve, y cobra daños (1166.2).

