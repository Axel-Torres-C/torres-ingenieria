/* =====================================================================
   apps.js · ENTRADAS DEL CATÁLOGO · Torres & Ingeniería
   ---------------------------------------------------------------------
   Cada objeto de ENTRADAS_APPS es una publicación (como una entrada de
   Blogspot). La portada muestra las tarjetas en el MISMO ORDEN del
   arreglo: pon las apps nuevas ARRIBA.

   CÓMO AGREGAR UNA APP NUEVA
   1. Copia la PLANTILLA de abajo (desde «{» hasta «},»).
   2. Pégala dentro de ENTRADAS_APPS, al inicio.
   3. Cambia los textos y las rutas de las imágenes.
   4. Sube las imágenes a  img/apps/<carpeta-de-tu-app>/  y la demo al
      bucket «programas-demo» de Supabase con el MISMO nombre que pongas
      en ruta_demo.

   CAMPOS
   id              Identificador único para el enlace, sin espacios ni
                   tildes. La entrada se abre en  tu-sitio/#/app/<id>
   titulo          Nombre de la app.
   version         Versión que se muestra (ej. 'v1.0.1').
   calculadora     'HP Prime' o 'HP 50g' (así funciona el filtro).
   fecha           Texto libre (ej. 'Noviembre 2026').
   precio          Ej. 'S/ 35.00'. Si lo dejas vacío ('') la página dice
                   «Precio a consultar» y el mensaje de WhatsApp lo omite.
   ruta_demo       Nombre del archivo en el bucket «programas-demo».
                   Vacío ('') = el botón dice «Demo próximamente».
   imagen_portada  Imagen 16:9 (1920×1080 o 1600×900). Puedes usar el
                   flyer de la app exportado como imagen.
   icono           Icono cuadrado de la app (opcional). Ideal: 152×152 px
                   (el icono de 38×38 de la calculadora agrandado ×4).
   etiqueta        Texto pequeño sobre el título, ej. 'Nuevo' (opcional).
   normativa       Normas en una línea, separadas con « · » (opcional).
   eslogan         Frase corta debajo del título (opcional).
   resumen         2 o 3 líneas para la tarjeta de la portada.
   contenido_html  El artículo completo (usa las clases de abajo).

   CLASES PARA contenido_html (ya tienen estilo en index.html)
   <p class="ti-lead">              Párrafo de introducción, más grande.
   <h3>                             Título de sección.
   <div class="ti-normativa">       Bloque de normas; cada norma es
     <span class="ti-norma"><b>E.070</b> Albañilería</span>
   <div class="ti-funciones">       Grilla de funciones; cada una es
     <article class="ti-funcion">
       <span class="ti-funcion__etiqueta">Pestaña X</span>
       <h4>Título</h4><p>Frase corta</p>
       <img class="ti-pixel" src="captura.png" alt="...">   (opcional)
     </article>
   <div class="ti-formula">k = MR / 19.4<small>nota</small></div>
                                    Fórmula grande (sirve en lugar de
                                    una captura dentro de ti-funcion).
   <ul class="ti-lista">            Lista con marcas de verificación.
   <ul class="ti-chips">            Etiquetas pequeñas (extras).
   <div class="ti-capturas">        Grilla de capturas; cada una es
     <figure class="ti-captura"><img class="ti-pixel" src="..." alt="...">
       <figcaption>Leyenda</figcaption></figure>
   class="ti-pixel"                 Marca una captura de calculadora: al
                                    tocarla se amplía nítida, sin suavizado.
   <figure class="ti-calculadora">  Imagen de la calculadora con brillo.
   <div class="ti-aviso">           Aviso. Variantes: ti-aviso--info
                                    (azul), ti-aviso--ok (verde),
                                    ti-aviso--alerta (naranja).
   <ol class="ti-pasos">            Pasos numerados (instalación).
   <table class="ti-tabla">         Tabla técnica (resultados, datos).
   <div class="ti-video"><iframe src="https://www.youtube.com/embed/ID"
     title="..." allowfullscreen></iframe></div>      Video 16:9.
   <div class="ti-panel-oscuro">    Bloque oscuro con brillo (estilo flyer).
   Toca cualquier imagen del artículo para verla en grande.
   ===================================================================== */

/* ---------------------------------------------------------------------
   PLANTILLA · copia este bloque para una app nueva
   ---------------------------------------------------------------------
  {
    id: 'nombre-de-la-app',
    titulo: 'Nombre de la App',
    version: 'v1.0',
    calculadora: 'HP Prime',
    fecha: 'Diciembre 2026',
    precio: 'S/ 35.00',
    ruta_demo: 'NOMBRE_DEMO.hpappdir.zip',
    imagen_portada: 'img/apps/nombre/portada.webp',
    icono: 'img/apps/nombre/icono.png',
    etiqueta: 'Nuevo',
    normativa: 'Norma 1 · Norma 2',
    eslogan: 'Una frase corta. En tu HP Prime.',
    resumen: 'Qué resuelve la app, en dos o tres líneas.',
    contenido_html: `
      <p class="ti-lead">Introducción: qué hace la app y para quién es.</p>

      <div class="ti-normativa">
        <span class="ti-norma"><b>Norma 1</b> Descripción</span>
        <span class="ti-norma"><b>Norma 2</b> Descripción</span>
      </div>

      <h3>Funciones</h3>
      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña 1</span>
          <h4>Función 1</h4>
          <p>Qué hace, en una frase.</p>
          <img class="ti-pixel" src="img/apps/nombre/captura1.png" alt="Pantalla de la función 1" loading="lazy">
        </article>
      </div>

      <ul class="ti-chips"><li>Proyectos guardados</li><li>Ejemplos</li><li>Edición táctil</li></ul>

      <div class="ti-aviso ti-aviso--info">Un aviso o nota importante.</div>

      <h3>Instalación</h3>
      <ol class="ti-pasos">
        <li><b>Paso 1.</b> Descripción.</li>
        <li><b>Paso 2.</b> Descripción.</li>
      </ol>
    `
  },
   --------------------------------------------------------------------- */

const ENTRADAS_APPS = [

  /* ===================================================================
     1 · ALBAÑILERÍA ESTRUCTURAL · HP Prime
     =================================================================== */
  {
    id: 'albanileria-estructural',
    titulo: 'Albañilería Estructural',
    version: 'v4.4.1',
    calculadora: 'HP Prime',
    fecha: 'Noviembre 2026',
    precio: 'S/ 30.00 - $ 9.00',                                   // ← PENDIENTE: tu precio, ej. 'S/ 45.00'
    ruta_demo: 'ALBA_DEMO.hpappdir.zip',          // ← mismo nombre que en el bucket «programas-demo»
    imagen_portada: 'img/apps/albanileria/portada.webp',
    icono: 'img/apps/albanileria/icono.png',
    etiqueta: 'Nuevo',
    normativa: 'E.070 · E.030 · E.020',
    eslogan: 'Del plano al análisis sísmico. En tu HP Prime.',
    resumen: 'Modela la planta, reparte cada losa entre sus muros y verifica la densidad de muros, el esfuerzo axial y el análisis sísmico estático con la norma peruana.',
    contenido_html: `
      <p class="ti-lead">Modela la planta de una edificación de albañilería confinada, reparte cada losa entre sus muros y obtén la densidad de muros, el esfuerzo axial y el análisis sísmico estático. Todo en la misma calculadora que llevas a clase y a la obra.</p>

      <div class="ti-normativa">
        <span class="ti-norma"><b>E.070</b> Albañilería</span>
        <span class="ti-norma"><b>E.030</b> Diseño sismorresistente</span>
        <span class="ti-norma"><b>E.020</b> Cargas</span>
      </div>

      <h3>Seis pestañas. Todo el flujo de diseño.</h3>
      <p>Archivo, Modelado, Losas, Cargas, Sismo y Análisis, en el mismo orden en que resuelves el ejercicio.</p>

      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Modelado</span>
          <h4>Modelado</h4>
          <p>Dibuja muros, vigas y nudos en el plano o ingrésalos a mano.</p>
          <img class="ti-pixel" src="img/apps/albanileria/modelado.png" alt="Pantalla Modelado: muros y vigas en el plano" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Losas › Detalles</span>
          <h4>Áreas tributarias</h4>
          <p>Reparte cada losa entre sus muros: método del sobre a 45° o franja de 4e.</p>
          <img class="ti-pixel" src="img/apps/albanileria/reparto-losa.png" alt="Reparto de la losa A1 entre los muros MX1, MX2, MY1 y MY2" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Cargas</span>
          <h4>Cargas</h4>
          <p>CM y CV por paño: peso propio, piso terminado y tabiquería.</p>
          <img class="ti-pixel" src="img/apps/albanileria/cargas.png" alt="Pantalla Cargas: carga muerta por paño sobre el plano" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Análisis · E.070</span>
          <h4>Densidad y axial</h4>
          <p>Densidad mínima de muros en X e Y y esfuerzo axial de cada muro.</p>
          <img class="ti-pixel" src="img/apps/albanileria/densidad-axial.png" alt="Pantalla de densidad de muros y esfuerzo axial" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Sismo</span>
          <h4>Sismo E.030</h4>
          <p>Parámetros Z, U, S y R; cortante basal, fuerzas por piso, volteo, centros y torsión.</p>
          <img class="ti-pixel" src="img/apps/albanileria/sismo.png" alt="Pantalla Sismo: parámetros de sitio y sistema de la E.030" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Análisis</span>
          <h4>Tablas y reporte</h4>
          <p>Rigideces, cortantes por muro, procedimiento y reporte completo.</p>
          <img class="ti-pixel" src="img/apps/albanileria/analisis.png" alt="Pantalla Análisis: resultados sísmicos, centros y muro elegido" loading="lazy">
        </article>
      </div>

      <ul class="ti-chips"><li>Proyectos guardados</li><li>Ejemplos de examen</li><li>Edición táctil</li></ul>

      <h3>Ejemplo resuelto incluido</h3>
      <p>El proyecto <code>ALBA_EXM_UCSM</code> viene listo para recorrer: 3 pisos, 80 m² por planta, zona 4 y suelo S3.</p>
      <table class="ti-tabla">
        <thead><tr><th>Verificación</th><th>Resultado</th><th></th></tr></thead>
        <tbody>
          <tr><td>Densidad de muros en X (mín. 0.02893)</td><td>0.0415</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Densidad de muros en Y (mín. 0.02893)</td><td>0.03948</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Esfuerzo axial: muros verificados</td><td>6 de 6 · σm máx 6.62 (MY2)</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Peso total P · cortante basal V</td><td>206.16 tf · 92.77 tf</td><td></td></tr>
          <tr><td>Factor de seguridad al volteo X · Y</td><td>1.39 · 1.2</td><td><span class="ti-ok">Cumple</span></td></tr>
        </tbody>
      </table>

      <h3>Prueba la demo</h3>
      <div class="ti-aviso ti-aviso--info"><b>ALBA DEMO</b> se ve igual que la app final y trae el ejemplo resuelto para recorrer: pestañas, plano, reparto de cada losa, cargas, tablas, menú sísmico y reporte. No permite editar, guardar ni calcular otros proyectos, y no pide licencia.</div>

      <h3>Instalación</h3>
      <ol class="ti-pasos">
        <li><b>Instala el HP Prime Connectivity Kit.</b> Es el programa gratuito de HP para pasar archivos de la PC a la calculadora o al emulador HP Prime Virtual Calculator.</li>
        <li><b>Descomprime el .zip.</b> Dentro está la carpeta <code>.hpappdir</code> de la app.</li>
        <li><b>Arrastra la carpeta .hpappdir</b> completa y sin renombrarla a «Biblioteca de aplicaciones», con la calculadora conectada. Luego ábrela con la tecla <kbd>Apps</kbd>.</li>
      </ol>
      <div class="ti-aviso ti-aviso--alerta">La licencia queda ligada al número de serie de una calculadora. Si abres la app completa en una calculadora no autorizada, el aviso te muestra su serial para que lo envíes.</div>
    `
  },

  /* ===================================================================
     2 · DISEÑO DE PAVIMENTOS · HP Prime
     =================================================================== */
  {
    id: 'diseno-de-pavimentos',
    titulo: 'Diseño de Pavimentos',
    version: 'v1.0.1',
    calculadora: 'HP Prime',
    fecha: 'Noviembre 2026',
    precio: 'S/ 25.00 - $ 8.00',
    ruta_demo: '',                                // ← cuando subas la demo, pon aquí su nombre (ej. 'PAVIMENTOS_DEMO.hpappdir.zip')
    imagen_portada: 'img/apps/pavimentos/portada.webp',
    icono: 'img/apps/pavimentos/icono.png',
    etiqueta: 'Nuevo',
    normativa: 'AASHTO 93 · RNV · Manual MTC',
    eslogan: 'Flexible, rígido y tránsito. Con AASHTO 93.',
    resumen: 'Resuelve SN, W18, MR, D o k con la ecuación AASHTO 93, diseña las capas con los mínimos AASHTO y calcula el W18 por vehículos y ejes con las cargas del RNV.',
    contenido_html: `
      <p class="ti-lead">Despeja la incógnita que necesites, arma las capas y calcula el tránsito, sin salir de la calculadora. Pavimento flexible y rígido con la guía AASHTO 93.</p>

      <div class="ti-normativa">
        <span class="ti-norma"><b>AASHTO 93</b> Diseño de pavimentos flexibles y rígidos</span>
        <span class="ti-norma"><b>RNV</b> Cargas legales por eje (S7, S11, T16, T18, R23, R25)</span>
        <span class="ti-norma"><b>Manual MTC 2014</b> Correlación MR – CBR</span>
      </div>

      <h3>Cuatro pestañas. Todo el pavimento.</h3>
      <p>Tránsito, Flexible, Capas y Rígido, además de Archivo para tus proyectos.</p>

      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Flexible</span>
          <h4>Flexible</h4>
          <p>Resuelve SN, W18 o MR con la ecuación AASHTO 93 y dibuja la curva de diseño.</p>
          <img class="ti-pixel" src="img/apps/pavimentos/flexible-curva.png" alt="Curva de diseño del pavimento flexible: W18 contra SN" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Capas</span>
          <h4>Diseño por capas</h4>
          <p>Carpeta, base y subbase con coeficientes a y m, mínimos AASHTO y redondeo.</p>
          <img class="ti-pixel" src="img/apps/pavimentos/capas.png" alt="Pantalla Capas: espesores de carpeta, base y subbase" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Rígido</span>
          <h4>Rígido</h4>
          <p>Resuelve D, W18 o k y da la losa adoptada con su W18 admisible.</p>
          <img class="ti-pixel" src="img/apps/pavimentos/rigido.png" alt="Pantalla Rígido: espesor de losa y gráfico" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Tránsito</span>
          <h4>Tránsito</h4>
          <p>W18 por vehículos y ejes (LEF AASHTO 93) con cargas del RNV; lo envía a Flexible y Rígido e itera.</p>
          <img class="ti-pixel" src="img/apps/pavimentos/transito.png" alt="Pantalla Tránsito: W18 de diseño y aporte por vehículo" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Herramientas</span>
          <h4>Correlaciones</h4>
          <p>MR desde CBR (AASHTO y MTC), a2 y a3 desde los módulos, y k desde MR.</p>
          <div class="ti-formula">k = MR / 19.4<small>CBR → MR · módulos → a2, a3</small></div>
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Resultados</span>
          <h4>Gráficos y tablas</h4>
          <p>Curvas de diseño, perfil, detalle paso a paso y tablas de la guía.</p>
          <div class="ti-formula">R · m · Cd · J<small>Tablas AASHTO a un toque</small></div>
        </article>
      </div>

      <ul class="ti-chips"><li>Proyectos guardados</li><li>Ejemplos de la Guía</li><li>Edición táctil</li></ul>

      <h3>Ejemplo con tránsito incluido</h3>
      <p>El proyecto <code>PAV_EJ_TRANSITO</code> calcula el W18 por ejes, lo lleva a flexible y rígido, y arma las capas.</p>
      <table class="ti-tabla">
        <thead><tr><th>Resultado</th><th>Valor</th></tr></thead>
        <tbody>
          <tr><td>W18 de diseño, flexible</td><td>8.64·10<sup>6</sup> ESAL</td></tr>
          <tr><td>Número estructural SN requerido · adoptado</td><td>4.74 · 4.78</td></tr>
          <tr><td>Capas con mínimos AASHTO</td><td>Carpeta 17 cm · Base 16 cm · Subbase 22 cm</td></tr>
          <tr><td>W18 de diseño, rígido</td><td>1.27·10<sup>7</sup> ESAL</td></tr>
          <tr><td>Espesor de losa D</td><td>10.36 pulg (26.3 cm) → losa de 27 cm</td></tr>
        </tbody>
      </table>

      <h3>Instalación</h3>
      <ol class="ti-pasos">
        <li><b>Instala el HP Prime Connectivity Kit</b> en tu PC.</li>
        <li><b>Descomprime el .zip.</b> Dentro está la carpeta <code>.hpappdir</code> de la app.</li>
        <li><b>Arrastra la carpeta .hpappdir</b> completa y sin renombrarla a «Biblioteca de aplicaciones», con la calculadora conectada. Luego ábrela con la tecla <kbd>Apps</kbd>.</li>
      </ol>
      <div class="ti-aviso ti-aviso--alerta">La licencia queda ligada al número de serie de una calculadora. En una calculadora no autorizada, el aviso de la app te muestra su serial.</div>
    `
  },

  /* ===================================================================
     3 · ENSAYO CBR · HP 50g
     =================================================================== */
  {
    id: 'ensayo-cbr-hp50g',
    titulo: 'Ensayo CBR',
    version: 'v1.0',
    calculadora: 'HP 50g',
    fecha: 'Octubre 2026',
    precio: 'S/ 15.00 - $ 5.00',                                   // ← PENDIENTE: tu precio, ej. 'S/ 25.00'
    ruta_demo: '',                                // ← vacío = «Demo próximamente»
    imagen_portada: 'img/apps/cbr/portada.webp',
    icono: 'img/apps/cbr/icono.png',
    etiqueta: 'Nuevo',
    normativa: 'MTC E 132 · NTP 339.145',
    eslogan: 'Del laboratorio al CBR de diseño. En tu HP 50g.',
    resumen: 'Procesa el ensayo CBR completo: compactación, expansión, penetración con corrección por tangente y CBR al 95 % y 100 % de la densidad seca máxima, con la categoría de la subrasante.',
    contenido_html: `
      <p class="ti-lead">Un programa para tu HP 50g que procesa el ensayo CBR de principio a fin: ingresas las lecturas del laboratorio y obtienes el CBR de diseño, la categoría de la subrasante y si cumple el mínimo de la capa.</p>

      <div class="ti-normativa">
        <span class="ti-norma"><b>MTC E 132</b> CBR de suelos (laboratorio)</span>
        <span class="ti-norma"><b>NTP 339.145</b> CBR de suelos compactados en el laboratorio</span>
        <span class="ti-norma"><b>Manual MTC 2014</b> Categorías de subrasante S0 a S5</span>
      </div>

      <h3>Siete opciones, en el orden del ensayo</h3>
      <p>Entras al directorio <code>CBR</code>, presionas <kbd>INICIO</kbd> y recorres el menú.</p>

      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Opción 1</span>
          <h4>Configuración</h4>
          <p>Norma MTC (12-26-55 golpes) o NTP (10-25-56), condición saturada o no saturada, capa (subrasante, subbase o base), interpolación lineal o cuadrática, unidad de carga (kgf, N, kN, lbf), anillo y diámetro del pistón.</p>
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Opción 2</span>
          <h4>Compactación</h4>
          <p>Volumen del molde con verificación, humedad, densidad seca y peso unitario seco γd en kN/m³.</p>
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Opción 3</span>
          <h4>Expansión</h4>
          <p>Porcentaje de cada espécimen, potencial de expansión y tratamiento según la fluctuación de humedad.</p>
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Opción 4</span>
          <h4>Penetración</h4>
          <p>Cargas desde 0.025"; corrección automática por tangente, x0 manual o sin corrección; CBR a 0.1" y 0.2", con aviso si el valor salió extrapolado.</p>
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Opción 5</span>
          <h4>Resultados 95/100</h4>
          <p>CBR al 100 % y al 95 % del γd máximo, CBR de diseño, categoría S0 a S5 y verificación del mínimo de la capa.</p>
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Opciones 6 y 7</span>
          <h4>Gráficas y tablas</h4>
          <p>Curva carga–penetración con su tangente, γd contra CBR con líneas al 95 % y 100 %, y tablas de referencia.</p>
        </article>
      </div>

      <h3>Las gráficas que dibuja</h3>
      <div class="ti-capturas">
        <figure class="ti-captura">
          <img src="img/apps/cbr/grafica-carga-penetracion.webp" alt="Curva carga contra penetración con la tangente de corrección y x0" loading="lazy">
          <figcaption>Carga–penetración: la tangente corrige el origen (x0) y se leen las cargas a 0.1" y 0.2".</figcaption>
        </figure>
        <figure class="ti-captura">
          <img src="img/apps/cbr/grafica-gd-cbr.webp" alt="Gráfica de densidad seca contra CBR con líneas al 95 y 100 por ciento" loading="lazy">
          <figcaption>γd contra CBR: el CBR de diseño se lee al 95 % del γd máximo.</figcaption>
        </figure>
      </div>
      <p class="ti-nota">Ilustraciones con los datos del ejemplo del programa; en la HP 50g se dibujan en su pantalla.</p>

      <div class="ti-aviso ti-aviso--ok">Resultados comprobados con la hoja Excel de CBR: cargas corregidas, CBR a 0.1" y 0.2", valores al 95 % y 100 % (interpolación lineal y cuadrática), expansión y peso unitario seco.</div>

      <h3>Instalación en la HP 50g</h3>
      <ol class="ti-pasos">
        <li><b>Con el Connectivity Kit (recomendado).</b> Conecta la HP 50g por USB y envía <code>CBR.txt</code> desde el HP Connectivity Kit (Conn4x). En HOME aparece el directorio <code>CBR</code>.</li>
        <li><b>Con tarjeta SD.</b> Copia <code>CBR.txt</code> a la tarjeta; en la calculadora escribe <code>:3:"CBR.TXT" RCL</code> y luego <code>'CBR' STO</code>. Si te llega como texto, usa el Connectivity Kit.</li>
        <li><b>Úsalo.</b> Entra al directorio <code>CBR</code> y presiona <kbd>INICIO</kbd> en el menú.</li>
      </ol>
      <div class="ti-aviso ti-aviso--info">Las cargas de penetración se escriben entre llaves, desde 0.025": <code>{ 35.7 88.8 155.2 … }</code>. Puedes poner menos lecturas si el ensayo se cortó.</div>
    `
  },
  
  /* ===================================================================
     4 · HOJA EXCEL · DISEÑO DE MURO DE ALBAÑILERÍA CONFINADA
     =================================================================== */
  {
    id: 'excel-diseno-muro-albanileria',
    titulo: 'Diseño de Muro de Albañilería Confinada',
    version: 'v1.0',
    calculadora: 'Excel',
    fecha: 'Noviembre 2026',
    precio: 'S/ 5.00 - $ 2.00',                                   // ← PENDIENTE: tu precio, ej. 'S/ 30.00 - $ 9.00'
    ruta_demo: 'EXCEL_DISMURO_DEMO.zip',        // ← zip con tus apuntes + la práctica EXM_ALBA_PRAC_F3 (súbelo a «programas-demo»)
    imagen_portada: 'img/apps/excel-muro/portada.webp',
    icono: 'img/apps/excel-muro/icono.png',
    etiqueta: 'Nuevo',
    normativa: 'E.070 · E.030 · E.020',
    eslogan: 'Del dato del muro al detalle de armado. En una hoja de Excel.',
    resumen: 'Diseña un muro de albañilería confinada piso por piso con la E.070: axial, agrietamiento, fisuración, columnas y soleras. De regalo: la app ALBA HP para HP Prime (versión alfa).',
    contenido_html: `
      <p class="ti-lead">Una hoja de Excel que diseña un muro de albañilería confinada piso por piso. Escribes los datos del muro y las cargas de cada piso, y obtienes las verificaciones de la E.070, el diseño de las columnas de confinamiento y de la viga solera, y su detalle de armado.</p>

      <div class="ti-aviso ti-aviso--ok"><b>De regalo con tu compra:</b> la app <b>ALBA HP · Diseño de muros</b> para HP Prime, versión alfa, que resuelve el mismo diseño en la calculadora.</div>

      <div class="ti-normativa">
        <span class="ti-norma"><b>E.070</b> Albañilería</span>
        <span class="ti-norma"><b>E.030</b> Diseño sismorresistente</span>
        <span class="ti-norma"><b>E.020</b> Cargas</span>
        <span class="ti-norma"><b>E.060 · ACI 318</b> Factores φ</span>
      </div>

      <h3>Todo el diseño del muro, en orden.</h3>
      <p>De los datos a las verificaciones, y de las verificaciones al acero de cada elemento de confinamiento.</p>

      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Datos</span>
          <h4>Muro y cargas</h4>
          <p>f'm, v'm, t, h, L, columnas, f'c y fy, y las cargas Pcm, Pcv, Ve y Me de cada piso. Dibuja el muro con sus pisos.</p>
          <img src="img/apps/excel-muro/datos-cargas.webp" alt="Hoja de datos del muro, tabla de cargas por piso y dibujo del muro de 5 pisos" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">E.070 · 7.1.1, 8.5 y 8.6</span>
          <h4>Verificaciones</h4>
          <p>Esfuerzo axial máximo, agrietamiento diagonal con Vm1/Ve1 y control de fisuración Ve ≤ 0.55&nbsp;Vm.</p>
          <img src="img/apps/excel-muro/verificaciones.webp" alt="Tablas de esfuerzo axial, agrietamiento diagonal y control de fisuración por piso" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">E.070 · 8.6.3 · Tabla 11</span>
          <h4>Columnas de confinamiento</h4>
          <p>Paños, longitud tributaria y fuerzas internas Pc, Vc, T y C de cada columna, con el dibujo del muro.</p>
          <img src="img/apps/excel-muro/columnas.webp" alt="Diseño de columnas de confinamiento: paños, longitud tributaria y fuerzas de la Tabla 11" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Columna C1 · piso 1</span>
          <h4>Sección y acero</h4>
          <p>Corte-fricción, tracción, compresión del núcleo confinado y estribos, con el detalle de armado.</p>
          <img src="img/apps/excel-muro/columna-detalle.webp" alt="Diseño por corte-fricción y detalle de armado de la columna C1" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">E.070 · 8.6.3 b)</span>
          <h4>Viga solera</h4>
          <p>Tracción Ts, refuerzo longitudinal y estribos de la solera del piso agrietado.</p>
          <img src="img/apps/excel-muro/viga-solera.webp" alt="Diseño de la viga solera del primer piso con su sección" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">E.070 · 8.6.4</span>
          <h4>Pisos superiores</h4>
          <p>Refuerzo de columnas y soleras en los pisos que no se agrietan, piso por piso.</p>
          <img src="img/apps/excel-muro/pisos-superiores.webp" alt="Tablas de refuerzo de columnas y soleras de los pisos superiores no agrietados" loading="lazy">
        </article>
      </div>

      <ul class="ti-chips"><li>Factores φ de E.060 y ACI 318</li><li>Tabla de varillas</li><li>Resumen por elemento</li></ul>

      <h3>Ejemplo resuelto incluido</h3>
      <p>Muro de 8.00 m, t = 24 cm, 5 pisos de 2.80 m y 3 columnas, con f'm = 65 kg/cm² y v'm = 8.1 kg/cm².</p>
      <table class="ti-tabla">
        <thead><tr><th>Resultado</th><th>Valor</th><th></th></tr></thead>
        <tbody>
          <tr><td>Esfuerzo axial, piso 1 (máx. 9.75 kg/cm²)</td><td>σm = 6.47 kg/cm²</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Control de fisuración, pisos 1 a 5</td><td>Ve ≤ 0.55&nbsp;Vm</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Amplificación al sismo severo</td><td>Vm1/Ve1 = 3</td><td></td></tr>
          <tr><td>Columna C1 (exterior), piso 1</td><td>24 × 30 cm · 6 φ1" · [] φ1/2": 1@5, 6@7.5, r@25</td><td></td></tr>
          <tr><td>Viga solera, piso 1</td><td>24 × 20 cm · 4 φ5/8" · [] φ1/4": 1@5, 4@10, r@25</td><td></td></tr>
        </tbody>
      </table>

      <h3>De regalo: ALBA HP en tu HP Prime</h3>
      <p>Con la hoja completa recibes la app <b>ALBA HP · Diseño de muros</b> para HP Prime. Sigue el mismo diseño que el Excel y reparte las cargas con un método ideal de distribución de área tributaria a cada muro. Toca cada resultado para ver su fórmula.</p>
      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Portada</span>
          <h4>ALBA HP</h4>
          <p>Ocho pestañas: Datos, Axial, Sismo, Corte, Verif, Col., Solera y Final.</p>
          <img class="ti-pixel" src="img/apps/excel-muro/alfa-portada.webp" alt="Portada de la app ALBA HP en la HP Prime" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Axial</span>
          <h4>Densidad y axial</h4>
          <p>Piso por piso, con el mínimo del examen y el de la propuesta de norma.</p>
          <img class="ti-pixel" src="img/apps/excel-muro/alfa-axial.webp" alt="Pestaña Axial: densidad de muros y esfuerzo axial del piso 1" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Gráficos</span>
          <h4>Geometría del muro</h4>
          <p>El muro con sus paños, columnas y pisos, y si cada piso cumple.</p>
          <img class="ti-pixel" src="img/apps/excel-muro/alfa-muro-geometria.webp" alt="Gráfico de la geometría del muro de 5 pisos con sus paños" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Gráficos</span>
          <h4>Sección de columna</h4>
          <p>Armado de la columna con As requerido, As colocado y estribos.</p>
          <img class="ti-pixel" src="img/apps/excel-muro/alfa-columna-seccion.webp" alt="Gráfico de la sección de la columna C1 del piso 1" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Col.</span>
          <h4>Estribos y núcleo</h4>
          <p>Tabla por piso con celdas azules para editar y chequeo de cada fila.</p>
          <img class="ti-pixel" src="img/apps/excel-muro/alfa-estribos-nucleo.webp" alt="Tabla de estribos y núcleo de la columna C1 por piso" loading="lazy">
        </article>
      </div>
      <div class="ti-aviso ti-aviso--alerta"><b>Versión alfa:</b> la app aún no está terminada y es de uso académico. No reemplaza la revisión del diseño de obra. Recibirás sus actualizaciones en Mis licencias.</div>

      <h3>Descarga gratis: apuntes + práctica</h3>
      <p>El zip de la demo trae mis apuntes del formulario de verificaciones y diseño, y la hoja de la práctica <code>EXM_ALBA_PRAC_F3</code> (parámetros sísmicos, fuerzas por nivel, densidad de muros, agrietamiento y fisuración).</p>
      <div class="ti-capturas">
        <figure class="ti-captura">
          <img src="img/apps/excel-muro/apuntes.webp" alt="Página de los apuntes: formulario de verificaciones y diseño" loading="lazy">
          <figcaption>Apuntes: formulario de verificaciones y diseño (PDF).</figcaption>
        </figure>
        <figure class="ti-captura">
          <img src="img/apps/excel-muro/practica.webp" alt="Hoja de la práctica de albañilería fase 3" loading="lazy">
          <figcaption>Práctica de albañilería, fase 3 (Excel).</figcaption>
        </figure>
      </div>

      <h3>Cómo usarla</h3>
      <ol class="ti-pasos">
        <li><b>Descarga el zip</b> desde <a href="#/licencias">Mis licencias</a> cuando active tu compra: trae la hoja completa y la app de regalo.</li>
        <li><b>Ábrelo en Excel</b> y escribe los datos del muro y la tabla de cargas por piso (celdas en azul).</li>
        <li><b>Revisa los resultados</b> de cada verificación y el resumen de cada columna y solera.</li>
      </ol>
      <div class="ti-aviso ti-aviso--info">La hoja completa es un archivo .xlsx: no necesita calculadora ni número de serie. La app de regalo se instala como cualquier app de HP Prime: arrastra su carpeta .hpappdir con el Connectivity Kit.</div>
    `
  },
    /* ===================================================================
     MUROS DE CERCO · HP Prime
     =================================================================== */
  {
    id: 'muros-de-cerco',
    titulo: 'Muros de Cerco',
    version: 'v2.0',
    calculadora: 'HP Prime',
    fecha: 'Noviembre 2026',
    precio: 'S/ 20.00 - $ 7.00',                                   // ← PENDIENTE: tu precio, ej. 'S/ 25.00 - $ 8.00'
    ruta_demo: '',                                // ← vacío = «Demo próximamente»
    imagen_portada: 'img/apps/cercos/portada.webp',
    icono: 'img/apps/cercos/icono.png',
    etiqueta: 'Nuevo',
    normativa: 'E.070 · E.030 · E.060',
    eslogan: 'Del paño a la columna armada. En tu HP Prime.',
    resumen: 'Diseña muros de cerco de albañilería con la E.070: momento del paño con la Tabla 12, Mr ≥ Ms, espesor mínimo y la columna de confinamiento con su acero en lista. Trae 4 ejercicios resueltos.',
    contenido_html: `
      <p class="ti-lead">Diseña muros de cerco de albañilería en tu HP Prime. Eliges cómo se apoya el paño, la app busca cuántos paños cumplen Mr ≥ Ms y diseña la columna de confinamiento con su acero. Cada resultado muestra su fórmula con los números puestos.</p>

      <div class="ti-normativa">
        <span class="ti-norma"><b>E.070</b> Albañilería · Tabla 12 y cercos</span>
        <span class="ti-norma"><b>E.030</b> Diseño sismorresistente · Z, U y C1</span>
        <span class="ti-norma"><b>E.060</b> Concreto armado · columna</span>
      </div>

      <h3>Ocho pestañas. Del dato al acero.</h3>
      <p>Datos, Paños, Muro, Columna, Acero, Final, Hoja y Ver, en el orden en que resuelves el cerco.</p>

      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Datos</span>
          <h4>Datos del cerco</h4>
          <p>L, H, espesor, f'm, f't, γ, Z, U y C1 en celdas azules. C1, Z, U y γ se eligen de una lista.</p>
          <img class="ti-pixel" src="img/apps/cercos/datos.png" alt="Pestaña Datos del cerco con solera: longitud, altura, espesor, f'm, f't, γ, Z, U y C1" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Paños</span>
          <h4>Número de paños</h4>
          <p>Para cada N: s, b/a, m de la Tabla 12, fm y As por cara. «Primer N» busca el menor que cumple.</p>
          <img class="ti-pixel" src="img/apps/cercos/panos.png" alt="Tabla de paños del cerco con solera: N, s, b/a, m, fm y As por cara" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Muro</span>
          <h4>Mr ≥ Ms</h4>
          <p>Paso a paso del paño: caso de bordes, a, b/a, m, w, Ms, Mr y espesor mínimo e ≥ k·m·a².</p>
          <img class="ti-pixel" src="img/apps/cercos/muro.png" alt="Pestaña Muro: paño con 4 bordes arriostrados, Ms 43.513 y Mr 56.250" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Columna</span>
          <h4>Columna en voladizo</h4>
          <p>Ancho tributario, w', Mu = w'·H²/2, d, Ku, cuantía y As por cara.</p>
          <img class="ti-pixel" src="img/apps/cercos/columna.png" alt="Pestaña Columna: ancho tributario, momento Mu, cuantía y As de la columna de 25 x 15" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Acero</span>
          <h4>Acero en lista</h4>
          <p>Los 8 diámetros con su As por cara y la diferencia con el requerido; eliges el armado que cubre As.</p>
          <img class="ti-pixel" src="img/apps/cercos/acero.png" alt="Pestaña Acero: diámetros de 6 mm a 1 pulgada con As por cara y estado" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Final</span>
          <h4>Resultados</h4>
          <p>Espesor, paños, Ms/Mr, espesor mínimo y columna, con el estado de cada verificación.</p>
          <img class="ti-pixel" src="img/apps/cercos/final.png" alt="Pestaña Final: resultados del cerco con solera" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Hoja</span>
          <h4>Hoja tipo Excel</h4>
          <p>Todas las filas juntas. Toca un resultado y ves su fórmula con los números puestos.</p>
          <img class="ti-pixel" src="img/apps/cercos/hoja.png" alt="Pestaña Hoja: coeficiente k, espesor mínimo y columna de confinamiento" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Ver</span>
          <h4>Sección y acero colocado</h4>
          <p>Seis dibujos: cerco, paño, Mr/Ms, sección, columna y resultados. Cada uno abre su fórmula.</p>
          <img class="ti-pixel" src="img/apps/cercos/ver-seccion.png" alt="Sección de la columna de 25 x 15 con 2φ5/8 por cara" loading="lazy">
        </article>
      </div>

      <h3>Dibujos, fórmulas y tablas</h3>
      <div class="ti-capturas">
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/cercos/ver-cerco.png" alt="Elevación del cerco de 16 m con solera, 2 paños y 3 columnas" loading="lazy">
          <figcaption>Cerco: elevación con sus paños y columnas.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/cercos/ver-mr-ms.png" alt="Barras de Ms contra Mr, fm contra f't y espesor mínimo contra adoptado" loading="lazy">
          <figcaption>Mr/Ms: momento, tracción y espesor en barras.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/cercos/ver-columna.png" alt="Columna de 25 x 15 con estribos y diagrama de momento" loading="lazy">
          <figcaption>Columna: estribos 1@5, 4@10, r@20 y diagrama de momento.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/cercos/ver-resultados.png" alt="Gráfico de uso: paño 77 %, espesor 77 % y acero 90 %" loading="lazy">
          <figcaption>Resultados: uso de cada verificación (≤ 100 %).</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/cercos/formula-acero.png" alt="Fórmula del acero colocado por cara con los números del ejercicio" loading="lazy">
          <figcaption>Fórmula del acero colocado, con los datos del ejercicio.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/cercos/tabla-c1.png" alt="Tabla de valores de C1 de la E.070 y de la E.030" loading="lazy">
          <figcaption>C1 de la E.070 y de la E.030-2018, para elegir en Datos.</figcaption>
        </figure>
      </div>

      <h3>Cuatro ejercicios resueltos incluidos</h3>
      <p>Se abren desde la portada de la app. Cambias cualquier dato y se recalcula todo.</p>
      <table class="ti-tabla">
        <thead><tr><th>Ejercicio</th><th>Espesor · paños</th><th>Columna, por cara</th><th></th></tr></thead>
        <tbody>
          <tr><td>Cerco económico · 14.00 × 2.40 m</td><td>e = 14 cm · N = 4</td><td>2φ8mm</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Cerco de 14 m · 14.00 × 2.90 m</td><td>e = 24 cm · N = 3</td><td>2φ12mm</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Cerco con solera · 16.00 × 2.90 m</td><td>e = 15 cm · N = 2</td><td>2φ5/8</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Cerco de Arequipa · 12.00 × 2.65 m</td><td>e = 14 cm · N = 4</td><td>2φ3/8</td><td><span class="ti-ok">Cumple</span></td></tr>
        </tbody>
      </table>

      <ul class="ti-chips"><li>4 ejercicios resueltos</li><li>C1 de la E.070 y la E.030</li><li>Fórmula al tocar</li><li>Acero en lista</li><li>Edición táctil</li></ul>

      <div class="ti-aviso ti-aviso--info">Con 4 bordes arriostrados la app toma <b>a = menor dimensión</b>, como la E.070. Si tu docente usa a = s, lo cambias en Datos › «a en caso 1».</div>

      <h3>Instalación</h3>
      <ol class="ti-pasos">
        <li><b>Instala el HP Prime Connectivity Kit</b> en tu PC.</li>
        <li><b>Descomprime el .zip.</b> Dentro está la carpeta <code>Cercos Examen.hpappdir</code> de la app.</li>
        <li><b>Arrastra la carpeta .hpappdir</b> completa y sin renombrarla a «Biblioteca de aplicaciones», con la calculadora conectada. Luego ábrela con la tecla <kbd>Apps</kbd>.</li>
      </ol>
      <div class="ti-aviso ti-aviso--alerta">La licencia queda ligada al número de serie de una calculadora. En una calculadora no autorizada, el aviso de la app te muestra su serial.</div>
    `
  },

  /* ===================================================================
     MURO CONFINADO · HP Prime
     =================================================================== */
  {
    id: 'muro-confinado',
    titulo: 'Muro Confinado',
    version: 'v1.2',
    calculadora: 'HP Prime',
    fecha: 'Noviembre 2026',
    precio: 'S/ 20.00 - $ 7.00',                                   // ← PENDIENTE: tu precio, ej. 'S/ 30.00 - $ 9.00'
    ruta_demo: '',                                // ← vacío = «Demo próximamente»
    imagen_portada: 'img/apps/muro-conf/portada.webp',
    icono: 'img/apps/muro-conf/icono.png',
    etiqueta: 'Nuevo',
    normativa: 'E.070',
    eslogan: 'Del sismo al armado, piso por piso. En tu HP Prime.',
    resumen: 'Diseña muros de albañilería confinada con la E.070 en todos los pisos: axial, agrietamiento diagonal, columnas, viga solera y estribos, con el acero elegido de una lista. Trae 2 ejemplos resueltos.',
    contenido_html: `
      <p class="ti-lead">Diseña un muro de albañilería confinada piso por piso en tu HP Prime: verificaciones de la E.070, columnas extremas e interiores, viga solera y estribos. Cada paño se edita por separado (L1, L2…) y cada resultado muestra su fórmula con los números puestos.</p>

      <div class="ti-normativa">
        <span class="ti-norma"><b>E.070</b> Albañilería · agrietamiento diagonal, columnas de confinamiento y viga solera</span>
      </div>

      <h3>Siete pestañas. Todo el muro.</h3>
      <p>Datos, Muro, Columna, Solera, Resumen, Hoja y Ver, en el orden en que resuelves el ejercicio.</p>

      <div class="ti-funciones">
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Datos</span>
          <h4>Datos y cargas</h4>
          <p>Geometría, paños, material y cargas de cada piso: fuerzas o cortantes, y CM y CV en tf/m o en tf.</p>
          <img class="ti-pixel" src="img/apps/muro-conf/datos.png" alt="Pestaña Datos: muro de 10 m, 2 pisos, t = 24 cm, materiales y cargas por piso" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Muro</span>
          <h4>Sismo moderado y severo</h4>
          <p>Por piso: Pm, Pg, σm, esbeltez, α, Vm, control 0.55 Vm ≥ Ve y Vm1/Ve1 para el factor fu.</p>
          <img class="ti-pixel" src="img/apps/muro-conf/muro.png" alt="Pestaña Muro: piso 1 con cargas, esfuerzo axial y agrietamiento diagonal" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Columna</span>
          <h4>Columnas extrema e interior</h4>
          <p>Pc, Vc, T, C, Asf, Ast, As, Acf, sección, An y estribos de cada columna.</p>
          <img class="ti-pixel" src="img/apps/muro-conf/columna.png" alt="Pestaña Columna: fuerzas y diseño de la columna extrema del piso 1" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Solera</span>
          <h4>Viga solera</h4>
          <p>Ts, As, armado y estribos de la solera, y el refuerzo horizontal del piso.</p>
          <img class="ti-pixel" src="img/apps/muro-conf/solera.png" alt="Pestaña Solera: tracción Ts, acero y refuerzo horizontal del piso 1" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Resumen</span>
          <h4>Armado final</h4>
          <p>Dibujo del muro y armado de columnas y solera; si algo falla, te dice qué revisar.</p>
          <img class="ti-pixel" src="img/apps/muro-conf/resumen.png" alt="Pestaña Resumen: dibujo del muro y armado final, diseño completo cumple" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Hoja</span>
          <h4>Hoja tipo Excel</h4>
          <p>Celdas azules para editar. Toca un resultado y ves su fórmula con los números puestos.</p>
          <img class="ti-pixel" src="img/apps/muro-conf/hoja.png" alt="Pestaña Hoja: datos del piso 1 y sismo moderado" loading="lazy">
        </article>
        <article class="ti-funcion">
          <span class="ti-funcion__etiqueta">Pestaña Ver</span>
          <h4>Dibujos por piso</h4>
          <p>Muro, sismo, columna, estribos, solera y acero. Toca una cota para cambiar ese paño.</p>
          <img class="ti-pixel" src="img/apps/muro-conf/ver-muro.png" alt="Elevación del muro de 2 pisos con fuerzas y paños L1 y L2" loading="lazy">
        </article>
      </div>

      <h3>Dibujos, fórmulas y paños</h3>
      <div class="ti-capturas">
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/muro-conf/ver-sismo.png" alt="Barras de capacidad Vm y demanda Vu de los pisos 1 y 2" loading="lazy">
          <figcaption>Sismo: capacidad Vm contra demanda Vu de cada piso.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/muro-conf/ver-columna.png" alt="Sección de la columna extrema de 24 x 25 con 4φ3/4 + 2φ5/8" loading="lazy">
          <figcaption>Columna: sección con sus barras, As requerido y colocado.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/muro-conf/ver-estribos.png" alt="Columna en elevación con sus estribos, Lo y cantidad" loading="lazy">
          <figcaption>Estribos: Lo y cantidad por columna.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/muro-conf/ver-solera.png" alt="Estribos de la solera en cada paño y total" loading="lazy">
          <figcaption>Solera: estribos de cada paño y total.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/muro-conf/formula-estribos.png" alt="Fórmula de la cantidad de estribos con los datos del ejemplo" loading="lazy">
          <figcaption>Fórmula de los estribos, con los datos del ejemplo.</figcaption>
        </figure>
        <figure class="ti-captura">
          <img class="ti-pixel" src="img/apps/muro-conf/panos.png" alt="Paños del muro: L1 y L2 de 5.00 m entre las columnas C1, C2 y C3" loading="lazy">
          <figcaption>Paños: cambia L1, L2… o agrega y quita paños.</figcaption>
        </figure>
      </div>

      <h3>Ejemplo resuelto incluido</h3>
      <p>El ejemplo 2 viene cargado: muro de 10.00 m, 2 pisos, t = 24 cm y 2 paños de 5.00 m.</p>
      <table class="ti-tabla">
        <thead><tr><th>Resultado</th><th>Valor</th><th></th></tr></thead>
        <tbody>
          <tr><td>Esfuerzo axial, piso 1 (Fa = 9.75 kg/cm²)</td><td>σm = 1.24 kg/cm²</td><td><span class="ti-ok">Cumple</span></td></tr>
          <tr><td>Agrietamiento diagonal, piso 1</td><td>Ve = 40.00 tf ≤ 0.55 Vm = 56.28 tf</td><td><span class="ti-ok">No se fisura</span></td></tr>
          <tr><td>Amplificación al sismo severo</td><td>Vm1/Ve1 = 2.56 → fu = 2.56</td><td></td></tr>
          <tr><td>Columna extrema, piso 1</td><td>24 × 25 cm · 4φ3/4 + 2φ5/8 · φ8mm 1@5, 7@6, r@25</td><td></td></tr>
          <tr><td>Columna interior, piso 1</td><td>24 × 15 cm · 4φ3/4 · φ3/8 1@5, 8@5, r@25</td><td></td></tr>
          <tr><td>Viga solera, piso 1</td><td>24 × 20 cm · 4φ5/8 · φ6mm 1@5, 4@10, r@25</td><td></td></tr>
          <tr><td>Piso 2 (no agrietado)</td><td>Columnas 24 × 15 cm con 4φ1/2 y 4φ8mm · solera 4φ1/2</td><td></td></tr>
          <tr><td>Diseño completo</td><td>Pisos 1 y 2</td><td><span class="ti-ok">Cumple</span></td></tr>
        </tbody>
      </table>

      <ul class="ti-chips"><li>2 ejemplos resueltos</li><li>Paños L1, L2… editables</li><li>Fórmula al tocar</li><li>Acero en lista</li><li>Pasos del examen</li><li>Proyectos guardados</li></ul>

      <div class="ti-aviso ti-aviso--info">Pisos superiores: si Vu ≥ Vm, el piso se diseña como el primero; si no, con las fórmulas de pisos no agrietados. El acero se elige de una lista que muestra solo los armados que dan el área requerida, del más barato al más caro.</div>

      <h3>Instalación</h3>
      <ol class="ti-pasos">
        <li><b>Instala el HP Prime Connectivity Kit</b> en tu PC.</li>
        <li><b>Descomprime el .zip.</b> Dentro está la carpeta <code>MURO CONF.hpappdir</code> de la app.</li>
        <li><b>Arrastra la carpeta .hpappdir</b> completa y sin renombrarla a «Biblioteca de aplicaciones», con la calculadora conectada. Luego ábrela con la tecla <kbd>Apps</kbd>.</li>
      </ol>
      <div class="ti-aviso ti-aviso--alerta">La licencia queda ligada al número de serie de una calculadora. En una calculadora no autorizada, el aviso de la app te muestra su serial.</div>
    `
  }

];
