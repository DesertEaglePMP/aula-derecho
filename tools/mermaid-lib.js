// Funciones compartidas para generar diagramas Mermaid desde curso.js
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
function flowchart(m, dir = 'TD') {
  const f = m.fl; let s = '```mermaid\nflowchart ' + dir + '\n';
  for (const [id, n] of Object.entries(f.n)) {
    if (n.r) s += `  ${id}(["${fq(wrap(n.r))}<br><b>Art. ${fq(n.a)}</b>"])\n`;
    else s += `  ${id}{"${fq(wrap(n.q, 30))}"}\n`;
  }
  for (const [id, n] of Object.entries(f.n)) if (n.o) n.o.forEach(o => { s += `  ${id} -->|"${fq(wrap(o[0], 26))}"| ${o[1]}\n`; });
  const res = Object.keys(f.n).filter(k => f.n[k].r);
  s += `  classDef res fill:#e3f3f4,stroke:#0d7680,color:#14110f\n  class ${res.join(',')} res\n`;
  return s + '```';
}
module.exports={mmText,fq,wrap,mindmap,flowchart};
