# Aula de Derecho

Plataforma de estudio visual de Derecho: cada curso trae mapas mentales, diagramas de flujo de decisión, cuadros comparativos, ejemplos, fichas de recuerdo activo, test y casos con corrección inmediata. Funciona en el celular y se puede instalar como app (PWA) desde el navegador.

Primer curso: **Derecho Civil VI: Obligaciones** (Código Civil peruano, arts. 1148-1350).

## Estructura

```
index.html                 Catálogo de la plataforma (lee catalogo.js)
catalogo.js                Lista de cursos por nivel: Pregrado, Diplomados, Maestrías
app/
  estilos.css              Diseño común a todos los cursos
  motor.js                 Motor de la app: mapas, flujos, fichas, test, casos, fallos, simulacro
cursos/
  obligaciones/
    index.html             Página del curso
    curso.js               Contenido del curso (fuente de verdad): 17 temas, 350 preguntas de 5 alternativas
    materiales/            PDFs por tema: diapositivas Beamer, resumen imprimible y su código .tex
obsidian/Aula de Derecho/  Bóveda de Obsidian generada (también se importa en Notion)
tools/
  obsidian.js              Genera la bóveda desde curso.js
  build-artifact.js        Genera una sola página HTML del curso (dist/)
  diagramas.js             Dibuja los mapas mentales y flujos en PNG (Mermaid + Playwright)
  latex.js                 Genera las diapositivas Beamer y los resúmenes PDF (pdflatex)
manifest.webmanifest, sw.js, icon.*   App instalable y uso sin conexión
```

## Agregar un curso nuevo

1. Copia `cursos/obligaciones/` como `cursos/<slug>/`.
2. Edita `curso.js`: `META` (título, nivel, área, fecha de examen), `B` (bloques), `M` (temas), `PLAN` y `REGLAS`.
   Cada tema tiene `c` (concepto), `map` (ramas del mapa mental), `tb` (cuadro), `fl` (diagrama de flujo), `ej` (ejemplo), `fc` (fichas), `qz` (test) y `cs` (casos).
3. Agrega la entrada en `catalogo.js` y la ruta en la lista `CORE` de `sw.js` (sube la versión `V`).
4. Genera su bóveda: `node tools/obsidian.js <slug>`.

## Publicar con GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
La web queda en `https://<usuario>.github.io/<repositorio>/`. En el celular, ábrela y usa «Agregar a la pantalla de inicio» para tenerla como app.

GitHub Pages es gratis en repositorios públicos; en uno privado requiere un plan de pago.

## Regenerar PDFs y diapositivas

Requisitos: Node, `npm i mermaid playwright` y TeX Live con `beamer`, `tcolorbox`, `babel-spanish` y `poppler-utils`.

```
node tools/diagramas.js obligaciones     # build/obligaciones/img/*.png
node tools/latex.js obligaciones         # cursos/obligaciones/materiales/*.pdf
node tools/latex.js obligaciones mora    # solo un tema
```

## Obsidian y Notion

- **Obsidian:** abre la carpeta `obsidian/Aula de Derecho` como bóveda. Los mapas mentales y diagramas de flujo están en Mermaid y Obsidian los dibuja solo. Para las fichas instala el plugin comunitario *Spaced Repetition* (formato `pregunta::respuesta`).
- **Notion:** comprime la carpeta del curso e impórtala en *Settings → Import → Text & Markdown*. Los bloques Mermaid se ven como diagramas de código; el esquema en lista acompaña a cada mapa.

## Aviso

Material de estudio basado en los resúmenes del curso (Osterling Parodi y Castillo Freyre) y en el texto vigente del Código Civil. Verifica siempre con la norma.
