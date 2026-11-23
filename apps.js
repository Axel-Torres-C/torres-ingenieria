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
    precio: 'S/ 30.00 - $ 9.00	',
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
    precio: 'S/ 20.00 - $ 7.00',                                   // ← PENDIENTE: tu precio, ej. 'S/ 25.00'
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
     1 · ALBAÑILERÍA ESTRUCTURAL · HP Prime
     =================================================================== */
  {
    id: 'SDE',
    titulo: 'SDE',
    version: 'v4.4.1',
    calculadora: 'Excel',
    fecha: 'Noviembre 2026',
    precio: 'GRATIS',                                   // ← PENDIENTE: tu precio, ej. 'S/ 45.00'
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
  }

];
