/* Catálogo de la plataforma Aula de Derecho.
   Para sumar un curso: crea cursos/<slug>/ (copia cursos/_plantilla/) y agrega una entrada en "cursos".
   nivel: uno de "niveles". area: una de "areas" (o agrega una nueva). estado: 'activo' o 'pronto'. */
window.CATALOGO={
  niveles:['Pregrado','Diplomados','Maestrías'],
  areas:['Derecho Civil','Derecho Penal','Derecho Constitucional','Derecho Procesal Civil','Derecho Procesal Penal',
    'Derecho Administrativo','Derecho Laboral','Derecho Comercial y Societario','Derecho Tributario',
    'Derecho Internacional','Derechos Humanos','Teoría del Derecho y Filosofía'],
  cursos:[
    {slug:'obligaciones',titulo:'Derecho Civil VI: Obligaciones',nivel:'Pregrado',area:'Derecho Civil',
     desc:'17 temas: modalidades, pago, medios extintivos, inejecución, mora y cláusula penal. Código Civil peruano, arts. 1148-1350.',
     ruta:'cursos/obligaciones/',estado:'activo'}
  ]
};
