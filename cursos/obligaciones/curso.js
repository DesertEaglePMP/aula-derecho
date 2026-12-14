/* Curso: Derecho Civil VI, Obligaciones. Fuente de verdad del contenido: editar aquí. */
window.CURSO=(()=>{
const M=[
{id:'hacer',b:0,t:'Obligaciones de hacer',a:'1148-1157',
c:'El deudor se obliga a ejecutar un hecho: un servicio, una obra o un acto. Puede agotarse en la actividad (el concierto) o concluir en un dar (el retrato que luego se entrega).',
map:[
['Cumplimiento',['Plazo y modo pactados; si no, los que exigen la naturaleza o las circunstancias (1148)','Puede ejecutarlo un tercero, salvo pacto, intuitu personae o ley (1149)','Sin plazo: exigible de inmediato (1240)']],
['Inejecución total con culpa (1150)',['1. Ejecución forzada, sin violencia sobre la persona','2. Ejecución por tercero a costa del deudor','3. Dejar sin efecto la obligación','Más indemnización en todos los casos (1152)']],
['Parcial, tardía o defectuosa',['Con culpa (1151): 1) medidas del 1150 incs. 1-2; 2) tenerla por no ejecutada si es inútil; 3) destruir lo hecho si perjudica; 4) aceptar con reducción de la contraprestación','Más indemnización (1152)','Sin culpa (1153): solo incs. 2, 3 y 4 del 1151; sin daños ni ejecución forzada']],
['Imposibilidad sobrevenida',['Culpa del deudor o durante su mora (1154): se resuelve, el acreedor no paga y cobra daños','Culpa del acreedor (1155): el deudor conserva la contraprestación, menos lo que ahorre','Sin culpa de nadie (1156): se resuelve y el deudor devuelve lo recibido (res perit debitori)','1157: si el deudor obtiene una indemnización o un derecho contra tercero, el acreedor puede exigir su entrega o sustituirse en él; su propia indemnización se reduce en esa medida']]
],
fl:{t:'¿Qué puede exigir el acreedor?',s:'a',n:{
a:{q:'¿Qué pasó con la prestación?',o:[['No se ejecutó nada','b'],['Se ejecutó parcial, tarde o mal','c'],['Ya es imposible ejecutarla','d']]},
b:{q:'¿El deudor fue elegido por sus cualidades personales (intuitu personae)?',o:[['Sí, es personalísima','r1'],['No, otro puede hacerla','r2'],['Ya hizo la obra pero no la entrega','r8']]},
c:{q:'¿El defecto es imputable al deudor (dolo o culpa)?',o:[['Sí','r3'],['No','r4']]},
d:{q:'¿Quién causó la imposibilidad?',o:[['El deudor, o ocurrió estando él en mora','r5'],['El acreedor','r6'],['Nadie (caso fortuito)','r7']]},
r1:{r:'No cabe tercero (1149) ni coacción física (1150 inc. 1). Lo útil: dejar sin efecto la obligación (1150 inc. 3) y pedir indemnización (1152).',a:'1149, 1150.3, 1152'},
r2:{r:'Elige: ejecución forzada sin violencia (1150.1), ejecución por tercero a costa del deudor (1150.2) o dejar sin efecto (1150.3). En todos, más daños (1152).',a:'1150, 1152'},
r3:{r:'Cuatro opciones del 1151: medidas del 1150 incs. 1-2; tenerla por no ejecutada si es inútil; destruir lo hecho si perjudica; aceptar con rebaja. Más daños (1152).',a:'1151, 1152'},
r4:{r:'Solo 1151 incs. 2, 3 o 4: tener por no ejecutada, destruir lo hecho o aceptar con rebaja. Sin indemnización ni ejecución forzada o por tercero.',a:'1153'},
r5:{r:'La obligación se resuelve, el acreedor deja de deber la contraprestación y cobra indemnización. Igual si la imposibilidad llega durante la mora del deudor.',a:'1154'},
r6:{r:'La obligación se resuelve, pero el deudor conserva la contraprestación; se descuenta lo que ahorre o gane por no cumplir.',a:'1155'},
r7:{r:'La obligación se resuelve y el deudor devuelve lo que recibió (el riesgo lo sufre él). Conserva los derechos y acciones sobre la prestación no cumplida.',a:'1156'},
r8:{r:'Sí procede la ejecución forzada: el hacer ya terminó y falta el dar; la ejecución recae sobre un bien, no sobre la persona. Más daños.',a:'1150.1, 1152'}
}},
fc:[
['¿Cuándo no puede ejecutar la prestación un tercero? (1149)','Cuando del pacto o de las circunstancias resulta que el deudor fue elegido por sus cualidades personales (intuitu personae), o la ley lo impide.'],
['Las tres opciones del 1150','1) Ejecución forzada, salvo violencia contra la persona. 2) Ejecución por tercero a costa del deudor. 3) Dejar sin efecto la obligación. Más daños (1152).'],
['Las cuatro opciones del 1151','1) Medidas del 1150 incs. 1 o 2. 2) Tener por no ejecutada si es inútil. 3) Destruir lo hecho si es perjudicial. 4) Aceptar con reducción de la contraprestación.'],
['¿Qué cambia si el defecto no es imputable? (1153)','Solo se puede optar por los incs. 2, 3 y 4 del 1151. No hay indemnización ni ejecución forzada o por tercero.'],
['Imposibilidad por culpa del acreedor (1155)','La obligación se resuelve, pero el deudor conserva la contraprestación, reducida en el beneficio que obtenga.'],
['Imposibilidad sin culpa (1156)','Se resuelve y el deudor devuelve lo recibido: el riesgo lo sufre el deudor (res perit debitori).'],
['1157 frente a la acción oblicua (1219.4)','En el 1157 el tercero paga directamente al acreedor. En la oblicua, lo cobrado entra al patrimonio del deudor y concurre con sus otros acreedores.'],
['¿Puede el deudor liberarse ofreciendo pagar daños?','No. La indemnización es un derecho del acreedor, no una facultad alternativa del deudor.']
],
qz:[
['Un tenor famoso contratado para un concierto no se presenta. ¿Puede el acreedor exigir que cante otro tenor a costa del primero?',['Sí, por el art. 1150 inc. 2','No: la prestación es intuitu personae (1149)','Sí, si lo autoriza el juez','Solo si el tenor lo consiente'],1,'La ejecución por tercero no procede cuando el deudor fue elegido por sus cualidades personales (1149). Queda dejar sin efecto (1150.3) y daños (1152).'],
['El cumplimiento defectuoso no es imputable al deudor. ¿Qué NO puede pedir el acreedor?',['Tener la prestación por no ejecutada','Aceptarla con rebaja','Indemnización de daños','Destruir lo hecho si le perjudica'],2,'El 1153 solo remite a los incs. 2, 3 y 4 del 1151: no hay daños ni ejecución forzada.'],
['La prestación se vuelve imposible por un hecho fortuito ocurrido cuando el deudor ya estaba en mora. ¿Qué regla se aplica?',['1156: se resuelve y devuelve lo recibido','1154: como si fuera por culpa del deudor','1155: el deudor conserva la contraprestación','Ninguna: subsiste la obligación'],1,'El 1154 segundo párrafo aplica la regla de culpa del deudor a la imposibilidad sobrevenida durante su mora (concordar con 1336).'],
['El art. 1148 sobre plazo y modo...',['Solo rige para el hacer','Se aplica también a dar y no hacer','Solo rige si hay pacto','Fue derogado'],1,'La doctrina lo aplica extensivamente a todas las obligaciones.'],
['¿Cuál de estas opciones requiere resolución judicial?',['Dejar sin efecto la obligación','Ejecución forzada y ejecución por tercero','Pedir el recibo','Ninguna'],1,'Las opciones 1 y 2 del 1150 requieren intervención judicial; la 3 no.']
],
cs:[
['Una empresa contrata a un pintor para pintar la fachada de su edificio por S/ 15,000. Pese a dos cartas notariales, el pintor no empieza.','¿Cuál es la estrategia más eficaz para la empresa?',['Pedir que el juez obligue al pintor a pintar','Contratar a otro pintor a costa del deudor y pedir daños','Esperar: sin plazo no hay incumplimiento','Solo pedir daños; no hay otra vía'],1,'Pintar una fachada es fungible: procede la ejecución por tercero a costa del deudor (1150 inc. 2) más indemnización (1152).'],
['Un carpintero entrega por su culpa muebles con tableros mal acabados. El cliente igual quiere usarlos.','¿Qué le conviene pedir?',['Aceptar con reducción del precio y daños','Dejar sin efecto el contrato','Ejecución forzada sobre la persona','Nada, ya aceptó'],0,'El 1151 inc. 4 permite aceptar con reducción de la contraprestación; el 1152 suma los daños.']
]},

{id:'nohacer',b:0,t:'Obligaciones de no hacer',a:'1158-1160',
c:'El deudor se obliga a abstenerse de una conducta que sin la obligación le sería lícita: no competir, no construir, no divulgar. Se incumple con el solo acto contrario.',
map:[
['Concepto',['Obligación negativa: abstención','Se incumple con el acto prohibido','No hay cumplimiento tardío ni hace falta constituir en mora','Solo el deudor puede cumplirla: no cabe tercero']],
['Remedios por incumplimiento culposo (1158)',['1. Ejecución forzada (orden de cese), salvo violencia contra la persona','2. Destruir lo ejecutado o destruirlo a costa del deudor','3. Dejar sin efecto la obligación']],
['Indemnización (1159)',['Acumulable a cualquiera de las tres opciones','Si la infracción es irreversible (revelar un secreto), solo queda esta vía']],
['Remisión (1160)',['Aplica 1154 primer párrafo, 1155, 1156 y 1157','No aplica el 1154 segundo párrafo (mora) ni los arts. 1148, 1151 o 1153']],
['Límites (doctrina)',['Razonabilidad en tiempo, territorio y objeto','Un pacto perpetuo de no competir choca con la libertad de trabajo y de empresa']]
],
fl:{t:'Se infringió la abstención: ¿qué pide el acreedor?',s:'a',n:{
a:{q:'¿El deudor realizó el acto prohibido por su culpa?',o:[['Sí','b'],['Le fue imposible abstenerse (p. ej. una ley lo obliga)','r4']]},
b:{q:'¿La infracción dejó un resultado material (una obra, un cartel)?',o:[['Sí','r1'],['No','c']]},
c:{q:'¿La conducta prohibida continúa?',o:[['Sí, sigue (p. ej. sigue compitiendo)','r2'],['No, fue instantánea e irreversible','r3']]},
r1:{r:'Exigir la destrucción de lo hecho o destruirlo a costa del deudor (1158.2), más daños (1159).',a:'1158.2, 1159'},
r2:{r:'Ejecución forzada como orden judicial de cese, sin violencia sobre la persona (1158.1), más daños (1159). O dejar sin efecto (1158.3).',a:'1158.1, 1159'},
r3:{r:'La tutela específica es imposible: indemnización (1159) y, si conviene, dejar sin efecto la obligación (1158.3).',a:'1158.3, 1159'},
r4:{r:'Se aplican por remisión las reglas de imposibilidad del hacer: 1154 primer párrafo, 1155, 1156 y 1157.',a:'1160'}
}},
fc:[
['Las tres opciones del 1158','1) Ejecución forzada salvo violencia contra la persona. 2) Destrucción de lo ejecutado o destruirlo a costa del deudor. 3) Dejar sin efecto la obligación.'],
['¿Se puede pedir daños además de la destrucción?','Sí. El 1159 permite la indemnización en todos los casos del 1158.'],
['¿A qué artículos remite el 1160?','Al 1154 primer párrafo, 1155, 1156 y 1157. No al segundo párrafo del 1154 ni a los arts. 1148, 1151 o 1153.'],
['Diferencia clave con el hacer','En el hacer la inejecución es una omisión; en el no hacer es una acción. Y aquí no existe la ejecución por tercero: se reemplaza por la destrucción.'],
['¿Hace falta constituir en mora al deudor de no hacer?','No: el solo acto contrario es incumplimiento. No hay cumplimiento tardío.'],
['¿Se transmite a herederos?','Puede: la mayoría son personalísimas, pero la de no construir en un predio del deudor puede pasar a sus herederos.']
],
qz:[
['En la obligación de no hacer, ¿puede el acreedor encargar a un tercero que cumpla por el deudor?',['Sí, por el 1150 inc. 2','No: la abstención solo la cumple el deudor','Sí, con autorización judicial','Solo si es fungible'],1,'El 1158 sustituye la ejecución por tercero por la destrucción de lo ejecutado.'],
['El 1160 remite al art. 1154...',['Completo','Solo al primer párrafo','Solo al segundo párrafo','No remite al 1154'],1,'Se excluye el segundo párrafo (imposibilidad sobrevenida durante la mora).'],
['Un exempleado revela un secreto industrial que se obligó a guardar. ¿Qué tutela es realista?',['Ejecución forzada','Destrucción de lo hecho','Indemnización (1159)','Ejecución por tercero'],2,'La infracción instantánea e irreversible no admite tutela específica: queda la indemnización.'],
['Un pacto de no competir sin plazo ni ámbito territorial...',['Es plenamente válido por autonomía privada','Choca con la libertad de trabajo; la doctrina exige razonabilidad','Se convierte en obligación de hacer','Es nulo por el 1160'],1,'El Código no lo dice, pero la doctrina exige razonabilidad en tiempo, espacio y objeto.']
],
cs:[
['El vendedor de una bodega pacta no abrir otra en el mismo distrito por 2 años. Al mes abre una a dos cuadras.','¿Qué pide el comprador?',['Que un tercero cierre la bodega','El cierre (ejecución forzada como cese) y daños por ventas perdidas','Solo la resolución de la compraventa','Nada: la libre competencia prevalece'],1,'1158 inc. 1 (cese) más 1159 (daños). El pacto es razonable: plazo y ámbito definidos.'],
['Un vecino se obligó a no construir un tercer piso y lo construye.','¿Qué remedio encaja mejor?',['Demolición a su costa y daños','Ejecución por tercero','Solo daños','Constituirlo en mora y esperar'],0,'1158 inc. 2: destruir lo ejecutado o destruirlo a costa del deudor, más 1159.']
]},

{id:'altern',b:0,t:'Alternativas y facultativas',a:'1161-1171',
c:'Obligaciones de objeto plural. Conjuntiva: se deben todas. Alternativa: se deben varias in obligatione, pero se paga una sola por completo. Facultativa: se debe solo la principal; el deudor puede liberarse con la accesoria.',
map:[
['Conjuntivas (doctrina)',['Todas las prestaciones se deben','Pago íntegro de todas','Si una se vuelve imposible sin culpa, subsisten las demás']],
['Alternativas: elección',['Unidad de pago: se cumple una por completo (1161)','Elige el deudor, salvo que se atribuya al acreedor o a un tercero (1162)','No se elige parte de una y parte de otra (1162)','Plazo para elegir: 1144','Se elige ejecutando (solo el deudor) o declarando; es irrevocable (1163)','Prestaciones periódicas: la elección vale para los siguientes períodos (1164)']],
['Alternativas: imposibilidad',['Elige el deudor (1165): todas por su culpa, indemniza la última que se hizo imposible; algunas, elige entre las subsistentes; todas sin culpa, se extingue','Elige acreedor, tercero o juez (1166): todas por culpa del deudor, indemniza la que señale el acreedor; algunas por culpa, el acreedor elige, pide que elija el tercero o resuelve','Queda una sola posible sin culpa: obligación simple (1167)']],
['Facultativas',['Se determina por la prestación principal (1168)','Principal nula o imposible: se extingue, aunque la accesoria sea posible (1169)','Accesoria nula o imposible: se vuelve simple (1170)','En la duda, se presume facultativa (1171)','El acreedor solo puede exigir la principal']]
],
tb:{h:['Criterio','Alternativa','Facultativa'],r:[['Qué se debe','Varias in obligatione','Solo la principal'],['Quién elige','Deudor, salvo pacto (1162)','Solo el deudor'],['Qué exige el acreedor','La elegida','Solo la principal'],['Se pierde una sin culpa','Se concentra (1165, 1167)','Si es la principal, se extingue (1169)'],['Duda','','Se presume facultativa (1171)']]},
fl:{t:'Una prestación se volvió imposible: ¿qué se debe ahora?',s:'a',n:{
a:{q:'¿Qué tipo de obligación es?',o:[['Alternativa','b'],['Facultativa','f']]},
b:{q:'¿Quién tenía la elección?',o:[['El deudor','c'],['El acreedor, un tercero o el juez','d']]},
c:{q:'¿Qué se perdió y por qué?',o:[['Algunas, con o sin culpa','r1'],['Todas, por culpa del deudor','r2'],['Todas, sin culpa','r3']]},
d:{q:'¿Qué se perdió y por qué?',o:[['Algunas, por culpa del deudor','r4'],['Todas, por culpa del deudor','r5'],['Algunas sin culpa','r6'],['Todas sin culpa','r3']]},
f:{q:'¿Cuál se perdió?',o:[['La principal','r7'],['La accesoria','r8']]},
r1:{r:'El deudor elige entre las subsistentes. Si solo queda una por causas no imputables, la obligación es simple.',a:'1165, 1167'},
r2:{r:'Se resuelve; el deudor devuelve la contraprestación e indemniza por el valor de la ÚLTIMA prestación que se hizo imposible (no la más valiosa).',a:'1165.1'},
r3:{r:'La obligación se extingue.',a:'1165, 1166'},
r4:{r:'Se elige entre las subsistentes (el acreedor, o el tercero o el juez si a ellos les tocaba), o el acreedor resuelve la obligación con daños.',a:'1166.2'},
r5:{r:'Se resuelve y el deudor indemniza por la prestación que señale el acreedor.',a:'1166.1'},
r6:{r:'Se elige entre las subsistentes; si queda una sola, la obligación es simple.',a:'1166, 1167'},
r7:{r:'La obligación se extingue aunque la accesoria siga posible. El acreedor no puede exigir la accesoria; si hubo culpa, cobra daños.',a:'1169'},
r8:{r:'La obligación se vuelve simple: se debe solo la principal.',a:'1170'}
}},
fc:[
['Principio del 1161','Unidad de pago: el obligado alternativamente a varias prestaciones solo debe cumplir por completo una de ellas.'],
['¿Quién elige en la alternativa?','El deudor, salvo que se atribuya al acreedor o a un tercero (1162). Plazo según el 1144.'],
['¿Cómo se elige y cuándo es irrevocable? (1163)','Ejecutando (solo si elige el deudor) o con declaración comunicada. Es irrevocable.'],
['Todas las alternativas se pierden por culpa del deudor que elegía','Indemniza el valor de la última que se hizo imposible (1165.1).'],
['Concentración anormal (1167)','Si todas salvo una son nulas o imposibles sin culpa, la obligación se considera simple.'],
['Facultativa: si cae la principal (1169)','Se extingue aunque la accesoria sea posible.'],
['Facultativa: si cae la accesoria (1170)','Se convierte en obligación simple.'],
['Duda entre alternativa y facultativa (1171)','Se presume facultativa. Favorece al deudor; la doctrina critica la regla.']
],
qz:[
['En la duda entre alternativa y facultativa, el Código presume que es:',['Alternativa','Facultativa','Conjuntiva','Simple'],1,'Art. 1171.'],
['El deudor debía el auto A o el auto B, eligiendo él. El A se incendia sin culpa. ¿Qué debe?',['Nada, se extingue','El auto B: la obligación se concentra','El valor del A','Elige el acreedor'],1,'Queda una sola posible: obligación simple (1165 y 1167).'],
['Debe un televisor, pudiendo liberarse con una consola. El televisor se destruye por caso fortuito. ¿El acreedor puede exigir la consola?',['Sí, la accesoria subsiste','No: la obligación facultativa se extingue','Sí, con daños','Solo si lo pactó'],1,'Art. 1169: cae la principal, se extingue la obligación.'],
['Si todas las prestaciones alternativas se pierden por culpa del deudor que elegía, indemniza:',['La más valiosa','La que elija el acreedor','La última que se hizo imposible','El promedio'],2,'Art. 1165.1. Si elegía el acreedor, la que este señale (1166.1).'],
['¿Puede el deudor pagar mitad de una prestación y mitad de otra?',['Sí, si suman lo mismo','No (1161 y 1162)','Sí, con acuerdo tácito','Solo en prestaciones periódicas'],1,'Se cumple una sola, por completo.'],
['La elección por ejecución de la prestación vale...',['Siempre','Solo cuando elige el deudor','Solo cuando elige el acreedor','Solo con un tercero'],1,'Si elige el acreedor o un tercero, el deudor no puede adelantarse ejecutando (1163).']
],
cs:[
['Una agencia se obliga a entregar a su cliente, a elección del cliente, un paquete a Cusco o uno a Arequipa. Por descuido de la agencia se pierde la reserva de Cusco.','¿Qué opciones tiene el cliente?',['Solo Arequipa','Elegir el paquete a Arequipa o dar por resuelta la obligación, con daños','Solo daños','Nada: el riesgo es suyo'],1,'Elige el acreedor y una prestación se perdió por culpa del deudor: el acreedor elige entre las subsistentes o resuelve, y cobra daños (1166.2).']
]},

{id:'divis',b:0,t:'Divisibles e indivisibles',a:'1172-1181',
c:'Con varios acreedores o deudores, la divisibilidad mira la prestación: ¿admite cumplirse por partes? Si es divisible, cada uno debe o cobra su parte. Si es indivisible, cada acreedor puede exigir el todo a cada deudor.',
map:[
['Divisibles (1172-1174)',['Supone pluralidad de sujetos; con un solo deudor rige la integridad (1220)','Cada acreedor pide su parte; cada deudor paga la suya (1172)','Se presumen partes iguales e independientes (1173)','No oponen beneficio de división: heredero encargado de pagar, poseedor de la cosa debida, adquirente del bien en garantía (1174)']],
['Indivisibles: fuentes (1175)',['Ley','Naturaleza de la prestación','Modo en que se consideró al constituirse (pacto)','Una deuda de dinero puede pactarse indivisible']],
['Indivisibles: efectos',['Cualquier acreedor exige el todo a cualquier deudor (1176)','El deudor paga a todos juntos o a uno que garantice el reembolso (1176)','Pasa a los herederos (1177)','Consolidación o novación con uno no extingue para los demás (1178, 1179)']],
['Incumplimiento (1180)',['Se resuelve en indemnizar','Cada deudor debe el íntegro, salvo el que estuvo dispuesto a cumplir: solo su porción','Remisión a normas de la solidaridad (1181)']]
],
tb:{h:['Criterio','Divisible','Indivisible','Solidaria'],r:[['Fuente','Regla general (1172)','Ley, naturaleza o modo (1175)','Ley o título expreso (1183)'],['Cada acreedor exige','Su parte','El todo (1176)','El todo'],['Cada deudor debe','Su parte (1173)','El todo','El todo (1186)'],['Herederos','Se divide','Sigue indivisible (1177)','Se divide (1187)'],['Incumple uno','Cada uno lo suyo','Dispuestos: su porción (1180)','Todos el valor; daños, el culpable (1195)']]},
fl:{t:'Varios deudores: ¿cuánto se le puede cobrar a uno?',s:'a',n:{
a:{q:'¿La ley o el título establecen expresamente la solidaridad?',o:[['Sí','r1'],['No','b']]},
b:{q:'¿La prestación es indivisible por ley, naturaleza o pacto?',o:[['Sí','c'],['No','r2']]},
c:{q:'¿Hubo incumplimiento que se convirtió en indemnización?',o:[['No, aún se puede cumplir','r3'],['Sí','d']]},
d:{q:'¿Ese deudor estuvo dispuesto a cumplir?',o:[['Sí','r4'],['No','r5']]},
r1:{r:'Obligación solidaria: el acreedor cobra el todo a cualquiera (1186). Ver módulo de solidarias.',a:'1183, 1186'},
r2:{r:'Mancomunada y divisible: cada deudor debe solo su parte, presumida igual.',a:'1172, 1173, 1182'},
r3:{r:'El acreedor puede exigirle la prestación íntegra.',a:'1176'},
r4:{r:'Solo contribuye con su porción del valor de la prestación.',a:'1180'},
r5:{r:'Responde por el íntegro de la indemnización.',a:'1180'}
}},
fc:[
['¿Qué supone la divisibilidad?','Pluralidad de acreedores o deudores. Con un solo deudor, aunque la prestación sea divisible, rige la integridad del pago (1220, 1221).'],
['Presunción del 1173','El crédito o la deuda se presumen divididos en partes iguales, como créditos o deudas independientes, salvo ley, título o circunstancias.'],
['Tres fuentes de la indivisibilidad (1175)','Ley, naturaleza de la prestación y modo en que fue considerada al constituirse.'],
['¿Cómo se libera el deudor de una indivisible con varios acreedores? (1176)','Pagando a todos juntos, o a uno que garantice a los demás el reembolso de su parte.'],
['¿La indivisibilidad se hereda?','Sí (1177). La solidaridad no (1187).'],
['Incumplimiento de una indivisible (1180)','Se resuelve en indemnizar; cada deudor debe el íntegro, salvo los que estaban dispuestos a cumplir, que solo aportan su porción.'],
['Diferencia de fondo indivisible/solidaria','La indivisibilidad es objetiva (depende de la prestación); la solidaridad es subjetiva (depende del vínculo).']
],
qz:[
['Una deuda de dinero...',['Es siempre divisible','Es divisible por naturaleza pero puede pactarse indivisible','Es siempre indivisible','Es solidaria por defecto'],1,'El 1175 admite la indivisibilidad por el modo en que se consideró la prestación.'],
['Dos herederos de un deudor de una prestación indivisible. ¿Cuánto puede exigirse a cada uno?',['Su cuota hereditaria','El todo (1177)','Nada hasta la partición','La mitad'],1,'La indivisibilidad opera respecto de los herederos.'],
['En la indivisible con varios acreedores, el deudor que paga a uno solo sin garantía...',['Queda liberado','No queda liberado frente a los demás','Se subroga','Comete pago indebido'],1,'Debe pagar a todos o a uno que garantice el reembolso (1176).'],
['Si un codeudor de prestación indivisible incumple con culpa, el codeudor que estaba dispuesto a cumplir paga:',['El íntegro de la indemnización','Solo su porción del valor de la prestación','Nada','Los daños, no el valor'],1,'Art. 1180.']
],
cs:[
['A, B y C deben entregar juntos un caballo de carrera (cuerpo cierto) a D. Sin pacto de solidaridad, D demanda solo a B.','¿Puede exigirle a B el caballo entero?',['No, solo un tercio','Sí: la prestación es indivisible por naturaleza','Solo si B lo posee','No sin demandar a todos'],1,'Indivisible por naturaleza (1175): cualquier acreedor exige el todo a cualquier deudor (1176).']
]},

{id:'solid',b:0,t:'Mancomunadas y solidarias',a:'1182-1204',
c:'La solidaridad mira el vínculo: cada deudor debe el todo (pasiva) o cada acreedor puede cobrar el todo (activa). No se presume: la regla es la mancomunidad.',
map:[
['Fuente',['Mancomunada = reglas de las divisibles (1182)','Solidaridad: no se presume; solo ley o título expreso (1183)','No se excluye por modalidades distintas de cada deudor (1184)','El juez no la crea: solo la declara']],
['Relación externa',['El deudor puede pagar a cualquier acreedor, aun si lo demandó solo uno (1185)','El acreedor cobra a cualquiera o a todos (1186)','Muere un deudor: la deuda se divide entre sus herederos (1187)','Novación, compensación, condonación o transacción sobre el total: libera a todos (1188); sobre una parte: solo esa parte (1189)']],
['Efectos personales y comunes',['Excepciones comunes y personales (1192)','Sentencia contra uno no afecta a los demás (1193)','Mora: personal (1194)','Incumple uno: todos deben el valor; daños solo el culpable (1195)']],
['Prescripción',['Interrupción contra uno: afecta a todos (1196)','Suspensión: personal (1197)','Renuncia a la prescripción: personal (1198)','Reconocimiento de un deudor: no afecta a los demás (1199)']],
['Renuncia y relación interna',['Renuncia a favor de uno: sigue solidaria para los otros (1200)','Insolvente: su parte se reparte incluido el liberado (1201)','Cobrar frutos o intereses sin reserva: pierde la solidaridad contra ese deudor (1202)','Internamente se divide en partes iguales, salvo interés exclusivo (1203)','Cuota del insolvente se reparte entre los demás (1204)']]
],
fl:{t:'¿Este acto de un codeudor solidario afecta a los demás?',s:'a',n:{
a:{q:'¿Qué ocurrió?',o:[['El acreedor interrumpió la prescripción contra uno','r1'],['Un codeudor fue constituido en mora','r2'],['Un codeudor reconoció la deuda','r3'],['Un codeudor renunció a la prescripción ganada','r4'],['Novación, compensación, condonación o transacción con uno','b'],['Un codeudor hizo imposible la prestación','r7']]},
b:{q:'¿Sobre el total o solo sobre su parte?',o:[['Sobre el total','r5'],['Solo sobre su parte','r6']]},
r1:{r:'Sí: surte efecto respecto de todos los codeudores.',a:'1196'},
r2:{r:'No: la mora es personal.',a:'1194'},
r3:{r:'No produce efecto respecto de los demás. (En solidaridad activa, el reconocimiento ante un acreedor favorece a los otros.)',a:'1199'},
r4:{r:'No: es personal, y quien renunció no puede repetir contra los liberados por prescripción.',a:'1198'},
r5:{r:'Extingue la obligación para todos los codeudores; luego se ajusta la relación interna.',a:'1188'},
r6:{r:'Los demás quedan liberados solo en cuanto a esa parte.',a:'1189'},
r7:{r:'Todos siguen debiendo solidariamente el valor de la prestación; los daños adicionales solo el culpable.',a:'1195'}
}},
fc:[
['¿Se presume la solidaridad?','No (1183). Solo la ley o el título la establecen en forma expresa. Se presume la mancomunidad.'],
['¿A quién puede pagar el deudor en la solidaridad activa? (1185)','A cualquiera de los acreedores solidarios, aun cuando lo haya demandado solo alguno.'],
['¿Qué acto contra uno afecta a todos?','La interrupción de la prescripción (1196). Mora, suspensión, renuncia y reconocimiento son personales (1194, 1197-1199).'],
['Muerte de un deudor solidario (1187)','La deuda se divide entre sus herederos según sus participaciones; pasa como mancomunada, salvo indivisibilidad (1177).'],
['Incumplimiento culpable de uno (1195)','Todos deben solidariamente el valor de la prestación; los daños y perjuicios, solo el o los responsables.'],
['Relación interna (1203)','La obligación se divide en partes iguales, salvo que se contrajo en interés exclusivo de alguno o la ley, el título o las circunstancias digan otra cosa.'],
['Insolvencia de un codeudor (1204)','Su porción se distribuye entre los demás según su interés. El que pagó cobra a cada uno su parte, sin solidaridad (1263).'],
['1202: cobrar intereses sin reserva','El acreedor que recibe de un deudor parte de frutos o intereses sin reserva pierde contra él la acción solidaria por el saldo, pero la conserva para los futuros.']
],
qz:[
['Tres personas firman un préstamo sin mencionar solidaridad. El banco puede cobrar a cada una:',['El total','Su parte, presumida igual','Lo que elija el banco','Nada sin pacto'],1,'1183: la solidaridad no se presume. Rigen 1172, 1173 y 1182.'],
['El acreedor envía carta notarial a un codeudor solidario y lo constituye en mora. Los otros codeudores:',['También están en mora','No están en mora (1194)','Quedan liberados','Pierden la solidaridad'],1,'La mora es personal.'],
['Una demanda contra un codeudor solidario interrumpe la prescripción:',['Solo para él','Para todos (1196)','Para nadie','Solo si se notifica a todos'],1,'Es la excepción a los efectos personales.'],
['Un codeudor solidario paga S/ 60,000 de una deuda de tres. ¿Cuánto puede cobrar a cada codeudor?',['S/ 60,000 a cualquiera','S/ 40,000 a uno','S/ 20,000 a cada uno','Nada'],2,'En la relación interna se divide (1203) y se subroga sin solidaridad (1263).'],
['Muere un codeudor solidario con dos herederos. ¿Cuánto debe cada heredero?',['El total, cada uno','Una parte de la deuda proporcional a su participación en la herencia, sin solidaridad entre ellos (1187)','Nada hasta la partición','El total entre ambos, solidariamente'],1,'La deuda se divide entre los herederos según sus participaciones: la solidaridad no se hereda (salvo prestación indivisible, 1177).'],
['El acreedor condona a un codeudor solo su parte. Los demás:',['Quedan liberados del todo','Quedan liberados solo en cuanto a esa parte (1189)','Siguen debiendo el total','Pasan a ser mancomunados'],1,'Art. 1189.']
],
cs:[
['Ana, Beto y Carla firman un préstamo de S/ 30,000 con cláusula expresa de solidaridad. El banco cobra todo a Ana. Carla es insolvente.','¿Cuánto recupera Ana de Beto?',['S/ 10,000','S/ 15,000','S/ 20,000','S/ 30,000'],1,'Ana repite por partes (1203); la cuota de la insolvente se reparte entre Ana y Beto (1204): cada uno asume S/ 15,000.'],
['El acreedor, sin reserva, recibe de Beto (codeudor solidario) los intereses de su parte durante un año.','¿Qué pierde el acreedor?',['Nada','La acción solidaria contra Beto por el saldo vencido; la conserva para los futuros','Toda la solidaridad','El capital'],1,'Art. 1202. Por eso los recibos llevan reserva de solidaridad.']
]},

{id:'cesion',b:0,t:'Reconocimiento y transmisión',a:'1205-1219',
c:'Reconocimiento: el deudor admite una obligación que ya existe; no la crea ni la cambia. Cesión de derechos: el acreedor (cedente) transmite a un tercero (cesionario) el derecho a cobrar al deudor cedido, sin necesitar su asentimiento.',
map:[
['Reconocimiento (1205)',['Por testamento o entre vivos','Entre vivos: con la forma exigida para constituir la obligación','Declarativo: prueba la deuda e interrumpe la prescripción (1996 inc. 1)','En solidaridad: no perjudica a los otros codeudores (1199)','No es novación (1277) ni confirmación (230)']],
['Cesión: estructura',['Cedente, cesionario y deudor cedido','Sin asentimiento del deudor (1206)','Por escrito bajo sanción de nulidad (1207)','Derechos litigiosos (1208); herencia ya causada, nunca futura (1209)','No procede si lo impide la ley, la naturaleza o el pacto; el pacto es oponible si consta en el título o el cesionario lo conocía (1210)']],
['Cesión: efectos',['Pasan garantías, privilegios y accesorios, salvo pacto (1211)','Cedente garantiza existencia y exigibilidad (nomen verum, 1212)','No garantiza solvencia salvo pacto (nomen bonum, 1213)','Cesión por ley: no garantiza nada (1214)']],
['Oponibilidad',['Efecto contra el deudor desde que la acepta o se le comunica fehacientemente (1215)','Paga al cedente antes de la comunicación: libera, salvo que el cesionario pruebe que conocía la cesión (1216)','1217 derogado (Ley 28677): hoy prevalece la cesión inscrita (SIGM)']],
['Efectos de las obligaciones',['Se transmiten a los herederos, salvo personalísimas, ley o pacto (1218)','Derechos del acreedor (1219): medidas para que cumpla, prestación por otro, indemnización y acción subrogatoria (inc. 4)']]
],
tb:{h:['Figura','Qué cambia','¿Se extingue?','Arts.'],r:[['Reconocimiento','Nada, solo la prueba','No','1205'],['Cesión','El acreedor, por acuerdo con el cedente','No','1206-1216'],['Novación subjetiva activa','El acreedor, con asentimiento del deudor','Sí, nace otra','1280'],['Subrogación','El acreedor, por efecto de un pago','No para el deudor','1260-1264']]},
fl:{t:'El deudor cedido pagó: ¿quedó liberado?',s:'a',n:{
a:{q:'¿La cesión consta por escrito?',o:[['Sí','b'],['No','r1']]},
b:{q:'¿El deudor aceptó la cesión o se le comunicó fehacientemente antes de pagar?',o:[['Sí','c'],['No','d']]},
c:{q:'¿A quién pagó?',o:[['Al cesionario','r2'],['Al cedente','r3']]},
d:{q:'Pagó al cedente. ¿El cesionario puede probar que el deudor conocía la cesión?',o:[['Sí','r3'],['No','r4']]},
r1:{r:'La cesión es nula (forma ad solemnitatem): el acreedor sigue siendo el cedente.',a:'1207'},
r2:{r:'Pago válido: queda liberado.',a:'1215'},
r3:{r:'No queda liberado frente al cesionario: debe pagar de nuevo y repetir contra el cedente.',a:'1215, 1216'},
r4:{r:'Queda liberado: pagó de buena fe al cedente. El cesionario se dirige contra el cedente.',a:'1216'}
}},
fc:[
['¿El reconocimiento crea una nueva obligación?','No. Es declarativo: admite la existente sin modificarla. Prueba e interrumpe la prescripción.'],
['Forma del reconocimiento entre vivos (1205)','La misma que se exigió para constituir la obligación.'],
['Forma de la cesión (1207)','Por escrito, bajo sanción de nulidad.'],
['¿Desde cuándo la cesión surte efecto contra el deudor? (1215)','Desde que la acepta o le es comunicada fehacientemente. La aceptación no es requisito de validez.'],
['Nomen verum y nomen bonum','El cedente garantiza la existencia y exigibilidad (1212), no la solvencia del deudor salvo pacto (1213).'],
['¿Qué pasa con las garantías del crédito cedido? (1211)','Pasan al cesionario con los privilegios y accesorios, salvo pacto.'],
['Concurrencia de cesionarios','El 1217 fue derogado por la Ley 28677: prevalece la cesión inscrita en el registro de garantías mobiliarias (SIGM).'],
['Pacto de no cesión (1210)','Oponible al cesionario de buena fe solo si consta en el título o se prueba que lo conocía.']
],
qz:[
['La cesión de derechos requiere:',['Consentimiento del deudor','Forma escrita bajo nulidad','Escritura pública','Inscripción registral para su validez'],1,'1206 (sin asentimiento del deudor) y 1207 (escrito ad solemnitatem).'],
['El reconocimiento de la deuda por un codeudor solidario:',['Interrumpe la prescripción contra todos','No produce efecto respecto de los demás (1199)','Nova la obligación','Libera a los otros'],1,'Lo que se propaga son los actos del acreedor (1196), no el reconocimiento.'],
['¿Puede cederse la herencia de un padre vivo?',['Sí, por escrito','No: solo la herencia ya causada (1209; 678 y 1405)','Sí, con su consentimiento','Solo a otro heredero'],1,'El pacto sobre herencia futura es nulo.'],
['El cedente vendió un crédito que ya había sido pagado. Responde por:',['Nada','La existencia del crédito (1212)','La solvencia del deudor','Solo si pactó garantía'],1,'Nomen verum: garantiza existencia y exigibilidad, salvo pacto distinto.'],
['La cesión interrumpe la prescripción del crédito:',['Sí','No','Solo si se notifica','Solo si el deudor acepta'],1,'El cambio de acreedor es irrelevante para la prescripción; sí la interrumpe el reconocimiento del deudor.']
],
cs:[
['Una empresa cede a una financiera, por escrito, una factura impaga de S/ 100,000 contra un cliente, por S/ 92,000. Nadie avisa al cliente, que paga a la empresa. Luego el cliente quiebra.','¿Qué consecuencias hay?',['El cliente debe pagar de nuevo a la financiera','El pago al cedente libera al cliente (1216); la empresa responde ante la financiera por lo cobrado; por la quiebra no responde salvo pacto (1213)','La cesión es nula','La empresa responde por la quiebra del cliente'],1,'Sin comunicación y sin prueba de que conocía la cesión, el pago al cedente libera. La solvencia solo se garantiza si se pacta.']
]},
{id:'pago',b:1,t:'Pago: disposiciones generales',a:'1220-1241',
c:'El pago es la ejecución íntegra de la prestación debida, sea de dar, hacer o no hacer (1220). Satisface al acreedor y libera al deudor. Se rige por identidad (1132), integridad (1220-1221) y oportunidad (lugar y tiempo).',
map:[
['Principios',['Integridad: pago íntegro (1220)','No se obliga al acreedor a recibir pagos parciales, salvo ley o pacto; puede exigir la parte líquida (1221)','Identidad: se paga lo debido y no otra cosa (1132, no 1220)','Animus solvendi: no es esencial si el pago es un simple hecho']],
['Quién paga (solvens)',['Cualquiera, con o sin interés y con o sin asentimiento del deudor, salvo pacto o naturaleza (1222)','Sin asentimiento: solo recupera aquello en que el pago fue útil al deudor (1222)','Válido si tiene aptitud legal (1223)']],
['A quién (accipiens)',['Al acreedor o al designado por juez, ley o acreedor (1224)','Acreedor aparente de buena fe: libera (1225)','Portador del recibo: se presume autorizado (1226)','A incapaz sin representante: no libera, salvo lo que le fue útil (1227)','Después de la orden judicial de no pagar: no libera (1228)']],
['Prueba y presunciones',['La prueba incumbe a quien dice haber pagado (1229)','Puede retener el pago sin recibo (1230)','Recibo de la última cuota presume las anteriores (1231)','Recibo de capital sin reserva presume los intereses (1232)','Títulos valores: pro solvendo; extinguen al pagarse o perjudicarse por culpa del acreedor (1233)']],
['Moneda',['Nominalismo (1234)','Cláusulas valoristas permitidas (1235)','Deudas de valor: al día del pago (1236)','Moneda extranjera: puede pagarse en soles al tipo de cambio de venta del vencimiento, salvo pacto (1237)']],
['Lugar, tiempo y gastos',['Domicilio del deudor, salvo pacto, ley, naturaleza o circunstancias (1238)','Si cambia el domicilio de pago: el primero o el nuevo, a elección del acreedor (1239)','Sin plazo: exigible de inmediato (1240), salvo 182 y 1656','Gastos del pago: del deudor (1241)']]
],
fl:{t:'¿El pago liberó al deudor?',s:'a',n:{
a:{q:'¿A quién se pagó?',o:[['Al acreedor o a su designado','b'],['A quien parecía acreedor (heredero aparente, cedente)','c'],['Al portador del recibo','r3'],['A un incapaz sin su representante','r4'],['Al acreedor tras notificación judicial de no pagar','r5']]},
b:{q:'¿Se pagó íntegramente lo debido?',o:[['Sí','r1'],['Solo una parte, y el acreedor la aceptó','r6'],['Solo una parte y el acreedor la rechazó','r7']]},
c:{q:'¿El deudor pagó de buena fe, con error excusable?',o:[['Sí','r2'],['No, o el título era falsificado','r8']]},
r1:{r:'Pago válido: se extingue la obligación.',a:'1220, 1224'},
r2:{r:'Libera. El verdadero acreedor se dirige contra quien cobró.',a:'1225'},
r3:{r:'Se reputa autorizado para cobrar, salvo que las circunstancias se opongan: en principio libera.',a:'1226'},
r4:{r:'No extingue la obligación, salvo en la parte que se pruebe útil al incapaz.',a:'1227'},
r5:{r:'No extingue la obligación: puede tener que pagar de nuevo al embargante y repetir contra el acreedor.',a:'1228'},
r6:{r:'Se extingue en esa parte; el acreedor reclama el saldo.',a:'1220, 1221'},
r7:{r:'El rechazo es legítimo: el acreedor no está obligado a recibir pagos parciales y no incurre en mora.',a:'1221'},
r8:{r:'No libera: sin buena fe o sin apariencia imputable al acreedor no hay acreedor aparente.',a:'1225'}
}},
fc:[
['¿Qué principio consagra el 1220 y dónde está la identidad?','El 1220 consagra la integridad. La identidad está en el 1132.'],
['Tercero que paga sin asentimiento del deudor (1222)','Solo puede exigir aquello en que el pago le fue útil al deudor. Con asentimiento, hay subrogación convencional (1261.2).'],
['Acreedor aparente (1225)','Paga a quien está en posesión del derecho de cobrar, aunque luego se le quite: libera si el deudor actuó de buena fe.'],
['¿Quién prueba el pago? (1229)','Quien pretende haberlo efectuado. Si no le dan recibo, puede retener el pago (1230).'],
['Presunciones de pago','Última cuota presume las anteriores (1231). Recibo de capital sin reserva presume los intereses (1232). Ambas admiten prueba en contrario.'],
['Títulos valores (1233)','Pro solvendo: la deuda original solo se extingue cuando se pagan o se perjudican por culpa del acreedor, salvo pacto. Mientras tanto, la acción causal queda en suspenso.'],
['Deuda en dólares sin pacto (1237)','Puede pagarse en soles al tipo de cambio de venta del día del vencimiento; si hay retraso, el acreedor elige la fecha.'],
['Lugar de pago (1238)','Domicilio del deudor, salvo pacto, ley, naturaleza o circunstancias.'],
['Gastos (1241)','Los del pago son del deudor. Los de celebración del contrato se dividen por mitades (1364).']
],
qz:[
['El principio de identidad del pago está en el artículo:',['1220','1132','1221','1234'],1,'El 1220 recoge la integridad; la identidad está en el 1132.'],
['Un tercero sin interés paga la deuda sin que el deudor lo sepa. ¿Qué puede cobrarle al deudor?',['Todo lo pagado con intereses','Aquello en que el pago le fue útil al deudor','Nada','Lo que diga el acreedor'],1,'Art. 1222.'],
['El acreedor rechaza un pago parcial que el deudor le ofrece. ¿Incurre en mora?',['Sí, siempre','No: el rechazo es legítimo (1221)','Sí, si es más de la mitad','Solo si es dinero'],1,'Salvo ley o pacto, nadie está obligado a recibir pagos parciales.'],
['El deudor entrega una letra de cambio por la deuda. La obligación original:',['Se extingue con la entrega','Se extingue cuando la letra se paga o se perjudica por culpa del acreedor (1233)','Queda novada','Se convierte en solidaria'],1,'Regla pro solvendo; el pacto pro soluto es la excepción.'],
['Sin plazo designado, el acreedor puede exigir el pago:',['A los 30 días siempre','Inmediatamente, como regla (1240)','Nunca sin juez','Al año'],1,'Excepciones: plazo judicial (182) y mutuo sin plazo (1656, 30 días).']
],
cs:[
['Juan debe US$ 1,000 con vencimiento el 10 de marzo, sin pacto sobre la moneda ni el lugar. El acreedor no le quiere dar recibo.','¿Qué puede hacer Juan?',['Pagar en soles al tipo de cambio de venta de ese día, en su domicilio, y retener el pago mientras no le den recibo','Debe pagar en dólares en el domicilio del acreedor','Pagar sin recibo y probar con testigos','Consignar directamente sin ofrecer'],0,'1237 (moneda), 1238 (domicilio del deudor) y 1230 (retención sin recibo).']
]},

{id:'interes',b:1,t:'Pago de intereses',a:'1242-1250',
c:'Los intereses son prestaciones accesorias. Compensatorio: retribuye el uso del dinero o de otro bien. Moratorio: indemniza la mora. El BCRP fija la tasa máxima convencional y la tasa legal.',
map:[
['Clases (1242)',['Compensatorio: precio del uso del capital','Moratorio: indemniza la mora']],
['Tasas',['Máxima convencional: la fija el BCRP; el exceso se devuelve o se imputa al capital, a elección del deudor (1243)','Ley 31143: también topes para créditos de consumo, bajo monto y mypes','Legal: la fija el BCRP (1244)','Interés pactado sin tasa: se paga el legal (1245)']],
['Sin moratorio pactado (1246)',['Por la mora se paga el compensatorio pactado','A falta de este, el legal','En deudas de dinero se debe sin probar daño (1324)']],
['Bienes y títulos',['Obligaciones no pecuniarias: sobre el valor del bien en la plaza de pago (1247)','Títulos valores: su renta o el interés legal (1248)']],
['Anatocismo',['Prohibido pactarlo al contraer la obligación (1249)','Excepción: cuentas mercantiles, bancarias o similares','Válido después, por escrito, con al menos un año de intereses atrasados (1250)']]
],
tb:{h:['Clase','Función','Base'],r:[['Compensatorio','Retribuye el uso del dinero o bien','1242'],['Moratorio','Indemniza la mora','1242, 1246, 1324'],['Convencional','Pactado, con tope del BCRP','1243'],['Legal','Tasa del BCRP si no hay tasa pactada','1244, 1245']]},
fl:{t:'¿Qué interés se debe por la mora?',s:'a',n:{
a:{q:'¿Se pactó interés moratorio?',o:[['Sí','b'],['No','c']]},
b:{q:'¿La tasa supera el máximo del BCRP?',o:[['No','r1'],['Sí','r2']]},
c:{q:'¿Se pactó interés compensatorio?',o:[['Sí','r3'],['No','r4']]},
r1:{r:'Se paga el moratorio pactado desde la mora.',a:'1242, 1333'},
r2:{r:'Vale hasta el tope; el exceso se devuelve o se imputa al capital, a elección del deudor.',a:'1243'},
r3:{r:'Por la mora sigue corriendo el compensatorio pactado.',a:'1246'},
r4:{r:'Se paga el interés legal desde la mora, sin necesidad de probar daño (deuda de dinero).',a:'1246, 1324'}
}},
fc:[
['Compensatorio y moratorio (1242)','Compensatorio: retribuye el uso del dinero o bien. Moratorio: indemniza la mora en el pago.'],
['Exceso sobre la tasa máxima (1243)','No anula el pacto: el exceso se devuelve o se imputa al capital, a voluntad del deudor.'],
['¿Qué dice el 1245?','Si debe pagarse interés sin haberse fijado la tasa, se paga el legal. No crea intereses donde no se pactaron.'],
['Mora sin moratorio pactado (1246)','Se paga el compensatorio pactado y, en su defecto, el legal.'],
['Anatocismo (1249-1250)','No puede pactarse al contraer la obligación, salvo cuentas mercantiles o bancarias. Después: por escrito y con al menos un año de intereses atrasados.'],
['Ley 31143','Extendió los topes del BCRP a ciertos créditos del sistema financiero (consumo, bajo monto, mypes).']
],
qz:[
['Préstamo de S/ 10,000 al 2 % mensual compensatorio, sin moratorio pactado. Tras la mora corre:',['Nada','El interés legal','El 2 % como interés por la mora','El doble'],2,'Art. 1246.'],
['Un préstamo pacta capitalizar intereses desde la firma, entre particulares. Esa cláusula:',['Es válida','Es nula, pero el préstamo y los intereses simples subsisten','Anula todo el préstamo','Es válida si es por escrito'],1,'Art. 1249: nulidad parcial de la cláusula.'],
['¿Cuándo es válido pactar capitalización de intereses entre particulares?',['Nunca','Al firmar, por escrito','Después de contraída la obligación, por escrito, con un año o más de intereses atrasados','Con escritura pública'],2,'Art. 1250.'],
['El interés moratorio en deudas de dinero exige probar el daño:',['Sí','No (1324)','Solo si es legal','Solo en dólares'],1,'Se debe desde la mora sin prueba; solo el daño ulterior pactado se prueba.']
],
cs:[
['Rosa presta S/ 20,000 a su vecino con un interés que excede la tasa máxima del BCRP.','¿Qué pasa con el exceso cobrado?',['Todo el pacto de intereses es nulo','El exceso se devuelve o se imputa al capital, a elección del deudor','Rosa pierde el capital','Es válido entre particulares'],1,'Art. 1243.']
]},

{id:'consig',b:1,t:'Pago por consignación',a:'1251-1255',
c:'Permite al deudor liberarse depositando la prestación cuando el acreedor no recibe o no colabora. Requiere ofrecimiento previo y mora del acreedor o negativa injustificada.',
map:[
['Presupuestos (1251)',['1. Ofrecimiento del pago o puesta a disposición en la forma pactada','2. Mora del acreedor (1338) o negativa injustificada a recibir','Negativa tácita: respuestas evasivas, no acudir al lugar pactado, negarse a dar recibo']],
['Ofrecimiento (1252)',['Judicial: si se pactó; sin forma de pago establecida; impedimento no imputable; acreedor que no colabora, desconocido, incierto, ausente o incapaz sin representante, curador o apoyo; crédito litigioso','Extrajudicial: los demás casos; en la forma pactada o por carta notarial','Carta notarial: 5 días antes del vencimiento, o 10 días antes de la fecha que señale el deudor si no hay fecha']],
['Trámite (1253)',['Ofrecimiento judicial y consignación: proceso no contencioso','Oposición: en el proceso contencioso que corresponda']],
['Efectos (1254)',['Pago válido con efecto retroactivo a la fecha del ofrecimiento','Si el acreedor no se opone en 5 días desde el emplazamiento, o su oposición se desestima con cosa juzgada']],
['Desistimiento (1255)',['El deudor puede retirar el depósito antes de la aceptación del acreedor','O, si hay oposición, mientras no se desestime con cosa juzgada']]
],
fl:{t:'¿Puede el deudor consignar y liberarse?',s:'a',n:{
a:{q:'¿El deudor ofreció antes el pago (o lo puso a disposición como se pactó)?',o:[['Sí','b'],['No','r1']]},
b:{q:'¿El acreedor está en mora o se negó sin justificación (aun tácitamente)?',o:[['Sí','c'],['No, el rechazo fue legítimo (p. ej. pago parcial)','r2']]},
c:{q:'Consignó. ¿El acreedor se opuso dentro de 5 días del emplazamiento?',o:[['No','r3'],['Sí, y se desestimó con cosa juzgada','r3'],['Sí, y aún no se resuelve','r4']]},
r1:{r:'No procede: el ofrecimiento previo es presupuesto de la consignación.',a:'1251.1'},
r2:{r:'No procede: sin mora del acreedor ni negativa injustificada no hay consignación válida.',a:'1251.2, 1221'},
r3:{r:'Pago válido con efecto retroactivo a la fecha del ofrecimiento: el deudor no estuvo en mora.',a:'1254'},
r4:{r:'Aún no hay efecto liberatorio definitivo; el deudor incluso puede desistirse y retirar el depósito.',a:'1253, 1255'}
}},
fc:[
['Dos presupuestos de la consignación (1251)','1) Ofrecimiento previo o puesta a disposición en la forma pactada. 2) Mora del acreedor (1338) o negativa injustificada, incluso tácita.'],
['Plazos del ofrecimiento extrajudicial por carta notarial (1252)','5 días antes del vencimiento si está determinado; si no, 10 días antes de la fecha que señale el deudor.'],
['¿Desde cuándo vale el pago consignado? (1254)','Desde la fecha del ofrecimiento, si no hay oposición en 5 días o se desestima con cosa juzgada.'],
['¿Dónde se tramita la oposición? (1253)','En el proceso contencioso que corresponda; el ofrecimiento judicial y la consignación, en proceso no contencioso.'],
['¿Puede el deudor retirar lo consignado? (1255)','Sí, antes de que el acreedor acepte o, si se opuso, mientras la oposición no se desestime con cosa juzgada.'],
['D. Leg. 1384 y el 1252','Procede el ofrecimiento judicial si el acreedor carece de capacidad y no tiene representante, curador o apoyo.']
],
qz:[
['La consignación extingue la deuda desde:',['La fecha del depósito','La fecha del ofrecimiento, si no hay oposición o se desestima (1254)','La sentencia','El vencimiento'],1,'Efecto retroactivo al ofrecimiento.'],
['¿Procede consignar sin haber ofrecido antes el pago?',['Sí','No (1251.1)','Solo si es dinero','Solo judicialmente'],1,'El ofrecimiento previo es presupuesto.'],
['El acreedor no responde las llamadas ni acude al lugar pactado. Eso es:',['Un rechazo legítimo','Negativa tácita que habilita la consignación','Mora del deudor','Irrelevante'],1,'El 1251 reconoce la negativa tácita: respuestas evasivas, inasistencia, no dar recibo.'],
['El acreedor está ausente y sin representante. El ofrecimiento debe ser:',['Extrajudicial por carta notarial','Judicial (1252)','Verbal','Innecesario'],1,'Es uno de los supuestos de ofrecimiento judicial.']
],
cs:[
['Un arrendador rechaza la renta de diciembre para luego demandar desalojo por falta de pago. El inquilino ofrece judicialmente el pago y consigna. El arrendador no se opone.','¿Desde cuándo pagó el inquilino?',['Desde la sentencia de desalojo','Desde el ofrecimiento: el pago vale retroactivamente y no hubo mora','Desde el depósito','No pagó: el arrendador no aceptó'],1,'Art. 1254: sin oposición en 5 días, el pago vale desde el ofrecimiento. El desalojo por falta de pago pierde sustento.']
]},

{id:'imput',b:1,t:'Imputación del pago',a:'1256-1259',
c:'Decide a qué deuda se aplica un pago cuando el deudor tiene varias de la misma naturaleza frente al mismo acreedor y lo pagado no alcanza para todas. Orden de prioridad: deudor, acreedor, ley.',
map:[
['Por el deudor (1256)',['Varias deudas de la misma naturaleza, fungibles y homogéneas, con un solo acreedor','Indica al pagar, o antes de aceptar el recibo, a cuál se aplica','Sin asentimiento del acreedor no puede imputar a deuda ilíquida o no vencida, ni parcialmente']],
['Orden imperativo (1257)',['Primero intereses','Luego gastos','Al final capital','Salvo asentimiento del acreedor']],
['Por el acreedor (1258)',['Si el deudor no imputó y aceptó un recibo que aplica el pago a una deuda','No puede reclamar, salvo causa que impida esa imputación (deuda ilíquida, no vencida, ya pagada)']],
['Legal (1259)',['1. Deuda menos garantizada','2. Entre igualmente garantizadas, la más onerosa','3. Entre igual garantía y onerosidad, la más antigua','4. Si nada aplica, proporcionalmente']]
],
fl:{t:'¿A qué deuda se aplica el pago?',s:'a',n:{
a:{q:'¿El deudor indicó la deuda al pagar (o antes de aceptar el recibo)?',o:[['Sí','b'],['No','c']]},
b:{q:'¿Eligió capital antes que intereses o gastos, o una deuda ilíquida o no vencida?',o:[['No','r1'],['Sí, sin asentimiento del acreedor','r2']]},
c:{q:'¿Aceptó un recibo del acreedor que imputa el pago?',o:[['Sí','r3'],['No','d']]},
d:{q:'Imputación legal: ¿las deudas tienen distinta garantía?',o:[['Sí','r4'],['No, igual garantía','e']]},
e:{q:'¿Tienen distinta onerosidad (tasa, cargas)?',o:[['Sí','r5'],['No','f']]},
f:{q:'¿Tienen distinta antigüedad?',o:[['Sí','r6'],['No','r7']]},
r1:{r:'Vale la imputación del deudor.',a:'1256'},
r2:{r:'No vale contra el acreedor: se aplica primero a intereses, luego a gastos, luego a capital; y no a deuda ilíquida o no vencida.',a:'1256, 1257'},
r3:{r:'Vale la imputación del acreedor, salvo causa que la impida.',a:'1258'},
r4:{r:'A la deuda menos garantizada.',a:'1259'},
r5:{r:'A la más onerosa para el deudor (no la de mayor monto).',a:'1259'},
r6:{r:'A la más antigua.',a:'1259'},
r7:{r:'Proporcionalmente entre todas.',a:'1259'}
}},
fc:[
['Orden del 1257','Intereses, luego gastos, luego capital, salvo asentimiento del acreedor. (Ojo: la síntesis del proyecto dice «gastos, intereses, capital»; el texto del 1257 da intereses primero.)'],
['¿Quién tiene prioridad para imputar?','El deudor (1256). El acreedor imputa solo si el deudor no lo hizo y aceptó su recibo (1258).'],
['Orden de la imputación legal (1259)','Menos garantizada, más onerosa, más antigua y, si nada aplica, proporcional.'],
['¿Qué es la deuda «más onerosa»?','La que impone más cargas al deudor (por ejemplo, mayor tasa), no la de mayor monto.'],
['Límites del deudor al imputar (1256)','Sin asentimiento del acreedor no puede imputar a deuda ilíquida o no vencida, ni hacer imputación parcial.']
],
qz:[
['El deudor paga S/ 1,000 y pide aplicarlo al capital, pero debe intereses y gastos. Sin asentimiento del acreedor, se aplica primero a:',['Capital','Gastos','Intereses','Proporcionalmente'],2,'Art. 1257: intereses, gastos y capital.'],
['La imputación legal empieza por la deuda:',['Más antigua','Más onerosa','Menos garantizada','De mayor monto'],2,'Art. 1259.'],
['Si el deudor no protestó el recibo del acreedor que imputa el pago...',['Nunca puede impugnar','Puede impugnar si hay causa que impida esa imputación','Puede impugnar siempre','La deuda se nova'],1,'Art. 1258.']
],
cs:[
['Ana debe a un mismo acreedor S/ 5,000 con hipoteca y S/ 5,000 sin garantía, ambas vencidas, al mismo interés. Paga S/ 5,000 sin indicar nada y no recibe recibo con imputación.','¿Qué deuda se extingue?',['La hipotecaria','La sin garantía','Mitad y mitad','La más antigua'],1,'Imputación legal: la menos garantizada (1259).']
]},

{id:'subrog',b:1,t:'Pago con subrogación',a:'1260-1264',
c:'Quien paga ocupa el lugar del acreedor satisfecho, con sus derechos, acciones y garantías, hasta lo que pagó. Para el acreedor la deuda se extingue; para el deudor no: cambia de acreedor.',
map:[
['Legal, de pleno derecho (1260)',['1. Quien paga una deuda a la que estaba obligado indivisible o solidariamente con otros','2. Quien tiene legítimo interés en cumplir (fiador, tercero poseedor del bien hipotecado)','3. El acreedor que paga a otro acreedor preferente la deuda del deudor común']],
['Convencional (1261)',['1. El acreedor recibe el pago de un tercero y lo sustituye','2. Tercero no interesado paga con aprobación expresa o tácita del deudor','3. El deudor paga con lo recibido en mutuo y subroga al mutuante (mutuo en documento de fecha cierta que lo indique)']],
['Efectos',['Pasan todos los derechos, acciones y garantías, hasta el monto pagado (1262)','Codeudor solidario o indivisible: cobra a cada uno su parte, sin solidaridad (1263)','Parcial: acreedor y subrogado concurren con igual derecho (1264)']],
['No confundir',['Tercero que paga sin asentimiento: solo acción por lo útil (1222), no subrogación','Cesión: no requiere pago y puede cobrarse más de lo pagado','Novación: las garantías no pasan salvo pacto (1283)']]
],
fl:{t:'Un tercero pagó: ¿se subroga?',s:'a',n:{
a:{q:'¿Quién pagó?',o:[['Un codeudor solidario o indivisible','r1'],['Un tercero con legítimo interés (fiador, poseedor del bien gravado)','r2'],['Un acreedor que paga a otro preferente','r3'],['Un tercero sin interés','b']]},
b:{q:'¿Hubo acuerdo con el acreedor o aprobación del deudor?',o:[['El acreedor lo sustituyó en sus derechos','r4'],['El deudor lo aprobó expresa o tácitamente','r5'],['Ninguno: pagó sin asentimiento','r6']]},
r1:{r:'Subrogación legal; pero solo cobra a cada codeudor su parte, sin solidaridad (y reparte la del insolvente).',a:'1260.1, 1263, 1204'},
r2:{r:'Subrogación legal: adquiere los derechos y garantías hasta lo pagado.',a:'1260.2, 1262'},
r3:{r:'Subrogación legal: suele hacerlo para controlar el momento de la ejecución.',a:'1260.3'},
r4:{r:'Subrogación convencional por el acreedor.',a:'1261.1, 1262'},
r5:{r:'Subrogación convencional con aprobación del deudor.',a:'1261.2, 1262'},
r6:{r:'No hay subrogación: solo puede exigir al deudor aquello en que el pago le fue útil.',a:'1222'}
}},
fc:[
['Tres supuestos de subrogación legal (1260)','1) Codeudor solidario o indivisible que paga. 2) Tercero con legítimo interés. 3) Acreedor que paga a otro preferente la deuda del deudor común.'],
['Tres supuestos de subrogación convencional (1261)','1) Por el acreedor. 2) Tercero no interesado con aprobación del deudor. 3) Deudor que paga con un mutuo de fecha cierta y subroga al mutuante.'],
['Límite de la subrogación (1262)','Hasta el monto efectivamente pagado. Eso la separa de la cesión, que puede ser especulativa.'],
['Subrogación del codeudor (1263)','Solo cobra a cada uno su parte en la contribución; desaparece la solidaridad interna.'],
['Subrogación parcial (1264)','Si los bienes no alcanzan, el acreedor original y el subrogado concurren con igual derecho, a prorrata.'],
['¿Las garantías pasan al subrogado?','Sí (1262). Se extinguen en la novación salvo pacto (1283), no en la subrogación.']
],
qz:[
['Un fiador paga S/ 20,000 de una deuda hipotecaria de S/ 50,000. Adquiere:',['La hipoteca por S/ 50,000','La hipoteca hasta S/ 20,000','Nada, solo una acción personal','Un crédito sin garantía'],1,'1260 inc. 2 y 1262: hasta lo pagado.'],
['En la subrogación parcial, el acreedor original frente al subrogado:',['Cobra primero','Concurren con igual derecho (1264)','Cobra después','Pierde su crédito'],1,'El Código rechaza la preferencia del acreedor original (norma dispositiva).'],
['El tercero no interesado que paga sin asentimiento del deudor:',['Se subroga','Solo tiene acción por lo útil (1222)','Se vuelve acreedor solidario','Nova la deuda'],1,'No está en los supuestos de 1260 ni 1261.']
],
cs:[
['Tres codeudores solidarios deben S/ 60,000. D1 paga todo.','¿Qué puede cobrar D1?',['S/ 60,000 a cualquiera','S/ 40,000 a uno solo','S/ 20,000 a cada uno de los otros dos','Nada'],2,'Subrogación legal (1260.1) limitada por el 1263: a cada uno su parte.']
]},

{id:'dacion',b:1,t:'Dación en pago',a:'1265-1266',
c:'El acreedor acepta, como cancelación total o parcial, una prestación distinta de la debida. Sin su acuerdo no hay dación: rige la identidad del pago (1132).',
map:[
['Concepto (1265)',['Prestación diferente a la debida','Cancelación total o parcial','Requiere acuerdo del acreedor']],
['Régimen (1266)',['Si se fija el valor por el que se recibe el bien: reglas de la compraventa','Consecuencia: saneamiento por evicción y vicios ocultos']],
['Naturaleza (debate)',['Código: la regula como forma de pago','Osterling y Castillo: novación objetiva (es su tesis, no la del Código)','Barchi y Díez-Picazo: contrato modificativo y solutorio']],
['No confundir',['Facultativa: el deudor tiene la opción desde el origen; en la dación hace falta un acuerdo nuevo','Entregar un título valor: cambio accesorio, no dación (1233, 1279)']]
],
fl:{t:'¿Hay dación en pago?',s:'a',n:{
a:{q:'¿El deudor entrega algo distinto de lo debido?',o:[['Sí','b'],['No, lo mismo','r1'],['Entrega un título valor por la deuda','r5']]},
b:{q:'¿El acreedor lo acepta como cancelación?',o:[['Sí','c'],['No','r2']]},
c:{q:'¿Se fijó el valor por el que se recibe el bien?',o:[['Sí','r3'],['No','r4']]},
r1:{r:'Es pago ordinario.',a:'1220'},
r2:{r:'No hay dación: el acreedor no está obligado a recibir otra cosa, aunque valga más.',a:'1132, 1265'},
r3:{r:'Dación en pago regida por las reglas de la compraventa: el deudor responde por saneamiento.',a:'1265, 1266'},
r4:{r:'Dación en pago (1265): se extingue la deuda en lo cancelado.',a:'1265'},
r5:{r:'Por regla no es dación: es pro solvendo y no nova; la deuda se extingue cuando el título se paga.',a:'1233, 1279'}
}},
fc:[
['Requisito clave de la dación','El acuerdo del acreedor: altera la identidad de la prestación.'],
['¿Qué pasa si se fija el valor del bien? (1266)','Las relaciones entre acreedor y deudor se rigen por la compraventa: saneamiento por evicción y vicios.'],
['¿Para el Código la dación es novación?','No. Es la tesis de Osterling y Castillo. El Código la regula como pago (1265) y la novación aparte (1277-1287).'],
['Dación frente a facultativa','En la facultativa la opción de pagar con otra cosa existe desde el origen; en la dación hace falta un acuerdo nuevo.']
],
qz:[
['El deudor ofrece un bien de mayor valor que lo debido; el acreedor no lo acepta.',['Hay dación igual','No hay dación (1132, 1265)','El acreedor está en mora','Se presume aceptación'],1,'Sin consentimiento del acreedor no hay dación.'],
['Pedro paga una deuda de S/ 40,000 con un auto valorizado en esa suma. Luego el auto resulta ajeno. Pedro:',['No responde','Responde por evicción (1266)','Solo devuelve el auto','Comete pago indebido'],1,'Al fijarse el valor, rigen las reglas de la compraventa.']
],
cs:[
['Una constructora debe S/ 300,000 a un proveedor. Acuerdan cancelar la deuda con un departamento valorizado en S/ 300,000. A los meses aparecen vicios ocultos graves.','¿Qué puede hacer el proveedor?',['Nada: la deuda ya se extinguió','Ejercer el saneamiento por vicios ocultos, como en la compraventa','Exigir los S/ 300,000 por novación','Pedir la consignación'],1,'1266: se fijó el valor, rigen las reglas de la compraventa.']
]},

{id:'indebido',b:1,t:'Pago indebido',a:'1267-1276',
c:'Quien por error de hecho o de derecho entrega algo en pago que no debía puede exigir su restitución (condictio indebiti). Es una especie de enriquecimiento sin causa. El régimen depende de la buena o mala fe de quien recibió.',
map:[
['Requisitos (1267)',['Entrega a título de pago','Que no se debía','Error de hecho o de derecho del que pagó']],
['Prueba (1273)',['El que pagó prueba el error','Se presume el error si pagó lo que nunca debió o lo ya pagado','El que recibió puede probar liberalidad u otra causa justificada']],
['Accipiens de buena fe',['Exento si inutilizó el título, canceló garantías o dejó prescribir la acción contra el verdadero deudor (1268)','Restituye frutos o intereses; responde por pérdida solo en lo que se enriqueció (1271)','Si vendió a tercero de buena fe: devuelve el precio o cede la acción (1272)']],
['Accipiens de mala fe',['Debe interés legal o frutos desde el pago; responde por pérdida por cualquier causa (1269)','Si enajena a tercero de mala fe: restitución e indemnización solidaria (1270)']],
['Límites',['Prescribe a los 5 años del pago (1274)','No se repite: deuda prescrita, deberes morales o de solidaridad social, fin inmoral o ilícito (1275)','Se aplica, en lo pertinente, a hacer y no hacer (1276)']]
],
fl:{t:'¿Puede recuperar lo que pagó?',s:'a',n:{
a:{q:'¿Han pasado más de 5 años desde el pago?',o:[['Sí','r1'],['No','b']]},
b:{q:'¿Qué pagó?',o:[['Una deuda prescrita','r2'],['Un deber moral o un fin ilícito','r2'],['Algo que nunca debió o que ya había pagado','c'],['Algo que sabía que no debía','r6']]},
c:{q:'¿Quien recibió actuó de buena fe?',o:[['Sí, y creyendo cobrar un crédito legítimo inutilizó el título o dejó prescribir la acción','r3'],['Sí, sin eso','r4'],['No, sabía que no se le debía','r5']]},
r1:{r:'La acción prescribió.',a:'1274'},
r2:{r:'No hay repetición.',a:'1275'},
r3:{r:'El que recibió queda exento de restituir; el que pagó solo se dirige contra el verdadero deudor.',a:'1268'},
r4:{r:'Restituye lo recibido con frutos o intereses; responde por pérdida solo en lo que se enriqueció. El error se presume.',a:'1267, 1271, 1273'},
r5:{r:'Restituye con interés legal o frutos desde el pago y responde por pérdida o deterioro por cualquier causa.',a:'1269, 1270'},
r6:{r:'Falta el error, requisito del pago indebido: no hay repetición. Quien recibió puede alegar liberalidad u otra causa justificada.',a:'1267, 1273'}
}},
fc:[
['Requisitos del pago indebido (1267)','Entrega en pago de algo no debido, por error de hecho o de derecho.'],
['Plazo de prescripción (1274)','5 años desde el pago (plazo especial frente a los 10 años del 2001).'],
['¿Cuándo no hay repetición? (1275)','Deuda prescrita, deberes morales o de solidaridad social, fin inmoral o ilícito.'],
['¿Cuándo se presume el error? (1273)','Si se pagó lo que nunca se debió o lo ya pagado.'],
['Accipiens de mala fe (1269)','Interés legal o frutos desde el pago; responde por pérdida o deterioro por cualquier causa, salvo prueba de que igual se habría perdido.'],
['Accipiens de buena fe (1271)','Restituye frutos o intereses y responde por pérdida solo en la medida en que se enriqueció.']
],
qz:[
['La acción por pago indebido prescribe a los:',['10 años','5 años desde el pago (1274)','2 años','15 años'],1,'Plazo especial.'],
['Quien paga por error una deuda prescrita:',['Puede repetir','No puede repetir (1275)','Repite la mitad','Repite si prueba el error'],1,'Pagó una obligación natural.'],
['Un banco deposita por error S/ 8,000 a un cliente que lo nota y los gasta. El cliente es:',['De buena fe','De mala fe: debe interés legal desde el pago (1269)','Exento','Solo responde por lo enriquecido'],1,'Sabía que no se le debía.']
],
cs:[
['Luis paga a Marta S/ 3,000 creyendo que la deuda era suya, pero era de su hermano. Marta, de buena fe, rompe el pagaré y deja vencer el plazo de prescripción contra el hermano.','¿Puede Luis recuperar el dinero de Marta?',['Sí, siempre','No: Marta queda exenta; Luis solo puede dirigirse contra el verdadero deudor','Sí, con intereses','Solo la mitad'],1,'Art. 1268.']
]},
{id:'extin',b:2,t:'Otros medios extintivos',a:'1277-1313',
c:'Novación, compensación, condonación, consolidación, transacción y mutuo disenso. Algunos satisfacen al acreedor por otra vía (compensación), otros sustituyen la obligación (novación, transacción) y otros la extinguen sin satisfacción (condonación, consolidación, mutuo disenso).',
map:[
['Novación (1277-1287)',['Sustituye una obligación por otra: animus novandi expreso o incompatibilidad (1277)','Objetiva: cambia la prestación o el título (1278)','No nova: emitir o renovar títulos valores, cambiar plazo, lugar u otro accesorio (1279)','Subjetiva: cambio de acreedor con asentimiento del deudor (1280); delegación con asentimiento del acreedor (1281); expromisión sin asentimiento del deudor (1282)','Las garantías no pasan salvo pacto (1283)']],
['Compensación (1288-1294)',['Unilateral: recíprocas, líquidas, exigibles, fungibles y homogéneas; opera desde que se opone (1288)','Bilateral: por acuerdo aunque falten requisitos (1289)','Prohibida: bienes despojados, depositados o en comodato, créditos inembargables, frente al Estado salvo ley (1290)','Deudor cedido que aceptó la cesión no compensa contra el cesionario (1292)']],
['Condonación (1295-1299)',['Bilateral: acreedor y deudor de común acuerdo (1295)','Condonar a un garante no libera al deudor (1296)']],
['Consolidación (1300-1301)',['Se reúnen en una persona las calidades de acreedor y deudor','Total o parcial','Si cesa, renace la obligación con sus accesorios (1301)']],
['Transacción (1302-1312)',['Asunto dudoso o litigioso, concesiones recíprocas (1302)','Renuncia a las acciones (1303)','Por escrito bajo nulidad, o por petición al juez (1304)','Solo derechos patrimoniales (1305)','Valor de cosa juzgada']],
['Mutuo disenso (1313)',['Las partes dejan sin efecto un acto jurídico','Si perjudica a tercero, se tiene por no efectuado']]
],
tb:{h:['Figura','¿Satisface?','¿Nace obligación nueva?','Art.'],r:[['Pago','Sí, con lo debido','No','1220'],['Dación','Sí, con algo distinto','No','1265'],['Novación','Con otra obligación','Sí','1277'],['Compensación','Sí, indirectamente','No','1288'],['Condonación','No','No','1295'],['Consolidación','No aplica','No','1300'],['Transacción','En parte','Puede','1302'],['Mutuo disenso','No','No','1313']]},
fl:{t:'¿Qué figura extintiva es?',s:'a',n:{
a:{q:'¿Qué hicieron las partes?',o:[['Cambiaron la obligación por otra','b'],['Cada una le debe a la otra','c'],['El acreedor perdonó la deuda','r4'],['Acreedor y deudor se volvieron la misma persona','r5'],['Se hicieron concesiones sobre un asunto dudoso o litigioso','r6'],['Acordaron dejar sin efecto el contrato','r7']]},
b:{q:'¿Qué cambió?',o:[['Solo plazo, lugar, tasa o se emitió un título valor','r1'],['La prestación o el título, con intención de novar','r2'],['El deudor o el acreedor','r3']]},
c:{q:'¿Ambas deudas son líquidas, exigibles, fungibles y homogéneas, y no está prohibido compensar?',o:[['Sí, y una parte la opone','r8'],['No, pero lo acuerdan','r9'],['Una es por bien depositado, despojado o inembargable','r10']]},
r1:{r:'No hay novación: son cambios accesorios.',a:'1279'},
r2:{r:'Novación objetiva. Las garantías no pasan a la nueva obligación salvo pacto.',a:'1277, 1278, 1283'},
r3:{r:'Novación subjetiva: cambio de acreedor (con asentimiento del deudor), delegación (con asentimiento del acreedor) o expromisión (sin asentimiento del deudor).',a:'1280-1282'},
r4:{r:'Condonación: requiere acuerdo, no basta la voluntad del acreedor.',a:'1295'},
r5:{r:'Consolidación; si cesa, la obligación renace.',a:'1300, 1301'},
r6:{r:'Transacción: por escrito bajo nulidad, con renuncia a acciones; valor de cosa juzgada.',a:'1302-1304'},
r7:{r:'Mutuo disenso; no perjudica a terceros.',a:'1313'},
r8:{r:'Compensación unilateral: extingue hasta donde alcancen, desde que se opone.',a:'1288'},
r9:{r:'Compensación bilateral o convencional.',a:'1289'},
r10:{r:'Compensación prohibida.',a:'1290'}
}},
fc:[
['¿Qué no produce novación? (1279)','Emitir o renovar títulos valores, modificar el plazo o el lugar de pago, o cualquier otro cambio accesorio.'],
['Delegación frente a expromisión','Delegación: el deudor propone al nuevo y requiere asentimiento del acreedor (1281). Expromisión: un tercero sustituye al deudor sin su asentimiento (1282).'],
['¿Pasan las garantías en la novación? (1283)','No, salvo pacto. Si son de tercero, se requiere además su asentimiento.'],
['Requisitos de la compensación unilateral (1288)','Obligaciones recíprocas, líquidas, exigibles, fungibles y homogéneas. Opera desde que se opone, no de pleno derecho.'],
['Compensaciones prohibidas (1290)','Restitución de bienes despojados, depositados o en comodato; créditos inembargables; entre particulares y el Estado salvo ley.'],
['¿La condonación es unilateral?','No: es de común acuerdo entre acreedor y deudor (1295).'],
['Requisitos de la transacción','Asunto dudoso o litigioso, concesiones recíprocas, renuncia a acciones, forma escrita bajo nulidad (1302-1304).'],
['Si cesa la consolidación (1301)','La obligación renace con todos sus accesorios, sin perjuicio de terceros.']
],
qz:[
['Acreedor y deudor amplían el plazo y bajan la tasa de interés. Hay:',['Novación objetiva','No hay novación (1279)','Dación en pago','Transacción'],1,'Son cambios accesorios.'],
['Juan debe a Pedro S/ 10,000 y Pedro debe a Juan S/ 6,000, ambos vencidos. Juan opone compensación. Debe:',['S/ 10,000','S/ 4,000','Nada','S/ 16,000'],1,'Art. 1288: se extinguen hasta donde alcancen.'],
['Un depositario quiere compensar la devolución del bien depositado con un crédito que tiene contra el depositante.',['Puede','No puede (1290)','Puede con permiso judicial','Solo si es dinero'],1,'Prohibición expresa.'],
['La transacción verbal sobre un juicio en curso:',['Es válida','Es nula: debe constar por escrito (1304)','Vale como mutuo disenso','Es anulable'],1,'Forma ad solemnitatem o petición al juez.'],
['En la novación, la hipoteca que garantizaba la deuda antigua:',['Pasa a la nueva','Se extingue, salvo pacto (1283)','Se duplica','Pasa solo si es de tercero'],1,'Es el efecto más gravoso para el acreedor.']
],
cs:[
['Un constructor debía levantar un departamento; con el cliente acuerdan que, en su lugar, construirá un auditorio. La deuda original tenía fianza de un tercero.','¿Qué pasó con la obligación y la fianza?',['Solo se amplió el objeto; la fianza sigue','Novación objetiva; la fianza no pasa sin pacto y asentimiento del fiador','Dación en pago','Transacción'],1,'Cambio de prestación con animus novandi (1277, 1278); garantías: 1283.']
]},

{id:'inejec',b:2,t:'Inejecución de obligaciones',a:'1314-1332',
c:'Falta de ejecución, o ejecución parcial, tardía o defectuosa. Si la causa es imputable (dolo o culpa), el deudor indemniza; si no lo es (diligencia ordinaria, caso fortuito o fuerza mayor), no responde. Sistema subjetivo.',
map:[
['Causas no imputables',['Quien actúa con diligencia ordinaria no responde (1314)','Caso fortuito o fuerza mayor: extraordinario, imprevisible e irresistible (1315)','Imposibilidad temporal: no responde por el retardo; definitiva o persistente: se extingue (1316)','No se indemniza salvo ley o pacto (1317)']],
['Factores de atribución',['Dolo: no ejecutar deliberadamente (1318)','Culpa inexcusable: negligencia grave (1319)','Culpa leve: omitir la diligencia ordinaria (1320)']],
['Resarcimiento (1321)',['Daño emergente y lucro cesante inmediatos y directos','Dolo o culpa inexcusable: todo daño directo','Culpa leve: solo el previsible al contraer la obligación','Daño moral (1322); valoración equitativa si no se prueba el monto (1332)']],
['Supuestos especiales',['Más de dos cuotas impagas, sucesivas o no: se acelera el saldo (1323)','Deudas de dinero: interés legal desde la mora sin probar daño (1324)','Responde por los terceros de los que se vale (1325)']],
['Reducción y nulidad',['Hecho del acreedor reduce el resarcimiento (1326)','Daños evitables con diligencia ordinaria: no se indemnizan (1327)','Nula la exoneración por dolo o culpa inexcusable (1328)']],
['Prueba',['Se presume culpa leve (1329)','Dolo y culpa inexcusable: los prueba el perjudicado (1330)','Daños y cuantía: los prueba el perjudicado (1331)']]
],
tb:{h:['Factor','Definición','Resarce','Prueba'],r:[['Dolo (1318)','No ejecutar deliberadamente','Todo daño directo','Acreedor (1330)'],['Culpa inexcusable (1319)','Negligencia grave','Igual que el dolo','Acreedor (1330)'],['Culpa leve (1320)','Omitir diligencia ordinaria','Solo daño previsible (1321)','Se presume (1329)']]},
fl:{t:'¿Responde el deudor y por cuánto?',s:'a',n:{
a:{q:'¿La inejecución se debe a un evento extraordinario, imprevisible e irresistible?',o:[['Sí','b'],['No','c']]},
b:{q:'¿El impedimento es temporal o definitivo?',o:[['Temporal','r1'],['Definitivo, o persiste hasta que el acreedor pierde interés','r2']]},
c:{q:'¿El deudor probó que actuó con la diligencia ordinaria?',o:[['Sí','r3'],['No','d']]},
d:{q:'¿El acreedor probó dolo o culpa inexcusable?',o:[['Sí','r4'],['No','r5']]},
r1:{r:'No responde por el retardo mientras dure.',a:'1315, 1316'},
r2:{r:'La obligación se extingue; no hay indemnización salvo ley o pacto.',a:'1316, 1317'},
r3:{r:'No es imputable: no responde.',a:'1314'},
r4:{r:'Responde por todo daño inmediato y directo, incluido el moral.',a:'1318, 1319, 1321, 1322, 1330'},
r5:{r:'Se presume culpa leve: responde solo por el daño que podía preverse al contraer la obligación.',a:'1320, 1321, 1329'}
}},
fc:[
['Caso fortuito o fuerza mayor (1315)','Evento extraordinario, imprevisible e irresistible. Un incendio común o una lluvia estacional no califican.'],
['Diferencia de resarcimiento por factor (1321)','Dolo y culpa inexcusable: todo daño inmediato y directo. Culpa leve: solo el previsible al tiempo de contraer.'],
['¿Qué culpa se presume? (1329)','La culpa leve. Dolo y culpa inexcusable los prueba el acreedor (1330).'],
['Aceleración de cuotas (1323)','Si se incumplen más de dos cuotas, sucesivas o no, el acreedor puede exigir el saldo, salvo pacto.'],
['Pactos de exoneración (1328)','Nula toda estipulación que excluya o limite la responsabilidad por dolo o culpa inexcusable del deudor o de sus auxiliares.'],
['Imposibilidad temporal (1316)','No responde por el retardo mientras dure; se extingue si persiste hasta que el acreedor pierde justificadamente el interés.'],
['Causalidad contractual (1321)','Consecuencias inmediatas y directas, frente a la causalidad adecuada del 1985 extracontractual.']
],
qz:[
['Una empresa de transporte pierde un equipaje por descuido común. Responde por:',['Todo daño, incluido el moral','El daño previsible al contraer (culpa leve)','Nada','Solo el flete'],1,'Culpa leve presumida (1329) y límite del 1321.'],
['Una cláusula exonera al deudor de responder por culpa inexcusable. Es:',['Válida','Nula (1328)','Anulable','Válida si es por escrito'],1,'El 1328 declara nula toda estipulación que excluya o limite la responsabilidad por dolo o culpa inexcusable.'],
['Un préstamo en 12 cuotas: el deudor deja de pagar la 3.ª, la 6.ª y la 9.ª. El acreedor:',['Solo cobra esas cuotas','Puede exigir el saldo (1323)','Debe esperar al final','Debe resolver'],1,'Más de dos cuotas, sucesivas o no.'],
['El acreedor pudo evitar parte del daño con diligencia ordinaria y no lo hizo. Esa parte:',['Se indemniza','No se indemniza (1327)','Se indemniza al doble','Se presume culpa del deudor'],1,'Salvo pacto en contrario.']
],
cs:[
['Una minera no entrega respiradores a sus trabajadores pese a las advertencias. Un trabajador contrae neumoconiosis.','¿Qué factor y qué daño se indemniza?',['Culpa leve: daño previsible','Culpa inexcusable o dolo: todo daño directo, incluido el moral','Caso fortuito: nada','Solo daño emergente'],1,'Negligencia grave (1319); 1321 y 1322; la prueba es del perjudicado (1330).'],
['Un huaico extraordinario destruye la única carretera y el transportista no puede entregar a tiempo. Se reabre en 10 días.','¿Responde por el retraso?',['Sí, por culpa leve','No mientras dure el impedimento (1316)','Sí, pero sin daño moral','Se extingue la obligación'],1,'Impedimento temporal no imputable.']
]},

{id:'mora',b:2,t:'La mora',a:'1333-1340',
c:'Retraso imputable en cumplir una obligación exigible, cuando la prestación aún es posible y útil. Del deudor (mora solvendi) o del acreedor (mora accipiendi). Regla: el solo vencimiento no constituye en mora.',
map:[
['Mora del deudor: constitución (1333)',['Regla: desde que el acreedor lo intima, judicial o extrajudicialmente','Automática si: 1) la ley o el pacto lo dicen; 2) el tiempo fue motivo determinante; 3) el deudor se niega por escrito; 4) la intimación es imposible por causa del deudor']],
['Casos especiales',['Dinero cuyo monto fija el juez: desde la citación con la demanda (1334)','Recíprocas: nadie está en mora hasta que el otro cumpla o garantice (1335)','Solidaridad: la mora es personal (1194)']],
['Efectos de la mora del deudor',['Indemniza los daños del retraso y responde aun por la imposibilidad fortuita (1336)','Salvo que pruebe retraso sin culpa o que el daño se habría producido igual (1336)','Si la prestación pierde utilidad, el acreedor la rechaza y pide daños compensatorios (1337)','Intereses sin probar daño en deudas de dinero (1324)']],
['Mora del acreedor',['Rechazo sin motivo legítimo o no hace lo necesario para que se cumpla (1338)','Indemniza al deudor (1339)','Asume el riesgo de la imposibilidad, salvo dolo o culpa inexcusable del deudor (1340)','Habilita la consignación (1251)']]
],
tb:{h:['Criterio','Mora del deudor','Mora del acreedor'],r:[['Conducta','No cumple a tiempo','No recibe o no coopera'],['Constitución','Intimación o casos automáticos (1333)','Rechazo o falta de cooperación (1338)'],['Riesgo','Del deudor (1336)','Del acreedor (1340)'],['Indemniza','El deudor (1336)','El acreedor (1339)']]},
fl:{t:'¿Está el deudor en mora?',s:'a',n:{
a:{q:'¿La obligación ya es exigible (venció el plazo)?',o:[['Sí','b'],['No','r1']]},
b:{q:'¿Es una obligación recíproca en la que la otra parte no cumplió ni garantizó?',o:[['Sí','r2'],['No','c']]},
c:{q:'¿El acreedor lo intimó judicial o extrajudicialmente?',o:[['Sí','r3'],['No','d']]},
d:{q:'¿Se da algún supuesto de mora automática?',o:[['Ley o pacto de mora automática','r4'],['El tiempo fue motivo determinante','r4'],['Negó cumplir por escrito','r4'],['No se le pudo intimar por su causa','r4'],['Ninguno','r5']]},
r1:{r:'No hay mora: la obligación no es exigible.',a:'1333'},
r2:{r:'No hay mora: nadie incurre en ella hasta que el otro cumpla o garantice.',a:'1335'},
r3:{r:'Está en mora desde la intimación.',a:'1333'},
r4:{r:'Está en mora sin necesidad de intimación.',a:'1333 incs. 1-4'},
r5:{r:'No está en mora: el solo vencimiento no basta (dies non interpellat pro homine).',a:'1333'}
}},
fc:[
['Regla de constitución en mora (1333)','El deudor incurre en mora desde que el acreedor le exige el cumplimiento, judicial o extrajudicialmente.'],
['Cuatro supuestos de mora automática (1333)','1) Ley o pacto. 2) Tiempo como motivo determinante. 3) Negativa escrita del deudor. 4) Intimación imposible por causa del deudor.'],
['Mora en obligaciones recíprocas (1335)','Ninguno incurre en mora sino desde que alguno cumple o garantiza su prestación.'],
['Efectos de la mora del deudor (1336)','Responde por los daños del retraso y por la imposibilidad sobreviniente aunque sea fortuita (perpetuatio obligationis), salvo prueba de que no tuvo culpa o que igual se habría perdido.'],
['Prestación inútil por la mora (1337)','El acreedor puede rehusarla y exigir daños compensatorios.'],
['Mora del acreedor (1338-1340)','Se negó sin motivo o no cooperó. Indemniza al deudor y asume el riesgo, salvo dolo o culpa inexcusable del deudor.'],
['Dinero de monto judicial (1334)','La mora corre desde la citación con la demanda.']
],
qz:[
['Un deudor no paga en la fecha pactada, sin pacto de mora automática ni intimación. Está en mora:',['Sí, desde el vencimiento','No, falta la intimación (1333)','Sí, si es dinero','Solo si hay interés'],1,'El solo vencimiento no constituye en mora.'],
['Estando en mora el deudor, un incendio fortuito destruye el bien. El deudor:',['Queda liberado','Responde, salvo que pruebe que se habría perdido igual (1336)','Comparte el riesgo','Solo devuelve el precio'],1,'Perpetuatio obligationis.'],
['El acreedor se niega sin motivo a recibir y luego el bien perece por caso fortuito. El riesgo es:',['Del deudor','Del acreedor (1340)','Compartido','Del Estado'],1,'Salvo dolo o culpa inexcusable del deudor.'],
['En una compraventa sin plazos distintos, el vendedor no entrega y el comprador tampoco pagó ni garantizó.',['El vendedor está en mora','Ninguno está en mora (1335)','Ambos están en mora','El comprador está en mora'],1,'Se articula con la excepción de incumplimiento (1426).']
],
cs:[
['Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial. El 20 un incendio fortuito destruye las cajas.','¿Responde el proveedor?',['No, fue caso fortuito','Sí: estaba en mora desde el 3 y asume el riesgo (1336)','Solo si hubo culpa','No, porque no hubo pacto'],1,'Además, si entregara el 30, la tienda podría rechazar por inutilidad y pedir daños (1337).'],
['Una orquesta contratada para una boda el 20 de diciembre no llega. No hubo intimación.','¿Está en mora?',['No, faltó intimar','Sí: el tiempo fue motivo determinante (1333 inc. 2); y la prestación ya es inútil (1337)','Solo si hay cláusula penal','No hay mora en hacer'],1,'Mora automática por naturaleza y circunstancias.']
]},

{id:'penal',b:2,t:'Cláusula penal',a:'1341-1350',
c:'Pacto accesorio que fija de antemano la prestación que pagará el deudor si incumple. Funciones: resarcitoria (liquida daños), compulsiva (presiona a cumplir) y probatoria (exime de probar el daño).',
map:[
['Clases',['Compensatoria (1341): sustituye la indemnización; el acreedor cobra la pena y la devolución de la contraprestación','Daño ulterior solo si se pactó: se paga la pena y el exceso probado','Moratoria o en seguridad de un pacto (1342): pena MÁS cumplimiento']],
['Exigibilidad',['No hay que probar daños (1343)','Solo si el incumplimiento es imputable, salvo pacto (1343)','Puede pactarse con la obligación o después (1344)']],
['Accesoriedad',['Nulidad de la pena no afecta la obligación principal (1345)','Nulidad de la principal arrastra la pena']],
['Reducción (1346)',['A pedido del deudor','Si es manifiestamente excesiva','O si hubo cumplimiento parcial o irregular','No hay aumento simétrico salvo daño ulterior pactado']],
['Pluralidad de deudores',['Pena divisible: cada uno su parte, aunque la obligación sea indivisible (1347)','Pena indivisible: se exige por el íntegro (1348)','Pena solidaria: cualquiera paga todo (1349)','Los no culpables repiten contra el culpable (1350)']]
],
tb:{h:['Clase','Supuesto','Qué exige el acreedor','Art.'],r:[['Compensatoria','Inejecución total','La pena (y devolución de contraprestación); con daño ulterior pactado, el exceso','1341'],['Moratoria','Retraso o incumplimiento de un pacto','La pena más el cumplimiento','1342']]},
fl:{t:'¿Qué puede cobrar el acreedor por la pena?',s:'a',n:{
a:{q:'¿El incumplimiento es imputable al deudor?',o:[['Sí','b'],['No, fue caso fortuito','c']]},
c:{q:'¿Se pactó que la pena se debe aun sin culpa?',o:[['Sí','b'],['No','r1']]},
b:{q:'¿Qué clase de penalidad es?',o:[['Compensatoria (por incumplimiento total)','d'],['Moratoria o en seguridad de un pacto','r3']]},
d:{q:'¿Se pactó indemnización del daño ulterior?',o:[['Sí','r4'],['No','r2']]},
r1:{r:'No se debe la pena.',a:'1343'},
r2:{r:'La pena (sin probar daños) y la devolución de la contraprestación; nada más. Si es excesiva, el deudor puede pedir reducción.',a:'1341, 1343, 1346'},
r3:{r:'La pena más el cumplimiento de la obligación.',a:'1342, 1343'},
r4:{r:'La pena íntegra y, si prueba daños mayores, el exceso (la pena se computa dentro de ellos).',a:'1341'}
}},
fc:[
['Pena compensatoria (1341)','Limita el resarcimiento a la pena y a la devolución de la contraprestación, salvo pacto de daño ulterior.'],
['Pena moratoria (1342)','El acreedor exige la pena más el cumplimiento.'],
['¿Hay que probar daños para cobrar la pena? (1343)','No. Pero solo se exige si el incumplimiento es imputable, salvo pacto.'],
['Reducción judicial (1346)','A pedido del deudor, si la pena es manifiestamente excesiva o hubo cumplimiento parcial o irregular.'],
['Accesoriedad (1345)','La nulidad de la cláusula penal no origina la de la obligación principal.'],
['Cláusula penal frente a arras','La pena se paga ante el incumplimiento; las arras se entregan al celebrar el contrato (1477-1483).']
],
qz:[
['Contrato de obra con penalidad de S/ 500 por día de retraso. La obra llega 20 días tarde. El comitente exige:',['Solo la obra','La obra y S/ 10,000 sin probar daños','Solo S/ 10,000','La resolución'],1,'Pena moratoria: pena más cumplimiento (1342, 1343).'],
['La penalidad se pactó en S/ 5,000 diarios para una obra de S/ 200,000. El contratista puede:',['Nada','Pedir reducción por excesiva (1346)','Anular el contrato','Pagar en especie'],1,'El juez puede reducirla equitativamente a pedido del deudor si es manifiestamente excesiva.'],
['Si el retraso se debió a un evento extraordinario, imprevisible e irresistible, sin pacto especial:',['Se debe la pena','No se debe la pena (1343)','Se debe la mitad','Se debe más daños'],1,'La pena solo se exige si el incumplimiento es imputable, salvo pacto en contrario.'],
['La cláusula penal es nula. La obligación principal:',['También es nula','Subsiste (1345)','Se vuelve natural','Se resuelve'],1,'Lo accesorio sigue a lo principal, no al revés: la nulidad de la pena no afecta la obligación.']
],
cs:[
['Una empresa compra maquinaria con cláusula penal compensatoria de S/ 50,000 por no entrega, sin pacto de daño ulterior. El vendedor no entrega y la empresa prueba daños por S/ 120,000.','¿Cuánto cobra?',['S/ 120,000','S/ 50,000 y la devolución del precio pagado','S/ 170,000','Nada sin probar culpa'],1,'1341: la pena limita el resarcimiento salvo daño ulterior pactado. La culpa leve se presume.']
]}
];

const B=[
{t:'Modalidades',s:'S01 · T02-T08'},
{t:'El pago',s:'S02 · C01-C07'},
{t:'Extinción, inejecución y mora',s:'Síntesis'}
];

const PLAN=[
{f:'2026-12-14',d:'Lunes 14 · noche y madrugada',m:['hacer','nohacer','altern','divis','solid','cesion']},
{f:'2026-12-15',d:'Martes 15',m:['pago','interes','consig','imput','subrog','dacion','indebido']},
{f:'2026-12-16',d:'Miércoles 16',m:['extin','inejec','mora','penal'],x:'Al cerrar: simulacro mixto y repaso de fallos'},
{f:'2026-12-17',d:'Jueves 17 · antes del examen',m:[],x:'Solo reglas de oro y fichas falladas. Nada nuevo.'}
];

const REGLAS=[
['La solidaridad no se presume; la mancomunidad sí.','1183'],
['En la duda entre alternativa y facultativa, se presume facultativa.','1171'],
['Cesión: por escrito bajo nulidad; efecto contra el deudor desde la aceptación o comunicación. El 1217 está derogado.','1207, 1215'],
['La interrupción de la prescripción contra un codeudor solidario afecta a todos; la mora, el reconocimiento y la renuncia, no.','1194-1199'],
['La indivisibilidad pasa a los herederos; la solidaridad no.','1177, 1187'],
['Nadie está obligado a recibir pagos parciales ni una prestación distinta.','1221, 1265'],
['Imputación: intereses, gastos y capital. La legal va a la menos garantizada.','1257, 1259'],
['Consignación: ofrecimiento previo; vale desde el ofrecimiento.','1251, 1254'],
['Subrogación: hasta lo pagado; el codeudor cobra a cada uno su parte.','1262, 1263'],
['Pago indebido: 5 años; no se repite deuda prescrita.','1274, 1275'],
['Cambiar plazo, lugar o tasa no nova.','1279'],
['Compensación prohibida con bienes depositados, en comodato, despojados o créditos inembargables.','1290'],
['Culpa leve: solo daño previsible; dolo y culpa inexcusable: todo daño directo. La culpa leve se presume.','1321, 1329'],
['Más de dos cuotas impagas: se acelera el saldo.','1323'],
['Mora: regla, intimación; cuatro casos automáticos. En recíprocas, nadie está en mora hasta que el otro cumpla.','1333, 1335'],
['Pena moratoria: pena más cumplimiento; compensatoria: la sustituye; reducible si es excesiva.','1341, 1342, 1346']
];
const EJ={
hacer:'Un retratista reconocido se obliga a pintar un retrato por S/ 6,000 y no lo hace. Como es intuitu personae, no cabe ejecución por tercero ni coacción física: el cliente deja sin efecto la obligación (1150 inc. 3) y reclama daños (1152). Si el encargo fuera pintar una fachada, podría contratar a otro pintor a costa del deudor (1150 inc. 2). Si el escultor ya terminó el busto y no lo entrega, sí procede la ejecución forzada: recae sobre un bien, no sobre la persona.',
nohacer:'El vendedor de una bodega pacta no abrir otra en el mismo distrito por 2 años y al mes abre una a dos cuadras: el comprador pide el cierre (1158 inc. 1) y la indemnización por ventas perdidas (1159). Si un vecino se obligó a no construir un tercer piso y lo construye, se pide la demolición a su costa (1158 inc. 2).',
altern:'Conjuntiva: la agencia debe tramitar visa, pasajes y hotel; entregar solo la visa no libera. Alternativa: el deudor debe entregar el auto A o el auto B; el A se incendia sin culpa y la deuda se concentra en el B (1165 y 1167). Facultativa: debe un televisor, pero puede liberarse con una consola; si el televisor se destruye sin culpa, el acreedor no puede exigir la consola (1169).',
divis:'A y B deben entregar a C un caballo de carrera. C puede exigir el caballo entero a cualquiera de los dos (1175, 1176). Si el caballo muere por culpa de A, la obligación se resuelve en indemnizar: A responde por el íntegro y B, que estaba dispuesto a entregarlo, solo por su porción del valor (1180). Si en cambio deben S/ 10,000 sin pacto, cada uno debe S/ 5,000 (1172, 1173).',
solid:'Tres amigos firman un préstamo de S/ 30,000 con cláusula expresa de solidaridad. El banco cobra el total a uno (1186); este repite S/ 10,000 contra cada uno de los otros (1203, 1263). Si uno es insolvente, los dos restantes asumen S/ 15,000 cada uno (1204). Sin la cláusula, cada uno debía solo S/ 10,000 (1172, 1173 y 1183).',
cesion:'Una empresa tiene una factura impaga de S/ 100,000 contra un cliente y la cede por escrito a una financiera por S/ 92,000 (1207). Si el cliente paga a la empresa antes de ser notificado, queda liberado (1216); notificado, debe pagar a la financiera (1215). Si el crédito ya estaba pagado, la empresa responde (1212); si el cliente quiebra, no responde salvo pacto (1213).',
pago:'Juan debe US$ 1,000 con vencimiento el 10 de marzo. Sin pacto en contrario puede pagar en soles al tipo de cambio de venta de ese día (1237), en su propio domicilio (1238). Si el acreedor no le da recibo, puede retener el pago (1230). Si el acreedor solo acepta la mitad, puede negarse a recibir un pago parcial sin caer en mora (1221).',
interes:'Préstamo de S/ 10,000 al 2 % mensual compensatorio, sin moratorio pactado: tras la mora sigue corriendo el 2 % como interés por la mora (1246). Si la tasa pactada supera el tope del BCRP, el exceso se devuelve o se imputa al capital (1243). Capitalizar intereses solo vale si se pacta por escrito después, con un año o más de intereses atrasados (1250).',
consig:'El arrendador rechaza la renta para provocar un desalojo. El inquilino ofrece judicialmente el pago y consigna. Si el arrendador no se opone en 5 días desde el emplazamiento, el pago vale desde el ofrecimiento (1254): el inquilino nunca estuvo en mora. Mientras no haya aceptación, puede retirar el depósito (1255).',
imput:'Ana debe a un mismo acreedor S/ 5,000 con hipoteca y S/ 5,000 sin garantía. Paga S/ 5,000 sin indicar nada: se aplica a la deuda sin garantía (1259). Si además debía S/ 300 de intereses y S/ 100 de gastos, y no hay asentimiento del acreedor, el pago va primero a intereses, luego a gastos y al final a capital (1257).',
subrog:'El fiador paga S/ 20,000 de una deuda hipotecaria de S/ 50,000: adquiere la hipoteca hasta S/ 20,000 (1260 inc. 2 y 1262). Si los bienes del deudor no alcanzan, el banco y el fiador cobran a prorrata (1264). Un vecino que paga sin que el deudor lo sepa no se subroga: solo recupera lo que fue útil al deudor (1222).',
dacion:'Pedro debe S/ 40,000 y el acreedor acepta un auto valorizado en esa suma. Como se fijó el valor, rigen las reglas de la compraventa (1266): si luego el auto resulta ajeno, Pedro responde por evicción. Sin la aceptación del acreedor, Pedro no podía imponer el auto aunque valiera más (1132, 1265).',
indebido:'Luis paga dos veces, por error, la misma cuota de S/ 800. Se presume el error porque pagó lo ya pagado (1273). Si el acreedor no lo notó, restituye los S/ 800 (1267); si sabía que ya se le había pagado, es de mala fe y debe además interés legal desde el pago (1269). Luis tiene 5 años para reclamar (1274).',
extin:'Novación: el constructor que debía levantar un departamento acuerda construir un auditorio (1278); si solo se amplía el plazo, no hay novación (1279). Compensación: Juan debe a Pedro S/ 10,000 y Pedro a Juan S/ 6,000, ambos vencidos; Juan opone la compensación y solo debe S/ 4,000 (1288). Transacción: en pleno juicio las partes se hacen concesiones por escrito y el proceso termina con valor de cosa juzgada (1302-1304).',
inejec:'Culpa leve: una empresa de transporte envía por error el equipaje a otra ciudad; responde por el daño previsible (1321, 1329). Culpa inexcusable: una minera no entrega respiradores y el trabajador contrae neumoconiosis; responde por todo daño directo, incluido el moral (1319, 1321, 1322). Caso fortuito: un huaico extraordinario destruye la única carretera; la entrega se suspende o la obligación se extingue sin indemnización (1315-1317).',
mora:'Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial: desde ese día hay mora (1333). Si el 20 un incendio fortuito destruye las cajas, el proveedor responde (1336). Si entrega el 30, la tienda puede rechazarlas por inútiles y pedir daños compensatorios (1337).',
penal:'Contrato de obra por S/ 200,000 con penalidad de S/ 500 por día de retraso. La obra se entrega con 20 días de atraso: el comitente exige la obra y S/ 10,000 sin probar daños (1342, 1343). Si la penalidad fuera de S/ 5,000 diarios, el contratista puede pedir su reducción por excesiva (1346). Si el retraso se debió a un evento imprevisible e irresistible, no se debe la pena (1343).'
};
const META={slug:'obligaciones',titulo:'Derecho de Obligaciones',curso:'Derecho Civil VI: Obligaciones',nivel:'Pregrado',area:'Derecho Civil',examen:'2026-12-17',examenTxt:'Sustitutorio del jueves 17 de diciembre',norma:'Código Civil peruano, arts. 1148-1350',fuentes:'Resúmenes del curso (Osterling Parodi y Castillo Freyre, Compendio de Derecho de las Obligaciones) y texto vigente del Código Civil.'};
M.forEach(m=>m.ej=EJ[m.id]);

return {META,M,B,PLAN,REGLAS};
})();
