// Indexa cursos/<slug>/recursos/ y genera recursos.js (lo lee la pestaña "PDF y diapositivas") y recursos/README.md.
// Uso: node tools/recursos.js obligaciones
const fs = require('fs'), path = require('path');
const slug = process.argv[2] || 'obligaciones';
const dir = path.join(__dirname, '..', 'cursos', slug), rdir = path.join(dir, 'recursos');
// Código de sesión/tema del archivo → id del tema en curso.js
const MAPA = { 'S01-T02': 'hacer', 'S01-T03': 'nohacer', 'S01-T04': 'altern', 'S01-T05': 'divis', 'S01-T06': 'solid', 'S01-T07': 'cesion', 'S01-T08': 'cesion',
  'C01': 'pago', 'C02': 'interes', 'C03': 'consig', 'C04': 'imput', 'C05': 'subrog', 'C06': 'dacion', 'C07': 'indebido',
  'S03-E01': 'extin', 'S03-E02': 'inejec', 'S03-E03': 'mora', 'S03-E04': 'penal' };
const TIPOS = [
  ['diapositivas-beamer/pdf', 'Diapositivas Beamer del proyecto (PDF)', 'Versión revisada'],
  ['diapositivas-beamer/tex', 'Código LaTeX (Beamer)', 'Para Overleaf'],
  ['guiones-audiolibro', 'Guion de audiolibro (Word)', 'Para escuchar o convertir en audio'],
  ['resumenes-word', 'Resumen (Word)', 'Resumen del tema'],
];
function tema(f) {
  if (/Consolidado|Sintesis|todas/i.test(f)) return '_curso';
  const m = f.match(/S0\d-T0\d(?:-C0\d)?|S0\d-C0\d|S03-E0\d/); if (!m) return '_curso';
  const c = m[0].match(/C0\d$/); if (c) return MAPA[c[0]];
  return MAPA[m[0]] || '_curso';
}
const out = {}; const md = [`# Recursos del curso\n\nMaterial complementario. Los PDF y diapositivas generados desde la app están en \`../materiales/\`.\n`];
const add = (k, r) => (out[k] = out[k] || []).push(r);
for (const [sub, titulo, desc] of TIPOS) {
  const d = path.join(rdir, sub); if (!fs.existsSync(d)) continue;
  const fsx = fs.readdirSync(d).filter(f => !f.startsWith('.')).sort();
  md.push(`\n## ${titulo}\n`);
  for (const f of fsx) { const ruta = `recursos/${sub}/${f}`; const k = tema(f);
    add(k, [ruta, k === '_curso' ? f.replace(/_/g, ' ').replace(/\.\w+$/, '') : titulo, k === '_curso' ? titulo : f.replace(/^Guion_Audiolibro_/, '').replace(/_/g, ' ').replace(/\.\w+$/, '')]);
    md.push(`- [${f}](${encodeURI(sub + '/' + f)})`); }
}
if (fs.existsSync(path.join(rdir, 'diapositivas-beamer/Obligaciones_2026_todas_las_diapositivas.pdf'))) {
  add('_curso', ['recursos/diapositivas-beamer/Obligaciones_2026_todas_las_diapositivas.pdf', 'Todas las diapositivas del proyecto (PDF)', 'Versión revisada, 18 temas']);
  md.push(`\n- [Todas las diapositivas en un PDF](diapositivas-beamer/Obligaciones_2026_todas_las_diapositivas.pdf)`);
}
md.push(`\n## Bóveda de Obsidian\n\nAbre \`boveda-obsidian/\` como bóveda en Obsidian. Incluye notas por tema y artículo, cuadros comparativos, trampas de examen y un mapa en Canvas.\n`);
fs.writeFileSync(path.join(dir, 'recursos.js'), `/* Generado por tools/recursos.js */\nwindow.CURSO.META.recursos=${JSON.stringify(out)};\n`);
fs.writeFileSync(path.join(rdir, 'README.md'), md.join('\n') + '\n');
console.log('OK', Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.length])));
