// Dibuja el mapa mental y el diagrama de flujo de cada tema como PNG (para Beamer y PDFs).
// Requiere: npm i mermaid playwright (o NODE_PATH con ambos). Uso: node tools/diagramas.js obligaciones
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { mindmap, flowchart } = require('./mermaid-lib');
const slug = process.argv[2] || 'obligaciones';
const root = path.join(__dirname, '..');
global.window = {}; eval(fs.readFileSync(path.join(root, 'cursos', slug, 'curso.js'), 'utf8'));
const { M } = window.CURSO;
const out = path.join(root, 'build', slug, 'img'); fs.mkdirSync(out, { recursive: true });
const mermaidJs = require.resolve('mermaid/dist/mermaid.min.js');
const strip = s => s.replace(/^```mermaid\n/, '').replace(/```$/, '');
const pastel = ['#bfe0f5', '#c8ebdf', '#f8d9d1', '#fbe7b8', '#dcd6f7', '#d4e4ee', '#bfe0f5', '#c8ebdf', '#f8d9d1', '#fbe7b8', '#dcd6f7', '#d4e4ee'];
const tv = { primaryColor: '#d9eefa', primaryBorderColor: '#2b7fb8', primaryTextColor: '#17324d', lineColor: '#4f6b80', fontFamily: 'Arial, sans-serif', fontSize: '15px', edgeLabelBackground: '#ffffff' };
pastel.forEach((c, i) => { tv['cScale' + i] = c; tv['cScaleLabel' + i] = '#17324d'; });
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  await p.setContent('<html><body style="margin:0;background:#fff"><div id="o" style="display:inline-block;padding:16px"></div></body></html>');
  await p.addScriptTag({ path: mermaidJs });
  await p.evaluate(tv => mermaid.initialize({ startOnLoad: false, theme: 'base', themeVariables: tv, flowchart: { htmlLabels: true, curve: 'basis' } }), tv);
  for (const [i, m] of M.entries()) {
    const n = String(i + 1).padStart(2, '0') + '-' + m.id;
    const draw = c => p.evaluate(async c => { const { svg } = await mermaid.render('d' + Math.random().toString(36).slice(2), c); const o = document.getElementById('o'); o.innerHTML = svg; const s = o.querySelector('svg'); s.style.maxWidth = 'none'; const vb = s.viewBox.baseVal; s.setAttribute('width', vb.width); s.setAttribute('height', vb.height); return vb.width / vb.height; }, c);
    for (const [kind, codes] of [['mapa', [strip(mindmap(m))]], ['flujo', [strip(flowchart(m, 'TD')), strip(flowchart(m, 'LR'))]]]) {
      // Elige la orientación más cercana a una diapositiva 16:9
      let best = codes[0], bestD = Infinity;
      for (const c of codes) { const r = await draw(c); const d = Math.abs(Math.log(r / 1.78)); if (d < bestD) { bestD = d; best = c; } }
      await draw(best);
      const el = await p.$('#o');
      await el.screenshot({ path: path.join(out, `${n}-${kind}.png`) });
    }
  }
  await b.close();
  console.log('OK', out);
})();
