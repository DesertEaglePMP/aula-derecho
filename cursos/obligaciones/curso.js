/* Curso: Derecho Civil VI, Obligaciones. Fuente de verdad del contenido: editar aquí. */
window.CURSO=(()=>{
const M=[
{id:'hacer',b:0,t:'Obligaciones de hacer',a:'1148-1157',
c:'El deudor se obliga a ejecutar un hecho: un servicio, una obra o un acto. Puede agotarse en la actividad (el concierto) o concluir en un dar (el retrato que luego se entrega).',
map:[
['Cumplimiento',['Plazo y modo pactados; si no, los que exigen la naturaleza o las circunstancias (1148)','Puede ejecutarlo un tercero, salvo que del pacto o de las circunstancias resulte que el deudor fue elegido por sus cualidades personales (1149)','Sin plazo: exigible de inmediato (1240)']],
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
['¿Cuándo no puede ejecutar la prestación un tercero? (1149)','Cuando del pacto o de las circunstancias resulta que el deudor fue elegido por sus cualidades personales (intuitu personae). El 1149 no menciona otra excepción.'],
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
['Alternativas: elección',['Unidad de pago: se cumple una por completo (1161)','Elige el deudor, salvo que se atribuya al acreedor o a un tercero (1162)','No se elige parte de una y parte de otra (1162)','Plazo para elegir: 1144','Se elige ejecutando una prestación o declarando la elección comunicada a la otra parte (1163); la doctrina la tiene por irrevocable (1145 por analogía)','Prestaciones periódicas: la elección vale para los siguientes períodos (1164)']],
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
['¿Cómo se elige? (1163)','Ejecutando una de las prestaciones (en la práctica, solo si elige el deudor) o con declaración comunicada a la otra parte, o a ambas si elige un tercero o el juez. El 1163 no dice «irrevocable»: la irrevocabilidad la toma la doctrina del 1145.'],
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
['Indivisibles: efectos',['Cualquier acreedor exige el todo a cualquier deudor (1176)','El deudor paga a todos juntos o a uno que garantice el reembolso (1176)','Pasa a los herederos (1177)','Consolidación, novación, compensación, condonación o transacción con uno no extingue para los demás; el acreedor solo cobra reembolsando o garantizando el valor de la parte de ese codeudor (1178, 1179)']],
['Incumplimiento (1180)',['Se resuelve en indemnizar','Cada deudor debe el íntegro, salvo el que estuvo dispuesto a cumplir: solo su porción','Remisión a los arts. 1184, 1188, 1192 a 1194, 1196 a 1199, 1203 y 1204 de la solidaridad (1181)']]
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
['Accipiens de mala fe',['Debe interés legal o frutos desde el pago; responde por pérdida por cualquier causa (1269)','Si enajena a tercero de mala fe: restitución del bien y, de ambos, indemnización solidaria (1270)','Si enajena a título oneroso a tercero de buena fe: devuelve el valor del bien más la indemnización (1270)']],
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
r5:{r:'Restituye con interés legal o frutos desde el pago y responde por pérdida o deterioro por cualquier causa. Si enajenó: a tercero de mala fe, restitución y ambos indemnizan solidariamente; a tercero de buena fe a título oneroso, devuelve el valor más la indemnización.',a:'1269, 1270'},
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
['Novación (1277-1287)',['Sustituye una obligación por otra: la voluntad de novar se manifiesta indubitablemente en la nueva obligación, o la anterior es incompatible con la nueva (1277)','Objetiva: cambia la prestación o el título (1278)','No nova: emitir o renovar títulos valores, cambiar plazo, lugar u otro accesorio (1279)','Subjetiva: cambio de acreedor con asentimiento del deudor (1280); delegación con asentimiento del acreedor (1281); expromisión sin asentimiento del deudor (1282)','Las garantías no pasan salvo pacto (1283)']],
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
['Supuestos especiales',['Tres cuotas impagas, sucesivas o no: se dan por vencidas las pendientes y se exige el saldo, salvo pacto (1323)','Deudas de dinero: interés legal desde la mora sin probar daño (1324)','Responde por los terceros de los que se vale (1325)']],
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
['Aceleración de cuotas (1323)','El incumplimiento de tres cuotas, sucesivas o no, permite al acreedor exigir el pago inmediato del saldo, dándose por vencidas las cuotas pendientes, salvo pacto en contrario.'],
['Pactos de exoneración (1328)','Nula toda estipulación que excluya o limite la responsabilidad por dolo o culpa inexcusable del deudor o de sus auxiliares.'],
['Imposibilidad temporal (1316)','No responde por el retardo mientras dure; se extingue si persiste hasta que el acreedor pierde justificadamente el interés.'],
['Causalidad contractual (1321)','Consecuencias inmediatas y directas, frente a la causalidad adecuada del 1985 extracontractual.']
],
qz:[
['Una empresa de transporte pierde un equipaje por descuido común. Responde por:',['Todo daño, incluido el moral','El daño previsible al contraer (culpa leve)','Nada','Solo el flete'],1,'Culpa leve presumida (1329) y límite del 1321.'],
['Una cláusula exonera al deudor de responder por culpa inexcusable. Es:',['Válida','Nula (1328)','Anulable','Válida si es por escrito'],1,'El 1328 declara nula toda estipulación que excluya o limite la responsabilidad por dolo o culpa inexcusable.'],
['Un préstamo en 12 cuotas: el deudor deja de pagar la 3.ª, la 6.ª y la 9.ª. El acreedor:',['Solo cobra esas cuotas','Puede exigir el saldo (1323)','Debe esperar al final','Debe resolver'],1,'Art. 1323: el incumplimiento de tres cuotas, sucesivas o no, permite exigir el saldo.'],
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
['Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial. El 20 un incendio fortuito destruye las cajas.','¿Responde el proveedor?',['No, fue caso fortuito','Sí: estaba en mora desde el 3 y asume el riesgo, salvo que pruebe que las cajas se habrían perdido igual (1336)','Solo si hubo culpa','No, porque no hubo pacto'],1,'Además, si entregara el 30, la tienda podría rechazar por inutilidad y pedir daños (1337).'],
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
['Tres cuotas impagas, sucesivas o no: se acelera el saldo.','1323'],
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
mora:'Un proveedor debe entregar 500 cajas de panetones el 1 de diciembre, sin pacto de mora automática. El 3 la tienda lo intima por carta notarial: desde ese día hay mora (1333). Si el 20 un incendio fortuito destruye las cajas, el proveedor responde, salvo que pruebe que se habrían quemado igual de haber entregado a tiempo (1336). Si entrega el 30, la tienda puede rechazarlas por inútiles y pedir daños compensatorios (1337).',
penal:'Contrato de obra por S/ 200,000 con penalidad de S/ 500 por día de retraso. La obra se entrega con 20 días de atraso: el comitente exige la obra y S/ 10,000 sin probar daños (1342, 1343). Si la penalidad fuera de S/ 5,000 diarios, el contratista puede pedir su reducción por excesiva (1346). Si el retraso se debió a un evento imprevisible e irresistible, no se debe la pena (1343).'
};
const META={slug:'obligaciones',titulo:'Derecho de Obligaciones',curso:'Derecho Civil VI: Obligaciones',nivel:'Pregrado',area:'Derecho Civil',examen:'2026-12-17',examenTxt:'Sustitutorio del jueves 17 de diciembre',norma:'Código Civil peruano, arts. 1148-1350',fuentes:'Resúmenes del curso (Osterling Parodi y Castillo Freyre, Compendio de Derecho de las Obligaciones) y texto vigente del Código Civil.'};
M.forEach(m=>m.ej=EJ[m.id]);

// Cuestionarios: [pregunta, correcta, distractor x4, explicación]. La app baraja las alternativas.
const CQ={};
CQ.hacer=[
['Según el art. 1148, si no hay pacto, el plazo y el modo de la prestación de hacer se determinan por:','La naturaleza de la obligación o las circunstancias del caso','La costumbre del lugar de celebración, exclusivamente','Lo que fije el juez en proceso sumarísimo, en todos los casos','La voluntad unilateral del acreedor, comunicada por escrito','Los usos comerciales del deudor, exclusivamente','Art. 1148: rige lo pactado y, en su defecto, lo que exijan la naturaleza de la obligación o las circunstancias del caso.'],
['La ejecución de la prestación de hacer por persona distinta del deudor NO procede cuando:','Del pacto o de las circunstancias resulta que el deudor fue elegido por sus cualidades personales','El acreedor no prestó su asentimiento expreso a la sustitución','El tercero carece de interés en el cumplimiento','La prestación es de medios y no de resultado','El deudor se opone por escrito a que la ejecute otro','Art. 1149: la prestación puede ejecutarla persona distinta del deudor, «a no ser que del pacto o de las circunstancias resultara que éste fue elegido por sus cualidades personales». No exige asentimiento del acreedor.'],
['Ante la inejecución total por culpa del deudor, ¿cuál NO es una de las opciones del art. 1150?','Aceptar la prestación exigiendo la reducción de la contraprestación','Exigir la ejecución forzada, salvo que requiera violencia contra la persona','Exigir que la prestación sea ejecutada por otro, por cuenta del deudor','Dejar sin efecto la obligación','Acumular la indemnización a cualquiera de las otras opciones','Aceptar con rebaja es el inc. 4 del 1151 (cumplimiento parcial, tardío o defectuoso), no una opción del 1150.'],
['En el cumplimiento defectuoso imputable, el art. 1151 inc. 2 permite:','Considerar no ejecutada la prestación si resulta sin utilidad para el acreedor','Considerar no ejecutada la prestación si resulta perjudicial para el acreedor','Exigir la destrucción de lo ejecutado si resulta sin utilidad','Aceptar la prestación con reducción si resulta inútil','Dejar sin efecto la obligación aunque la prestación sea útil','Inc. 2: inutilidad → tenerla por no ejecutada. Inc. 3: perjuicio → destruir lo hecho.'],
['El art. 1151 inc. 3 autoriza al acreedor a exigir la destrucción de lo ejecutado cuando la prestación:','Le fuese perjudicial','Le fuese inútil','Se hubiese ejecutado fuera de plazo','Fuese de menor calidad que la pactada, aunque útil','Hubiese sido ejecutada por un tercero','El criterio del inc. 3 es el perjuicio; el de la inutilidad corresponde al inc. 2.'],
['Si el cumplimiento tardío NO es imputable al deudor, el acreedor (art. 1153):','Solo puede optar por los incs. 2, 3 o 4 del art. 1151, sin indemnización','Puede optar por cualquiera de los incisos del art. 1151, sin indemnización','Puede optar por los incs. 1 a 4 del 1151, más daños','Solo puede pedir la indemnización','Solo puede aceptar la prestación con reducción','El 1153 excluye el inc. 1 (ejecución forzada o por tercero) y no da indemnización.'],
['Si la prestación se vuelve imposible por culpa del deudor (art. 1154):','La obligación queda resuelta; el acreedor deja de deber la contraprestación y puede exigir indemnización','La obligación subsiste convertida en indemnización y el acreedor debe pagar la contraprestación','La obligación queda resuelta y el deudor conserva el derecho a la contraprestación','La obligación se extingue sin indemnización porque la prestación ya no es posible','El acreedor debe pagar la contraprestación, pero descontando los daños','Art. 1154, primer párrafo.'],
['Una prestación de hacer se vuelve imposible por un caso fortuito ocurrido cuando el deudor ya estaba en mora. Se aplica:','La regla del art. 1154: como si la imposibilidad fuera por culpa del deudor','El art. 1156: el deudor solo devuelve lo recibido, sin indemnizar','El art. 1155: el deudor conserva la contraprestación','El art. 1153: el acreedor solo puede optar por los incs. 2, 3 o 4','Ninguna: el caso fortuito siempre excluye la responsabilidad','Art. 1154, segundo párrafo, en concordancia con el 1336 (perpetuatio obligationis).'],
['Si la prestación se vuelve imposible por culpa del acreedor (art. 1155):','La obligación del deudor se resuelve, pero conserva la contraprestación, reducida en el beneficio que obtenga','La obligación se resuelve y el deudor pierde la contraprestación','La obligación subsiste y el deudor debe cumplir cuando cese el impedimento','La obligación se resuelve y el deudor conserva la contraprestación íntegra, sin descuento alguno','La obligación se resuelve y el acreedor debe además el doble de la contraprestación','Art. 1155, tercer párrafo: el beneficio que obtenga el deudor reduce la contraprestación.'],
['La regla del art. 1155 también se aplica cuando:','El cumplimiento dependía de una prestación previa del acreedor y este estaba en mora al presentarse la imposibilidad','El acreedor no pagó ningún adelanto, aunque no estuviera en mora','El deudor estaba en mora al presentarse la imposibilidad','La imposibilidad fue solo parcial y sin culpa','El acreedor cedió su crédito antes de la imposibilidad','Art. 1155, segundo párrafo.'],
['Si la prestación se vuelve imposible sin culpa de las partes (art. 1156):','La obligación se resuelve y el deudor devuelve lo recibido, conservando los derechos y acciones sobre la prestación no cumplida','La obligación se resuelve y el deudor conserva lo recibido','La obligación se resuelve y el acreedor pierde lo pagado','La obligación se suspende hasta que cese el impedimento','La obligación se resuelve y el deudor devuelve lo recibido más daños','Art. 1156: el riesgo de la contraprestación lo sufre el deudor.'],
['¿Qué principio de riesgo recoge el art. 1156?','Res perit debitori','Res perit creditori','Res perit domino','Pacta sunt servanda','Nemo praecise cogi potest ad factum','El deudor que no puede cumplir sin culpa pierde la contraprestación.'],
['¿En qué se diferencia el art. 1157 de la acción subrogatoria del art. 1219 inc. 4?','En el 1157 el tercero paga directamente al acreedor; en la subrogatoria lo cobrado ingresa al patrimonio del deudor','Son la misma acción con distinto nombre','En el 1157 lo cobrado ingresa al patrimonio del deudor y concurre con sus otros acreedores','En la subrogatoria el acreedor cobra directamente y sin concurrencia','El 1157 solo se aplica a obligaciones de dar','Lo señalan Osterling y Castillo Freyre: la subrogatoria beneficia a todos los acreedores del deudor.'],
['La indemnización del art. 1152:','Es acumulable a las opciones de los arts. 1150 y 1151','Sustituye a las opciones del art. 1150','Solo procede si el acreedor deja sin efecto la obligación','Es una facultad del deudor para liberarse en lugar de cumplir','Solo procede en el cumplimiento tardío','El deudor no puede liberarse ofreciendo pagar daños.'],
['Un escultor terminó el busto encargado, pero se niega a entregarlo. ¿Qué procede?','La ejecución forzada, porque recae sobre un bien y no sobre la persona del deudor','Nada coactivo, porque la obligación es intuitu personae','Solo la indemnización','Solo dejar sin efecto la obligación','La ejecución por un tercero escultor','El hacer ya se cumplió; falta el dar.'],
['Según la doctrina del curso, las opciones de los incisos 1 y 2 del art. 1150:','Requieren resolución judicial; la del inciso 3 cabe aun cuando las otras sean posibles','Las ejerce el acreedor extrajudicialmente, sin juez','Requieren siempre la previa constitución en mora','Excluyen la indemnización del 1152','Solo proceden si la prestación es personalísima','Nadie hace justicia por mano propia.'],
['Un concierto contratado es una obligación de:','Hacer que se agota en el propio hacer','Hacer que concluye en un dar','Dar bien cierto','No hacer','Objeto plural facultativa','El retrato, en cambio, es un hacer que concluye en un dar.'],
['El contratista instala tableros de cuero en lugar de la cuerina pactada, y no combinan con el tapizado. Ese cumplimiento «más que adecuado»:','No está previsto en el 1151; la doctrina lo trata como ejecución defectuosa o aplica las normas de inejecución','Es cumplimiento óptimo que el acreedor no puede rechazar','Es dación en pago y exige el acuerdo del acreedor','Configura pago indebido por el exceso de valor','Se rige por el art. 1153 porque no hubo culpa','Osterling y Castillo Freyre lo encuadran en la ejecución defectuosa.'],
['Cuando procede la ejecución por tercero (art. 1150 inc. 2), su costo es:','De cuenta del deudor','Del acreedor, que luego lo descuenta de la contraprestación sin derecho a más','Del deudor, pero solo si actuó con dolo','Del deudor, solo hasta el monto de la contraprestación pactada','Del acreedor, salvo pacto en contrario','La prestación se ejecuta «por cuenta del deudor».'],
['¿Qué distingue a los arts. 1150 y 1151?','El 1150 regula la inejecución total culposa; el 1151, el cumplimiento parcial, tardío o defectuoso culposo','El 1150 regula la inejecución sin culpa; el 1151, la culposa','El 1150 regula la imposibilidad; el 1151, la mora','El 1150 regula el hacer; el 1151, el no hacer','El 1150 regula las personalísimas; el 1151, las fungibles','Ambos suponen culpa del deudor; el 1153 cubre el cumplimiento deficiente sin culpa.'],
['«Nemo praecise cogi potest ad factum» significa que:','Nadie puede ser constreñido por la fuerza a realizar un hecho','Nadie puede ser obligado a recibir un pago parcial','Nadie puede alegar su propia torpeza','Nadie puede transmitir más derechos de los que tiene','Nadie está obligado a lo imposible','Fundamenta el límite del art. 1150 inc. 1.']
];
CQ.nohacer=[
['¿Cuál de estos remedios NO figura en el art. 1158?','Exigir que un tercero cumpla la abstención por cuenta del deudor','Exigir la ejecución forzada, salvo violencia contra la persona','Exigir la destrucción de lo ejecutado','Destruir lo ejecutado por cuenta del deudor','Dejar sin efecto la obligación','La abstención solo puede cumplirla el deudor; el 1158 reemplaza la ejecución por tercero por la destrucción.'],
['El art. 1160 remite, para la imposibilidad en el no hacer, a:','Los arts. 1154 primer párrafo, 1155, 1156 y 1157','Los arts. 1154 completo, 1155, 1156 y 1157','Los arts. 1150 a 1157 en su integridad','Los arts. 1151, 1153 y 1156','Los arts. 1154 segundo párrafo, 1155 y 1156','Queda fuera el segundo párrafo del 1154 (imposibilidad durante la mora).'],
['La indemnización del art. 1159 procede:','En todos los casos del art. 1158, acumulada a la opción elegida','Solo si el acreedor deja sin efecto la obligación','Solo si no es posible destruir lo ejecutado','Solo si el deudor actuó con dolo','En lugar de las opciones del art. 1158','Art. 1159.'],
['¿Por qué la obligación de no hacer no admite cumplimiento tardío?','Porque se incumple con el solo acto contrario','Porque el plazo es siempre esencial por mandato del 1333','Porque el acreedor puede resolverla sin intimación','Porque la abstención solo es exigible al vencimiento','Porque la ley la presume de ejecución instantánea','La infracción es una acción; no hay retraso que purgar.'],
['La «ejecución forzada» de una obligación de no hacer consiste, en rigor, en:','Una orden de cese de la conducta prohibida (tutela inhibitoria)','La ejecución de la abstención por un tercero','La conversión automática de la obligación en indemnización','La resolución judicial de la obligación','El embargo de bienes del deudor por el valor de la abstención','Por eso la doctrina habla de tutela inhibitoria.'],
['Un exempleado revela un secreto industrial que se obligó a guardar. La tutela realmente disponible es:','La indemnización, porque la infracción es instantánea e irreversible','La ejecución forzada del secreto','La destrucción de lo ejecutado','La ejecución por un tercero','La reposición in natura del secreto','No hay resultado material que destruir ni conducta que hacer cesar.'],
['En el hacer la inejecución es una omisión; en el no hacer es:','Una acción','Una omisión cualificada','Un retardo','Una imposibilidad','Un hecho de tercero','Por eso el no hacer se incumple con el acto contrario.'],
['El vecino que se obligó a no levantar un tercer piso lo construye. El remedio más ajustado es:','Exigir la demolición o hacerla a su costa, más daños','Exigir que un tercero mantenga la abstención','Constituirlo en mora y esperar','Solo pedir daños, porque la obra ya existe','Exigir su ejecución forzada personal','Art. 1158 inc. 2 y 1159.'],
['Un pacto de no competir sin límite de tiempo, territorio ni objeto:','Choca con la libertad de trabajo y de empresa; la doctrina exige razonabilidad','Es válido por la autonomía privada, sin límite alguno','Se convierte en obligación de hacer','Es nulo por el art. 1160','Solo es válido si se inscribe en registros públicos','El Código no lo dice; lo exige la doctrina.'],
['¿Las obligaciones de no hacer se transmiten a los herederos del deudor?','Pueden: la de no construir en un predio del deudor puede pasar a sus herederos','Nunca, porque son siempre personalísimas','Siempre, sin excepción','Solo si lo autoriza el juez','Solo si fueron pactadas por escritura pública','La mayoría son personalísimas, pero no todas.'],
['La obligación de «no dar» es:','Una modalidad de la obligación de no hacer','Una obligación de dar en sentido negativo','Una obligación facultativa','Una obligación alternativa','Una obligación natural','Así lo señala la doctrina del curso.'],
['¿Hace falta constituir en mora al deudor que infringe una abstención para reclamarle?','No: el solo acto contrario es incumplimiento','Sí, siempre por intimación judicial','Sí, salvo que la obligación sea solidaria','Sí, por carta notarial con 10 días de anticipación','Solo si se pactó mora automática','Ver síntesis: el 1158 reacciona directamente frente al acto.'],
['El art. 1158 es, estructuralmente, el espejo del:','Art. 1150','Art. 1151','Art. 1153','Art. 1156','Art. 1219','Repite el esquema del 1150 cambiando el tercero por la destrucción.'],
['¿Cuál de estos artículos del hacer NO se aplica al no hacer por remisión del 1160?','Art. 1153','Art. 1155','Art. 1156','Art. 1157','Art. 1154, primer párrafo','El 1160 no remite al 1148, al 1151 ni al 1153.'],
['Si una ley posterior obliga al deudor a realizar lo que prometió no hacer, sin culpa de las partes:','La obligación se resuelve y el deudor devuelve lo recibido (1160 y 1156)','El deudor responde por daños aunque no tuvo culpa','El acreedor conserva su derecho a exigir la abstención','La obligación se convierte en alternativa','Se aplica el 1154 segundo párrafo','Es el supuesto típico de imposibilidad de abstenerse.'],
['La «destrucción de lo ejecutado» del art. 1158 inc. 2 solo es posible cuando:','La infracción dejó un resultado material','La infracción fue instantánea','El acreedor no pidió daños','El deudor está en mora','La abstención era personalísima','Por ejemplo, una construcción o un cartel.'],
['Si el acreedor elige destruir lo ejecutado, ¿puede además pedir indemnización?','Sí, el art. 1159 la permite en todos los casos del 1158','No, la destrucción sustituye a la indemnización','Solo si la destrucción la hace el propio acreedor','Solo si hubo dolo del deudor','Solo por el costo de la demolición','Es un error frecuente pensar que se excluyen.'],
['Dejar sin efecto la obligación de no hacer (1158 inc. 3) funciona como:','Una resolución por incumplimiento a favor del acreedor','Una novación objetiva','Una condonación tácita','Una transacción','Un mutuo disenso','Libera al acreedor de su contraprestación.'],
['¿Quién prueba el incumplimiento en una obligación de no hacer?','Quien alega el incumplimiento','El deudor, que debe probar su abstención','El juez de oficio','El tercero beneficiado','Nadie: se presume','Comentario al 1229: en el no hacer, la prueba la tiene quien alega el incumplimiento.'],
['El comprador de una bodega pactó que el vendedor no abriera otra en el distrito por 2 años. El vendedor abre una y sigue operando. Lo más eficaz es:','Pedir el cierre como ejecución forzada (cese) y daños','Pedir que un tercero administre la nueva bodega','Pedir la demolición del local aunque sea alquilado','Resolver la compraventa de la primera bodega como única vía','Esperar al vencimiento de los 2 años para reclamar','1158 inc. 1 y 1159.']
];
CQ.altern=[
['El principio que recoge el art. 1161 para las obligaciones alternativas es:','Unidad de pago: el deudor cumple por completo una sola de las prestaciones','Pluralidad de pago: el deudor cumple todas las prestaciones','Integridad: el deudor cumple todas, pero en cuotas','Identidad: el deudor cumple solo la principal','Concentración automática en la prestación de mayor valor','Varias prestaciones in obligatione, una sola in solutione.'],
['Si nada se pactó, la elección en la obligación alternativa corresponde:','Al deudor','Al acreedor','A un tercero designado por el juez','Al juez','A quien primero la comunique','Art. 1162.'],
['El art. 1162 remite, para el plazo de la elección, al art.:','1144','1143','1161','1163','1240','No remite al 1143 (calidad media), sino al 1144.'],
['La elección mediante la ejecución de una de las prestaciones es válida:','Solo cuando la elección corresponde al deudor','Siempre, cualquiera sea quien elija','Solo cuando elige el acreedor','Solo cuando elige un tercero','Solo con autorización judicial','Si elige el acreedor o un tercero, el deudor no puede adelantarse ejecutando.'],
['Una vez efectuada y comunicada, la elección:','Es irrevocable','Puede revocarse dentro de 5 días','Puede revocarse si la otra parte no la aceptó','Es revocable hasta el pago','Es revocable solo por el acreedor','El 1163 regula cómo se elige; la irrevocabilidad no está en su texto: la doctrina la extrae del 1145 («la elección es irrevocable luego de ejecutada la prestación», y la comunicada surte iguales efectos).'],
['En prestaciones periódicas, la elección hecha para un período (art. 1164):','Obliga para los siguientes, salvo que otra cosa resulte de la ley, del título o de las circunstancias','Debe renovarse en cada período','Solo vale para ese período','Obliga para los siguientes solo si lo acepta el acreedor','Se presume revocada al vencer el período','Invierte la regla del Código de 1936.'],
['Eligiendo el deudor, TODAS las prestaciones se vuelven imposibles por su culpa. El deudor:','Devuelve la contraprestación e indemniza por la última prestación que se hizo imposible','Indemniza por la prestación de mayor valor','Indemniza por la que elija el acreedor','Indemniza por el promedio de todas','Queda liberado sin indemnizar','Art. 1165.1.'],
['Eligiendo el acreedor, TODAS las prestaciones se vuelven imposibles por culpa del deudor. Se indemniza:','La prestación que señale el acreedor','La última que se hizo imposible','La de mayor valor, siempre','La de menor valor','La primera que se hizo imposible','Art. 1166.1.'],
['Eligiendo el deudor, ALGUNAS prestaciones se vuelven imposibles. El deudor:','Elige entre las subsistentes','Debe cumplir la de mayor valor entre las subsistentes','Queda liberado','Indemniza la perdida y cumple otra','Pierde el derecho de elegir, que pasa al acreedor','Art. 1165.2.'],
['Eligiendo el acreedor, una prestación se vuelve imposible por culpa del deudor. El acreedor puede:','Elegir entre las subsistentes o resolver la obligación','Solo elegir entre las subsistentes','Solo resolver la obligación','Exigir la prestación perdida en especie','Exigir todas las subsistentes','Art. 1166.2; puede resolver solo porque hubo culpa del deudor.'],
['Todas las prestaciones alternativas se vuelven imposibles sin culpa de las partes:','La obligación se extingue','La obligación se concentra en la última','El deudor debe el valor de la más barata','El acreedor elige cuál indemnizar','La obligación se vuelve facultativa','Arts. 1165.3 y 1166.4.'],
['Todas las prestaciones alternativas, salvo una, son nulas o imposibles sin culpa. La obligación:','Se considera simple','Se extingue','Se vuelve facultativa','Se convierte en conjuntiva','Sigue siendo alternativa','Art. 1167: concentración anormal.'],
['La concentración «normal» de una obligación alternativa se produce por:','La elección','La imposibilidad de las demás prestaciones','La nulidad de las demás','La mora del deudor','Una sentencia judicial','La «anormal» es la del 1167.'],
['La obligación facultativa se determina (art. 1168) por:','La prestación principal','La prestación accesoria','Ambas prestaciones por igual','La elección del acreedor','La de mayor valor','Una in obligatione, otra in facultate solutionis.'],
['En la facultativa, la prestación principal se vuelve imposible por causa no imputable. El acreedor:','No puede exigir nada: la obligación se extingue aunque la accesoria sea posible','Puede exigir la accesoria','Puede exigir el valor de la principal','Puede exigir la accesoria más daños','Puede elegir entre la accesoria y el valor de la principal','Art. 1169.'],
['En la facultativa, la prestación accesoria se vuelve imposible. La obligación:','Se convierte en simple','Se extingue','Se vuelve alternativa','Se vuelve conjuntiva','Queda en suspenso','Art. 1170.'],
['Si la prestación principal de una facultativa se pierde por culpa del deudor:','La obligación se extingue y el deudor responde por daños','El deudor debe cumplir con la accesoria','El acreedor elige entre la accesoria y daños','Se vuelve simple respecto de la accesoria','El deudor queda liberado sin responsabilidad','Error frecuente: el acreedor nunca puede exigir la accesoria.'],
['En caso de duda sobre si la obligación es alternativa o facultativa:','Se presume facultativa','Se presume alternativa','Se presume conjuntiva','Decide el juez libremente','Se presume la más favorable al acreedor','Art. 1171; Osterling y Castillo critican que favorece solo al deudor.'],
['¿Quién puede exigir la prestación accesoria en una obligación facultativa?','Nadie: es solo una facultad de pago del deudor','El acreedor, si la principal es más costosa','El acreedor, previo requerimiento','El acreedor, si el deudor está en mora','Cualquiera de las partes','In facultate solutionis.'],
['Una obligación conjuntiva:','Exige cumplir todas las prestaciones; no está regulada expresamente en el Código','Se cumple con una de las prestaciones, a elección del deudor','Está regulada en los arts. 1161 a 1167','Se presume en caso de duda','Se extingue si una prestación se vuelve imposible sin culpa','Si una se vuelve imposible sin culpa, subsisten las demás.'],
['¿Puede quien elige cumplir parte de una prestación y parte de otra?','No, el art. 1162 lo prohíbe','Sí, si el valor total es el mismo','Sí, si lo acepta el acreedor tácitamente','Sí, en prestaciones periódicas','Sí, si elige un tercero','Unidad de pago.'],
['Diferencia esencial entre obligación facultativa y dación en pago:','En la facultativa la opción de pagar con otra prestación existe desde el origen; en la dación hace falta un acuerdo posterior','En la dación la opción existe desde el origen; en la facultativa hace falta acuerdo posterior','Ambas requieren el acuerdo del acreedor al pagar','La facultativa es de dar y la dación de hacer','No hay diferencia','Ver arts. 1168 y 1265.']
];
CQ.divis=[
['La divisibilidad de las obligaciones (arts. 1172 y ss.) supone:','Pluralidad de acreedores o de deudores','Un solo acreedor y un solo deudor','Pluralidad de prestaciones','Una prestación de hacer','Una prestación de dinero','Con un solo deudor rige la integridad (1220, 1221).'],
['Si hay varios deudores de una prestación divisible y la obligación no es solidaria:','Cada deudor solo debe pagar su parte','Cada deudor debe el todo','El acreedor elige a quién cobrar el todo','Cada deudor debe el todo, con beneficio de excusión','Solo el primer obligado debe pagar','Art. 1172.'],
['Según el art. 1173, el crédito o la deuda se presumen divididos:','En tantas partes iguales como acreedores o deudores, como créditos o deudas distintos e independientes','En proporción al patrimonio de cada deudor','En proporción al beneficio de cada uno','Según lo que decida el acreedor','En partes iguales, pero con responsabilidad solidaria','Presunción iuris tantum.'],
['¿Quién NO puede oponer el beneficio de división (art. 1174)?','El heredero del deudor encargado de cumplir la obligación','Cualquier codeudor mancomunado','El codeudor que no posee la cosa debida','El codeudor que pagó su parte','El codeudor insolvente','También el poseedor de la cosa debida y quien adquiere el bien que garantiza la obligación.'],
['Fuentes de la indivisibilidad según el art. 1175:','La ley, la naturaleza de la prestación o el modo en que fue considerada al constituirse','La ley, la sentencia o el contrato','La naturaleza de la prestación, exclusivamente','El pacto expreso de solidaridad','La voluntad del acreedor','Tres fuentes: ley, naturaleza y pacto.'],
['Una deuda de dinero entre varios deudores:','Es divisible por naturaleza, pero puede pactarse indivisible','Es siempre indivisible','Es siempre divisible, sin excepción','Es solidaria por ley','Es indivisible si supera cierta cuantía','Art. 1175: el modo de considerarla.'],
['En la obligación indivisible con varios acreedores, el deudor se libera (art. 1176):','Pagando a todos conjuntamente, o a uno que garantice a los demás el reembolso de su parte','Pagando a cualquiera de ellos, aunque no dé garantía','Pagando a quien lo demandó primero','Pagando al acreedor de mayor cuota','Consignando siempre judicialmente','A diferencia del 1185 (solidaridad).'],
['¿La indivisibilidad se transmite a los herederos del deudor?','Sí (art. 1177)','No, se divide entre ellos','Solo si lo pactaron','Solo si es indivisible por ley','Solo respecto de los herederos del acreedor','La solidaridad, en cambio, no se hereda (1187).'],
['La consolidación entre el acreedor y uno de los deudores de una obligación indivisible (art. 1178):','No extingue la obligación respecto de los demás; el acreedor exige la prestación reembolsando o garantizando la parte que le correspondía como codeudor','Extingue la obligación para todos','Extingue la obligación solo en la parte de los demás','Convierte la obligación en divisible','Libera a los demás sin necesidad de reembolso','Evita que el acreedor cobre dos veces.'],
['Un deudor nova con uno de los acreedores de una prestación indivisible (art. 1179). Los demás acreedores:','Pueden exigir la prestación reembolsando o garantizando la parte del acreedor que novó','Pierden su crédito','Solo pueden cobrar su parte en dinero','Quedan obligados a la nueva prestación','Pueden exigir la prestación sin reembolso alguno','Igual en compensación, condonación, consolidación y transacción.'],
['Incumplida culposamente una obligación indivisible, el codeudor que estaba dispuesto a cumplir:','Solo contribuye con la porción del valor de la prestación que le corresponde','Responde por el íntegro de la indemnización','No responde de nada','Responde solidariamente por el valor','Responde por la mitad de la indemnización','Art. 1180.'],
['Incumplida culposamente una obligación indivisible, el codeudor culpable:','Responde por el íntegro de la indemnización','Responde solo por su porción','Responde solo por el valor de la prestación, sin daños','No responde si otro también fue culpable','Responde de forma mancomunada','Art. 1180.'],
['El art. 1181 extiende a las obligaciones indivisibles:','Varias normas de la solidaridad (1184, 1188, 1192 a 1194, 1196 a 1199, 1203 y 1204)','Todas las normas de la solidaridad sin excepción','Solo las normas de la mancomunidad','Las normas de las alternativas','Ninguna norma de la solidaridad','Si la indivisible es además solidaria, rigen la solidaridad y el 1177.'],
['La diferencia de fundamento entre indivisibilidad y solidaridad es:','La indivisibilidad depende de la prestación (objetiva); la solidaridad, del vínculo (subjetiva)','La solidaridad depende de la prestación; la indivisibilidad, del vínculo','Ambas dependen de la prestación','Ambas dependen del pacto','La indivisibilidad solo nace de la ley','Solo son figuras afines.'],
['Las obligaciones mancomunadas se rigen (art. 1182) por:','Las reglas de las obligaciones divisibles','Las reglas de las indivisibles','Las reglas de la solidaridad','Las reglas de las alternativas','Ninguna regla especial','Remite a los arts. 1172 a 1174.'],
['Un solo deudor debe a un solo acreedor una prestación divisible. ¿Puede pagar por partes?','No: sin pluralidad de sujetos rige la integridad del pago','Sí, porque la prestación es divisible','Sí, si avisa con 5 días','Sí, si el monto es dinerario','Solo si consigna','Arts. 1220 y 1221.'],
['A, B y C deben a D un caballo de carrera, sin solidaridad. D demanda solo a B. B debe:','Entregar el caballo íntegro','Entregar un tercio del valor del caballo','Nada, hasta que D demande a todos','Su parte, con beneficio de división','El valor íntegro en dinero','Prestación indivisible por naturaleza (1175, 1176).'],
['En la relación interna, el codeudor de una indivisible que pagó todo:','Repite contra los demás por su parte','Repite el todo contra cualquiera','No tiene derecho de repetición','Repite solo contra el más solvente','Se convierte en acreedor solidario','Por remisión al 1203.'],
['¿Cuál es MÁS gravosa para los codeudores ante el incumplimiento culposo de uno?','La solidaridad, porque todos deben el valor solidariamente (1195)','La indivisibilidad, porque todos deben el íntegro de la indemnización','La mancomunidad, porque cada uno responde por lo suyo','Son iguales','Depende del valor de la prestación','En la indivisible los no culpables solo aportan su porción (1180).'],
['La sentencia o la mora frente a uno de los codeudores de una indivisible:','Tiene efecto personal, como en la solidaridad (1181 con 1193 y 1194)','Afecta siempre a todos','Afecta solo al acreedor','Convierte la obligación en solidaria','Extingue la indivisibilidad','Remisión del 1181.']
];
CQ.solid=[
['Según el art. 1183, la solidaridad:','No se presume; solo la ley o el título la establecen en forma expresa','Se presume cuando varios deudores firman el mismo documento','Se presume en las obligaciones mercantiles del Código Civil','Puede crearla el juez en la sentencia','Se presume si la prestación es indivisible','La regla es la mancomunidad.'],
['El deudor de una obligación con solidaridad activa (art. 1185) puede pagar:','A cualquiera de los acreedores solidarios, aun cuando hubiese sido demandado solo por alguno','Solo al acreedor que lo demandó','A cualquiera, mientras ninguno lo haya demandado','A todos conjuntamente','Al acreedor de mayor cuota','El Código de 1984 eliminó el principio de prevención del de 1936.'],
['El acreedor de una obligación solidaria pasiva (art. 1186):','Puede dirigirse contra cualquiera o contra todos, y las reclamaciones contra uno no impiden las posteriores contra los demás','Debe dirigirse primero contra el deudor principal','Debe demandar a todos conjuntamente','Pierde la acción contra los demás si demanda a uno','Solo puede cobrar a cada uno su parte','Mientras no se pague todo.'],
['Muere un codeudor solidario. Sus herederos (art. 1187):','Se dividen la deuda en proporción a sus participaciones en la herencia','Responden cada uno por el total','Responden solidariamente entre sí por la cuota del causante','Quedan liberados','Responden solo con los bienes propios de cada heredero','La solidaridad no se hereda, salvo indivisibilidad (1177).'],
['La novación entre el acreedor y un codeudor solidario sobre la totalidad de la deuda (art. 1188):','Extingue la obligación respecto de los demás codeudores','Solo extingue la parte del codeudor que novó','No afecta a los demás codeudores','Convierte a los demás en deudores mancomunados','Exige el asentimiento de todos los codeudores','Igual la compensación, la condonación y la transacción sobre el total.'],
['Si el acreedor condona solo la parte de un codeudor solidario (art. 1189):','Los demás quedan liberados solo en cuanto a esa parte','Los demás quedan liberados totalmente','Los demás siguen debiendo el total','La obligación se vuelve mancomunada','La condonación es nula','Si además es indivisible, el 1189 no se aplica.'],
['La consolidación en uno de los codeudores solidarios (art. 1191):','Solo extingue la obligación en la parte de ese codeudor','Extingue toda la obligación','No produce efecto alguno','Convierte a ese codeudor en acreedor solidario de los demás por el total','Libera a todos si es parcial','Relaciones internas.'],
['A un codeudor solidario se le pueden oponer (art. 1192):','Las excepciones personales y las comunes a todos','Solo las excepciones comunes','Solo las excepciones personales','Las excepciones personales de cualquier codeudor','Ninguna excepción','Las personales de otro no.'],
['La sentencia dictada en el juicio entre el acreedor y un deudor solidario (art. 1193):','No surte efecto contra los demás codeudores','Surte efecto contra todos','Surte efecto contra todos solo si es condenatoria','Surte efecto contra todos si fueron notificados','Convierte la obligación en mancomunada','Concordar con la cosa juzgada y la intervención de terceros.'],
['La constitución en mora de un codeudor solidario (art. 1194):','No surte efecto respecto de los demás','Constituye en mora a todos','Constituye en mora a todos si la intimación es judicial','Constituye en mora a todos si la deuda es dineraria','Libera a los demás','Efecto personal.'],
['Un codeudor solidario hace imposible la prestación por su culpa (art. 1195). Los demás:','Siguen obligados solidariamente al valor de la prestación; los daños solo los paga el culpable','Quedan liberados','Pagan el valor y los daños solidariamente','Pagan solo su parte del valor','Pagan solo los daños','Excedente indemnizatorio: solo los responsables.'],
['Los actos con que el acreedor interrumpe la prescripción contra un deudor solidario (art. 1196):','Surten efecto respecto de los demás','Solo afectan a ese deudor','Afectan a los demás solo si son judiciales','Afectan a los demás solo si son notificados','Suspenden la prescripción de los demás','Excepción a la regla de efectos personales.'],
['La suspensión de la prescripción respecto de un codeudor solidario (art. 1197):','No surte efecto para los demás','Surte efecto para todos','Surte efecto para todos si es por incapacidad','Interrumpe la de los demás','Extingue la solidaridad','Las causas de suspensión son personales.'],
['Un codeudor solidario renuncia a la prescripción ya ganada (art. 1198):','No surte efecto para los demás, y quien renunció no puede repetir contra los liberados por prescripción','Surte efecto para todos','No surte efecto para los demás, pero puede repetir contra ellos','Es nula','Interrumpe la prescripción de todos','Efecto personal.'],
['El reconocimiento de la deuda por un codeudor solidario (art. 1199):','No produce efecto respecto de los demás codeudores','Interrumpe la prescripción para todos','Obliga a todos al pago inmediato','Nova la obligación','Libera a los demás','En la solidaridad activa, el reconocimiento ante un acreedor favorece a los otros.'],
['El acreedor renuncia a la solidaridad en favor de un codeudor (art. 1200):','Conserva la acción solidaria contra los demás','Pierde la solidaridad respecto de todos','Libera totalmente al favorecido','Debe reducir la deuda a la parte de los demás','Convierte la obligación en indivisible','Renuncia individual, no general.'],
['El acreedor renunció a la solidaridad respecto de A; luego B resulta insolvente. La parte de B (art. 1201):','Se reparte a prorrata entre todos los codeudores, incluido A','Se reparte entre los demás, excluido A','La soporta el acreedor','La soporta solo el codeudor que pague','Se extingue','El liberado de la solidaridad no lo es de la insolvencia ajena.'],
['El acreedor recibe sin reserva de un codeudor su parte de los intereses vencidos (art. 1202):','Pierde contra él la acción solidaria por el saldo vencido, pero la conserva para los futuros','Pierde toda la solidaridad frente a todos','Pierde la solidaridad frente a ese codeudor también para el futuro','No pierde nada','Pierde el derecho a los intereses futuros','De ahí la reserva de solidaridad en los recibos.'],
['En las relaciones internas (art. 1203), la obligación solidaria:','Se divide entre los codeudores en partes que se presumen iguales, salvo que se contrajo en interés exclusivo de alguno','Se mantiene solidaria entre los codeudores','Se divide en proporción al patrimonio de cada uno','La soporta íntegramente quien pagó','Se divide según el orden de firma','Presunción iuris tantum.'],
['Tres codeudores solidarios deben S/ 90,000; A paga todo y C es insolvente. A puede cobrar a B:','S/ 45,000','S/ 30,000','S/ 60,000','S/ 90,000','S/ 15,000','B debe su tercio más la mitad de la cuota de C (1203, 1204).'],
['¿Se excluye la solidaridad porque los codeudores estén obligados con modalidades diferentes (plazo, condición)?','No (art. 1184); pero la obligación sujeta a condición o plazo suspensivo no es exigible hasta que se cumpla o venza','Sí, siempre','Sí, si un deudor tiene plazo y otro no','No, y además todos pueden ser demandados de inmediato','Solo si lo pactaron expresamente','Art. 1184.']
];
CQ.cesion=[
['El reconocimiento de una obligación (art. 1205):','Es declarativo: admite una obligación preexistente sin modificarla','Crea una nueva obligación','Nova la obligación anterior','Confirma un acto anulable','Extingue la obligación primitiva','No es novación (1277) ni confirmación (230).'],
['Si para constituir la obligación se exigió una forma, el reconocimiento entre vivos:','Debe hacerse en esa misma forma','Puede hacerse en cualquier forma','Debe hacerse por escritura pública siempre','Debe hacerse por testamento','Debe inscribirse','Art. 1205.'],
['¿Quién realiza el reconocimiento del art. 1205?','El deudor','El acreedor','Cualquiera de las partes','Un tercero interesado','El juez','Es acto del deudor.'],
['Efecto práctico principal del reconocimiento, además de la prueba:','Interrumpe la prescripción (art. 1996 inc. 1)','Suspende la prescripción','Constituye en mora al deudor','Convierte la deuda en solidaria','Extingue las garantías','Art. 1996 inc. 1.'],
['La cesión de derechos requiere el asentimiento del deudor cedido:','No (art. 1206), salvo pacto de no cesión u obligación intuitu personae respecto del acreedor','Sí, siempre','Sí, si el crédito supera cierta cuantía','Sí, si hay garantías','Solo si la cesión es gratuita','Basta comunicársela para que le sea oponible.'],
['La forma de la cesión de derechos (art. 1207) es:','Escrita, bajo sanción de nulidad','Escritura pública, bajo sanción de nulidad','Escrita, solo como prueba','Libre','Inscripción registral obligatoria','Forma ad solemnitatem.'],
['¿Pueden cederse derechos litigiosos?','Sí (art. 1208)','No, nunca','Solo con autorización del juez','Solo si el deudor consiente','Solo después de la sentencia','El cesionario asume las resultas del proceso.'],
['¿Puede cederse el derecho a una herencia futura?','No: solo la herencia ya causada (art. 1209; 678 y 1405)','Sí, por escrito','Sí, con consentimiento del causante','Sí, entre herederos forzosos','Sí, si se inscribe','El pacto sobre herencia futura es nulo.'],
['El pacto que prohíbe la cesión es oponible al cesionario de buena fe (art. 1210):','Si consta en el instrumento constitutivo de la obligación o se prueba que el cesionario lo conocía','Siempre','Nunca','Solo si se inscribió','Solo si el deudor lo comunicó por carta notarial','Protege la circulación del crédito.'],
['La cesión comprende (art. 1211):','Los privilegios, las garantías reales y personales y los accesorios, salvo pacto','Solo el capital','El capital y los intereses, sin garantías','Solo las garantías personales','Las garantías solo si el garante consiente','La prenda en poder del cedente se entrega al cesionario.'],
['Salvo pacto, el cedente garantiza (art. 1212):','La existencia y exigibilidad del derecho cedido','La solvencia del deudor','La existencia, pero no la exigibilidad','La solvencia futura del deudor','Nada','Nomen verum.'],
['Si el cedente garantiza la solvencia del deudor (art. 1213), responde:','Hasta lo recibido, más intereses y gastos de la cesión y de la ejecución, salvo pacto','Por el valor nominal del crédito','Por el doble de lo recibido','Solo por los intereses','Ilimitadamente','Nomen bonum, solo si se pacta.'],
['En la cesión por ministerio de la ley (art. 1214), el cedente:','No responde de la realidad del derecho ni de la solvencia del deudor','Responde de la existencia del derecho','Responde de la solvencia','Responde solo si actuó de mala fe','Responde de todo','Cesión legal inter vivos.'],
['La cesión produce efecto contra el deudor cedido (art. 1215):','Desde que este la acepta o le es comunicada fehacientemente','Desde que se firma el contrato de cesión','Desde que se inscribe','Desde que el cesionario la publica','Desde que el deudor paga','La aceptación no es requisito de validez.'],
['El deudor que, antes de la comunicación, paga al cedente (art. 1216):','Queda liberado, salvo que el cesionario pruebe que el deudor conocía la cesión','Nunca queda liberado','Queda liberado siempre','Queda liberado solo si el pago fue parcial','Debe pagar dos veces','Regla implícita: el pago de buena fe al cedente libera.'],
['Si un crédito se cede dos veces, hoy prevalece:','La cesión inscrita en el registro de garantías mobiliarias (SIGM), pues el art. 1217 fue derogado','La primera comunicada al deudor (art. 1217)','La primera celebrada','La de mayor precio','La que elija el deudor','Ley 28677 y D. Leg. 1400.'],
['¿La cesión interrumpe la prescripción del crédito?','No: el cambio de acreedor es irrelevante para la prescripción','Sí, siempre','Sí, desde la comunicación al deudor','Sí, si el deudor la acepta','Solo si es gratuita','Sí la interrumpe el reconocimiento del deudor.'],
['¿Qué figura cambia de acreedor como efecto de un pago y limita el cobro a lo pagado?','La subrogación','La cesión de derechos','La novación subjetiva activa','La delegación','El reconocimiento','La cesión puede ser especulativa; la subrogación no.'],
['¿Qué figura cambia de acreedor, extingue la obligación y requiere asentimiento del deudor?','La novación por cambio de acreedor (art. 1280)','La cesión de derechos','La subrogación legal','El reconocimiento','La consolidación','En la cesión la obligación no se extingue.'],
['Según el art. 1218, la obligación se transmite a los herederos:','Salvo que sea inherente a la persona, lo prohíba la ley o se haya pactado en contrario','Siempre, sin excepción','Nunca','Solo si es de dar','Solo si consta por escrito','Transmisibilidad mortis causa.'],
['La acción subrogatoria u oblicua del art. 1219 inc. 4 permite al acreedor:','Ejercer los derechos del deudor que este omite, salvo los inherentes a su persona','Cobrar directamente al tercero para sí, sin concurrencia','Ceder el crédito sin comunicación','Anular los actos del deudor','Constituir en mora al tercero','Lo cobrado entra al patrimonio del deudor.']
];
CQ.pago=[
['El art. 1220 consagra el principio de:','Integridad del pago','Identidad del pago','Oportunidad del pago','Buena fe en el pago','Nominalismo','La identidad está en el art. 1132.'],
['Salvo ley o pacto, el acreedor que recibe una oferta de pago parcial (art. 1221):','Puede rechazarla sin incurrir en mora','Debe aceptarla y reclamar el saldo','Debe aceptarla si es más de la mitad','Incurre en mora si la rechaza','Debe consignarla','Si la deuda es en parte líquida y en parte ilíquida, puede exigir la líquida.'],
['Si la deuda es en parte líquida y en parte ilíquida (art. 1221):','El acreedor puede exigir el pago de la parte líquida','El deudor puede imponer el pago de la parte líquida','Nada es exigible hasta liquidar todo','El juez debe liquidar antes cualquier pago','La parte ilíquida se extingue','La excepción favorece al acreedor.'],
['Un tercero sin interés paga sin asentimiento del deudor (art. 1222). Puede exigir al deudor:','Aquello en que el pago le fue útil','Todo lo pagado más intereses','Todo lo pagado, subrogándose en las garantías','Nada','La mitad de lo pagado','La utilidad se mide respecto del deudor.'],
['Quien de buena fe recibió bienes consumibles o dinero de quien no podía pagar (art. 1223):','Solo devuelve lo que no hubiese consumido o gastado','Devuelve todo con intereses','No devuelve nada','Devuelve el doble','Devuelve todo, sin intereses','Aptitud legal para pagar.'],
['El pago es válido (art. 1224) si se hace:','Al acreedor o al designado por el juez, la ley o el propio acreedor, salvo ratificación o aprovechamiento en otro caso','A cualquier persona que exhiba el título','Solo al acreedor en persona','Al acreedor o a cualquier familiar suyo','A quien designe el deudor','Destinatario del pago.'],
['El pago al acreedor aparente (art. 1225) libera al deudor si:','Quien cobra estaba en posesión del derecho de cobrar y el deudor pagó de buena fe','El deudor pagó, aunque supiera que no era el acreedor','Quien cobra exhibió un título falsificado','El verdadero acreedor lo ratifica después','Se pagó ante notario','Ejemplos: heredero aparente, cedente antes de la notificación.'],
['El portador de un recibo (art. 1226):','Se reputa autorizado para cobrar, salvo que las circunstancias se opongan','Nunca está autorizado sin poder notarial','Está autorizado sin excepción','Solo está autorizado si es familiar del acreedor','Solo puede cobrar intereses','Presunción iuris tantum.'],
['El pago hecho a un incapaz sin asentimiento de su representante (art. 1227):','No extingue la obligación, salvo en la parte que se pruebe útil al incapaz','Extingue la obligación siempre','Es nulo y no produce efecto alguno','Extingue la obligación si el incapaz es mayor de 16 años','Extingue la obligación si se pagó ante testigos','Leer con el D. Leg. 1384.'],
['El pago hecho después de la notificación judicial para no verificarlo (art. 1228):','No extingue la obligación','Extingue la obligación si se hizo de buena fe','Extingue la obligación si el acreedor lo recibe','Es válido si es parcial','Libera al deudor frente al embargante','Puede tener que pagar de nuevo.'],
['La prueba del pago corresponde (art. 1229) a:','Quien pretende haberlo efectuado','El acreedor','El juez de oficio','Quien niega el pago','Ambas partes por igual','Medio usual: el recibo; se admite cualquier medio.'],
['Si el acreedor no otorga recibo (art. 1230), el deudor:','Puede retener el pago','Debe pagar igual y probar por testigos','Debe consignar inmediatamente','Queda liberado sin pagar','Puede pagar solo la mitad','Derecho de retención.'],
['El recibo de la última cuota de una obligación periódica (art. 1231):','Hace presumir el pago de las anteriores, salvo prueba en contrario','Prueba de modo absoluto el pago de las anteriores','No dice nada sobre las anteriores','Extingue las anteriores aunque no se hayan pagado','Solo prueba el pago de esa cuota','Presunción iuris tantum.'],
['El recibo de pago del capital sin reserva de intereses (art. 1232):','Hace presumir el pago de los intereses','Extingue los intereses de pleno derecho','Prueba que no se pactaron intereses','Obliga a pagar intereses dobles','No produce presunción alguna','Presunción iuris tantum.'],
['La entrega de títulos valores que son órdenes o promesas de pago (art. 1233):','Solo extingue la obligación primitiva cuando se pagan o se perjudican por culpa del acreedor, salvo pacto','Extingue la obligación primitiva desde la entrega','Nova la obligación primitiva','Extingue la obligación primitiva si el título es aceptado','Suspende para siempre la acción causal','Regla pro solvendo.'],
['Una deuda en moneda nacional, por el principio nominalista (art. 1234):','No puede pagarse en moneda distinta ni en cantidad diferente al monto nominal pactado','Se paga ajustada a la inflación','Se paga en dólares si el deudor quiere','Se reajusta según el índice del BCRP automáticamente','Se paga al valor del día del pago','Las partes pueden pactar reajustes (1235).'],
['Cuando debe restituirse el valor de una prestación (art. 1236), se calcula:','Al día del pago, salvo ley o pacto distinto','Al día en que nació la obligación','Al día de la demanda','Al día de la mora','Al día de la sentencia','Deudas de valor (Ley 26598).'],
['Una deuda en dólares, sin pacto expreso de pago en esa moneda, puede pagarse (art. 1237):','En moneda nacional al tipo de cambio de venta del día y lugar del vencimiento','En moneda nacional al tipo de cambio de compra del día del pago','Solo en dólares','En moneda nacional al tipo de cambio que elija el deudor','En moneda nacional al tipo de cambio de venta del día de la celebración','Si hay retraso, el acreedor elige la fecha del tipo de cambio.'],
['Salvo estipulación, ley, naturaleza o circunstancias, el pago se hace (art. 1238):','En el domicilio del deudor','En el domicilio del acreedor','En el lugar de celebración del contrato','Donde elija el acreedor','En el juzgado','Si hay varios lugares designados, elige el acreedor.'],
['Si el deudor cambia el domicilio que era el lugar de pago (art. 1239):','El acreedor puede exigir el pago en el primero o en el nuevo','El pago debe hacerse en el nuevo','El pago debe hacerse en el primero','El acreedor debe ir al nuevo, a costa del deudor','La obligación se vuelve exigible en el domicilio del acreedor','Concordar con el art. 40.'],
['Los gastos que ocasione el pago (art. 1241) son de cuenta de:','El deudor','El acreedor','Ambos por mitades','Quien elija el juez','Quien los genere','Los de celebración del contrato se dividen por mitades (1364).'],
['Sin plazo designado, el acreedor puede exigir el pago (art. 1240):','Inmediatamente después de contraída la obligación, salvo excepciones como el plazo judicial del 182 o el mutuo (1656)','A los 30 días siempre','A los 10 días de intimar','Solo tras fijación judicial','Al año','En el mutuo sin plazo, a los 30 días de la entrega.']
];
CQ.interes=[
['El interés es compensatorio cuando (art. 1242):','Constituye la contraprestación por el uso del dinero o de cualquier otro bien','Indemniza la mora en el pago','Lo fija el BCRP como tasa legal','Se capitaliza','Se pacta después de contraída la obligación','El moratorio indemniza la mora.'],
['La tasa máxima del interés convencional compensatorio y moratorio la fija (art. 1243):','El Banco Central de Reserva del Perú','La SBS','El Poder Ejecutivo por decreto','El juez en cada caso','Las partes libremente','Desde la Ley 31143 también para ciertos créditos del sistema financiero.'],
['Si se cobra un interés que excede la tasa máxima (art. 1243):','El exceso se devuelve o se imputa al capital, a voluntad del deudor','Todo el pacto de intereses es nulo','El contrato entero es nulo','El exceso se devuelve, a voluntad del acreedor','El exceso queda como pago indebido prescrito','Nulidad parcial.'],
['La tasa del interés legal la fija (art. 1244):','El BCRP','El Congreso','La SBS','El juez','El Indecopi','TIPMN y TIPMEX.'],
['Si debe pagarse interés pero no se fijó la tasa (art. 1245):','Se paga el interés legal','No se paga interés','Se paga la tasa máxima convencional','Lo fija el juez','Se paga el promedio del mercado','No crea intereses donde no se pactaron.'],
['Si no se pactó interés moratorio (art. 1246), por la mora se debe:','El interés compensatorio pactado y, en su defecto, el legal','Solo el interés legal','Nada','El doble del compensatorio','La tasa máxima convencional','Concordar con el 1324.'],
['En las obligaciones no pecuniarias, el interés se calcula (art. 1247):','Sobre el valor de los bienes en la plaza donde deba pagarse, al día siguiente del vencimiento','Sobre el valor al día de celebración','Sobre el valor al día de la demanda','Sobre el valor fijado por el acreedor','No hay intereses en esas obligaciones','O por peritos si el bien pereció.'],
['Si la obligación consiste en títulos valores, el interés (art. 1248):','Es igual a la renta que devenguen o, a falta de ella, al interés legal','Es siempre el legal','Es el máximo convencional','No se debe','Lo fija la bolsa','Si se aplica el interés legal, el valor del título se fija por su cotización en bolsa o, en su defecto, por su valor en plaza al día siguiente del vencimiento.'],
['El pacto de capitalización de intereses al momento de contraer la obligación (art. 1249):','Está prohibido, salvo en cuentas mercantiles, bancarias o similares','Es válido si consta por escrito','Es válido entre comerciantes','Es válido si no supera la tasa máxima','Está prohibido sin excepción','Norma de orden público.'],
['Es válido el convenio de capitalización de intereses (art. 1250) si:','Se celebra por escrito después de contraída la obligación y hay no menos de un año de atraso en el pago de intereses','Se celebra verbalmente con seis meses de atraso','Se celebra por escrito al contraer la obligación','Se celebra por escritura pública en cualquier momento','Lo autoriza el juez','Solo alcanza a intereses ya devengados.'],
['Una cláusula de anatocismo nula en un préstamo entre particulares:','Solo anula esa cláusula; el préstamo y los intereses simples subsisten','Anula todo el préstamo','Anula los intereses, pero no el capital','Convierte la deuda en sin intereses','Obliga a devolver el doble','Nulidad parcial.'],
['¿Exige probar el daño el interés moratorio legal en una deuda de dinero?','No: se devenga desde la mora sin prueba del daño (art. 1324)','Sí, siempre','Sí, si supera la tasa legal','Solo si hay cláusula penal','Solo si el acreedor es comerciante','Solo el daño ulterior pactado se prueba.'],
['«Tasa de interés legal» e «intereses legales» son:','Conceptos distintos: la primera la fija el BCRP; los segundos los impone la ley en ciertos supuestos','Sinónimos','La misma tasa con distinto plazo','Ambos fijados por el juez','Ambos pactados por las partes','Error frecuente.'],
['Préstamo al 2 % mensual compensatorio, sin moratorio pactado. Tras la mora:','Sigue corriendo el 2 % como interés por la mora','Corre solo el interés legal','Corre el 4 % mensual','No corre interés alguno','Corre la tasa máxima del BCRP','Art. 1246.'],
['La Ley 31143 (2021):','Facultó al BCRP a fijar topes para créditos de consumo, de bajo monto y a mypes del sistema financiero','Derogó el art. 1243','Prohibió los intereses moratorios','Fijó la tasa legal en 2 % anual','Permitió el anatocismo entre particulares','Circular 0008-2021-BCRP.'],
['¿Puede el acreedor elegir entre devolver o imputar al capital el exceso de intereses?','No: la elección corresponde al deudor (art. 1243)','Sí, siempre','Sí, si el deudor está en mora','Sí, si el pacto lo dice','La decide el juez','Protege al deudor.'],
['El interés moratorio pactado que supera la tasa máxima:','Vale hasta el tope y el exceso se devuelve o imputa al capital','Es nulo y se sustituye por cero','Vale íntegramente','Se convierte en cláusula penal','Se reduce a la mitad','Art. 1243 cubre compensatorio y moratorio.'],
['El art. 1245 aplicado a una deuda dineraria sin pacto de intereses significa que:','No hay interés compensatorio; solo habrá interés legal por la mora (1324)','Se debe interés legal desde el nacimiento de la deuda','Se debe la tasa máxima','No se debe interés ni siquiera por la mora','El juez fija el interés','El 1245 solo suple la tasa de un interés pactado sin tasa.'],
['Las cuentas mercantiles y bancarias, respecto del anatocismo:','Son la excepción que permite pactarlo al contraer la obligación','Están sujetas a la misma prohibición','Requieren un año de atraso','Requieren autorización judicial','Solo pueden capitalizar intereses moratorios','Art. 1249.'],
['El interés compensatorio pactado en dólares sin tasa fijada se paga:','Al interés legal en moneda extranjera fijado por el BCRP','Al interés legal en moneda nacional','A la tasa máxima en soles','A cero','A la tasa que elija el acreedor','Arts. 1244 y 1245; el BCRP fija tasas en ambas monedas.']
];
CQ.consig=[
['Para que la consignación libere al deudor (art. 1251) se requiere:','Ofrecimiento previo o puesta a disposición en la forma pactada, y mora del acreedor o negativa injustificada a recibir','Solo el depósito judicial de lo debido','Ofrecimiento previo y aceptación del acreedor','Mora del deudor y depósito','Negativa del acreedor, sin necesidad de ofrecimiento','Dos requisitos concurrentes.'],
['Se entiende que hay negativa tácita del acreedor (art. 1251) en casos como:','Respuestas evasivas, inconcurrencia al lugar pactado o negativa a entregar recibo','Silencio de un día ante el ofrecimiento','Aceptación con reservas','Pedido de prórroga','Rechazo de un pago parcial','El rechazo de un pago parcial es legítimo (1221).'],
['El ofrecimiento de pago es judicial (art. 1252), entre otros, cuando:','El acreedor es desconocido, incierto, ausente o carece de capacidad sin representante, curador o apoyo','El monto supera 10 UIT','El acreedor vive en otro distrito','El deudor lo prefiere','La deuda es en dólares','También si se pactó, si no hay forma de pago o el crédito es litigioso.'],
['El ofrecimiento extrajudicial por carta notarial, si la fecha de cumplimiento está determinada, debe hacerse con anticipación no menor de:','5 días','10 días','3 días','15 días','30 días','Art. 1252.'],
['Si la fecha de cumplimiento NO está determinada, la carta notarial del ofrecimiento extrajudicial debe enviarse con anticipación no menor de:','10 días anteriores a la fecha de cumplimiento que señale el deudor','5 días anteriores a cualquier fecha','15 días desde la celebración','3 días hábiles','30 días calendario','Art. 1252.'],
['El ofrecimiento judicial de pago y la consignación se tramitan (art. 1253) como:','Proceso no contencioso','Proceso de conocimiento','Proceso abreviado','Proceso sumarísimo, siempre','Proceso único de ejecución','La oposición va al proceso contencioso que corresponda.'],
['La oposición al ofrecimiento extrajudicial o a la consignación se tramita:','En el proceso contencioso que corresponda','En el mismo proceso no contencioso','Ante notario','Ante el BCRP','No cabe oposición','Art. 1253.'],
['El pago por consignación es válido con efecto retroactivo a la fecha del ofrecimiento (art. 1254) cuando:','El acreedor no se opone dentro de 5 días de emplazado o su oposición es desestimada con cosa juzgada','El acreedor no se opone dentro de 10 días','El juez admite el depósito','El acreedor retira el depósito','Pasan 30 días sin respuesta','Efecto retroactivo.'],
['El ofrecimiento judicial se entiende efectuado (art. 1254):','En la fecha del emplazamiento','En la fecha del depósito','En la fecha de la sentencia','En la fecha de la demanda','En la fecha del vencimiento','El extrajudicial, cuando se pone en conocimiento del acreedor.'],
['El deudor puede desistirse y retirar el depósito (art. 1255):','Antes de la aceptación del acreedor o, si hay oposición, mientras no se desestime con cosa juzgada','En cualquier momento, incluso tras la sentencia','Nunca','Solo con autorización del acreedor','Solo dentro de 5 días','También el tercero que consignó.'],
['¿La consignación es requisito para que el acreedor esté en mora?','No: la mora del acreedor se constituye por el rechazo o la falta de cooperación (1338); la consignación es el medio de liberarse','Sí, siempre','Sí, si la deuda es de dinero','Sí, si hubo ofrecimiento judicial','Solo si lo pactaron','Sistema de ofertas reales.'],
['El D. Leg. 1384 modificó el art. 1252 para incluir como supuesto de ofrecimiento judicial:','Al acreedor sin capacidad que no tiene representante, curador o apoyo','Al acreedor extranjero','Al acreedor persona jurídica','Al acreedor que vive en el extranjero','Al acreedor menor de 18 años, solo','Régimen de apoyos.'],
['¿Procede la consignación de una parte de la deuda que el acreedor rechazó legítimamente?','No: el rechazo de un pago parcial es legítimo y no habilita la consignación','Sí, siempre','Sí, si es más de la mitad','Sí, si es dinero','Sí, con autorización notarial','Art. 1221.'],
['Si el acreedor rechaza la renta para luego demandar desalojo y el inquilino consigna sin oposición, el inquilino:','Pagó desde la fecha del ofrecimiento y no estuvo en mora','Pagó desde la fecha del depósito, con mora previa','No pagó hasta que el arrendador retire el depósito','Pagó solo si el juez lo declara','Debe además intereses moratorios','Art. 1254.'],
['Si el pago puede hacerse en la forma pactada, el primer presupuesto del 1251 se cumple con:','Poner la prestación a disposición del acreedor en la forma pactada','Consignar directamente sin aviso','Enviar un correo sin fecha','Esperar a que el acreedor la reclame','Pedir autorización judicial','Art. 1251 inc. 1.'],
['El crédito litigioso, respecto del ofrecimiento de pago:','Es un supuesto de ofrecimiento judicial','Impide ofrecer el pago','Permite solo el ofrecimiento extrajudicial','Obliga a consignar ante notario','Suspende la obligación','Art. 1252.'],
['La consignación beneficia al deudor porque:','Le permite liberarse y evitar su propia mora frente a la falta de cooperación del acreedor','Le permite pagar menos de lo debido','Le permite cambiar la prestación','Suspende los intereses compensatorios pactados para siempre','Le permite elegir al acreedor','El pago es deber y derecho del deudor.'],
['Si el acreedor se opone y su oposición está pendiente, el efecto liberatorio:','No es definitivo hasta que la oposición se desestime con cosa juzgada','Es inmediato desde el depósito','Es inmediato desde el ofrecimiento','Se pierde para siempre','Depende del notario','Art. 1254.'],
['El ofrecimiento extrajudicial se entiende efectuado (art. 1254):','Desde que es puesto en conocimiento del acreedor','Desde que se redacta la carta','Desde que se deposita lo debido','Desde el vencimiento','Desde la sentencia','El judicial, desde el emplazamiento.'],
['¿Quién puede consignar además del deudor?','El tercero que paga por él, que también puede desistirse','Nadie más','Solo el fiador','Solo el codeudor solidario','Solo el juez','Comentario al art. 1255 en relación con el 1222.']
];
CQ.imput=[
['La imputación por el deudor (art. 1256) procede cuando tiene varias obligaciones:','De la misma naturaleza, con prestaciones fungibles y homogéneas, frente a un solo acreedor','De cualquier naturaleza frente a varios acreedores','Solo de dinero frente a varios acreedores','No vencidas frente a un solo acreedor','Indivisibles frente a varios acreedores','Requisitos de la imputación.'],
['El deudor debe indicar la imputación (art. 1256):','Al pagar o, en todo caso, antes de aceptar el recibo del acreedor','Dentro de los 5 días siguientes al pago','Al vencimiento de la última deuda','En la demanda','Al año del pago','Luego pierde la oportunidad.'],
['Sin asentimiento del acreedor, el deudor NO puede imputar el pago:','Parcialmente, ni a una deuda ilíquida o no vencida','A la deuda más antigua','A la deuda menos garantizada','A una deuda vencida y líquida','A la deuda más onerosa','Art. 1256.'],
['Quien debe capital, gastos e intereses no puede, sin asentimiento del acreedor (art. 1257):','Aplicar el pago al capital antes que a los gastos, ni a estos antes que a los intereses','Aplicar el pago a los intereses antes que al capital','Aplicar el pago a los gastos antes que al capital','Aplicar el pago a los intereses antes que a los gastos','Imputar el pago a ninguno de esos conceptos','Orden: intereses, gastos, capital.'],
['El orden de aplicación del pago que impone el art. 1257 frente al acreedor es:','Intereses, gastos y capital','Gastos, intereses y capital','Capital, intereses y gastos','Capital, gastos e intereses','Intereses, capital y gastos','Error frecuente: la síntesis del proyecto lo invertía.'],
['La imputación hecha por el acreedor (art. 1258) vale si:','El deudor no imputó y aceptó un recibo del acreedor que aplica el pago a una deuda, salvo causa que impida esa imputación','El acreedor la comunica dentro de 5 días','El acreedor la decide siempre que haya varias deudas','El deudor no la impugna en 30 días','El juez la aprueba','Imputación por el acreedor.'],
['¿Quién tiene prioridad para imputar el pago?','El deudor','El acreedor','La ley','El juez','El que pague los gastos','El acreedor imputa solo si el deudor no lo hizo.'],
['A falta de imputación por el deudor y el acreedor, el pago se aplica primero a la deuda (art. 1259):','Menos garantizada','Más garantizada','Más antigua','De mayor monto','Más onerosa','Imputación legal escalonada.'],
['Entre deudas igualmente garantizadas, la imputación legal se dirige a la:','Más onerosa para el deudor','Más antigua','De mayor monto','De menor monto','Que elija el acreedor','Art. 1259.'],
['Entre deudas igualmente garantizadas y onerosas, la imputación legal se dirige a la:','Más antigua','Más reciente','De mayor monto','Que elija el deudor','Proporcional desde el inicio','Art. 1259.'],
['Si no puede aplicarse ninguna regla del art. 1259:','El pago se imputa proporcionalmente','El pago se imputa a la última deuda','Elige el acreedor','Decide el juez','El pago se devuelve','Imputación proporcional.'],
['¿Qué significa «deuda más onerosa»?','La que impone más cargas al deudor, como una mayor tasa de interés','La de mayor monto','La más antigua','La que tiene garantía real','La que vence primero','No confundir con monto.'],
['El deudor que no protestó el recibo con imputación del acreedor puede impugnarla si:','Existe causa que impide practicarla, como deuda ilíquida, no vencida, ya pagada o inexistente','Nunca','Siempre, dentro de un año','Solo si el acreedor actuó de mala fe','Solo si la deuda era de dinero','Art. 1258.'],
['Ana debe S/ 5,000 con hipoteca y S/ 5,000 sin garantía, vencidas e iguales en lo demás. Paga S/ 5,000 sin imputar. Se extingue:','La deuda sin garantía','La deuda hipotecaria','Mitad de cada una','La más antigua','La que elija el acreedor después','Menos garantizada.'],
['Dos deudas iguales en garantía: una al 1 % mensual y otra al 3 % mensual. Pago sin imputar. Se aplica a:','La del 3 % mensual','La del 1 % mensual','Proporcionalmente','La más antigua','La de menor monto','Más onerosa.'],
['El favor debitoris en la imputación legal se manifiesta en que:','El orden legal busca liberar al deudor de las deudas que más lo perjudican','El acreedor siempre elige','El capital se paga primero','Los intereses se condonan','El juez puede reducir la deuda','Por eso la doctrina lo considera coherente.'],
['¿Puede el deudor imputar a una deuda no vencida sin asentimiento del acreedor?','No (art. 1256)','Sí, siempre','Sí, si paga más intereses','Sí, si es la más antigua','Sí, si el plazo es a su favor','Protege el plazo del acreedor.'],
['La imputación requiere que las prestaciones sean:','Fungibles y homogéneas','Indivisibles','De hacer','Solidarias','Infungibles','Art. 1256.'],
['El pago de S/ 1,000 cuando se deben S/ 200 de intereses, S/ 100 de gastos y S/ 5,000 de capital se aplica, sin acuerdo:','S/ 200 a intereses, S/ 100 a gastos y S/ 700 a capital','S/ 1,000 a capital','S/ 100 a gastos, S/ 200 a intereses y S/ 700 a capital, en ese orden','S/ 700 a capital y el resto a intereses','Proporcionalmente','Art. 1257.'],
['La imputación legal es:','Supletoria y escalonada','Imperativa e invariable','Facultativa del juez','Exclusiva del acreedor','Proporcional desde el inicio','Solo opera a falta de imputación de las partes.']
];
CQ.subrog=[
['Opera de pleno derecho la subrogación (art. 1260) a favor de:','Quien paga una deuda a la que estaba obligado indivisible o solidariamente con otros','El tercero no interesado que paga con aprobación del deudor','El tercero que paga y a quien el acreedor sustituye por acuerdo','El mutuante del deudor con documento de fecha cierta','Cualquier tercero que pague sin asentimiento del deudor','Los otros supuestos son de subrogación convencional (1261) o de simple reembolso (1222).'],
['El tercero que, por tener legítimo interés, cumple la obligación (art. 1260 inc. 2), por ejemplo un fiador:','Se subroga de pleno derecho','Se subroga solo si el acreedor lo acepta','Se subroga solo si el deudor lo aprueba','No se subroga; solo tiene acción por lo útil','Se subroga solo por los intereses','Subrogación legal.'],
['El acreedor que paga la deuda del deudor común a otro acreedor que le es preferente (art. 1260 inc. 3):','Se subroga de pleno derecho','Se subroga solo con acuerdo del preferente','No se subroga porque ya era acreedor','Comete pago indebido','Nova la deuda','Busca controlar el momento de la ejecución.'],
['Es subrogación convencional (art. 1261):','Cuando el tercero no interesado paga con aprobación expresa o tácita del deudor','Cuando paga el codeudor solidario','Cuando paga el fiador','Cuando paga el acreedor a otro preferente','Cuando paga el tercero poseedor del bien hipotecado','Los demás son subrogación legal.'],
['La subrogación por el deudor que paga con un préstamo (art. 1261 inc. 3) exige que el mutuo:','Conste en documento de fecha cierta, expresando ese propósito y la procedencia de la cantidad pagada','Conste en escritura pública inscrita','Sea aprobado por el acreedor original','Sea a título gratuito','Se celebre después del pago','Protege a los demás acreedores frente a fraudes.'],
['El subrogado sustituye al acreedor (art. 1262):','En todos los derechos, acciones y garantías, hasta por el monto de lo que pagó','En todos los derechos, por el monto nominal del crédito','Solo en los derechos personales, sin garantías','Solo en las garantías reales','En los derechos, pero con una quita del 10 %','Límite: lo efectivamente pagado.'],
['El codeudor solidario que pagó y se subroga (art. 1263) puede cobrar:','A cada codeudor solo su parte en la contribución','A cualquier codeudor el total menos su parte','A cualquier codeudor el total','A cada codeudor el doble de su parte','Solo al más solvente','Desaparece la solidaridad interna; aplica el 1204 si hay insolvente.'],
['En la subrogación parcial, si los bienes del deudor no alcanzan (art. 1264):','El acreedor original y el subrogado concurren con igual derecho por lo que a cada uno se le deba','El acreedor original cobra primero','El subrogado cobra primero','Cobra quien primero demande','El subrogado pierde su derecho','Rechaza la preferencia del acreedor original; norma dispositiva.'],
['Un tercero sin interés paga sin asentimiento del deudor. Respecto de las garantías del crédito:','No se subroga; solo puede exigir aquello en que el pago fue útil (art. 1222)','Se subroga en todas las garantías','Se subroga solo en las garantías personales','Se subroga si paga el total','Se subroga si lo aprueba el acreedor después, sin acuerdo previo','No es subrogación, es reembolso.'],
['Diferencia clave entre subrogación y cesión de derechos:','La subrogación exige un pago y limita el cobro a lo pagado; la cesión no','La cesión exige un pago y la subrogación no','Ambas limitan el cobro a lo pagado','La subrogación requiere forma escrita bajo nulidad y la cesión no','No hay diferencia','La cesión puede ser especulativa.'],
['En la subrogación, las garantías del crédito:','Pasan al subrogado','Se extinguen','Pasan solo si son de tercero y este consiente','Pasan solo si se pactó','Se reducen a la mitad','Se extinguen en la novación salvo pacto (1283), no aquí.'],
['Para el acreedor satisfecho, la subrogación:','Extingue su crédito; para el deudor la deuda subsiste con otro acreedor','Mantiene vivo su crédito','Extingue la deuda también para el deudor','Lo convierte en fiador','Le permite cobrar de nuevo al deudor','Pago impropio.'],
['El fiador paga S/ 20,000 de una deuda hipotecaria de S/ 50,000. Respecto de la hipoteca, adquiere:','La hipoteca hasta S/ 20,000','La hipoteca por S/ 50,000','Ningún derecho real','La hipoteca por S/ 30,000','La propiedad del inmueble','Arts. 1260 inc. 2 y 1262.'],
['En la subrogación convencional por el acreedor (art. 1261 inc. 1):','El acreedor recibe el pago de un tercero y lo sustituye en sus derechos','El deudor sustituye al acreedor','El acreedor nombra a un nuevo deudor','El acreedor transfiere su crédito sin recibir pago','El juez designa al subrogado','Se perfecciona con el pago.'],
['La subrogación del art. 1260 inc. 3 se considera superflua por parte de la doctrina porque:','Ese acreedor ya es un tercero con legítimo interés (inc. 2)','Nunca ocurre en la práctica','Está prohibida por la ley de garantías','Es idéntica a la cesión','Se derogó en 2006','Comentario del curso.'],
['El tercero poseedor del bien hipotecado que paga la deuda para evitar la ejecución:','Se subroga legalmente por tener legítimo interés','No se subroga porque no es deudor','Solo tiene acción por lo útil','Se subroga solo si el deudor aprueba','Adquiere la propiedad del crédito sin límite','Art. 1260 inc. 2.'],
['Tres codeudores solidarios deben S/ 60,000; D1 paga todo y D3 es insolvente. D1 puede cobrar a D2:','S/ 30,000','S/ 20,000','S/ 40,000','S/ 60,000','S/ 10,000','D2 paga su parte (20,000) más la mitad de la de D3 (10,000): arts. 1263 y 1204.'],
['La regla de concurrencia del art. 1264:','Es dispositiva: el subrogado puede renunciar a ella','Es imperativa','Da preferencia absoluta al acreedor original','Da preferencia absoluta al subrogado','Solo se aplica en la subrogación convencional','Comentario del curso.'],
['¿El codeudor solidario que paga conserva la solidaridad frente a los demás?','No: cobra a cada uno su parte, sin solidaridad','Sí, puede cobrar todo a cualquiera','Sí, pero solo por los intereses','Sí, si lo pactaron al pagar','Sí, si el acreedor lo autoriza','Art. 1263.'],
['El tercero no interesado que paga con aprobación tácita del deudor:','Se subroga convencionalmente','No se subroga','Se subroga legalmente','Solo tiene acción por lo útil','Nova la obligación','Art. 1261 inc. 2.']
];
CQ.dacion=[
['La dación en pago (art. 1265) se produce cuando:','El acreedor recibe como cancelación total o parcial una prestación diferente a la que debía cumplirse','El deudor entrega una prestación diferente aunque el acreedor no la acepte','El acreedor exige una prestación distinta','El deudor paga con un bien de mayor valor, sin acuerdo','Se cambia el plazo de la obligación','Requiere el acuerdo del acreedor.'],
['Sin consentimiento del acreedor, el deudor que ofrece un bien distinto de mayor valor:','No puede imponerlo: rige la identidad del pago (art. 1132)','Puede imponerlo si vale más','Puede imponerlo si lo consigna','Puede imponerlo si avisa con 5 días','Puede imponerlo si el acreedor está en mora','Error frecuente.'],
['Si se determina la cantidad por la cual el acreedor recibe el bien en pago (art. 1266):','Sus relaciones con el deudor se regulan por las reglas de la compraventa','Se aplica la novación','Se aplica la permuta','Se aplica la donación','No se aplica ninguna regla especial','En especial, el saneamiento.'],
['Por la remisión del art. 1266, el deudor que dio un bien en pago responde por:','Saneamiento por evicción y por vicios ocultos','Nada más, porque la deuda se extinguió','Solo los vicios aparentes','Solo la evicción, no los vicios','La solvencia del acreedor','Reglas de la compraventa.'],
['Para el Código Civil, la dación en pago es:','Una forma de pago, regulada en el título del pago','Un supuesto de novación objetiva','Una transacción','Una compraventa siempre','Una obligación facultativa','La tesis de la novación es de Osterling y Castillo Freyre.'],
['Osterling y Castillo Freyre sostienen que la dación en pago es:','Una novación objetiva','Un contrato modificativo y solutorio','Una compraventa','Una donación remuneratoria','Un acto unilateral','Barchi y Díez-Picazo la ven como contrato modificativo y solutorio.'],
['La dación en pago puede ser:','Total o parcial','Solo total','Solo parcial','Solo de bienes inmuebles','Solo de dinero','Art. 1265: «cancelación total o parcial».'],
['Entregar una letra de cambio por el precio adeudado:','No es dación en pago como regla: es pro solvendo y no nova (arts. 1233 y 1279)','Es dación en pago siempre','Es novación siempre','Extingue la deuda desde la entrega','Es pago indebido','Cambio accesorio.'],
['Diferencia entre obligación facultativa y dación en pago:','En la facultativa la opción existe desde el origen; en la dación hace falta un acuerdo al pagar','En la dación la opción existe desde el origen','Ambas exigen acuerdo posterior','Ambas son unilaterales del deudor','Ninguna','Ver art. 1168.'],
['Si en la dación no se fija el valor del bien entregado:','No se aplica la remisión del 1266; rige el 1265 como forma de pago','Se aplica siempre la compraventa','Es nula','Se presume novación','Se presume donación','El 1266 opera solo si se determinó la cantidad.'],
['Pedro paga S/ 40,000 con un auto valorizado en esa suma; luego el auto resulta ajeno y lo pierde el acreedor. Pedro:','Responde por evicción según las reglas de la compraventa','No responde, porque la deuda se extinguió','Debe pagar los S/ 40,000 en efectivo como novación revocada','Solo devuelve el auto','Comete pago indebido','Art. 1266.'],
['La dación en pago, en cuanto al principio de identidad:','Es una excepción consentida: el acreedor acepta algo distinto','Es una aplicación estricta de la identidad','Es contraria a la identidad y por eso es nula','No guarda relación con la identidad','Es una excepción impuesta por ley','Art. 1132.'],
['¿Qué crítica se hace al art. 1266?','Que contradice la autonomía conceptual del 1265 al remitir a la compraventa','Que exige escritura pública','Que impide la dación parcial','Que excluye el saneamiento','Que la regula como novación','Comentario del curso.'],
['Una dación parcial, aceptada por el acreedor, produce:','La extinción de la deuda en la parte cancelada; el saldo subsiste','La extinción total de la deuda','La novación de toda la deuda','La nulidad de la dación','La solidaridad del saldo','Art. 1265.'],
['El acreedor que acepta un bien en dación sin fijar su valor y luego descubre vicios ocultos:','No tiene la remisión automática del 1266; discute según las reglas generales','Tiene siempre el saneamiento por compraventa','Puede exigir la prestación original sin más','No tiene ningún remedio','Puede pedir la condonación','La remisión depende de que se haya fijado el valor.'],
['¿La dación requiere que el bien entregado valga lo mismo que lo debido?','No: basta el acuerdo del acreedor sobre la cancelación','Sí, exactamente','Sí, o más','Sí, según tasación judicial','Sí, según el BCRP','Es un acuerdo de las partes.'],
['Si el acreedor recibe el bien en dación y el deudor tenía garantías de terceros:','Si se extingue la deuda, se extinguen también las garantías accesorias','Las garantías se transfieren al bien','Las garantías subsisten siempre','Los garantes pasan a ser deudores principales','Se novan las garantías','Lo accesorio sigue a lo principal.'],
['Constructora que debe S/ 300,000 entrega un departamento valorizado en S/ 300,000; aparecen vicios ocultos graves. El proveedor puede:','Ejercer el saneamiento por vicios ocultos, como en la compraventa','Exigir los S/ 300,000 por novación','Nada, la deuda se extinguió','Pedir la consignación','Pedir la reducción de la penalidad','Art. 1266.'],
['¿Dónde regula el Código la dación en pago?','En el título del pago (arts. 1265 y 1266)','En la novación (arts. 1277 a 1287)','En la compraventa (arts. 1529 y ss.)','En la transacción (arts. 1302 y ss.)','En la permuta','Ubicación sistemática.'],
['La dación en pago, frente a la novación:','No crea una obligación nueva; extingue la existente con una prestación distinta','Crea una nueva obligación como la novación','Requiere animus novandi','Mantiene viva la obligación primitiva','Exige asentimiento de terceros siempre','Por eso el Código la trata como pago.']
];
CQ.indebido=[
['Requisitos del pago indebido (art. 1267):','Entrega en pago de algo no debido, por error de hecho o de derecho','Entrega de algo debido por error','Entrega de algo no debido, sabiendo que no se debía','Entrega de algo no debido, solo por error de hecho','Entrega gratuita de un bien','Condictio indebiti.'],
['Quien paga por error de derecho algo que no debía:','Puede exigir la restitución (art. 1267)','No puede repetir, porque el error de derecho es inexcusable','Solo puede repetir la mitad','Solo puede repetir si hubo dolo del que recibió','Debe esperar 10 años','El 1267 comprende el error de hecho y de derecho.'],
['Queda exento de restituir (art. 1268) quien:','Creyendo de buena fe que se le pagaba un crédito legítimo y subsistente, inutilizó el título, limitó o canceló garantías o dejó prescribir la acción','Recibió el pago de mala fe','Recibió un pago parcial','Gastó el dinero recibido','Recibió de buena fe, sin haber hecho nada con el título','El que pagó se dirige contra el verdadero deudor.'],
['El que recibe de mala fe un pago indebido de dinero (art. 1269) debe:','El interés legal desde el pago y responde por pérdida o deterioro por cualquier causa','Solo el capital, sin intereses','El interés legal desde la demanda','El doble de lo recibido','Solo los frutos percibidos','Salvo prueba de que igual se habría perdido.'],
['El accipiens de buena fe (art. 1271):','Restituye los intereses o frutos percibidos y responde por pérdida o deterioro en cuanto se hubiese enriquecido','No restituye frutos','Responde por pérdida por cualquier causa','Debe intereses legales desde el pago','Queda exento de restituir siempre','Responsabilidad atenuada.'],
['El accipiens de buena fe que enajenó el bien a un tercero de buena fe a título oneroso (art. 1272):','Restituye el precio o cede la acción para hacerlo efectivo','Debe recuperar el bien del tercero','Paga el valor más indemnización','No restituye nada','Devuelve el doble del precio','Si el tercero es de mala fe o adquirió gratis, puede exigirse la restitución.'],
['El accipiens de mala fe que enajena a un tercero de mala fe (art. 1270):','Puede exigirse la restitución y, a ambos, solidariamente, la indemnización','Solo debe el precio','Solo responde el tercero','Solo responde el accipiens','No hay responsabilidad','Agravamiento por mala fe.'],
['La prueba del error en el pago indebido (art. 1273) corresponde:','A quien pagó, salvo que el demandado niegue haber recibido el bien','Siempre a quien recibió','Al juez','A ambos por mitades','A nadie: se presume siempre','Y se presume el error en ciertos casos.'],
['Se presume que hubo error en el pago (art. 1273) cuando:','Se cumple una prestación que nunca se debió o que ya estaba pagada','Se paga antes del plazo','Se paga una deuda prescrita','Se paga a un acreedor aparente','Se paga en moneda extranjera','El accipiens puede probar liberalidad u otra causa justificada.'],
['La acción para recuperar lo indebidamente pagado prescribe (art. 1274):','A los 5 años de efectuado el pago','A los 10 años, como toda acción personal','A los 2 años','A los 15 años','A los 5 años desde que se descubre el error','Plazo especial.'],
['No hay repetición (art. 1275) de lo pagado:','En virtud de una deuda prescrita, para cumplir deberes morales o de solidaridad social, o para obtener un fin inmoral o ilícito','Por error de derecho','A un acreedor aparente','Por un tercero sin interés','En moneda extranjera','Lo pagado con fin ilícito va a la institución de bienestar familiar.'],
['Lo pagado para obtener un fin inmoral o ilícito:','No se repite y corresponde a la institución encargada del bienestar familiar','Se repite íntegramente','Se repite la mitad','Queda para quien lo recibió sin más','Se devuelve al Estado como multa','Art. 1275.'],
['Las reglas del pago indebido se aplican también (art. 1276):','En lo pertinente, a las obligaciones de hacer en que no proceda restituir la prestación y a las de no hacer','Solo a las obligaciones de dar dinero','A ninguna otra obligación','Solo a las obligaciones de dar bienes ciertos','A las obligaciones naturales','Quien aceptó de buena fe solo indemniza lo que le benefició.'],
['Quien paga por error antes del plazo:','Solo puede repetir si ignoraba la existencia del plazo (art. 180)','Siempre puede repetir','Nunca puede repetir','Puede repetir los intereses del período','Puede repetir en 10 años','Error frecuente.'],
['Quien paga sabiendo que no debía:','No tiene la acción de pago indebido, porque falta el error','Puede repetir siempre','Puede repetir con intereses','Puede repetir si el accipiens fue de buena fe','Puede repetir dentro de 5 años','El accipiens puede alegar liberalidad.'],
['El pago indebido es una especie de:','Enriquecimiento sin causa','Responsabilidad extracontractual','Novación','Donación','Transacción','Fundamento de la condictio indebiti.'],
['El art. 1271 constituye una excepción al art. 908 porque:','El poseedor de buena fe hace suyos los frutos, pero el accipiens de buena fe debe restituirlos','El poseedor de buena fe restituye frutos, pero el accipiens no','Ambos hacen suyos los frutos','Ninguno restituye frutos','El 908 se refiere a la mala fe','Comentario del curso.'],
['Si el accipiens de buena fe transfirió el bien a título gratuito a un tercero de buena fe:','Puede exigirse la restitución al tercero, pero solo el de mala fe indemnizaría','El tercero conserva el bien','El accipiens paga el doble','Nadie responde','El solvens pierde su acción','Art. 1272.'],
['Un banco abona por error S/ 8,000 en la cuenta de un cliente, que lo nota y gasta el dinero. El cliente:','Es accipiens de mala fe: restituye con interés legal desde el pago','Es de buena fe y responde solo por lo enriquecido','Queda exento de restituir','Debe restituir sin intereses','Debe restituir el doble','Art. 1269.'],
['La acción de pago indebido frente al plazo general de las acciones personales:','Tiene un plazo especial de 5 años (art. 1274) frente a los 10 del art. 2001','Se rige por los 10 años del art. 2001','Es imprescriptible','Prescribe a los 15 años desde la Ley 30179','Prescribe a los 2 años','La Ley 30179 cambió la pensión alimenticia, no el 1274.']
];
CQ.extin=[
['La novación (art. 1277) exige que la voluntad de novar:','Se manifieste indubitablemente en la nueva obligación, o que la existencia de la anterior sea incompatible con la nueva','Se presuma siempre que cambie cualquier elemento','Conste en escritura pública','Sea declarada por el juez','Se manifieste solo por el acreedor','Animus novandi.'],
['Hay novación objetiva (art. 1278) cuando:','Se sustituye la obligación primitiva por otra con prestación distinta o a título diferente','Se amplía el plazo de pago','Se cambia el lugar de pago','Se emite una letra de cambio','Se reduce la tasa de interés','Cambio de prestación o de título.'],
['NO produce novación (art. 1279):','La emisión o renovación de títulos valores, o la modificación del plazo o del lugar de pago','El cambio de la prestación con animus novandi','El cambio de título de la obligación','La sustitución del deudor con asentimiento del acreedor','El cambio de acreedor con asentimiento del deudor','Cambios accesorios.'],
['La novación por cambio de acreedor (art. 1280) requiere, además del acuerdo entre acreedores:','El asentimiento del deudor','El asentimiento del juez','La inscripción registral','La entrega del título','Nada más','Distinta de la cesión, que no lo requiere.'],
['En la novación por delegación (art. 1281) se requiere:','El asentimiento del acreedor','Solo el acuerdo entre deudor y tercero','El asentimiento del juez','Que el nuevo deudor sea solvente','Escritura pública','El deudor propone al nuevo.'],
['La expromisión (art. 1282) es la novación en que:','Un tercero sustituye al deudor sin necesidad del asentimiento de este','El deudor propone a un tercero con asentimiento del acreedor','El acreedor cambia sin asentimiento del deudor','Las partes cambian la prestación','El deudor se sustituye a sí mismo','Iniciativa del tercero con el acreedor.'],
['En la novación, las garantías de la obligación extinguida (art. 1283):','No se transmiten a la nueva, salvo pacto; si son de tercero, requieren además su asentimiento','Se transmiten siempre','Se transmiten si son reales','Se transmiten si son personales','Se duplican','Efecto más gravoso para el acreedor.'],
['La compensación unilateral (art. 1288) extingue las obligaciones:','Recíprocas, líquidas, exigibles, de prestaciones fungibles y homogéneas, desde que son opuestas','Recíprocas y exigibles, de pleno derecho desde que coexisten','Recíprocas, aunque ilíquidas, desde la demanda','No recíprocas, si el juez lo dispone','Recíprocas, aunque no vencidas','No opera de pleno derecho.'],
['La compensación por acuerdo de las partes (art. 1289):','Procede aunque no concurran los requisitos del art. 1288','Requiere todos los requisitos del 1288','Está prohibida','Requiere autorización judicial','Solo cabe entre comerciantes','Compensación bilateral.'],
['Está prohibida la compensación (art. 1290) del crédito:','Por la restitución de bienes depositados o entregados en comodato','Por la devolución de un préstamo de dinero vencido','Por la renta de un arrendamiento','Por el precio de una compraventa','Por los honorarios de un abogado','También bienes despojados, créditos inembargables y frente al Estado salvo ley.'],
['El deudor cedido que aceptó la cesión (art. 1292):','No puede oponer al cesionario la compensación que habría podido oponer al cedente','Puede oponer siempre la compensación al cesionario','Puede oponer la compensación solo por intereses','Queda liberado de la deuda','Puede compensar con créditos posteriores a la cesión','Si no la aceptó, conserva la compensación.'],
['La condonación (art. 1295):','Requiere el común acuerdo entre acreedor y deudor','Es un acto unilateral del acreedor','Debe constar por escritura pública','Requiere aprobación judicial','Solo procede en deudas de dinero','Se discute si el silencio vale como aceptación.'],
['La condonación a uno de los garantes (art. 1296):','No extingue la obligación del deudor principal ni la de los demás garantes','Extingue la obligación del deudor principal','Extingue la obligación de todos los garantes','Convierte al deudor en garante','Requiere el asentimiento del deudor','Lo accesorio no arrastra lo principal.'],
['La consolidación (art. 1300) se produce cuando:','Se reúnen en una misma persona las calidades contradictorias de acreedor y deudor','El acreedor perdona la deuda','Las partes se hacen concesiones','Las partes dejan sin efecto el contrato','Las deudas recíprocas se oponen','Puede ser total o parcial.'],
['Si cesa la consolidación (art. 1301):','Renace la obligación con todos sus accesorios, sin perjuicio de terceros','La obligación queda extinguida definitivamente','Renace sin garantías','Renace como obligación natural','Renace solo si lo decide el juez','Por ejemplo, si se anula el testamento que la produjo.'],
['La transacción (art. 1302) requiere:','Un asunto dudoso o litigioso y concesiones recíprocas','Un asunto cierto y concesiones de una sola parte','Una sentencia firme','Una deuda vencida y líquida','Escritura pública','Tiene valor de cosa juzgada.'],
['La transacción debe contener (art. 1303):','La renuncia de las partes a cualquier acción que tenga una contra otra sobre el objeto transigido','La aprobación del juez siempre','La firma de testigos','Una cláusula penal','Una garantía real','Requisito esencial.'],
['La forma de la transacción (art. 1304) es:','Por escrito, bajo sanción de nulidad, o por petición al juez que conoce el litigio','Libre','Escritura pública, siempre','Verbal ante testigos','Inscripción registral','Forma ad solemnitatem.'],
['Solo pueden ser objeto de transacción (art. 1305):','Los derechos patrimoniales','Los derechos de familia','Los derechos de la personalidad','Cualquier derecho','Los derechos inscritos','También la responsabilidad civil derivada de delito (1306).'],
['Por el mutuo disenso (art. 1313):','Las partes que celebraron un acto jurídico acuerdan dejarlo sin efecto; si perjudica a terceros se tiene por no efectuado','Una parte deja sin efecto el contrato unilateralmente','El juez resuelve el contrato','El acreedor perdona la deuda','Las partes cambian el objeto','Sin retroactividad.'],
['Acreedor y deudor amplían el plazo, bajan la tasa y emiten un pagaré nuevo. Hubo:','Ninguna novación (art. 1279)','Novación objetiva','Novación subjetiva','Dación en pago','Transacción','Todo es accesorio.'],
['Juan debe a Pedro S/ 10,000 vencidos y Pedro debe a Juan S/ 6,000 aún no vencidos. Juan quiere compensar unilateralmente:','No puede: falta la exigibilidad del crédito de S/ 6,000','Puede y solo debe S/ 4,000','Puede y no debe nada','Puede si avisa con 5 días','Puede si el juez lo autoriza','Art. 1288; sí podrían acordarla (1289).']
];
CQ.inejec=[
['Según el art. 1314, quien actúa con la diligencia ordinaria requerida:','No es imputable por la inejecución, ni por el cumplimiento parcial, tardío o defectuoso','Responde solo por culpa leve','Responde solo por los daños previsibles','Responde si no prueba caso fortuito','Responde en todo caso','Sistema subjetivo.'],
['El caso fortuito o fuerza mayor (art. 1315) es la causa no imputable consistente en un evento:','Extraordinario, imprevisible e irresistible','Extraordinario o imprevisible','Imprevisible o irresistible','Ordinario pero irresistible','Previsible pero inevitable','Los tres requisitos son concurrentes.'],
['Si la causa no imputable es temporal (art. 1316):','El deudor no es responsable por el retardo mientras ella perdure','La obligación se extingue de inmediato','El deudor responde por el retardo','El acreedor debe resolver','Se suspende la obligación para siempre','Se extingue si persiste hasta que el acreedor pierde justificadamente el interés.'],
['El deudor no responde de los daños por causas no imputables (art. 1317):','Salvo que lo disponga la ley o el título de la obligación','En ningún caso','Salvo que el acreedor pruebe el daño','Salvo culpa leve','Salvo que sea una deuda de dinero','Puede pactarse asumir el caso fortuito.'],
['Procede con dolo (art. 1318) quien:','Deliberadamente no ejecuta la obligación','No ejecuta por negligencia grave','Omite la diligencia ordinaria','No ejecuta por caso fortuito','Ejecuta tarde por error','Dolo civil.'],
['Incurre en culpa inexcusable (art. 1319) quien:','Por negligencia grave no ejecuta la obligación','Deliberadamente no la ejecuta','Omite la diligencia ordinaria','No la ejecuta por hecho de tercero','La ejecuta con un leve retraso','Se equipara al dolo en efectos.'],
['Actúa con culpa leve (art. 1320) quien:','Omite la diligencia ordinaria exigida por la naturaleza de la obligación y que corresponda a las circunstancias de las personas, del tiempo y del lugar','Actúa con negligencia grave','Actúa deliberadamente','Actúa por caso fortuito','Omite la diligencia extraordinaria','Definición legal.'],
['Si la inejecución obedece a culpa leve (art. 1321), el resarcimiento se limita a:','El daño que podía preverse al tiempo en que la obligación fue contraída','Todo daño inmediato y directo','El daño moral únicamente','El daño previsible al tiempo del incumplimiento','La mitad del daño probado','Con dolo o culpa inexcusable se indemniza todo daño directo.'],
['El resarcimiento del art. 1321 comprende:','El daño emergente y el lucro cesante en cuanto sean consecuencia inmediata y directa de la inejecución','Solo el daño emergente','Todo daño, aunque sea mediato','Solo el lucro cesante','El daño emergente, el lucro cesante y todo daño indirecto','Causalidad contractual.'],
['El daño moral en la responsabilidad contractual (art. 1322):','Es resarcible cuando se hubiera irrogado','No es resarcible','Solo procede con dolo','Solo procede si se pactó','Solo procede en obligaciones de hacer','Valoración equitativa si no se prueba el monto (1332).'],
['En una obligación pagadera por cuotas, el acreedor puede exigir el saldo (art. 1323) cuando el deudor incumple:','Tres cuotas, sucesivas o no','Dos cuotas sucesivas','Una cuota','Tres cuotas sucesivas, exclusivamente','La mitad de las cuotas','Salvo pacto en contrario.'],
['Las obligaciones de dar sumas de dinero devengan, desde la mora (art. 1324):','El interés legal, sin necesidad de probar daño','El interés legal, si se prueba el daño','La tasa máxima convencional','Ningún interés si no se pactó','El doble del interés legal','Si antes se debían intereses mayores, continúan.'],
['El deudor que se vale de terceros para cumplir (art. 1325):','Responde por los hechos dolosos o culposos de estos, salvo pacto en contrario','No responde por ellos','Responde solo si los eligió mal','Responde solo por su dolo','Responde solo si el acreedor los conocía','Responsabilidad por auxiliares.'],
['Si el hecho doloso o culposo del acreedor concurrió a ocasionar el daño (art. 1326):','El resarcimiento se reduce según su gravedad y la importancia de sus consecuencias','El deudor queda liberado totalmente','El resarcimiento se duplica','El acreedor pierde todo derecho','No influye','Concausa.'],
['El resarcimiento por daños que el acreedor habría podido evitar con diligencia ordinaria (art. 1327):','No procede, salvo pacto en contrario','Procede siempre','Procede a la mitad','Procede si el deudor actuó con culpa leve','Procede si el daño es moral','Deber de mitigar.'],
['Es nula la estipulación que excluya o limite la responsabilidad (art. 1328) por:','Dolo o culpa inexcusable del deudor o de los terceros de quien se valga','Culpa leve del deudor','Caso fortuito','Hecho del acreedor','Cualquier causa','También el pacto anticipado de liberación por normas de orden público.'],
['Se presume que la inejecución obedece a (art. 1329):','Culpa leve del deudor','Dolo del deudor','Culpa inexcusable','Caso fortuito','Hecho del acreedor','Inversión de la carga de la prueba.'],
['La prueba del dolo o de la culpa inexcusable corresponde (art. 1330) a:','El perjudicado por la inejecución','El deudor','El juez de oficio','Ambas partes','Nadie, se presumen','También la prueba de los daños y su cuantía (1331).'],
['Si el resarcimiento no puede probarse en su monto preciso (art. 1332):','El juez lo fija con valoración equitativa','No hay resarcimiento','Se fija en el interés legal','Lo fija un perito obligatoriamente','Se fija en el valor de la prestación','Valoración equitativa.'],
['Una lluvia estacional que impide entregar a tiempo:','No califica como caso fortuito porque es previsible','Es caso fortuito siempre','Es fuerza mayor siempre','Libera al deudor sin más','Convierte la obligación en natural','Faltan los requisitos del 1315.'],
['La causalidad del art. 1321 (contractual) se diferencia de la del art. 1985 (extracontractual) en que:','El 1321 exige consecuencias inmediatas y directas; el 1985 adopta la causalidad adecuada','Ambos adoptan la causalidad adecuada','El 1985 exige consecuencias inmediatas y directas','Ninguno regula la causalidad','El 1321 adopta la equivalencia de condiciones','Crítica a la dualidad de regímenes.']
];
CQ.mora=[
['Según el art. 1333, el obligado incurre en mora:','Desde que el acreedor le exija, judicial o extrajudicialmente, el cumplimiento','Desde el vencimiento del plazo','Desde que se celebra el contrato','Desde la sentencia','Desde los 5 días siguientes al vencimiento','Dies non interpellat pro homine.'],
['NO es necesaria la intimación para que exista mora cuando:','El deudor manifiesta por escrito su negativa a cumplir la obligación','El deudor manifiesta verbalmente que no puede pagar','El plazo vence en día inhábil','La deuda es de dinero','El acreedor es una empresa','También ley o pacto, tiempo determinante e intimación imposible por causa del deudor.'],
['También hay mora automática cuando:','De la naturaleza y circunstancias resulta que el tiempo fue motivo determinante para contraer la obligación','El contrato tiene plazo cierto, siempre','El deudor es comerciante','La prestación es de hacer','El acreedor envía un correo informal','Art. 1333 inc. 2.'],
['En las obligaciones de dar sumas de dinero cuyo monto requiere determinación judicial, la mora existe (art. 1334):','Desde la fecha de la citación con la demanda','Desde la sentencia firme','Desde el vencimiento','Desde la intimación extrajudicial','Desde que el juez liquida','Excepto en el daño extracontractual.'],
['En las obligaciones recíprocas (art. 1335):','Ninguno incurre en mora sino desde que alguno cumple su obligación o garantiza su cumplimiento','Ambos incurren en mora al vencimiento','Incurre en mora quien primero fue intimado','Incurre en mora el que debía cumplir primero, aunque el otro no cumpla','No hay mora posible','Se articula con el 1426.'],
['El deudor en mora (art. 1336) responde:','De los daños del retraso y de la imposibilidad sobreviniente, aun por causa no imputable, salvo que pruebe retraso sin culpa o que el daño se habría producido igual','Solo de los daños del retraso','Solo de la imposibilidad culposa','De nada si prueba caso fortuito','De los daños del retraso, solo si hubo dolo','Perpetuatio obligationis.'],
['Si por efecto de la mora la obligación resulta sin utilidad para el acreedor (art. 1337):','El acreedor puede rehusar su ejecución y exigir daños compensatorios','El acreedor debe aceptarla con rebaja','El acreedor solo cobra daños moratorios','La obligación se extingue sin daños','El deudor puede imponer el cumplimiento','La mora se convierte en incumplimiento definitivo.'],
['El acreedor incurre en mora (art. 1338) cuando:','Sin motivo legítimo se niega a aceptar la prestación ofrecida o no practica los actos necesarios para que se ejecute','Rechaza un pago parcial','No reclama el pago al vencimiento','Rechaza una prestación distinta de la debida','Pide recibo','El rechazo legítimo no es mora.'],
['El acreedor en mora (art. 1339):','Queda obligado a indemnizar los daños derivados de su retraso','No responde de nada','Pierde su crédito','Debe pagar intereses dobles','Debe consignar','Indemniza al deudor.'],
['El acreedor en mora asume los riesgos de la imposibilidad (art. 1340):','Salvo que obedezca a dolo o culpa inexcusable del deudor','En todos los casos','Salvo culpa leve del deudor','Solo si la imposibilidad es parcial','Solo si hubo consignación','Inversión del riesgo.'],
['La constitución en mora de un codeudor solidario:','No surte efecto respecto de los demás (art. 1194)','Constituye en mora a todos','Constituye en mora a todos si es judicial','Libera a los demás','Convierte la deuda en mancomunada','Efecto personal.'],
['La mora del deudor exige, entre otros elementos:','Obligación exigible, retraso imputable, intimación (o supuesto automático) y prestación aún posible y útil','Solo el vencimiento del plazo','Solo la intimación','Daño probado','Sentencia judicial','Si la prestación ya es inútil, hay incumplimiento definitivo.'],
['Una boda el 20 de diciembre; la orquesta no llega. No hubo intimación. La orquesta:','Está en mora automática porque el tiempo fue motivo determinante, y la prestación ya es inútil','No está en mora porque faltó la intimación','Está en mora solo si había cláusula penal','No puede estar en mora porque es obligación de hacer','Está en mora desde la demanda','Arts. 1333 inc. 2 y 1337.'],
['Proveedor intimado el 3; incendio fortuito el 20 destruye la mercadería. El proveedor:','Responde, salvo que pruebe retraso sin culpa o que el incendio habría afectado igual a la prestación oportuna','Queda liberado por caso fortuito','Responde solo por los daños moratorios','Responde solo si actuó con dolo','Comparte el riesgo con el acreedor','Art. 1336.'],
['La intimación del art. 1333 puede ser:','Judicial o extrajudicial','Solo judicial','Solo notarial','Solo por escrito con firma legalizada','Solo verbal','La carta notarial es el medio usual, no el único.'],
['¿Desde cuándo devenga interés legal una deuda de dinero sin intereses pactados?','Desde que el deudor está en mora (art. 1324)','Desde el nacimiento de la deuda','Desde la sentencia','Desde el vencimiento, siempre','Nunca','Sin probar daño.'],
['La consignación respecto de la mora del acreedor:','Es el medio para que el deudor se libere, no un requisito de la mora del acreedor','Es requisito para que exista mora del acreedor','Sustituye a la mora del acreedor','Solo procede si no hay mora del acreedor','No guarda relación','Sistema de ofertas reales (1338).'],
['La mora en el daño extracontractual corre:','Desde el momento en que se produce el daño (art. 1985), no desde la citación con la demanda','Desde la citación con la demanda (art. 1334)','Desde la sentencia','Desde la intimación','Desde la liquidación','Excepción expresa del 1334.'],
['El acreedor que se niega a recibir un pago parcial:','No incurre en mora, porque su rechazo es legítimo (art. 1221)','Incurre en mora siempre','Incurre en mora si el pago es más de la mitad','Pierde el crédito','Debe indemnizar al deudor','Motivo legítimo.'],
['Se ha propuesto reformar el art. 1333 para:','Invertir la regla en las obligaciones con plazo cierto, haciendo automática la mora','Eliminar la mora del acreedor','Exigir siempre intimación judicial','Eliminar los supuestos de mora automática','Aplicar la mora solo al dinero','Crítica del curso.']
];
CQ.penal=[
['La cláusula penal compensatoria (art. 1341) tiene el efecto de:','Limitar el resarcimiento a la penalidad y a la devolución de la contraprestación, salvo pacto de daño ulterior','Sumarse siempre a la indemnización probada','Sustituir el cumplimiento y además la indemnización','Exigir el cumplimiento más la penalidad','Exonerar al deudor del cumplimiento','Sustituye la indemnización.'],
['Si se pactó la indemnización del daño ulterior (art. 1341):','El deudor paga la penalidad íntegra, y esta se computa como parte de los daños si estos fueran mayores','El deudor paga la penalidad más todos los daños sin descontarla','El deudor solo paga los daños probados','La penalidad se reduce a la mitad','No se aplica la penalidad','El exceso se prueba.'],
['La cláusula penal moratoria o en seguridad de un pacto (art. 1342) permite exigir:','La penalidad además del cumplimiento','Solo la penalidad','Solo el cumplimiento','La penalidad o el cumplimiento, a elección del deudor','La penalidad y la resolución','Pena más cumplimiento.'],
['Para exigir la pena (art. 1343):','No es necesario probar los daños; solo puede exigirse si el incumplimiento es imputable, salvo pacto','Hay que probar los daños','Hay que probar el dolo','No importa si el incumplimiento es imputable','Hay que probar la culpa inexcusable','Función probatoria.'],
['La cláusula penal puede estipularse (art. 1344):','Conjuntamente con la obligación o por acto posterior','Solo al celebrar el contrato','Solo después del incumplimiento','Solo por escritura pública','Solo en contratos de obra','Flexibilidad temporal.'],
['La nulidad de la cláusula penal (art. 1345):','No origina la de la obligación principal','Origina la nulidad de la obligación principal','Convierte la obligación en natural','Reduce la obligación principal','Obliga a pactar otra','Accesoriedad.'],
['El juez puede reducir equitativamente la pena (art. 1346):','A solicitud del deudor, cuando sea manifiestamente excesiva o la obligación se cumplió en parte o irregularmente','De oficio, siempre que lo considere','A solicitud del acreedor','Solo si el deudor actuó sin culpa','Solo en contratos de consumo','No hay aumento simétrico.'],
['Si la cláusula penal es divisible (art. 1347), cada deudor o heredero:','Queda obligado a satisfacerla en proporción a su parte, aunque la obligación sea indivisible','Debe la pena íntegra','Debe la pena íntegra si la obligación es indivisible','No debe nada si no fue culpable','Debe la pena solidariamente','Importa la naturaleza de la pena.'],
['Si la cláusula penal es indivisible (art. 1348):','Cada deudor y cada heredero queda obligado a satisfacerla íntegramente','Cada deudor la paga en proporción','Solo el culpable la paga','Se divide entre los herederos','Se extingue con la muerte del deudor','Los no culpables repiten contra el culpable (1350).'],
['Si la cláusula penal es solidaria pero divisible (art. 1349):','Cada deudor queda obligado a satisfacerla íntegramente; muerto uno, sus herederos solo en proporción a su participación','Cada deudor la paga en proporción a su parte','Solo la paga el culpable','Los herederos la pagan íntegra','No es exigible','Combina solidaridad y divisibilidad.'],
['Los deudores no culpables del incumplimiento que pagaron la pena (art. 1350):','Pueden reclamar contra quien dio lugar a su aplicación','No pueden reclamar a nadie','Reclaman al acreedor','Reclaman en partes iguales a todos','Pierden su derecho','Acción de regreso.'],
['La cláusula penal cumple funciones:','Resarcitoria, compulsiva y probatoria','Solo resarcitoria','Solo sancionatoria pública','Solo compulsiva','Novatoria y extintiva','Liquida daños, presiona y exime de prueba.'],
['Contrato con penalidad compensatoria de S/ 50,000 sin daño ulterior; el acreedor prueba daños por S/ 120,000. Cobra:','S/ 50,000 y la devolución de la contraprestación','S/ 120,000','S/ 170,000','S/ 70,000','Nada sin probar dolo','Art. 1341.'],
['Penalidad de S/ 500 por día de retraso en una obra; entrega con 20 días de atraso. El comitente exige:','La obra y S/ 10,000, sin probar daños','Solo S/ 10,000','Solo la obra','La resolución y S/ 10,000','S/ 10,000 solo si prueba daños','Pena moratoria.'],
['Si el retraso se debió a un evento extraordinario, imprevisible e irresistible y no hay pacto especial:','No se debe la pena (art. 1343)','Se debe la pena íntegra','Se debe la mitad de la pena','Se debe la pena más intereses','Se debe la pena si es moratoria','Exige imputabilidad.'],
['Diferencia entre cláusula penal y arras:','La pena se debe ante el incumplimiento; las arras se entregan al celebrar el contrato (arts. 1477-1483)','Son lo mismo','Las arras se pagan solo ante incumplimiento','La pena se entrega al celebrar el contrato','Las arras son siempre moratorias','No confundirlas.'],
['¿Puede el acreedor pedir que se aumente una pena insuficiente?','No, salvo que se haya pactado el daño ulterior','Sí, siempre','Sí, si prueba dolo','Sí, por equidad (1346)','Sí, si es moratoria','No hay remedio simétrico a la reducción.'],
['La nulidad de la obligación principal:','Arrastra la nulidad de la cláusula penal','No afecta a la cláusula penal','Convierte la pena en obligación principal','Reduce la pena a la mitad','Obliga al juez a fijar otra pena','Lo accesorio sigue a lo principal.'],
['Una pena pactada de S/ 5,000 diarios para una obra de S/ 200,000 puede:','Reducirse por el juez a pedido del deudor, por manifiestamente excesiva','Reducirse de oficio por el juez','Anularse por usura','Aumentarse por el acreedor','Convertirse en arras','Art. 1346.'],
['La cláusula penal que se pacta «aunque no haya culpa del deudor»:','Es válida: el 1343 permite pactar que la pena se deba sin imputabilidad','Es nula por el 1328','Es nula por el 1346','Solo vale si es moratoria','Solo vale si es divisible','«Salvo pacto en contrario».']
];

// Cuestionario de cada tema: la alternativa correcta va primero en CQ y la app la baraja.
M.forEach(m=>{m.qz=CQ[m.id].map(r=>[r[0],r.slice(1,6),0,r[6]])});
META.matBase='materiales/';

return {META,M,B,PLAN,REGLAS,CQ};
})();
