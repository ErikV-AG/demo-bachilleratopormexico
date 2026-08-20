/* ==========================================================================
   Bachillerato por México — DEMO visual del campus
   ==========================================================================
   ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS TOCAR PARA CAMBIAR EL CONTENIDO.

   - Colores y marca ........ CONFIG
   - Alumno y programa ...... CONFIG.usuario
   - Menú lateral ........... MENU
   - Mapa curricular ........ MAPA_CURRICULAR   ← plan de estudios completo
   - Contenido por pantalla . PAGINAS
   ========================================================================== */

const CONFIG = {
  /* --- Marca / tema ---------------------------------------------------- */
  colorPrimario: "#0C4D88",   // azul institucional (theme.palette.primary.main)
  colorPrimario300: "#005A9B",
  colorExito: "#1F7B5C",
  colorAdvertencia: "#D9A514",
  colorError: "#E02B1D",
  colorDeshabilitado: "#7B8186",

  nombreEmpresa: "Bachillerato por México",
  logo: "img/logo.png",
  logoMini: "img/logo-mini.png",
  imagenLogin: "img/login-hero.jpeg",
  /* Punto de anclaje de la imagen del login. "left center" la fija por su borde
     izquierdo; si al angostar la ventana se pierde el sujeto, prueba
     "25% center" o "center". */
  anclajeImagenLogin: "left center",
  copyright: "© 2026 Academia Global. Todos los derechos reservados.",

  /* --- Alumno en sesión -------------------------------------------------- */
  usuario: {
    nombre: "Juan Hernández",
    matricula: "BXM-2026-00412",
    ciudad: "Ciudad de México",
    correo: "juan.hernandez@bxm.mx",
    telefono: "55 3907 4218",
    foto: "img/avatar.jpg",
    programa: "Bachillerato por México",
    generacion: "Generación 2026-2028",
    periodoActual: "Primer cuatrimestre",
  },

  /* --- Acceso ----------------------------------------------------------- */
  login: {
    titulo: "BIENVENIDO/A",
    subtitulo: "Bachillerato por México",
    instruccion: "Para iniciar sesión,<br>ingresa tu usuario y contraseña",
    usuarioDemo: "BachilleratoXMexico",
    passwordDemo: "demo1234",
    accesos: [
      { icono: "induccion", texto: "Inducción" },
      { icono: "faqs", texto: "Preguntas frecuentes" },
      { icono: "contacto", texto: "Contacto" },
      { icono: "ayuda", texto: "Ayuda" },
    ],
  },
};

/* ==========================================================================
   MAPA CURRICULAR
   --------------------------------------------------------------------------
   Estructura idéntica al documento oficial: líneas de formación (filas)
   por cuatrimestre (columnas).

   c        = número de cuatrimestre (1 a 6)
   estatus  = "Finalizado" | "Cursando" | "No disponible"
   ========================================================================== */
const MAPA_CURRICULAR = {
  cuatrimestres: [
    "Primer cuatrimestre", "Segundo cuatrimestre", "Tercer cuatrimestre",
    "Cuarto cuatrimestre", "Quinto cuatrimestre", "Sexto cuatrimestre",
  ],
  lineas: [
    {
      nombre: "Ciencias Experimentales",
      materias: [
        { c: 1, titulo: "La Materia y sus Interacciones", estatus: "Finalizado" },
        { c: 2, titulo: "Conservación de la Energía y sus Interacciones con la Materia", estatus: "No disponible" },
        { c: 3, titulo: "Ecosistemas: Interacciones, Energía y Dinámica", estatus: "No disponible" },
        { c: 4, titulo: "Reacciones Químicas: Conservación de la Materia en la Formación de Nuevas Sustancias", estatus: "No disponible" },
        { c: 5, titulo: "La Energía en los Procesos de la Vida Diaria", estatus: "No disponible" },
        { c: 6, titulo: "Organismos: Estructuras y Procesos. Herencia y Evolución Biológica", estatus: "No disponible" },
      ],
    },
    {
      nombre: "Pensamiento Lógico-Matemático",
      materias: [
        { c: 1, titulo: "Pensamiento Matemático I", estatus: "Finalizado" },
        { c: 2, titulo: "Pensamiento Matemático II", estatus: "No disponible" },
        { c: 3, titulo: "Pensamiento Matemático III", estatus: "No disponible" },
        { c: 5, titulo: "Matemáticas Financieras I y II", estatus: "No disponible" },
        { c: 5, titulo: "Probabilidad Estadística I y II", estatus: "No disponible" },
      ],
    },
    {
      nombre: "Humanidades",
      materias: [
        { c: 1, titulo: "Humanidades I", estatus: "Finalizado" },
        { c: 2, titulo: "Humanidades II", estatus: "No disponible" },
        { c: 3, titulo: "Humanidades III", estatus: "No disponible" },
      ],
    },
    {
      nombre: "Ciencias Sociales",
      materias: [
        { c: 1, titulo: "Ciencias Sociales I", estatus: "Finalizado" },
        { c: 2, titulo: "Ciencias Sociales II", estatus: "No disponible" },
        { c: 3, titulo: "Ciencias Sociales III", estatus: "No disponible" },
        { c: 4, titulo: "Conciencia Histórica I. Perspectivas del México Antiguo. Los Contextos Globales", estatus: "No disponible" },
        { c: 5, titulo: "Conciencia Histórica II. La Realidad Actual en Perspectiva Histórica", estatus: "No disponible" },
        { c: 5, titulo: "Administración I y II", estatus: "No disponible" },
        { c: 6, titulo: "Conciencia Histórica III. La Realidad Actual en Perspectiva Histórica", estatus: "No disponible" },
        { c: 6, titulo: "Derecho I y II", estatus: "No disponible" },
      ],
    },
    {
      nombre: "Ciencias de la Comunicación",
      materias: [
        { c: 1, titulo: "Lengua y Comunicación I", estatus: "Finalizado" },
        { c: 1, titulo: "Inglés I", estatus: "Finalizado" },
        { c: 2, titulo: "Lengua y Comunicación II", estatus: "No disponible" },
        { c: 2, titulo: "Inglés II", estatus: "No disponible" },
        { c: 3, titulo: "Lengua y Comunicación III", estatus: "No disponible" },
        { c: 3, titulo: "Inglés III", estatus: "No disponible" },
        { c: 4, titulo: "Inglés IV", estatus: "No disponible" },
        { c: 6, titulo: "Ciencias de la Comunicación I y II", estatus: "No disponible" },
      ],
    },
    {
      nombre: "Programas de Certificación Ejecutiva",
      materias: [
        { c: 1, titulo: "Cultura Digital I", estatus: "Cursando" },
        { c: 2, titulo: "Cultura Digital II", estatus: "No disponible" },
        { c: 3, titulo: "Formación para el Trabajo I: Certificación Ejecutiva en Cultura Emprendedora", estatus: "No disponible" },
        { c: 4, titulo: "Formación para el Trabajo II: Certificación Ejecutiva en Marketing Digital", estatus: "No disponible" },
        { c: 5, titulo: "Formación para el Trabajo III: Certificación Ejecutiva en Ventas", estatus: "No disponible" },
        { c: 6, titulo: "Formación para el Trabajo IV: Certificación Ejecutiva en Cultura Organizacional", estatus: "No disponible" },
      ],
    },
    {
      nombre: "Socioemocional",
      materias: [
        { c: 1, titulo: "Práctica y Colaboración Ciudadana I", estatus: "Finalizado" },
        { c: 2, titulo: "Práctica y Colaboración Ciudadana II: Educación Cívica y Cultura Democrática", estatus: "No disponible" },
        { c: 3, titulo: "Práctica y Colaboración Ciudadana III: Equidad de Género y Educación para la Paz", estatus: "No disponible" },
        { c: 4, titulo: "Educación para la Salud I: Salud y Sociedad", estatus: "No disponible" },
        { c: 5, titulo: "Educación para la Salud II: Perspectiva de Género", estatus: "No disponible" },
        { c: 6, titulo: "Educación Integral en Sexualidad y Género", estatus: "No disponible" },
      ],
    },
  ],
};

/* ==========================================================================
   CERTIFICACIÓN — CONTENIDO INTERACTIVO (paquetes Rise)
   --------------------------------------------------------------------------
   Cada recurso se muestra dentro del campus como un frame incrustado.
   `ruta`  = carpeta del paquete dentro de /cursos/
   Para sustituir un módulo, reemplaza su carpeta conservando el nombre.
   ========================================================================== */
const CERTIFICACION = {
  titulo: "Cultura Digital I",
  recursos: [
    { id: "presentacion", titulo: "Presentación",  ruta: "cursos/presentacion/index.html", duracion: "10 min", estatus: "Finalizado",
      descripcion: "Encuadre de la certificación: propósito, estructura y forma de trabajo." },
    { id: "modulo-1",     titulo: "Módulo 1",      ruta: "cursos/modulo-1/index.html",     duracion: "45 min", estatus: "Finalizado",
      descripcion: "Primer bloque de contenido con actividades interactivas." },
    { id: "modulo-2",     titulo: "Módulo 2",      ruta: "cursos/modulo-2/index.html",     duracion: "50 min", estatus: "Cursando",
      descripcion: "Segundo bloque de contenido con actividades interactivas." },
    { id: "modulo-3",     titulo: "Módulo 3",      ruta: "cursos/modulo-3/index.html",     duracion: "50 min", estatus: "Sin Iniciar",
      descripcion: "Tercer bloque de contenido con actividades interactivas." },
    { id: "modulo-4",     titulo: "Módulo 4",      ruta: "cursos/modulo-4/index.html",     duracion: "40 min", estatus: "Sin Iniciar",
      descripcion: "Cuarto bloque de contenido con actividades interactivas." },
    { id: "cierre",       titulo: "Cierre",        ruta: "cursos/cierre/index.html",       duracion: "15 min", estatus: "Sin Iniciar",
      descripcion: "Recapitulación, conclusiones y siguientes pasos de la certificación." },
  ],
};

/* ==========================================================================
   PERSON-AG — avatares conversacionales
   --------------------------------------------------------------------------
   Cintillo desplegable en el borde derecho del campus. Cada avatar se abre
   dentro de un frame, sobre la pantalla actual.
   ========================================================================== */
const PERSON_AG = {
  etiqueta: "Person-AG",

  /* Video que se reproduce al abrir el cintillo.
     - archivo: colócalo en la carpeta /video (mp4 recomendado, H.264 + AAC)
     - repetirEnCadaApertura: true = suena cada vez; false = solo la primera vez por sesión
     Si el archivo no existe, el cintillo abre directo sin video. */
  video: {
    archivo: "video/person-ag.mp4",
    repetirEnCadaApertura: true,
  },

  avatares: [
    { id: "alan", nombre: "Alan Turing", url: "https://erikv-ag.github.io/profesores/diplomadoIA-cert3_alan.html" },
    { id: "uno",  nombre: "UNO",         url: "https://erikv-ag.github.io/profesores/diplomadoIA-cert2_uno.html" },
  ],
};

/* --- Menú lateral (orden = orden de aparición) -------------------------- */
const MENU = {
  principal: [
    { id: "plan-estudios",  icono: "home",            texto: "Plan de estudios" },
    { id: "cursos-activos", icono: "cursos",          texto: "Cursos Activos", contador: 1 },
    { id: "calificaciones", icono: "calificaciones",  texto: "Mis Resultados" },
    { id: "calendario",     icono: "calendario",      texto: "Calendario" },
    { id: "biblioteca",     icono: "biblioteca",      texto: "Biblioteca" },
    { id: "sala",           icono: "sala",            texto: "Sala de conversación" },
  ],
  mas: [
    { id: "boletin",     icono: "boletin",         texto: "Boletín Educativo" },
    { id: "cert",        icono: "certificaciones", texto: "Certificaciones" },
    { id: "pizarron",    icono: "pizarron",        texto: "Pizarron del éxito" },
    { id: "mi-trayecto", icono: "trayecto",        texto: "Mi Trayecto" },
    { id: "logros",      icono: "logros",          texto: "Mis Logros" },
    { id: "bolsa-trab",  icono: "bolsa",           texto: "Bolsa de Trabajo" },
    { id: "consejeria",  icono: "consejeria",      texto: "Consejería Estudiantil" },
    { id: "aprende-mas", icono: "verMas",          texto: "Aprende Más" },
  ],
  /* Menú del ícono "Información" en la barra superior */
  informacion: [
    { id: "serv-esco", icono: "servEscolares", texto: "Servicios Escolares" },
    { id: "contact",   icono: "contacto",      texto: "Contacto" },
    { id: "faqs",      icono: "lineamientos",  texto: "Lineamientos" },
    { id: "induccion", icono: "induccion",     texto: "Inducción" },
  ],
};

/* --- Notificaciones de la campana --------------------------------------- */
const NOTIFICACIONES = [
  { titulo: "Nueva actividad publicada", texto: "Se publicó la Actividad 3 de Cultura Digital I: hoja de cálculo con gráficas. Fecha límite: 24 de agosto.", fecha: "Hoy, 09:14", leida: false },
  { titulo: "Resultados del primer cuatrimestre", texto: "Ya puedes consultar tus calificaciones de las asignaturas concluidas.", fecha: "Ayer, 18:40", leida: false },
  { titulo: "Sesión de asesoría", texto: "Tu docente agendó una asesoría de Cultura Digital I el jueves a las 19:00 h.", fecha: "15 de agosto", leida: false },
  { titulo: "Recordatorio de foro", texto: "Faltan 2 días para cerrar el foro sobre huella digital y privacidad.", fecha: "14 de agosto", leida: true },
  { titulo: "Encuesta de satisfacción", texto: "Ayúdanos a mejorar respondiendo la encuesta de tus asignaturas concluidas.", fecha: "12 de agosto", leida: true },
];

/* --- Contenido por pantalla --------------------------------------------- */
const PAGINAS = {

  /* ------------------------------------------------ PLAN DE ESTUDIOS ---- */
  planEstudios: {
    titulo: "Plan de estudios",
    descripcion: `<p>Este es el mapa curricular del <b>Bachillerato por México</b>: seis cuatrimestres
      organizados en líneas de formación. Da clic en <b>Información</b> para revisar los propósitos y
      criterios de evaluación de cada asignatura, o abre el <b>Mapa curricular</b> para ver el plan completo.</p>`,
  },

  /* ------------------------------------------------- CURSOS ACTIVOS ----- */
  cursosActivos: {
    titulo: "Cursos Activos",
    descripcion: `<p>Aquí encuentras la asignatura que estás cursando en este momento.
      Despliega la tarjeta para ver las fechas de vigencia, a tu docente asignado y tu avance.</p>`,
    mensajeBienvenida: "Cada vez que inicias sesión estás construyendo la versión de ti que sueñas ser. Tu bachillerato avanza una progresión a la vez, ¡hagamos que el día de hoy cuente! 🌟",
    cursos: [
      { titulo: "Cultura Digital I", estatus: "Cursando", inicio: "Agosto 4, 2026", fin: "Septiembre 28, 2026", tutor: "Mtra. Karla Fuentes Domínguez", correo: "karla.fuentes@agcollege.mx", progreso: 38 },
    ],
  },

  /* ------------------------------------------- DETALLE DE UN CURSO ------ */
  detalleCurso: {
    contenido: [
      { titulo: "Progresión 1. Ciudadanía digital y huella en la red",       estatus: "Finalizado",  tipo: "Lectura",     duracion: "40 min" },
      { titulo: "Progresión 2. Búsqueda y validación de información",        estatus: "Finalizado",  tipo: "Video",       duracion: "28 min" },
      { titulo: "Progresión 3. Procesadores de texto para trabajos escolares", estatus: "Cursando",  tipo: "Lectura",     duracion: "45 min" },
      { titulo: "Progresión 4. Hojas de cálculo: datos, fórmulas y gráficas", estatus: "Sin Iniciar", tipo: "Video",      duracion: "35 min" },
      { titulo: "Progresión 5. Presentaciones digitales efectivas",           estatus: "Sin Iniciar", tipo: "Descargable", duracion: "—" },
    ],
    actividades: [
      { titulo: "Actividad 1. Mi identidad digital y configuración de privacidad", estatus: "Finalizado",  entrega: "Agosto 10, 2026",     calificacion: "9.5" },
      { titulo: "Actividad 2. Ficha de fuentes confiables",                        estatus: "Entregado",   entrega: "Agosto 17, 2026",     calificacion: "En revisión" },
      { titulo: "Actividad 3. Hoja de cálculo con gráficas",                       estatus: "Sin Iniciar", entrega: "Agosto 24, 2026",     calificacion: "—" },
      { titulo: "Proyecto integrador. Campaña digital escolar",                    estatus: "Sin Iniciar", entrega: "Septiembre 21, 2026", calificacion: "—" },
    ],
    foros: [
      { titulo: "Foro 1. ¿Qué dice de mí mi huella digital?",       mensajes: 27, estatus: "Finalizado" },
      { titulo: "Foro 2. Noticias falsas: cómo detectarlas",        mensajes: 14, estatus: "Cursando" },
      { titulo: "Foro 3. Convivencia y respeto en redes sociales",  mensajes: 0,  estatus: "Sin Iniciar" },
    ],
    clases: [
      { titulo: "Sesión 1. Presentación de la asignatura",     fecha: "Agosto 5, 2026, 19:00 h",  estatus: "Finalizado" },
      { titulo: "Sesión 2. Taller de procesador de textos",    fecha: "Agosto 12, 2026, 19:00 h", estatus: "Finalizado" },
      { titulo: "Sesión 3. Asesoría de hojas de cálculo",      fecha: "Agosto 19, 2026, 19:00 h", estatus: "Cursando" },
      { titulo: "Sesión 4. Cierre y retroalimentación",        fecha: "Agosto 26, 2026, 19:00 h", estatus: "Sin Iniciar" },
    ],
    evaluaciones: [
      { titulo: "Evaluación diagnóstica",  estatus: "Finalizado",  intentos: "1 de 1", calificacion: "8.4" },
      { titulo: "Evaluación parcial 1",    estatus: "Finalizado",  intentos: "1 de 2", calificacion: "9.1" },
      { titulo: "Evaluación parcial 2",    estatus: "Sin Iniciar", intentos: "0 de 2", calificacion: "—" },
      { titulo: "Evaluación final",        estatus: "Sin Iniciar", intentos: "0 de 1", calificacion: "—" },
    ],
  },

  /* -------------------------------------------------- CALIFICACIONES ---- */
  calificaciones: {
    titulo: "Mis Resultados",
    descripcion: `<p>Revisa el resultado de cada asignatura por cuatrimestre. La calificación mínima
      aprobatoria es <b>6.0</b>. Si tienes dudas sobre la nomenclatura utilizada, consulta el glosario.</p>`,
    promedioGeneral: "9.1",
    periodos: [
      { cursos: [
        { nombre: "La Materia y sus Interacciones", estatus: "Finalizado", calificacion: "9.2" },
        { nombre: "Pensamiento Matemático I",       estatus: "Finalizado", calificacion: "8.6" },
        { nombre: "Humanidades I",                  estatus: "Finalizado", calificacion: "9.5" },
        { nombre: "Ciencias Sociales I",            estatus: "Finalizado", calificacion: "9.0" },
        { nombre: "Lengua y Comunicación I",        estatus: "Finalizado", calificacion: "9.4" },
        { nombre: "Inglés I",                       estatus: "Finalizado", calificacion: "8.8" },
        { nombre: "Práctica y Colaboración Ciudadana I", estatus: "Finalizado", calificacion: "9.6" },
        { nombre: "Cultura Digital I",              estatus: "Cursando",   calificacion: "Pendiente" },
      ]},
    ],
    glosario: [
      { termino: "NP",  definicion: "No presentó. El alumno no realizó la evaluación en el periodo establecido." },
      { termino: "NA",  definicion: "No aprobado. El resultado obtenido fue menor a la calificación mínima aprobatoria." },
      { termino: "REC", definicion: "Recursamiento. La asignatura debe cursarse nuevamente en un cuatrimestre posterior." },
      { termino: "EXT", definicion: "Examen extraordinario. Evaluación de regularización autorizada por Servicios Escolares." },
    ],
  },

  /* ------------------------------------------------------ CALENDARIO ---- */
  calendario: {
    titulo: "Calendario",
    descripcion: `<p>Consulta las fechas oficiales del ciclo escolar: inicio y cierre de cuatrimestres,
      entregas, evaluaciones y días inhábiles.</p>`,
    eventos: [
      { fecha: "4 de agosto",      titulo: "Inicio del Primer cuatrimestre",              tipo: "Cuatrimestre" },
      { fecha: "17 de agosto",     titulo: "Entrega de la Actividad 2 (Cultura Digital I)", tipo: "Entrega" },
      { fecha: "24 de agosto",     titulo: "Cierre de la Actividad 3",                    tipo: "Entrega" },
      { fecha: "2 de septiembre",  titulo: "Evaluación parcial 2",                        tipo: "Evaluación" },
      { fecha: "16 de septiembre", titulo: "Día inhábil — Independencia",                 tipo: "Inhábil" },
      { fecha: "28 de septiembre", titulo: "Cierre del Primer cuatrimestre",              tipo: "Cuatrimestre" },
      { fecha: "5 de octubre",     titulo: "Inicio del Segundo cuatrimestre",             tipo: "Cuatrimestre" },
    ],
  },

  /* ------------------------------------------------------ BIBLIOTECA ---- */
  biblioteca: {
    libros: [
      { titulo: "Cultura digital para el bachillerato",      autor: "Ma. Elena Ávila",     editorial: "Patria",       tipo: "Libro digital" },
      { titulo: "Pensamiento matemático I",                  autor: "Ismael Vázquez",      editorial: "Santillana",   tipo: "Libro digital" },
      { titulo: "Humanidades: pensar el mundo",              autor: "Rocío Peña",          editorial: "Esfinge",      tipo: "Libro digital" },
      { titulo: "Lengua y comunicación I",                   autor: "Alejandro Nájera",    editorial: "Pearson",      tipo: "Libro digital" },
      { titulo: "Marco Curricular Común de la EMS",          autor: "SEP",                 editorial: "SEP",          tipo: "Normativa" },
      { titulo: "English File — Elementary",                 autor: "Oxenden & Latham",    editorial: "Oxford",       tipo: "Libro digital" },
    ],
    videos: [
      { titulo: "Cómo cuidar tu huella digital",           duracion: "11:20", seccion: "Cultura Digital" },
      { titulo: "Hojas de cálculo desde cero",             duracion: "16:45", seccion: "Cultura Digital" },
      { titulo: "Ecuaciones de primer grado explicadas",   duracion: "13:08", seccion: "Matemáticas" },
      { titulo: "Cómo redactar un ensayo escolar",         duracion: "14:52", seccion: "Lengua y Comunicación" },
      { titulo: "Present simple: usos y ejemplos",         duracion: "09:37", seccion: "Inglés" },
      { titulo: "Técnicas de estudio que sí funcionan",    duracion: "12:14", seccion: "Habilidades" },
    ],
  },

  /* --------------------------------------------------- SALA DE CHAT ----- */
  sala: {
    titulo: "Sala de conversación",
    descripcion: `<p>Un espacio abierto para conversar con tus compañeros y docentes sobre cualquier
      tema del bachillerato. Escribe tu mensaje y compártelo con la comunidad.</p>`,
    mensajes: [
      { autor: "Mtra. Karla Fuentes Domínguez", rol: "Docente", fecha: "Hoy, 10:22",   texto: "Recuerden que la Actividad 3 pide la hoja de cálculo con al menos dos gráficas y su interpretación. Cualquier duda la vemos el jueves en la asesoría." },
      { autor: "Emiliano Cruz Salgado",         rol: "Alumno",  fecha: "Hoy, 09:47",   texto: "¿A alguien más se le abre en blanco la plantilla de la actividad? Ya probé en dos navegadores." },
      { autor: "Renata Ibáñez Solís",           rol: "Alumna",  fecha: "Ayer, 21:05",  texto: "Les comparto un resumen que hice sobre cómo verificar fuentes, por si les sirve para el foro 2." },
      { autor: "Mtro. Óscar Villalpando Ríos",  rol: "Docente", fecha: "Ayer, 18:12",  texto: "Muy buen aporte, Renata. Agrego que para el foro también cuenta que respondan al menos a dos compañeros." },
      { autor: "Jimena Robledo Cázares",        rol: "Alumna",  fecha: "16 de agosto", texto: "¿La sesión del jueves queda grabada? Trabajo por las tardes y a veces no alcanzo a conectarme." },
    ],
  },

  /* ------------------------------------------------------ MIS LOGROS ---- */
  logros: {
    titulo: "Mis Logros",
    descripcion: `<p>Cada insignia reconoce un hábito de estudio o un resultado alcanzado dentro del campus.</p>`,
    insignias: [
      { nombre: "Constancia de acero",  detalle: "30 días seguidos de actividad",  obtenida: true },
      { nombre: "Entrega puntual",      detalle: "10 actividades sin retraso",     obtenida: true },
      { nombre: "Voz del foro",         detalle: "25 aportaciones publicadas",     obtenida: true },
      { nombre: "Cuatrimestre impecable", detalle: "Promedio superior a 9.0",      obtenida: true },
      { nombre: "Lector incansable",    detalle: "20 recursos de biblioteca",      obtenida: false },
      { nombre: "Mentor de compañeros", detalle: "5 respuestas marcadas útiles",   obtenida: false },
    ],
  },

  /* ------------------------------------------------------ CONSEJERÍA ---- */
  consejeria: {
    titulo: "Consejería Estudiantil",
    descripcion: `<p>Acompañamiento personalizado para tu bienestar académico y emocional.
      Agenda una sesión confidencial con el equipo de consejería.</p>`,
    servicios: [
      { titulo: "Orientación académica",  texto: "Organización del tiempo, técnicas de estudio y apoyo para no rezagarte." },
      { titulo: "Bienestar emocional",    texto: "Acompañamiento ante estrés, ansiedad escolar o situaciones personales." },
      { titulo: "Orientación vocacional", texto: "Exploración de intereses y opciones para después del bachillerato." },
    ],
    horarios: ["Lunes a viernes, 9:00 – 14:00 h", "Lunes, miércoles y viernes, 16:00 – 20:00 h", "Sábados, 9:00 – 13:00 h"],
  },

  /* ---------------------------------------- PANTALLAS GENÉRICAS --------- */
  genericas: {
    "boletin":     { titulo: "Boletín Educativo",  descripcion: "<p>Comunicados institucionales, convocatorias y noticias del campus.</p>",
                     items: [ {titulo:"Arranca la Generación 2026-2028", texto:"Más de 900 estudiantes inician su bachillerato en modalidad flexible este cuatrimestre."},
                              {titulo:"Semana de la Cultura Digital", texto:"Del 8 al 12 de septiembre: talleres de ofimática, ciberseguridad y creación de contenido."},
                              {titulo:"Nuevo acervo digital disponible", texto:"Se incorporaron 800 títulos alineados al Marco Curricular Común de la Educación Media Superior."} ] },
    "cert":        { titulo: "Certificaciones",    descripcion: "<p>Programas de Certificación Ejecutiva que forman parte de tu mapa curricular.</p>",
                     items: [ {titulo:"Cultura Digital I y II", texto:"Base del programa. Cultura Digital I está en curso durante el primer cuatrimestre."},
                              {titulo:"Certificación Ejecutiva en Cultura Emprendedora", texto:"Se cursa en el tercer cuatrimestre, dentro de Formación para el Trabajo I."},
                              {titulo:"Certificación Ejecutiva en Marketing Digital", texto:"Cuarto cuatrimestre. Requiere haber acreditado Cultura Digital II."},
                              {titulo:"Certificación Ejecutiva en Ventas", texto:"Quinto cuatrimestre, dentro de Formación para el Trabajo III."} ] },
    "pizarron":    { titulo: "Pizarron del éxito", descripcion: "<p>Reconocimientos a la comunidad estudiantil del cuatrimestre.</p>",
                     items: [ {titulo:"Mejor promedio del grupo", texto:"Renata Ibáñez Solís — 9.87 de promedio en las asignaturas concluidas."},
                              {titulo:"Proyecto destacado", texto:"“Mi barrio en datos”, infografía colaborativa del equipo 3 en Cultura Digital I."},
                              {titulo:"Mayor participación en foros", texto:"Emiliano Cruz Salgado — 62 aportaciones en el cuatrimestre."} ] },
    "mi-trayecto": { titulo: "Mi Trayecto",        descripcion: "<p>La ruta que has recorrido dentro del bachillerato y lo que sigue.</p>",
                     items: [ {titulo:"Primer cuatrimestre — En curso", texto:"6 asignaturas acreditadas y Cultura Digital I en curso. Avance del cuatrimestre: 88%."},
                              {titulo:"Segundo cuatrimestre — Por iniciar", texto:"Se habilita el 5 de octubre de 2026, al cerrar el primer cuatrimestre."},
                              {titulo:"Tercer y cuarto cuatrimestre", texto:"Incorporan Formación para el Trabajo I y II, con certificaciones ejecutivas."},
                              {titulo:"Quinto y sexto cuatrimestre", texto:"Cierre del bachillerato con Administración, Derecho y las certificaciones finales."} ] },
    "bolsa-trab":  { titulo: "Bolsa de Trabajo",   descripcion: "<p>Oportunidades para estudiantes de bachillerato compartidas por empresas aliadas.</p>",
                     items: [ {titulo:"Auxiliar administrativo — CDMX", texto:"Medio tiempo, horario compatible con clases. Requiere Cultura Digital I acreditada."},
                              {titulo:"Becario de redes sociales — Remoto", texto:"20 horas semanales. Apoyo económico y carta de recomendación."},
                              {titulo:"Apoyo en atención a clientes — Iztapalapa", texto:"Fin de semana. Sin experiencia previa, con capacitación pagada."} ] },
    "aprende-mas": { titulo: "Aprende Más",        descripcion: "<p>Recursos abiertos para reforzar tu formación más allá del mapa curricular.</p>",
                     items: [ {titulo:"Taller: aprende a estudiar en línea", texto:"4 sesiones grabadas sobre organización, concentración y hábitos."},
                              {titulo:"Ruta de aprendizaje: ofimática esencial", texto:"6 módulos de procesador de textos, hojas de cálculo y presentaciones."},
                              {titulo:"Club de lectura juvenil", texto:"Sesión mensual en línea. Un título por mes, elegido por la comunidad."} ] },
    "serv-esco":   { titulo: "Servicios Escolares", descripcion: "<p>Realiza trámites y solicita documentos oficiales.</p>",
                     items: [ {titulo:"Constancia de estudios", texto:"Emisión en 3 días hábiles. Documento con firma electrónica."},
                              {titulo:"Boleta de calificaciones", texto:"Historial por cuatrimestre con las asignaturas acreditadas."},
                              {titulo:"Credencial de estudiante", texto:"Reposición sujeta a la cuota vigente."},
                              {titulo:"Certificado parcial de estudios", texto:"Disponible al concluir cada cuatrimestre."} ] },
    "contact":     { titulo: "Contacto",           descripcion: "<p>Estamos para apoyarte en cualquier momento de tu bachillerato.</p>",
                     items: [ {titulo:"Atención a estudiantes", texto:"55 5482 1900 ext. 210 · atencion@agcollege.mx · Lunes a viernes 8:00 – 20:00 h"},
                              {titulo:"Servicios escolares", texto:"55 5482 1900 ext. 145 · escolares@agcollege.mx"},
                              {titulo:"Soporte técnico del campus", texto:"soporte@agcollege.mx · Respuesta en menos de 24 horas hábiles."} ] },
    "faqs":        { titulo: "Preguntas Frecuentes", descripcion: "<p>Respuestas a las dudas más comunes sobre el campus.</p>",
                     items: [ {titulo:"¿Por qué solo veo una asignatura activa?", texto:"En el modelo flexible las asignaturas se habilitan conforme avanzas. En este momento tienes Cultura Digital I en curso; el resto del primer cuatrimestre ya está acreditado."},
                              {titulo:"¿Cómo recupero mi contraseña?", texto:"Desde la pantalla de acceso, selecciona “He olvidado mi contraseña” y sigue las instrucciones enviadas a tu correo institucional."},
                              {titulo:"¿Cuándo se publican las calificaciones?", texto:"A más tardar 10 días hábiles después del cierre de cada cuatrimestre."},
                              {titulo:"¿Las sesiones quedan grabadas?", texto:"Sí, se publican en la pestaña Clases de la asignatura dentro de las 48 horas siguientes."} ] },
    "help":        { titulo: "Ayuda",              descripcion: "<p>Levanta un reporte y da seguimiento a tus solicitudes.</p>",
                     items: [ {titulo:"Reportar un problema técnico", texto:"Describe qué intentabas hacer, en qué pantalla y adjunta una captura si es posible."},
                              {titulo:"Solicitar apoyo académico", texto:"Se canaliza directamente con el docente de la asignatura."},
                              {titulo:"Mis reportes", texto:"No tienes reportes abiertos en este momento."} ] },
    "induccion":   { titulo: "Inducción",          descripcion: "<p>Todo lo que necesitas para arrancar con paso firme en tu bachillerato.</p>",
                     items: [ {titulo:"Manual del estudiante", texto:"Estructura del plan de estudios, reglamento y calendario general."},
                              {titulo:"Video de bienvenida", texto:"12 minutos. Recorrido guiado por las secciones del campus."},
                              {titulo:"Guía rápida de la plataforma", texto:"Cómo entregar actividades, participar en foros y consultar tus resultados."} ] },
  },
};
