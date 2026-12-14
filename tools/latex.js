// Genera, por tema, diapositivas Beamer y un resumen en PDF a partir de cursos/<slug>/curso.js.
// Antes: node tools/diagramas.js <slug>  (dibuja los mapas y flujos en build/<slug>/img)
// Uso: node tools/latex.js obligaciones   → cursos/<slug>/materiales/*.pdf y *.tex
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const slug = process.argv[2] || 'obligaciones';
const root = path.join(__dirname, '..');
global.window = {}; eval(fs.readFileSync(path.join(root, 'cursos', slug, 'curso.js'), 'utf8'));
const { META, M, B } = window.CURSO;
const build = path.join(root, 'build', slug, 'tex'); fs.mkdirSync(build, { recursive: true });
const img = path.join(root, 'build', slug, 'img');
const outDir = path.join(root, 'cursos', slug, 'materiales'); fs.mkdirSync(outDir, { recursive: true });

const tex = s => String(s ?? '')
  .replace(/\\/g, '\\textbackslash{}').replace(/([&%$#_{}])/g, '\\$1')
  .replace(/~/g, '\\textasciitilde{}').replace(/\^/g, '\\textasciicircum{}')
  .replace(/→/g, '$\\rightarrow$').replace(/≥/g, '$\\geq$').replace(/≤/g, '$\\leq$')
  .replace(/"/g, "''");
const L = i => String.fromCharCode(97 + i);
// Barajado determinista para el orden de alternativas en el PDF
function perm(n, seed) { const a = [...Array(n).keys()]; let x = seed * 9301 + 49297; for (let i = n - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor(x / 233280 * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

const colors = `\\definecolor{sky}{HTML}{8CC8EE}\\definecolor{skyd}{HTML}{2B7FB8}\\definecolor{mint}{HTML}{B5DFD2}\\definecolor{mintd}{HTML}{22856D}\\definecolor{peach}{HTML}{F4C7BD}\\definecolor{ink}{HTML}{17324D}\\definecolor{bgc}{HTML}{EEF6FA}`;

function beamer(m, i) {
  const n = String(i + 1).padStart(2, '0') + '-' + m.id;
  const imgp = k => path.join(img, `${n}-${k}.png`).replace(/\\/g, '/');
  const fr = (title, body, opt = '') => `\\begin{frame}${opt}{${tex(title)}}\n${body}\n\\end{frame}\n`;
  let s = `\\documentclass[aspectratio=169,11pt]{beamer}
\\usepackage[utf8]{inputenc}\\usepackage[T1]{fontenc}\\usepackage[spanish,es-noshorthands]{babel}\\usepackage{lmodern}
\\usepackage{graphicx,tabularx,booktabs,array}
${colors}
\\usefonttheme{professionalfonts}\\renewcommand{\\familydefault}{\\sfdefault}
\\setbeamertemplate{navigation symbols}{}
\\setbeamercolor{background canvas}{bg=bgc}\\setbeamercolor{normal text}{fg=ink}
\\setbeamercolor{frametitle}{bg=sky,fg=ink}\\setbeamercolor{title}{fg=ink}\\setbeamercolor{subtitle}{fg=skyd}
\\setbeamercolor{block title}{bg=sky,fg=ink}\\setbeamercolor{block body}{bg=white,fg=ink}
\\setbeamercolor{block title example}{bg=mint,fg=ink}\\setbeamercolor{block body example}{bg=white,fg=ink}
\\setbeamercolor{block title alerted}{bg=peach,fg=ink}\\setbeamercolor{block body alerted}{bg=white,fg=ink}
\\setbeamercolor{itemize item}{fg=skyd}\\setbeamercolor{itemize subitem}{fg=mintd}\\setbeamercolor{enumerate item}{fg=skyd}
\\setbeamertemplate{blocks}[rounded][shadow=false]
\\setbeamertemplate{itemize item}{\\raisebox{.15ex}{\\small$\\blacktriangleright$}}
\\setbeamertemplate{frametitle}{\\nointerlineskip\\begin{beamercolorbox}[wd=\\paperwidth,ht=3ex,dp=1.4ex,leftskip=1.2em]{frametitle}\\usebeamerfont{frametitle}\\bfseries\\insertframetitle\\end{beamercolorbox}}
\\setbeamertemplate{footline}{\\hfill{\\color{ink!60}\\scriptsize ${tex(META.curso)} · ${tex(m.t)}\\quad\\insertframenumber/\\inserttotalframenumber}\\hspace*{1.2em}\\vspace*{.7em}}
\\title{${tex(m.t)}}\\subtitle{Arts. ${tex(m.a)} del Código Civil peruano}\\author{${tex(META.curso)}}\\date{${tex(B[m.b].t)} · Tema ${i + 1} de ${M.length}}
\\begin{document}
{\\setbeamercolor{background canvas}{bg=sky}\\begin{frame}[plain]\\titlepage\\end{frame}}
`;
  s += fr('Concepto', `\\begin{block}{${tex(m.t)} (arts. ${tex(m.a)})}\n${tex(m.c)}\n\\end{block}\n\\vspace{1em}\n\\textbf{Contenido del tema}\n\\begin{itemize}\n${m.map.map(b => `\\item ${tex(b[0])}`).join('\n')}\n\\item Diagrama de flujo: ${tex(m.fl.t)}\n\\item Ejemplo práctico y caso\n\\end{itemize}`);
  s += fr('Mapa mental', `\\centering\\includegraphics[width=\\linewidth,height=.82\\textheight,keepaspectratio]{${imgp('mapa')}}`);
  m.map.forEach(([br, items]) => {
    const size = items.length > 4 || items.join(' ').length > 420 ? '\\small' : '';
    s += fr('Esquema: ' + br, `${size}\\begin{block}{${tex(br)}}\n\\begin{itemize}\\setlength{\\itemsep}{.35em}\n${items.map(x => `\\item ${tex(x)}`).join('\n')}\n\\end{itemize}\n\\end{block}`);
  });
  if (m.tb) {
    const cols = m.tb.h.length;
    s += fr('Cuadro comparativo', `\\footnotesize\\renewcommand{\\arraystretch}{1.25}\n\\begin{tabularx}{\\linewidth}{>{\\bfseries}p{.18\\linewidth}*{${cols - 1}}{X}}\n\\toprule\n${m.tb.h.map(tex).join(' & ')} \\\\\n\\midrule\n${m.tb.r.map(r => r.map(tex).join(' & ') + ' \\\\').join('\n')}\n\\bottomrule\n\\end{tabularx}`);
  }
  s += fr('Diagrama de flujo: ' + m.fl.t, `\\centering\\includegraphics[width=\\linewidth,height=.84\\textheight,keepaspectratio]{${imgp('flujo')}}`);
  s += fr('Ejemplo práctico', `\\begin{exampleblock}{Ejemplo}\n${tex(m.ej)}\n\\end{exampleblock}`);
  for (let k = 0; k < m.fc.length; k += 4) {
    s += fr('Preguntas clave' + (m.fc.length > 4 ? ` (${k / 4 + 1})` : ''), `\\small\\begin{itemize}\\setlength{\\itemsep}{.5em}\n${m.fc.slice(k, k + 4).map(f => `\\item \\textbf{${tex(f[0])}}\\\\ ${tex(f[1])}`).join('\n')}\n\\end{itemize}`);
  }
  (m.cs || []).forEach((c, k) => {
    s += fr('Caso práctico' + ((m.cs.length > 1) ? ' ' + (k + 1) : ''), `\\begin{block}{Hechos}\n${tex(c[0])}\n\\end{block}\n\\textbf{${tex(c[1])}}\n\\begin{enumerate}[a)]\n${c[2].map(o => `\\item ${tex(o)}`).join('\n')}\n\\end{enumerate}`);
    s += fr('Solución del caso' + ((m.cs.length > 1) ? ' ' + (k + 1) : ''), `\\begin{alertblock}{Respuesta: ${L(c[3])})}\n${tex(c[2][c[3]])}\n\\end{alertblock}\n\\vspace{.6em}\n${tex(c[4])}`);
  });
  const q3 = m.qz.slice(0, 3);
  s += fr('Autoevaluación', `\\footnotesize\n\\begin{enumerate}\\setlength{\\itemsep}{.4em}\n${q3.map((q, k) => { const pm = perm(5, i * 100 + k); return `\\item ${tex(q[0])}\\\\ ${pm.map((j, d) => `${L(d)}) ${tex(q[1][j])}`).join('\\quad ')}`; }).join('\n')}\n\\end{enumerate}`);
  s += fr('Respuestas de la autoevaluación', `\\small\n\\begin{enumerate}\\setlength{\\itemsep}{.5em}\n${q3.map((q, k) => { const pm = perm(5, i * 100 + k); return `\\item \\textbf{${L(pm.indexOf(0))})} ${tex(q[1][0])}. ${tex(q[3])}`; }).join('\n')}\n\\end{enumerate}\n\\vfill El cuestionario completo de ${m.qz.length} preguntas está en el resumen PDF y en la app.`);
  s += '\\end{document}\n';
  return s.replace('\\begin{enumerate}[a)]', '\\begin{enumerate}[a)]');
}

function resumen(m, i) {
  const n = String(i + 1).padStart(2, '0') + '-' + m.id;
  const imgp = k => path.join(img, `${n}-${k}.png`).replace(/\\/g, '/');
  return `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}\\usepackage[T1]{fontenc}\\usepackage[spanish,es-noshorthands]{babel}\\usepackage{lmodern}
\\usepackage[margin=2cm]{geometry}\\usepackage{graphicx,tabularx,booktabs,array,enumitem,xcolor}\\usepackage[most]{tcolorbox}
\\renewcommand{\\familydefault}{\\sfdefault}
${colors}
\\usepackage{titlesec}\\titleformat{\\section}{\\Large\\bfseries\\color{skyd}}{}{0pt}{}\\titleformat{\\subsection}{\\large\\bfseries\\color{ink}}{}{0pt}{}
\\setlength{\\parindent}{0pt}\\setlength{\\parskip}{.5em}
\\newtcolorbox{caja}[2][]{colback=white,colframe=#2,coltitle=ink,fonttitle=\\bfseries,arc=3mm,#1}
\\begin{document}
\\color{ink}
\\begin{tcolorbox}[colback=sky,colframe=sky,arc=4mm]
{\\small ${tex(META.curso)} · ${tex(B[m.b].t)} · Tema ${i + 1} de ${M.length}}\\\\[.3em]
{\\huge\\bfseries ${tex(m.t)}}\\\\[.3em]
Arts. ${tex(m.a)} del Código Civil peruano
\\end{tcolorbox}

\\begin{caja}[title=Concepto]{skyd}
${tex(m.c)}
\\end{caja}

\\section*{Mapa mental}
\\begin{center}\\includegraphics[width=\\textwidth,height=.42\\textheight,keepaspectratio]{${imgp('mapa')}}\\end{center}

\\section*{Esquema}
${m.map.map(([br, items]) => `\\subsection*{${tex(br)}}\n\\begin{itemize}[leftmargin=1.2em,itemsep=.15em]\n${items.map(x => `\\item ${tex(x)}`).join('\n')}\n\\end{itemize}`).join('\n')}
${m.tb ? `\\section*{Cuadro comparativo}\n{\\small\\renewcommand{\\arraystretch}{1.3}\n\\begin{tabularx}{\\textwidth}{>{\\bfseries}p{.2\\textwidth}*{${m.tb.h.length - 1}}{X}}\n\\toprule\n${m.tb.h.map(tex).join(' & ')} \\\\\n\\midrule\n${m.tb.r.map(r => r.map(tex).join(' & ') + ' \\\\').join('\n')}\n\\bottomrule\n\\end{tabularx}}` : ''}

\\section*{Diagrama de flujo: ${tex(m.fl.t)}}
\\begin{center}\\includegraphics[width=\\textwidth,height=.5\\textheight,keepaspectratio]{${imgp('flujo')}}\\end{center}

\\begin{caja}[title=Ejemplo práctico]{mintd}
${tex(m.ej)}
\\end{caja}

\\section*{Fichas de recuerdo activo}
\\begin{description}[style=nextline,itemsep=.3em]
${m.fc.map(f => `\\item[${tex(f[0])}] ${tex(f[1])}`).join('\n')}
\\end{description}

\\section*{Cuestionario (${m.qz.length} preguntas)}
\\begin{enumerate}[itemsep=.6em]
${m.qz.map((q, k) => { const pm = perm(5, i * 100 + k); return `\\item ${tex(q[0])}\n\\begin{enumerate}[label=\\alph*),itemsep=0pt,topsep=2pt]\n${pm.map(j => `\\item ${tex(q[1][j])}`).join('\n')}\n\\end{enumerate}`; }).join('\n')}
\\end{enumerate}
${(m.cs || []).length ? `\\section*{Casos prácticos}\n\\begin{enumerate}[itemsep=.8em]\n${m.cs.map(c => `\\item ${tex(c[0])}\\\\\\textbf{${tex(c[1])}}\n\\begin{enumerate}[label=\\alph*),itemsep=0pt,topsep=2pt]\n${c[2].map(o => `\\item ${tex(o)}`).join('\n')}\n\\end{enumerate}`).join('\n')}\n\\end{enumerate}` : ''}

\\newpage
\\section*{Solucionario}
\\subsection*{Cuestionario}
\\begin{enumerate}[itemsep=.25em]
${m.qz.map((q, k) => { const pm = perm(5, i * 100 + k); return `\\item \\textbf{${L(pm.indexOf(0))})} ${tex(q[3])}`; }).join('\n')}
\\end{enumerate}
${(m.cs || []).length ? `\\subsection*{Casos}\n\\begin{enumerate}\n${m.cs.map(c => `\\item \\textbf{${L(c[3])})} ${tex(c[4])}`).join('\n')}\n\\end{enumerate}` : ''}

\\vfill{\\footnotesize ${tex(META.fuentes)} Verifica siempre con el texto vigente del Código.}
\\end{document}
`;
}

function compile(file) {
  for (let r = 0; r < 2; r++) execFileSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', path.basename(file)], { cwd: path.dirname(file), stdio: 'pipe' });
}
const only = process.argv[3];
const slides = [], res = [];
M.forEach((m, i) => {
  const n = String(i + 1).padStart(2, '0') + '-' + m.id;
  if (only && only !== m.id) return;
  for (const [kind, fn, arr] of [['diapositivas', beamer, slides], ['resumen', resumen, res]]) {
    const f = path.join(build, `${n}-${kind}.tex`);
    fs.writeFileSync(f, fn(m, i));
    try { compile(f); } catch (e) { const log = fs.readFileSync(f.replace(/\.tex$/, '.log'), 'utf8'); console.error('ERROR', n, kind, log.split('\n').filter(l => l.startsWith('!')).slice(0, 3).join(' | ')); process.exitCode = 1; continue; }
    fs.copyFileSync(f.replace(/\.tex$/, '.pdf'), path.join(outDir, `${n}-${kind}.pdf`));
    if (kind === 'diapositivas') fs.writeFileSync(path.join(outDir, `${n}-${kind}.tex`), fs.readFileSync(f, 'utf8').replace(new RegExp(img.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/', 'g'), 'img/'));
    arr.push(path.join(outDir, `${n}-${kind}.pdf`));
  }
  console.log('OK', n);
});
if (!only) {
  execFileSync('pdfunite', [...slides, path.join(outDir, 'curso-completo-diapositivas.pdf')]);
  execFileSync('pdfunite', [...res, path.join(outDir, 'curso-completo-resumen.pdf')]);
  fs.mkdirSync(path.join(outDir, 'img'), { recursive: true });
  for (const f of fs.readdirSync(img)) fs.copyFileSync(path.join(img, f), path.join(outDir, 'img', f));
}
