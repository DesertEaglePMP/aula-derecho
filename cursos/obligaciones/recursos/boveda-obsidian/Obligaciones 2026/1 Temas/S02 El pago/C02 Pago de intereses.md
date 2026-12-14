---
tema: S02-T02-C02
articulos: 1242-1250
tags: [obligaciones, pago, intereses]
aliases: [Intereses, Pago de intereses, Anatocismo]
---
# C02 · Pago de intereses (arts. 1242-1250)

← [[C01 Pago - Disposiciones generales]] · [[00 Inicio]] · Siguiente: [[C03 Pago por consignación]]

> [!summary] En 30 segundos
> **Compensatorio** = retribuye el uso; **moratorio** = indemniza la mora (1242). El BCRP fija la tasa **máxima** convencional (1243: el exceso se devuelve o imputa al capital, a elección del deudor) y la tasa **legal** (1244). Sin moratorio pactado: corre el **compensatorio pactado** o, si no, el **legal** (1246). **Anatocismo prohibido al contraer** la obligación (1249), salvo cuentas mercantiles o bancarias; solo vale el convenio **posterior, escrito, con ≥ 1 año de atraso** (1250).

## Mapa mental
```mermaid
mindmap
  root((Intereses))
    Clases
      Por función - 1242
        Compensatorio
        Moratorio
      Por fuente
        Convencional
        Legal
    Tasas
      Máxima convencional - BCRP - 1243
        Exceso se devuelve o imputa
      Legal - BCRP - 1244
      Sin tasa pactada - legal - 1245
    Mora sin moratorio pactado - 1246
    No pecuniarias - 1247
    Títulos valores - 1248
    Capitalización
      Prohibida al contraer - 1249
      Excepción cuentas bancarias
      Convenio posterior - 1250
    Deudas de dinero - 1324
      Interés legal desde la mora sin probar daño
```

## Diagrama de flujo: ¿qué interés corre desde la mora?
```mermaid
flowchart TD
    A["Deuda de dinero vencida + intimación (1333)"] --> B{"¿Se pactó interés moratorio?"}
    B -- Sí --> C["Corre el moratorio pactado<br/>(tope BCRP, 1243)"]
    B -- No --> D{"¿Se pactó compensatorio?"}
    D -- Sí --> E["Sigue el compensatorio pactado,<br/>ahora como moratorio (1246)"]
    D -- No --> F["Interés legal desde la mora,<br/>sin probar daño (1246 y 1324)"]
```

## Base normativa
| Art. | Regla | Ojo |
|---|---|---|
| [[Art. 1242]] | Compensatorio vs moratorio | No define "interés" |
| [[Art. 1243]] | Tasa máxima por el BCRP; exceso se devuelve o imputa | Ley 31143 (2021): topes también en ciertos créditos del sistema financiero |
| Art. 1244 | Tasa legal por el BCRP | TIPMN / TIPMEX (Circular 0008-2021-BCRP) |
| Art. 1245 | Interés sin tasa → legal | No crea intereses donde no se pactaron |
| [[Art. 1246]] | Sin moratorio pactado → compensatorio pactado o legal | Concordar con 1324 |
| Art. 1247 | No pecuniarias: sobre valor del bien | |
| Art. 1248 | Títulos valores: su renta o interés legal | |
| [[Art. 1249]] | Prohibido pactar capitalización al contraer | Orden público; nulidad solo de la cláusula |
| [[Art. 1250]] | Capitalización: convenio posterior, escrito, ≥ 1 año de atraso | Solo sobre intereses ya devengados |

> [!warning] Actualización
> La **Circular 0008-2021-BCRP** (vigente desde el 10-05-2021) dejó sin efecto las Circulares 0018-2019, 0020-2019 y 0018-2020-BCRP. La tasa de interés legal equivale a la TIPMN (soles) y a la TIPMEX (dólares).

## Casos
> [!example]- Caso 1 · Tasa excesiva en Gamarra
> Préstamo entre particulares con tasa muy superior a la máxima; el deudor pagó todo.
> **Solución:** el pacto vale hasta la tasa máxima; el exceso se devuelve o imputa al capital, a elección del deudor (1243).

> [!example]- Caso 2 · Mora sin moratorio pactado (Trujillo)
> S/ 100,000 con compensatorio mayor al legal; sin moratorio. Hay carta notarial.
> **Solución:** desde la intimación sigue corriendo el compensatorio como moratorio; no se suma otro (1246, 1324, 1333).

## Trampas de examen
- ❌ "El 1245 obliga a pagar interés legal en toda deuda" → solo suple la tasa si se pactaron intereses sin fijarla.
- ❌ "Se puede pactar capitalización en el mismo préstamo" → nulo, salvo cuentas bancarias (1249).
- ❌ "El exceso sobre la tasa máxima anula todo el pacto" → solo el exceso (1243).
- ❌ "El moratorio exige probar el daño" → en dinero no (1324).
- ❌ "Tasa legal = intereses legales" → la tasa la fija el BCRP; los intereses legales los impone la ley.

## Fichas #flashcards/S02/intereses
¿Cuál es la diferencia entre interés compensatorio y moratorio?::El compensatorio retribuye el uso del dinero o bien; el moratorio indemniza la mora en el pago (1242).
¿Qué pasa con lo pagado por encima de la tasa máxima del BCRP?::Se devuelve o se imputa al capital, a elección del deudor (1243).
Si no se pactó interés moratorio, ¿qué se paga por la mora?::El compensatorio pactado y, en su defecto, el legal (1246).
¿Cuándo es válido pactar la capitalización de intereses?::Por convenio escrito posterior a contraer la obligación, con al menos un año de atraso en el pago de intereses (1250). Al contraer, solo en cuentas mercantiles, bancarias o similares (1249).
¿Debe probarse el daño para cobrar interés moratorio en deudas de dinero?::No; se devenga el interés legal desde la mora sin probar daño (1324).
