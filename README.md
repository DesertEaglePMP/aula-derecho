# Aula de Derecho

Plataforma de estudio visual de Derecho: cada curso trae mapas mentales, diagramas de flujo de decisión, cuadros comparativos, ejemplos, fichas de recuerdo activo, test y casos con corrección inmediata. Funciona en el celular y se puede instalar como app (PWA) desde el navegador.

Primer curso: **Derecho Civil VI: Obligaciones** (Código Civil peruano, arts. 1148-1350).

## Cómo está organizado

La plataforma se divide en **niveles** (Pregrado, Diplomados, Maestrías) y **áreas** (Civil, Penal, Constitucional, Procesal, Laboral, etc.). Cada curso vive en su propia carpeta dentro de `cursos/` y usa el mismo motor y diseño. Obligaciones es el primer curso.

```
index.html                 Portada: lista los cursos por nivel y área (lee catalogo.js)
catalogo.js                Niveles, áreas y cursos de la plataforma
app/
  estilos.css              Diseño común (modo claro y oscuro)
  motor.js                 Motor: mapas, flujos, fichas, cuestionario, casos, fallos, simulacro, PDFs
cursos/
  _plantilla/              Curso de ejemplo para copiar al crear uno nuevo
  obligaciones/
    index.html             Página del curso
    curso.js               Contenido (fuente de verdad): 17 temas, 350 preguntas de 5 alternativas
    materiales/            PDFs generados por tema: diapositivas Beamer, resumen imprimible y .tex
    recursos/              Material complementario del curso
      diapositivas-beamer/   Diapositivas Beamer revisadas (pdf/ y tex/) y el PDF con todas
      guiones-audiolibro/    Guiones de audiolibro (Word)
      resumenes-word/        Resúmenes por tema, consolidados y síntesis para el examen (Word)
      boveda-obsidian/       Bóveda de Obsidian del curso (temas, artículos, cuadros, trampas, Canvas)
    recursos.js            Índice de recursos por tema (generado por tools/recursos.js)
obsidian/Aula de Derecho/  Bóveda de Obsidian de toda la plataforma, generada desde los curso.js
tools/                     Generadores (ver abajo)
manifest.webmanifest, sw.js, icon.*   App instalable y uso sin conexión
```

## Agregar un curso nuevo

1. Copia `cursos/_plantilla/` como `cursos/<slug>/` (por ejemplo `cursos/penal-general/`).
2. Edita `cursos/<slug>/curso.js`: `META` (título, nivel, área, sigla del código, fecha de examen), `B` (bloques), `M` (temas), `PLAN` y `REGLAS`. La plantilla explica cada campo de un tema.
3. Agrega el curso en `catalogo.js`, en la lista `cursos`, con su `nivel` y su `area`. Si el área no existe, súmala a `areas`.
4. En `sw.js`, agrega `cursos/<slug>/` y `cursos/<slug>/curso.js` a `CORE` y sube la versión `V`.
5. Opcional: pon material extra en `cursos/<slug>/recursos/` y corre `node tools/recursos.js <slug>`. Genera los PDFs con `tools/diagramas.js` y `tools/latex.js`, y la bóveda con `node tools/obsidian.js <slug>`.

## Publicar con GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
La web queda en `https://<usuario>.github.io/<repositorio>/`. En el celular, ábrela y usa «Agregar a la pantalla de inicio» para tenerla como app.

GitHub Pages es gratis en repositorios públicos; en uno privado requiere un plan de pago.

## Generadores (`tools/`)

- `diagramas.js`: dibuja los mapas mentales y flujos en PNG (Mermaid + Playwright).
- `latex.js`: genera las diapositivas Beamer y los resúmenes PDF (pdflatex).
- `obsidian.js`: genera la bóveda de Obsidian desde `curso.js`.
- `recursos.js`: indexa la carpeta `recursos/` de un curso.
- `build-artifact.js`: genera una sola página HTML del curso (`dist/`).

### Regenerar PDFs y diapositivas

Requisitos: Node, `npm i mermaid playwright` y TeX Live con `beamer`, `tcolorbox`, `babel-spanish` y `poppler-utils`.

```
node tools/diagramas.js obligaciones     # build/obligaciones/img/*.png
node tools/latex.js obligaciones         # cursos/obligaciones/materiales/*.pdf
node tools/latex.js obligaciones mora    # solo un tema
```

## Obsidian y Notion

- **Obsidian:** abre `obsidian/Aula de Derecho` (toda la plataforma) o `cursos/obligaciones/recursos/boveda-obsidian` (bóveda revisada del curso) como bóveda. Los mapas mentales y diagramas de flujo están en Mermaid y Obsidian los dibuja solo. Para las fichas instala el plugin comunitario *Spaced Repetition* (formato `pregunta::respuesta`).
- **Notion:** comprime la carpeta del curso e impórtala en *Settings → Import → Text & Markdown*. Los bloques Mermaid se ven como diagramas de código; el esquema en lista acompaña a cada mapa.

## Aviso

Material de estudio basado en los resúmenes del curso (Osterling Parodi y Castillo Freyre) y en el texto vigente del Código Civil. Verifica siempre con la norma.
