// Genera una sola página HTML autocontenida de un curso (para publicarla como artifact de Claude).
// Uso: node tools/build-artifact.js obligaciones
const fs = require('fs'), path = require('path');
const slug = process.argv[2] || 'obligaciones';
const root = path.join(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'app/estilos.css'), 'utf8');
const curso = fs.readFileSync(path.join(root, 'cursos', slug, 'curso.js'), 'utf8');
const matFile = path.join(__dirname, 'artifact-mat.json');
const mat = fs.existsSync(matFile) ? Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(matFile, 'utf8'))).map(([k, v]) => [k, '/_blob/' + v])) : {};
const matJs = `window.CURSO.META.matBase=null;window.CURSO.META.mat=${JSON.stringify(mat).replace(/</g, '\\u003c')};`;
const motor = fs.readFileSync(path.join(root, 'app/motor.js'), 'utf8');
global.window = {}; eval(curso); const META = window.CURSO.META;
const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Obligaciones: estudio visual</title>
<meta name="claude:search" content="App de estudio de Derecho de Obligaciones del Código Civil peruano, pensada para el celular. Por cada tema muestra un mapa mental, un cuadro comparativo, un ejemplo práctico y un diagrama de flujo interactivo que lleva al artículo aplicable, además de fichas de recuerdo activo, test y casos con corrección inmediata. Guarda el progreso, junta los fallos, ofrece un simulacro mixto, una galería de todos los esquemas y un plan por días. Parecido a una app de flashcards o a un curso MOOC.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Raleway:wght@500;600;700&display=swap" rel="stylesheet">
<style>${css}</style>
</head>
<body>
<div id="app"><div class="wrap" style="padding:30px 16px"><h1>${META.titulo}</h1><p>Cargando temas…</p></div></div>
<script>${curso}</script>
<script>${matJs}</script>
<script>${motor}</script>
</body>
</html>
`;
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const out = path.join(root, 'dist', slug + '-artifact.html');
fs.writeFileSync(out, html);
console.log('OK', out, html.length);
