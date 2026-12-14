/* Motor de cursos: lee window.CURSO = {META, M, B, PLAN, REGLAS} y dibuja la app. */
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
const {META,M,B,PLAN,REGLAS}=window.CURSO;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BC=['var(--c0)','var(--c1)','var(--c2)'];
const BF=['var(--f0)','var(--f1)','var(--f2)'];
const setC=i=>{const r=document.documentElement.style;if(i==null){r.removeProperty('--bc');r.removeProperty('--bf')}else{r.setProperty('--bc',BC[i%3]);r.setProperty('--bf',BF[i%3])}};
const HUES=['var(--h1)','var(--h2)','var(--h3)','var(--h4)','var(--h5)','var(--h6)'];
const TABS=[['mapa','Mapa y ejemplo'],['flu','Flujo'],['fic','Fichas'],['tes','Cuestionario'],['cas','Casos'],['mat','PDF y diapositivas']];
const byId=Object.fromEntries(M.map(m=>[m.id,m]));
const KEY=META.slug==='obligaciones'?'oblig-v1':'derecho:'+META.slug;
let S={f:{},q:{},fl:{}};
try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);S={f:o.f||{},q:o.q||{},fl:o.fl||{}}}}catch(e){}
let syncMsg='Progreso guardado en este dispositivo.';
let dbRef=null,dbReady=false,saveT=null,writing=false,dirty=false;
const now=()=>Date.now();
function persist(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(dbReady){dirty=true;clearTimeout(saveT);saveT=setTimeout(pushDb,1500)}}
async function pushDb(){if(!dbRef||writing||!dirty)return;writing=true;dirty=false;
  try{await dbRef.set({s:JSON.stringify(S),t:now()})}catch(e){dirty=true}
  writing=false;if(dirty){clearTimeout(saveT);saveT=setTimeout(pushDb,3000)}}
function mergeIn(o){for(const k of ['f','q','fl']){const src=o[k]||{};for(const id in src){const a=S[k][id],b=src[id];
  const ta=typeof a==='object'?a?.t:a, tb=typeof b==='object'?b?.t:b;
  if(a==null||(tb||0)>(ta||0))S[k][id]=b}}}
(async()=>{try{
  if(!window.claude?.use)return;
  const db=await claude.use('db');const user=await claude.use('user');
  if(!db||!user)return;
  const id=await user.id();if(!id)return;
  dbRef=db.doc('data/users/'+id+'/'+(META.slug==='obligaciones'?'progreso':'progreso-'+META.slug));
  const timer=new Promise((_,rej)=>setTimeout(()=>rej(new Error('t')),10000));
  const snap=await Promise.race([dbRef.get(),timer]);
  if(snap.metadata&&snap.metadata.fromCache)return;
  if(snap.exists){try{mergeIn(JSON.parse(snap.data().s||'{}'))}catch(e){}}
  dbReady=true;syncMsg='Progreso guardado en tu cuenta: lo ves en el celular y en la compu.';
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
  if(Object.keys(S.f).length+Object.keys(S.q).length+Object.keys(S.fl).length){dirty=true;pushDb()}
  if(!location.hash.slice(1)||location.hash==='#inicio')route();
}catch(e){}})();

/* Audio: voz de Claude dentro de Claude; voz del navegador en GitHub Pages. */
let tts=null,speaking=false;
const synth=window.speechSynthesis||null;
function setTtsBtn(){const b=$('#ttsb');if(b){b.hidden=!(tts||synth);b.textContent=speaking?'Detener audio':'Escuchar este tema'}}
(async()=>{try{if(window.claude?.use){tts=await claude.use('tts');if(tts){tts.onState(s=>{speaking=s.state==='speaking'||s.state==='paused';setTtsBtn()});setTtsBtn()}}}catch(e){}})();
function speakLines(lines){
  if(tts){tts.speak(lines.map(t=>({text:t,language:'es'}))).catch(()=>{});return}
  if(!synth)return;synth.cancel();
  const v=synth.getVoices().find(v=>/^es/i.test(v.lang));
  lines.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang='es-PE';if(v)u.voice=v;u.rate=1;
    if(i===0)u.onstart=()=>{speaking=true;setTtsBtn()};if(i===lines.length-1)u.onend=u.onerror=()=>{speaking=false;setTtsBtn()};synth.speak(u)});
}
function stopSpeak(){try{if(tts)tts.stop();else if(synth)synth.cancel()}catch(e){}speaking=false;setTtsBtn()}
const sayable=t=>t.replace(/(\d{4})-(\d{4})/g,'$1 a $2').replace(/(\d{4})\.(\d)/g,'$1 inciso $2').replace(/\bincs\./g,'incisos').replace(/\binc\./g,'inciso').replace(/\barts\./g,'artículos').replace(/\bart\./g,'artículo').replace(/\bCC\b/g,'Código Civil').replace(/S\/ /g,'soles ');
function speakMod(m){if(speaking){stopSpeak();return}
  const L=[m.t+'. Artículos '+m.a+' del Código Civil.',m.c];
  m.map.forEach(br=>L.push(br[0]+'. '+br[1].join('. ')+'.'));
  if(m.ej)L.push('Ejemplo. '+m.ej);
  speakLines(L.map(sayable));
}

const fk=(m,i)=>m.id+':'+i, qk=(m,i)=>m.id+':x'+i, ck=(m,i)=>m.id+':c'+i;
function modStats(m){let fk1=0,qk1=0;
  m.fc.forEach((_,i)=>{const r=S.f[fk(m,i)];if(r&&r.k)fk1++});
  m.qz.forEach((_,i)=>{const r=S.q[qk(m,i)];if(r&&r.ok)qk1++});
  (m.cs||[]).forEach((_,i)=>{const r=S.q[ck(m,i)];if(r&&r.ok)qk1++});
  const tot=m.fc.length+m.qz.length+(m.cs||[]).length+1;
  return {p:Math.round((fk1+qk1+(S.fl[m.id]?1:0))/tot*100),fk:fk1,qk:qk1,nq:m.qz.length+(m.cs||[]).length}}
function allItems(){const out=[];M.forEach(m=>{m.qz.forEach((q,i)=>out.push({m,k:qk(m,i),st:null,q:q[0],o:q[1],a:q[2],e:q[3]}));(m.cs||[]).forEach((c,i)=>out.push({m,k:ck(m,i),st:c[0],q:c[1],o:c[2],a:c[3],e:c[4]}))});return out}
const failedQ=()=>allItems().filter(x=>{const r=S.q[x.k];return r&&!r.ok});
function failedF(){const out=[];M.forEach(m=>m.fc.forEach((c,i)=>{const r=S.f[fk(m,i)];if(r&&!r.k)out.push({m,i,k:fk(m,i),c})}));return out}
function daysLeft(){if(!META.examen)return null;const [y,mo,d]=META.examen.split('-').map(Number);const t=new Date(y,mo-1,d);const n=new Date();const a=new Date(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((t-a)/864e5)}
const topBar=(title,sub)=>`<div class="top"><div class="wrap"><button data-go="inicio" aria-label="Volver al inicio">←</button><h1>${esc(title)}<small>${esc(sub)}</small></h1>${themeBtn()}</div></div>`;
function mindmap(m){return `<div class="mm"><div class="mmc">${esc(m.t)}</div><div class="mmg">${m.map.map((br,i)=>`<div class="mmb" style="--h:${HUES[i%HUES.length]}"><h4>${esc(br[0])}</h4><ul>${br[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></div>`}
function table(m){return m.tb?`<table class="stack"><thead><tr>${m.tb.h.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${m.tb.r.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}

function home(){
  setC(null);
  const st=M.map(modStats);const tot=Math.round(st.reduce((a,b)=>a+b.p,0)/M.length);
  const dl=daysLeft();const fq=failedQ().length+failedF().length;
  const next=M.find((m,i)=>st[i].p<80)||M[0];
  const dlTxt=dl==null?'':dl>1?`: faltan ${dl} días`:dl===1?': es mañana':dl===0?': es hoy':'';
  const di=PLAN.findIndex(d=>d.f&&d.f>=new Date().toISOString().slice(0,10));
  $('#app').innerHTML=`
<header class="hero"><div class="wrap">${themeBtn()}
${META.catalogo?`<a class="back" href="${esc(META.catalogo)}">← Todos los cursos</a>`:''}
<h1>${esc(META.titulo)}</h1>
<p>${esc(META.examenTxt||'')}${dlTxt}. ${esc(META.norma)}.</p>
<div class="count"><div><div class="big">${tot}%</div><small>del curso dominado</small></div><div class="bar" aria-label="Progreso total"><i style="width:${tot}%"></i></div></div>
<div class="acts">
<button data-go="m-${next.id}">Seguir<small>${esc(next.t)}</small></button>
<button data-go="mapas">Esquemas<small>todos los mapas y flujos</small></button>
<button data-go="fallos">Mis fallos<small>${fq} por repasar</small></button>
<button data-go="simulacro">Simulacro<small>20 preguntas</small></button>
</div></div></header>
<main class="wrap">
<section><h2>Temas</h2>
${B.map((b,bi)=>`<div class="blk" style="--bc:${BC[bi%3]};--bf:${BF[bi%3]}"><h3>${esc(b.t)}<small>${esc(b.s)}</small></h3>
${M.map((m,i)=>m.b!==bi?'':`<div class="mod"><button class="modb" data-go="m-${m.id}"><span>${esc(m.t)}</span><b class="pc">${st[i].p}%</b><em>Arts. ${esc(m.a)} · ${st[i].fk}/${m.fc.length} fichas · ${st[i].qk}/${st[i].nq} preguntas</em><div class="pb"><i style="width:${st[i].p}%"></i></div></button>
<div class="mt">${TABS.map(t=>`<button data-go="m-${m.id}-${t[0]}">${t[0]==='mapa'?'Mapa mental':t[1]}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}
</section>
${PLAN&&PLAN.length?`<section><h2>Plan de estudio</h2>
${PLAN.map((d,i)=>`<div class="day ${i===di?'now':''}"><b>${esc(d.d)}</b>${d.m.length?`<div class="chips">${d.m.map(id=>{const m=byId[id],p=modStats(m).p;return `<button class="chip ${p>=80?'done':p>0?'half':''}" data-go="m-${id}">${esc(m.t)} · ${p}%</button>`}).join('')}</div>`:''}${d.x?`<div class="tag" style="margin-top:6px;font-size:14px">${esc(d.x)}</div>`:''}</div>`).join('')}
</section>`:''}
<section><h2>Reglas de oro</h2>
<ul class="rules">${REGLAS.map(r=>`<li><span>${esc(r[0])}</span><span class="art">${esc(r[1])}</span></li>`).join('')}</ul>
</section>
<footer>${esc(syncMsg)} ${esc(META.fuentes)} Verifica siempre con tu Código antes del examen.</footer>
</main>`;
}

let tab='mapa',flowPath=[],showTree=false;
function modView(id){
  const m=byId[id];if(!m)return home();
  setC(m.b);
  $('#app').innerHTML=`${topBar(m.t,'Arts. '+m.a+' '+(META.codigo??'CC'))}
<main class="wrap">
<div class="tabs" role="tablist">${TABS.map(t=>`<button role="tab" aria-selected="${tab===t[0]}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div>
<div id="pane"></div></main>`;
  renderPane(m);
}
function renderPane(m){
  const p=$('#pane');
  if(tab==='mapa'){
    p.innerHTML=`<p class="concept">${esc(m.c)}</p>
<div class="tool"><button class="btn fill" id="ttsb" hidden>Escuchar este tema</button></div>
<h2 style="font-size:24px;margin:6px 0 12px">Mapa mental</h2>
${mindmap(m)}${m.tb?'<h2 style="font-size:24px;margin:22px 0 0">Cuadro comparativo</h2>':''}${table(m)}
${m.ej?`<div class="ej"><h4>Ejemplo práctico</h4>${esc(m.ej)}</div>`:''}
<div class="tool"><button class="btn" data-tab="flu">Siguiente: el diagrama de flujo →</button></div>`;
    setTtsBtn();const b=$('#ttsb');if(b)b.onclick=()=>speakMod(m);
  }else if(tab==='flu')renderFlow(m);
  else if(tab==='fic')startCards(m.fc.map((c,i)=>({m,i,k:fk(m,i),c})),p,()=>{tab='tes';renderPane(m);syncTabs()});
  else if(tab==='tes')startQuiz(m.qz.map((q,i)=>({m,k:qk(m,i),st:null,q:q[0],o:q[1],a:q[2],e:q[3]})),p,'Test');
  else if(tab==='mat')renderMat(m);
  else if(tab==='cas')startQuiz((m.cs||[]).map((c,i)=>({m,k:ck(m,i),st:c[0],q:c[1],o:c[2],a:c[3],e:c[4]})),p,'Casos');
}
function syncTabs(){document.querySelectorAll('[role=tab][data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===tab))}

function renderFlow(m){
  const f=m.fl,p=$('#pane');
  if(!flowPath.length||flowPath[0].m!==m.id)flowPath=[{m:m.id,n:f.s}];
  const steps=flowPath.map((s,i)=>{const node=f.n[s.n];const last=i===flowPath.length-1;
    if(node.r){if(!S.fl[m.id]){S.fl[m.id]=now();persist()}return `<div class="res"><b>Conclusión</b>${esc(node.r)}<div style="margin-top:8px"><span class="art">Art. ${esc(node.a)}</span></div></div>`}
    if(!last)return `<div class="node past">${esc(node.q)}</div><div class="arrow">${esc(flowPath[i+1].lab)}</div>`;
    return `<div class="node">${esc(node.q)}<div class="opts">${node.o.map((o,j)=>`<button data-fo="${j}">${esc(o[0])}</button>`).join('')}</div></div>`}).join('');
  p.innerHTML=`<div class="fl"><h3>${esc(f.t)}</h3>${steps}
<div class="tool" style="margin-top:14px"><button class="btn" id="frs">Empezar de nuevo</button><button class="btn" id="ftr">${showTree?'Ocultar':'Ver'} el diagrama completo</button></div>
${showTree?`<div class="tree">${tree(f,f.s,new Set())}</div>`:''}</div>`;
  p.querySelectorAll('[data-fo]').forEach(b=>b.onclick=()=>{const cur=f.n[flowPath[flowPath.length-1].n];const o=cur.o[+b.dataset.fo];flowPath.push({m:m.id,n:o[1],lab:o[0]});renderFlow(m)});
  $('#frs').onclick=()=>{flowPath=[];renderFlow(m)};
  $('#ftr').onclick=()=>{showTree=!showTree;renderFlow(m)};
}
function tree(f,id,seen){const n=f.n[id];if(n.r)return `<span class="rr">${esc(n.r)} <span class="art">${esc(n.a)}</span></span>`;
  if(seen.has(id))return '<span class="tag">(ver arriba)</span>';const s2=new Set(seen);s2.add(id);
  return `<span class="rq">${esc(n.q)}</span><ul>${n.o.map(o=>`<li><span class="ol">${esc(o[0])} →</span> ${tree(f,o[1],s2)}</li>`).join('')}</ul>`}

function startCards(list,p,onEnd){
  const ord=l=>[...l].sort((a,b)=>{const ra=S.f[a.k],rb=S.f[b.k];const sa=!ra?1:ra.k?2:0,sb=!rb?1:rb.k?2:0;return sa-sb});
  let deck=ord(list),i=0,flip=false,known=0;
  const draw=()=>{
    if(!deck.length){p.innerHTML='<p class="empty">No hay fichas por repasar aquí.</p>';return}
    if(i>=deck.length){p.innerHTML=`<div class="q"><div class="score">${known}/${deck.length}</div><p>fichas que sabías en esta vuelta.</p>
<div class="tool"><button class="btn fill" id="cre">Repetir las que fallé</button><button class="btn" id="cal">Repasar todas</button>${onEnd?'<button class="btn" id="cnx">Pasar al test →</button>':''}</div></div>`;
      $('#cre').onclick=()=>{deck=deck.filter(x=>!(S.f[x.k]?.k));i=0;known=0;flip=false;if(!deck.length){p.innerHTML='<p class="empty">No fallaste ninguna. Bien.</p>';return}draw()};
      $('#cal').onclick=()=>{deck=ord(list);i=0;known=0;flip=false;draw()};
      if(onEnd)$('#cnx').onclick=onEnd;return}
    const x=deck[i];const r=S.f[x.k];
    p.innerHTML=`<div class="card"><div class="ci ${flip?'back':''}" id="cci" role="button" tabindex="0" aria-label="Voltear ficha"><small>${flip?'Respuesta':'Pregunta · toca para ver la respuesta'}${deck.some(d=>d.m!==x.m)?' · '+esc(x.m.t):''}</small>${esc(flip?x.c[1]:x.c[0])}</div></div>
${flip?`<div class="two"><button class="no" id="cno">No la sabía</button><button class="si" id="csi">La sabía</button></div>`:`<div class="two"><button class="si" id="cfl" style="grid-column:1/-1">Ver respuesta</button></div>`}
<div class="prog"><span>Ficha ${i+1} de ${deck.length}</span><span>${r?(r.k?'La última vez: la sabías':'La última vez: fallaste'):'Nueva'}</span></div>`;
    const fl=()=>{flip=!flip;draw()};$('#cci').onclick=fl;$('#cci').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fl()}};
    if(!flip)$('#cfl').onclick=fl;
    else{const mark=k=>{S.f[x.k]={k,t:now()};if(k)known++;persist();i++;flip=false;draw()};$('#cno').onclick=()=>mark(0);$('#csi').onclick=()=>mark(1)}
  };draw();
}

function startQuiz(items,p,label,shuffle){
  const mix=a=>shuffle?[...a].sort(()=>Math.random()-.5):a;
  let list=mix(items),i=0,score=0,ans=null;
  const draw=()=>{
    if(!list.length){p.innerHTML=`<p class="empty">${label==='Fallos'?'No tienes preguntas falladas. Vuelve después de hacer tests.':'No hay preguntas aquí.'}</p>`;return}
    if(i>=list.length){p.innerHTML=`<div class="q"><div class="score">${score}/${list.length}</div><p>${score/list.length>=.7?'Vas bien. Repite lo fallado para fijarlo.':'Repasa el mapa y el flujo, y vuelve a intentar las falladas.'}</p>
<div class="tool"><button class="btn fill" id="qre">Repetir las que fallé</button><button class="btn" id="qal">Hacer todo otra vez</button><button class="btn" data-go="inicio">Volver al inicio</button></div></div>`;
      $('#qre').onclick=()=>{list=list.filter(x=>!(S.q[x.k]?.ok));i=0;score=0;ans=null;if(!list.length){p.innerHTML='<p class="empty">No fallaste ninguna.</p>';return}draw()};
      $('#qal').onclick=()=>{list=mix(items);i=0;score=0;ans=null;draw()};return}
    const x=list[i];
    if(!x.pm||(ans===null&&x.pmUsed)){x.pm=x.o.map((_,j)=>j).sort(()=>Math.random()-.5);x.pmUsed=false}
    const multi=list.some(d=>d.m!==x.m);
    p.innerHTML=`<div class="q" style="--bc:${BC[x.m.b%3]};--bf:${BF[x.m.b%3]}">
<div class="tag">${label} · ${i+1} de ${list.length}${multi?' · '+esc(x.m.t):''}</div>
${x.st?`<div class="st">${esc(x.st)}</div>`:''}
<p class="qq">${esc(x.q)}</p>
<div class="opts">${x.pm.map((j,d)=>`<button data-a="${j}" ${ans!==null?'disabled':''} class="${ans===null?'':j===x.a?'ok':j===ans?'bad':''}">${String.fromCharCode(97+d)}) ${esc(x.o[j])}</button>`).join('')}</div>
${ans!==null?`<div class="ex">${ans===x.a?'<b class="v">Correcto.</b>':`<b class="x">Incorrecto.</b> La respuesta es la ${String.fromCharCode(97+x.pm.indexOf(x.a))}).`} ${esc(x.e)}</div>
<div class="tool" style="margin-top:12px"><button class="btn fill" id="qnx">${i+1<list.length?'Siguiente':'Ver resultado'}</button>${multi?`<button class="btn" data-go="m-${x.m.id}">Ir al tema</button>`:''}</div>`:''}
</div>`;
    p.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(ans!==null)return;ans=+b.dataset.a;x.pmUsed=true;const ok=ans===x.a?1:0;if(ok)score++;const prev=S.q[x.k];S.q[x.k]={ok,n:(prev?.n||0)+1,t:now()};persist();draw()});
    const nx=$('#qnx');if(nx)nx.onclick=()=>{i++;ans=null;draw();window.scrollTo({top:0})};
  };draw();
}

function mapasView(){
  setC(null);
  $('#app').innerHTML=`${topBar('Esquemas del curso','Mapas mentales, cuadros y diagramas de flujo')}
<main class="wrap"><div class="chips" style="margin:14px 0">${M.map(m=>`<button class="chip" data-jump="${m.id}">${esc(m.t)}</button>`).join('')}</div>
${M.map(m=>`<div class="gal" id="g-${m.id}" style="--bc:${BC[m.b%3]};--bf:${BF[m.b%3]}"><h2>${esc(m.t)}</h2><div class="tag" style="margin-bottom:10px">Arts. ${esc(m.a)} ${esc(META.codigo??'CC')}</div>
${mindmap(m)}${table(m)}
<details class="fx"><summary>Diagrama de flujo: ${esc(m.fl.t)}</summary><div class="tree">${tree(m.fl,m.fl.s,new Set())}</div></details>
${m.ej?`<details class="fx"><summary>Ejemplo práctico</summary><p>${esc(m.ej)}</p></details>`:''}
<div class="tool"><button class="btn" data-go="m-${m.id}-fic">Practicar este tema →</button></div></div>`).join('')}
</main>`;
  document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>document.getElementById('g-'+b.dataset.jump).scrollIntoView({behavior:'smooth'}));
}
function fallosView(){
  setC(2);
  const fq=failedQ(),ff=failedF();
  $('#app').innerHTML=`${topBar('Mis fallos',fq.length+' preguntas y '+ff.length+' fichas')}
<main class="wrap"><div class="tabs" role="tablist"><button role="tab" data-ft="q" aria-selected="true">Preguntas (${fq.length})</button><button role="tab" data-ft="f" aria-selected="false">Fichas (${ff.length})</button></div><div id="pane"></div></main>`;
  const show=t=>{document.querySelectorAll('[data-ft]').forEach(b=>b.setAttribute('aria-selected',b.dataset.ft===t));
    if(t==='q')startQuiz(fq,$('#pane'),'Fallos',true);else startCards(ff,$('#pane'),null)};
  document.querySelectorAll('[data-ft]').forEach(b=>b.onclick=()=>show(b.dataset.ft));show('q');
}
function simView(){
  setC(0);
  const all=allItems().sort(()=>Math.random()-.5);
  const pick=[],per={};for(const x of all){if(pick.length>=20)break;if((per[x.m.id]||0)>=2)continue;per[x.m.id]=(per[x.m.id]||0)+1;pick.push(x)}
  $('#app').innerHTML=`${topBar('Simulacro mixto','20 preguntas de todos los temas')}<main class="wrap"><div id="pane"></div></main>`;
  startQuiz(pick,$('#pane'),'Simulacro',false);
}


/* Tema claro u oscuro, recordado en este dispositivo */
const TK='derecho-tema';
function curTheme(){const d=document.documentElement.dataset.theme;if(d==='dark'||d==='light')return d;return matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
try{const t=localStorage.getItem(TK);if(t)document.documentElement.dataset.theme=t}catch(e){}
const themeBtn=()=>`<button class="themeb" aria-label="Cambiar tema">${curTheme()==='dark'?'Modo claro':'Modo oscuro'}</button>`;
function toggleTheme(){const t=curTheme()==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem(TK,t)}catch(e){}document.querySelectorAll('.themeb').forEach(b=>b.textContent=t==='dark'?'Modo claro':'Modo oscuro')}

/* Materiales: PDFs y diapositivas de cada tema, y PDFs propios guardados en este dispositivo */
function matUrl(f){const M2=META.mat||{};if(M2[f])return M2[f];return META.matBase?META.matBase+f:null}
let idb=null;
function openIdb(){return new Promise((res,rej)=>{if(idb)return res(idb);try{const r=indexedDB.open('derecho-pdfs',1);r.onupgradeneeded=()=>r.result.createObjectStore('f',{keyPath:'id',autoIncrement:true});r.onsuccess=()=>{idb=r.result;res(idb)};r.onerror=()=>rej(r.error)}catch(e){rej(e)}})}
async function idbAll(tema){const d=await openIdb();return new Promise((res,rej)=>{const out=[];const c=d.transaction('f').objectStore('f').openCursor();c.onsuccess=()=>{const k=c.result;if(k){if(k.value.tema===tema)out.push(k.value);k.continue()}else res(out)};c.onerror=()=>rej(c.error)})}
async function idbPut(v){const d=await openIdb();return new Promise((res,rej)=>{const t=d.transaction('f','readwrite');t.objectStore('f').add(v);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function idbDel(id){const d=await openIdb();return new Promise((res,rej)=>{const t=d.transaction('f','readwrite');t.objectStore('f').delete(id);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
function recHtml(m){const R=META.recursos;if(!R)return'';const rs=(R[m.id]||[]),cs=(R._curso||[]);if(!rs.length&&!cs.length)return'';
  const a=r=>`<a href="${esc(encodeURI(r[0]))}" target="_blank" rel="noopener">${esc(r[1])}<small>${esc(r[2]||'')}</small></a>`;
  return `<h2 style="font-size:22px;margin:22px 0 4px">Más material</h2>${rs.length?`<div class="mat">${rs.map(a).join('')}</div>`:''}${cs.length?`<details class="fx"><summary>Material de todo el curso (${cs.length})</summary><div class="mat">${cs.map(a).join('')}</div></details>`:''}`}
function renderMat(m){
  const p=$('#pane');const n=String(M.indexOf(m)+1).padStart(2,'0');const base=n+'-'+m.id;
  const items=[[base+'-diapositivas.pdf','Diapositivas Beamer (PDF)','Mapa mental, esquema, flujo, cuadro y ejemplo'],[base+'-resumen.pdf','Resumen para imprimir (PDF)','Con fichas y el cuestionario con solucionario'],[base+'-diapositivas.tex','Código LaTeX de las diapositivas','Para editarlas en Overleaf']];
  const all=[['curso-completo-diapositivas.pdf','Todas las diapositivas del curso (PDF)'],['curso-completo-resumen.pdf','Resumen completo del curso (PDF)']];
  const link=(f,t,s)=>{const u=matUrl(f);return u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}<small>${esc(s||'')}</small></a>`:''};
  const any=items.some(i=>matUrl(i[0]));
  p.innerHTML=`<h2 style="font-size:22px;margin:16px 0 4px">Descargar</h2>
${any?`<div class="mat">${items.map(i=>link(...i)).join('')}${all.map(i=>link(i[0],i[1],'Los 17 temas')).join('')}</div>`:'<p class="empty">Los archivos de este tema aún no están publicados.</p>'}
${recHtml(m)}
<h2 style="font-size:22px;margin:22px 0 4px">Mis PDFs de este tema</h2>
<p class="tag" style="font-size:14px">Se guardan solo en este dispositivo y puedes abrirlos sin conexión.</p>
<div class="mat"><label>Subir un PDF<small>Toca para elegir</small><input type="file" id="pdfin" accept="application/pdf" multiple hidden></label></div>
<ul class="mine" id="mine"><li class="tag">Cargando…</li></ul>`;
  const list=async()=>{const ul=$('#mine');if(!ul)return;try{const fs=await idbAll(m.id);
    ul.innerHTML=fs.length?fs.map(f=>`<li><span>${esc(f.name)} <small class="tag">${Math.round(f.blob.size/1024)} KB</small></span><span><button data-open="${f.id}">Abrir</button> <button data-del="${f.id}">Borrar</button></span></li>`).join(''):'<li class="tag">Aún no subiste PDFs a este tema.</li>';
    ul.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{const f=fs.find(x=>x.id===+b.dataset.open);const u=URL.createObjectURL(f.blob);const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)});
    ul.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{await idbDel(+b.dataset.del);list()});
  }catch(e){ul.innerHTML='<li class="tag">Este navegador no permite guardar archivos aquí.</li>'}};
  $('#pdfin').onchange=async e=>{for(const f of e.target.files){try{await idbPut({tema:m.id,name:f.name,blob:f,t:now()})}catch(err){}}list()};
  list();
}

let cur=null;
function route(){
  stopSpeak();
  const h=location.hash.slice(1);
  if(h.startsWith('m-')){const parts=h.slice(2).split('-');const id=parts[0];const t=parts[1];
    if(cur!==h){tab=TABS.some(x=>x[0]===t)?t:'mapa';flowPath=[];showTree=false}
    cur=h;modView(id)}
  else{cur=h;if(h==='fallos')fallosView();else if(h==='simulacro')simView();else if(h==='mapas')mapasView();else home()}
  window.scrollTo({top:0});
}
document.addEventListener('click',e=>{
  if(e.target.closest('.themeb')){toggleTheme();return}
  const g=e.target.closest('[data-go]');if(g){const h=g.dataset.go;if(location.hash==='#'+h)route();else location.hash=h;return}
  const t=e.target.closest('[data-tab]');if(t){tab=t.dataset.tab;const m=byId[location.hash.slice(3).split('-')[0]];if(m){syncTabs();renderPane(m);window.scrollTo({top:0})}}
});
window.addEventListener('hashchange',route);
route();
}
