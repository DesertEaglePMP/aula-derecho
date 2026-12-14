// Genera una bóveda de Obsidian (también importable en Notion) a partir de cursos/<slug>/curso.js
// Uso: node tools/obsidian.js obligaciones
const fs = require('fs'), path = require('path');
const slug = process.argv[2] || 'obligaciones';
const root = path.join(__dirname, '..');
global.window = {}; eval(fs.readFileSync(path.join(root, 'cursos', slug, 'curso.js'), 'utf8'));
const { META, M, B, PLAN, REGLAS } = window.CURSO;

const vault = path.join(root, 'obsidian', 'Aula de Derecho');
const courseDir = path.join(vault, META.nivel, META.curso.replace(/:/g, ' -'));
const temasDir = path.join(courseDir, 'Temas');
fs.rmSync(courseDir, { recursive: true, force: true });
fs.mkdirSync(temasDir, { recursive: true });

const pad = n => String(n).padStart(2, '0');
const noteName = (m, i) => `${pad(i + 1)} ${m.t.replace(/:/g, ' -')}`;
const names = Object.fromEntries(M.map((m, i) => [m.id, noteName(m, i)]));
const L = s => `[[${s}]]`;
// Mermaid: textos seguros
const mmText = s => s.replace(/^(\d+)\.\s/, '$1 - ').replace(/\s*\(([^)]*)\)/g, ' · $1').replace(/[()\[\]{}"]/g, '').replace(/\s+/g, ' ').trim();
const fq = s => s.replace(/"/g, '#quot;');
const wrap = (s, n = 38) => { const w = s.split(' '); const out = []; let line = ''; for (const x of w) { if ((line + ' ' + x).trim().length > n) { out.push(line.trim()); line = x; } else line += ' ' + x; } if (line.trim()) out.push(line.trim()); return out.join('<br>'); };

function mindmap(m) {
  let s = '```mermaid\nmindmap\n  root((' + mmText(m.t) + '))\n';
  m.map.forEach(([br, items]) => {
    s += '    ' + mmText(br) + '\n';
    items.forEach(it => { s += '      ' + mmText(it) + '\n'; });
  });
  return s + '```';
}
function flowchart(m) {
  const f = m.fl; let s = '```mermaid\nflowchart TD\n';
  for (const [id, n] of Object.entries(f.n)) {
    if (n.r) s += `  ${id}(["${fq(wrap(n.r))}<br><b>Art. ${fq(n.a)}</b>"])\n`;
    else s += `  ${id}{"${fq(wrap(n.q, 30))}"}\n`;
  }
  for (const [id, n] of Object.entries(f.n)) if (n.o) n.o.forEach(o => { s += `  ${id} -->|"${fq(wrap(o[0], 26))}"| ${o[1]}\n`; });
  const res = Object.keys(f.n).filter(k => f.n[k].r);
  s += `  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f\n  class ${res.join(',')} res\n`;
  return s + '```';
}
function outline(m) { return m.map.map(([br, items]) => `- **${br}**\n` + items.map(i => `  - ${i}`).join('\n')).join('\n'); }
function mdTable(tb) { if (!tb) return ''; const r = a => '| ' + a.map(c => String(c).replace(/\|/g, '/')).join(' | ') + ' |'; return [r(tb.h), r(tb.h.map(() => '---')), ...tb.r.map(r)].join('\n'); }
const letter = i => String.fromCharCode(97 + i);
function quiz(items, isCase) {
  return items.map((q, k) => {
    const [st, qq, o, a, e] = isCase ? q : [null, q[0], q[1], q[2], q[3]];
    let s = `> [!question] ${isCase ? 'Caso' : 'Pregunta'} ${k + 1}\n`;
    if (st) s += `> ${st}\n>\n`;
    s += `> **${qq}**\n` + o.map((x, j) => `> ${letter(j)}) ${x}`).join('\n') + '\n>\n';
    s += `> > [!success]- Ver respuesta\n> > **${letter(a)})** ${o[a]}. ${e}\n`;
    return s;
  }).join('\n');
}

M.forEach((m, i) => {
  const blk = B[m.b];
  const prev = M[i - 1], next = M[i + 1];
  const md = `---
curso: "${META.curso}"
bloque: "${blk.t}"
articulos: "${m.a}"
tags: [derecho/civil, obligaciones, ${m.id}]
estado: por-estudiar
---
# ${m.t}

**Arts. ${m.a} CC** · Bloque: ${blk.t} · ${L('00 Mapa del curso')}${prev ? ' · ← ' + L(names[prev.id]) : ''}${next ? ' · ' + L(names[next.id]) + ' →' : ''}

> [!abstract] Concepto
> ${m.c}

## Mapa mental
${mindmap(m)}

## Esquema
${outline(m)}
${m.tb ? '\n## Cuadro comparativo\n' + mdTable(m.tb) + '\n' : ''}
## Diagrama de flujo: ${m.fl.t}
${flowchart(m)}

## Ejemplo práctico
> [!example]
> ${m.ej}

## Fichas de recuerdo activo
#flashcards/obligaciones/${m.id}

${m.fc.map(c => `${c[0]}::${c[1]}`).join('\n\n')}

## Test
${quiz(m.qz, false)}
${m.cs && m.cs.length ? '\n## Casos prácticos\n' + quiz(m.cs, true) : ''}
`;
  fs.writeFileSync(path.join(temasDir, names[m.id] + '.md'), md);
});

// Mapa del curso (MOC)
const courseMap = '```mermaid\nmindmap\n  root((' + mmText(META.titulo) + '))\n' + B.map((b, bi) => '    ' + mmText(b.t) + '\n' + M.filter(m => m.b === bi).map(m => '      ' + mmText(m.t) + '\n').join('')).join('') + '```';
const moc = `---
curso: "${META.curso}"
tags: [derecho/civil, obligaciones, moc]
---
# ${META.curso}

${META.examenTxt ? '**' + META.examenTxt + '.** ' : ''}${META.norma}.

${courseMap}

## Temas
${B.map((b, bi) => `### ${b.t} (${b.s})\n` + M.map((m, i) => m.b === bi ? `- [ ] ${L(names[m.id])} · arts. ${m.a}` : '').filter(Boolean).join('\n')).join('\n\n')}

## Plan de estudio
${PLAN.map(d => `- **${d.d}:** ${d.m.map(id => L(names[id])).join(', ')}${d.x ? (d.m.length ? '. ' : '') + d.x : ''}`).join('\n')}

## Reglas de oro
${REGLAS.map(r => `- ${r[0]} *(${r[1]})*`).join('\n')}

## Cómo usar esta bóveda
- Cada tema trae mapa mental y diagrama de flujo (Mermaid: Obsidian los dibuja solo), esquema, cuadro, ejemplo, fichas, test y casos.
- Las respuestas del test están plegadas: toca «Ver respuesta» después de contestar.
- Fichas: instala el plugin comunitario **Spaced Repetition** y repasa el mazo \`#flashcards/obligaciones\`. Formato: \`pregunta::respuesta\`.
- Marca cada tema en la lista de arriba cuando lo domines.

Fuentes: ${META.fuentes}
`;
fs.writeFileSync(path.join(courseDir, '00 Mapa del curso.md'), moc);

// Inicio de la bóveda y plantilla para futuros cursos
fs.writeFileSync(path.join(vault, '00 Inicio.md'), `# Aula de Derecho

Bóveda de estudio de Derecho, organizada por nivel y curso.

## Pregrado
- ${L(path.join(META.nivel, META.curso.replace(/:/g, ' -'), '00 Mapa del curso').replace(/\\/g, '/') + '|' + META.curso)}

## Diplomados
- (vacío)

## Maestrías
- (vacío)

Para un curso nuevo, duplica ${L('Plantillas/Plantilla de tema')} dentro de \`<Nivel>/<Curso>/Temas/\`.
`);
fs.mkdirSync(path.join(vault, 'Plantillas'), { recursive: true });
fs.writeFileSync(path.join(vault, 'Plantillas', 'Plantilla de tema.md'), `---
curso: ""
bloque: ""
articulos: ""
tags: []
estado: por-estudiar
---
# Título del tema

**Arts. …** · [[00 Mapa del curso]]

> [!abstract] Concepto
> …

## Mapa mental
\`\`\`mermaid
mindmap
  root((Tema))
    Rama 1
      Idea con artículo
    Rama 2
      Idea con artículo
\`\`\`

## Esquema
- **Rama 1**
  - …

## Diagrama de flujo
\`\`\`mermaid
flowchart TD
  a{"¿Pregunta?"} -->|"Sí"| r1(["Conclusión<br><b>Art. …</b>"])
  a -->|"No"| r2(["Conclusión<br><b>Art. …</b>"])
\`\`\`

## Ejemplo práctico
> [!example]
> …

## Fichas de recuerdo activo
#flashcards/curso/tema

Pregunta::Respuesta

## Test
> [!question] Pregunta 1
> **…**
> a) …
> b) …
>
> > [!success]- Ver respuesta
> > **b)** …
`);
console.log('OK', courseDir, fs.readdirSync(temasDir).length, 'temas');
