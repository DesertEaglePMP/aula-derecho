/* PLANTILLA DE CURSO. Copia esta carpeta como cursos/<slug>/, edita este archivo y agrega el curso en catalogo.js.
   Campos de cada tema (M):
   id    identificador corto, sin espacios ni guiones (se usa en la URL: #m-<id>)
   b     índice del bloque en B
   t     título            a  artículos (texto corto)      c  concepto en 1-3 líneas
   map   mapa mental: [[rama,[ideas...]],...]
   tb    cuadro comparativo opcional: {h:[encabezados], r:[[fila],...]}
   fl    diagrama de flujo: {t:título, s:nodo inicial, n:{id:{q:pregunta,o:[[opción,siguiente]]} | id:{r:resultado,a:artículos}}}
   ej    ejemplo práctico
   fc    fichas: [[pregunta,respuesta],...]
   qz    cuestionario: [[pregunta,[5 alternativas],índice correcta,explicación],...]  (la app baraja las alternativas)
   cs    casos: [[hechos,pregunta,[alternativas],índice correcta,explicación],...] */
window.CURSO=(()=>{
const M=[
{id:'tema1',b:0,t:'Título del tema',a:'1-10',
c:'Concepto central del tema en una o dos líneas.',
map:[['Rama 1',['Idea (art. 1)','Idea (art. 2)']],['Rama 2',['Idea (art. 3)']]],
tb:{h:['Criterio','Figura A','Figura B'],r:[['Requisito','…','…']]},
fl:{t:'¿Qué norma se aplica?',s:'a',n:{a:{q:'¿Se cumple el requisito?',o:[['Sí','r1'],['No','r2']]},r1:{r:'Consecuencia A.',a:'1'},r2:{r:'Consecuencia B.',a:'2'}}},
ej:'Ejemplo breve con nombres, montos y fechas, citando el artículo.',
fc:[['Pregunta de recuerdo activo','Respuesta breve con artículo.']],
qz:[['Pregunta de opción múltiple',['Correcta','Distractor 1','Distractor 2','Distractor 3','Distractor 4'],0,'Explicación con el artículo.']],
cs:[['Hechos del caso.','¿Qué corresponde?',['Opción A','Opción B','Opción C'],1,'Solución con artículos.']]}
];
const B=[{t:'Bloque 1',s:'Unidad I'}];
const PLAN=[];
const REGLAS=[['Regla de oro del curso.','1']];
const META={slug:'plantilla',titulo:'Nombre del curso',curso:'Nombre oficial del curso',nivel:'Pregrado',area:'Derecho Civil',
  examen:'',examenTxt:'',norma:'Norma principal',codigo:'CC', /* sigla que sigue a los artículos: CC, CP, Const., CPC... */fuentes:'Fuentes usadas.',matBase:'materiales/'};
return {META,M,B,PLAN,REGLAS};
})();
