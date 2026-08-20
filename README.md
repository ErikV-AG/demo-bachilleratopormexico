# Bachillerato por México — Demo visual del campus

Réplica del front del portal estudiantil **Campus Flexible** (React 19 + MUI 7) en HTML, CSS y
JavaScript planos, poblada con el plan de estudios del **Bachillerato por México**.
No requiere Node, ni build, ni servidor: se abre con doble clic en `index.html`.

Solo reproduce la capa visual. No hay API, ni autenticación, ni encriptación AES: todo el contenido
es estático y editable.

---

## Cómo abrirlo

**Opción 1 (la más rápida).** Doble clic en `index.html`.

**Opción 2 (recomendada si algo no carga).** Servirlo localmente:

```bash
cd campus-demo
python3 -m http.server 8000
# abrir http://localhost:8000
```

En la pantalla de acceso: marca el reCAPTCHA simulado y presiona **INGRESAR**. Usuario y contraseña
vienen precargados.

---

## Estructura

```
campus-demo/
├── index.html          Documento raíz
├── css/campus.css      Réplica del tema MUI (botones, tabs, acordeones, drawer, campos)
├── js/data.js          ← TODO EL CONTENIDO EDITABLE (incluye el mapa curricular)
├── js/icons.js         Catálogo de 48 SVG extraídos del proyecto original
├── js/app.js           Router por hash y render de vistas
├── img/                Logos e imágenes del proyecto original (comprimidas)
├── fonts/              Gotham (.otf/.ttf) tal como los usa el proyecto original
├── cursos/             ← AQUÍ VA EL CONTENIDO DE LA CERTIFICACIÓN (ver abajo)
├── video/              ← AQUÍ VA EL VIDEO DE PERSON-AG (ver abajo)
└── instalar-contenido.py   Script que coloca los ZIP de Rise en su carpeta
```

---

## Contenido de la certificación (paquetes Rise)

El aula de **Cultura Digital I** muestra los seis recursos de la certificación incrustados como
frames dentro del campus, con su navegación propia. El demo se entrega con las carpetas
preparadas pero vacías: el contenido lo colocas tú.

### Dónde va cada recurso

| Recurso | Carpeta |
|---|---|
| Presentación | `cursos/presentacion/` |
| Módulo 1 | `cursos/modulo-1/` |
| Módulo 2 | `cursos/modulo-2/` |
| Módulo 3 | `cursos/modulo-3/` |
| Módulo 4 | `cursos/modulo-4/` |
| Cierre | `cursos/cierre/` |

### Opción A — automática (recomendada)

Deja los ZIP donde estén y desde la raíz del demo ejecuta:

```bash
python3 instalar-contenido.py ~/Descargas
```

Lee cada ZIP, lo identifica por su título y lo deja en la carpeta correcta. Al final te dice qué
instaló y qué falta. Solo necesitas Python 3, sin instalar nada más.

### Opción B — a mano

1. Descomprime el ZIP del recurso (por ejemplo `modulo-1-raw-DEz1dhpi.zip`).
2. Dentro hay una carpeta `content`.
3. Copia **lo que está dentro** de `content` a la carpeta del recurso.

El resultado debe ser:

```
cursos/modulo-1/
├── index.html      ← imprescindible
├── runtime-data.js
├── assets/
└── lib/
```

Se copia el contenido de `content`, no la carpeta `content` completa. Si te queda
`cursos/modulo-1/content/index.html`, el campus no lo encontrará.

### Mientras tanto

Cada recurso que aún no tenga contenido muestra en el visor un aviso con su ruta exacta y las
instrucciones. Puedes ir agregándolos de uno en uno.

### Person-AG (avatares conversacionales)

En el borde derecho del campus hay un cintillo **Person-AG**. Al hacer clic se recorre y muestra los
avatares disponibles; al elegir uno se abre a pantalla completa dentro de un frame, con una X para
cerrar (o la tecla Esc). Al cerrar se descarga el frame, de modo que el avatar deja de escuchar.

Al abrir el cintillo también se reproduce un video de introducción a **80 % de la pantalla**, encima
del campus: arranca con sonido y tiene pausa, silencio y X para cerrar. Al terminar el video, el
reproductor se cierra solo y quedan a la vista las opciones de avatares.

Coloca tu video en `video/person-ag.mp4` (hay un `LEEME.txt` en esa carpeta con el detalle). Si el
archivo no está, el cintillo abre directo con los avatares, sin video. Se configura en `js/data.js`:

```js
video: {
  archivo: "video/person-ag.mp4",
  repetirEnCadaApertura: true,   // false = solo la primera vez por sesión
},
```

Formato recomendado: MP4 con video H.264 y audio AAC. Algunos navegadores bloquean el audio
automático; si ocurre, el video arranca en silencio y aparece un aviso para activarlo con el ícono
de sonido.

Los avatares se configuran en `js/data.js`, bloque `PERSON_AG`:

```js
{ id: "alan", nombre: "Alan Turing",
  url: "https://erikv-ag.github.io/profesores/diplomadoIA-cert3_alan.html" }
```

Agrega o quita objetos de `avatares` y el cintillo se ajusta solo. Como el contenido se carga desde
un dominio externo, requiere conexión a internet.

### Cambiar, agregar o quitar recursos

La lista vive en `js/data.js`, en el bloque `CERTIFICACION`:

```js
{ id: "modulo-1", titulo: "Módulo 1", ruta: "cursos/modulo-1/index.html",
  duracion: "45 min", estatus: "Finalizado",
  descripcion: "Primer bloque de contenido con actividades interactivas." }
```

Agrega o quita objetos de `recursos` y crea la carpeta correspondiente. El listado, la numeración
y el visor se ajustan solos. Si añades un recurso nuevo, agrégalo también al diccionario
`RECURSOS` de `instalar-contenido.py` para que el script sepa reconocerlo.

### Peso

Los paquetes de Rise son pesados (cada uno arrastra ~11 MB de librerías más sus imágenes y GIFs).
Los seis suman alrededor de 160 MB. Por eso el demo se entrega sin ellos: así pesa menos de 1 MB
y tú decides qué versión del contenido montar.

---

## Cómo editarlo

**Todo lo que se ve en pantalla vive en `js/data.js`.** Es el único archivo que necesitas tocar.
Está comentado por bloques:

| Bloque | Qué controla |
|---|---|
| `CONFIG` | Colores del tema, logo, imagen del login, nombre de la empresa, copyright |
| `CONFIG.usuario` | Nombre, matrícula, foto, programa, correo, ciudad |
| `CONFIG.login` | Títulos, textos y accesos de la pantalla de acceso |
| `MENU` | Ítems del menú lateral (`principal`, `mas`) y del menú "Información" |
| `MAPA_CURRICULAR` | Las 7 líneas de formación × 6 cuatrimestres, con el estatus de cada asignatura |
| `NOTIFICACIONES` | Contenido de la campana |
| `PAGINAS` | Contenido de cada pantalla: plan de estudios, cursos, calificaciones, etc. |

### Ejemplos

**Cambiar el color institucional** (recolorea toda la app, igual que hace la configuración por
plataforma del proyecto real):

```js
colorPrimario: "#F0D224",   // por ejemplo, la variante Coppel
```

**Ajustar el encuadre de la imagen del login:** `CONFIG.anclajeImagenLogin` fija el punto de anclaje.
Viene en `"left center"` (la imagen se alinea por su borde izquierdo y recorta por la derecha al
angostar la ventana). Si prefieres conservar el sujeto de la foto en pantallas menos anchas, usa
`"25% center"` o `"center"`.

**Cambiar el logo:** reemplaza `img/logo.png` (versión completa, ~296×98) y `img/logo-mini.png`
(versión reducida, 56×56). Mantén los nombres o actualiza las rutas en `CONFIG`.

**Cambiar la asignatura en curso.** En `MAPA_CURRICULAR` cada asignatura lleva tres campos:

```js
{ c: 1, titulo: "Cultura Digital I", estatus: "Cursando" }
//  ↑ cuatrimestre (1-6)              ↑ Finalizado | Cursando | No disponible
```

Pon `"Cursando"` en la que corresponda y ajusta las demás. Ese estatus alimenta a la vez el Plan de
estudios, el diálogo del Mapa curricular y los colores de los botones. Después actualiza
`PAGINAS.cursosActivos.cursos` y `PAGINAS.detalleCurso` para que el aula muestre esa asignatura.

**Agregar una asignatura:** añade un objeto a la línea de formación correspondiente dentro de
`MAPA_CURRICULAR.lineas[n].materias`, indicando su cuatrimestre en `c`.

**Agregar una pantalla nueva:** añade una entrada en `PAGINAS.genericas` con el mismo `id` que
uses en `MENU`. Se renderiza automáticamente como lista de acordeones, sin tocar `app.js`.

**Estatus disponibles** (definen color e ícono, igual que `StatusIcon.tsx` del original):
`Finalizado` (verde), `Cursando` / `Entregado` (ámbar), `Sin Iniciar` (gris), `Reprobado` (rojo).

---

## Qué se replicó del proyecto original

**Tema.** Paleta completa (`#0C4D88` primario, `#1F7B5C` éxito, `#D9A514` advertencia,
`#E02B1D` error, `#231F20` texto) y la escala tipográfica con sus seis breakpoints, tomadas de
`src/themes/default.tsx`.

**Tipografía.** Gotham para títulos y Roboto para cuerpo, con los archivos de fuente reales de
`public/fonts`.

**Íconos.** 48 SVG extraídos de `src/assets/IconsCustomize` y `src/assets/icons`, con
`stroke="currentColor"` para que se recoloreen como lo hace el componente `DsSvgIcon`.

**Navegación.** El menú lateral y sus grupos (Menú / Más / Más información) siguen la estructura de
`src/types/menu.tsx` y `src/types/constants.ts`.

**Plan de estudios.** Las 42 asignaturas del mapa curricular oficial, organizadas en 7 líneas de
formación (Ciencias Experimentales, Pensamiento Lógico-Matemático, Humanidades, Ciencias Sociales,
Ciencias de la Comunicación, Programas de Certificación Ejecutiva y Socioemocional) a lo largo de
6 cuatrimestres. El botón **Mapa curricular** abre la retícula completa con el mismo formato del
documento institucional.

**Comportamientos.** Drawer mini-variant que se expande al pasar el mouse (90 px → 240 px, con
cambio de logo), barra superior fija con la sombra `#6BBBE466`, badge de notificaciones sin leer,
menús flotantes con la punta triangular, acordeones, pestañas, diálogos, snackbar, pantalla de
carga inicial, y barra inferior con menú desplegable en móvil.

### Pantallas incluidas

Acceso · Plan de estudios (6 cuatrimestres + mapa curricular) · Cursos Activos · Detalle de curso
(Contenido, Actividades/Casos, Foros, Clases, Evaluaciones) · Mis Resultados · Calendario · Biblioteca y Videoteca · Sala de conversación ·
Mi Perfil · Notificaciones · Mis Logros · Consejería Estudiantil · Boletín Educativo ·
Certificaciones · Pizarrón del éxito · Mi Trayecto · Bolsa de Trabajo · Aprende Más ·
Servicios Escolares · Contacto · Preguntas Frecuentes · Ayuda · Inducción · 404.

---

## Diferencias deliberadas respecto al original

- Con el menú lateral colapsado, el contenido arranca después de los 90 px del drawer, así que
  nunca queda tapado. En el original el contenedor va centrado y el drawer expandido monta sobre
  el texto.
- El reCAPTCHA es una simulación visual, sin verificación real.
- El calendario muestra una tabla de eventos en lugar del PDF embebido.
- El mapa curricular se dibuja como tabla HTML a partir de `MAPA_CURRICULAR`, no como PDF: así
  refleja en vivo el estatus de cada asignatura.
- El editor de la sala de conversación es un `contenteditable` con barra decorativa, no TipTap.
- Los botones que dispararían llamadas al backend responden con un aviso o un diálogo de ejemplo.
- Los paquetes de Rise se incrustan como `iframe`. No hay comunicación SCORM/xAPI con el campus:
  el avance que muestra cada recurso es el que trae el propio paquete, y el estatus que ves en el
  listado sale de `CERTIFICACION` en `data.js`.
