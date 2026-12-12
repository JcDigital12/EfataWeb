# Efatá Web: guion gráfico

30,0 s · 60 fps · 1800 cuadros · versiones 16:9 (1920 × 1080), 9:16 (1080 × 1920, con diseño propio) y 1:1 (1080 × 1080)

| Escena | Tiempo | Cuadros |
|---|---|---|
| 1 · Gancho | 0:00 a 0:02,5 | 0 a 150 |
| 2 · Problema | 0:02,5 a 0:05 | 150 a 300 |
| 3 · Demostración | 0:05 a 0:17,25 | 300 a 1035 |
| 4 · La respuesta, trabajo real, recompensa y logo | 0:17,25 a 0:30 | 1035 a 1800 |
| **Total** | **30,0 s** | **1800** |

Todos los tiempos están en `src/timing.json`; el video y el sonido leen ese mismo archivo, así que siempre van sincronizados.

**Escena 1 · Gancho**: cuadros 0 a 150
- En pantalla desde el primer cuadro: "Tus clientes te buscan". La segunda línea, "en el celular.", entra en el cuadro 8 en dorado y una raya dorada se dibuja debajo. Encima, una lupa que "busca" con un anillo que late.
- Sin fundido desde negro: quien pasa el dedo en Reels ve el mensaje al instante.

**Escena 2 · Sin página, no te encuentran**: cuadros 150 a 300
- Un celular busca "catering cerca de mí" (barra de búsqueda genérica, sin la marca de ningún buscador). Salen otros caterings con "Sitio web", sin nombre (barras grises, para no inventar negocios reales), y abajo "Tu negocio · Sin página web", que tiembla y se apaga. Titular: "Sin página web," / "no te encuentran.".
- En 9:16 el titular va arriba y el celular, más grande, debajo.

**Escena 3 · Así funciona Efatá Web**: cuadros 300 a 1035
- 300 a 435: se escribe sola la pregunta "¿Necesitas una página web para tu negocio?".
- 435 a 525: destello dorado y "Conoce Efatá Web"; la puerta del logo se abre.
- 525 a 750 · Paso 1, "Me escribes por WhatsApp": chat con el aspecto de WhatsApp (verde de WhatsApp, insignia, palomitas azules de "leído", "escribiendo…"). Se escribe "Tengo un catering y quiero mi página web."; el cursor llega en arco, duda y hace clic en Enviar (cuadro 632). Respuesta: "¡Perfecto! Te preparo tu página y tu cotización gratis.". Cámara: acercamiento suave a la barra al hacer clic y regreso.
- 750 a 915 · Paso 2, "Lo conecto todo": clic en el interruptor "Conectar WhatsApp y email" (cuadro 800), que se enciende con brillo dorado. "Tu página" se une con líneas a Formulario de cotización, WhatsApp, Galería de fotos y Google.
- 915 a 1035 · Paso 3, "Tu negocio en marcha": Página web, Video para Reels y Mantenimiento entran uno tras otro y terminan en "Listo" con una campanita.

**Escena 4 · La respuesta, trabajo real, recompensa y logo**: cuadros 1035 a 1800
- 1035 a 1185 · La respuesta: vuelve el mismo celular con la misma búsqueda, "catering cerca de mí". Ahora el primer resultado es **La Patrona Food Service** (Catering y eventos · Puerto Rico, Sitio web), que brilla en dorado con una campanita. Titular: "Con página web," / "te encuentran.". Un dedo toca el resultado (clic en el cuadro 1135) y la cámara entra en el celular.
- 1185 a 1395 · "Trabajo real": se abre la página de La Patrona con la imagen real del proyecto (computadora, iPad y celular). Cuatro puntos dorados señalan funciones reales: Bilingüe, Planificador de eventos, Galería interactiva y Cotizaciones por email. Debajo: lapatronafoodservice.netlify.app.
- 1395 a 1580 · Tablero de ejemplo (marcado "Ejemplo"): "Visitas a tu página" sube de 0 a 199 en 1 s, la gráfica se dibuja y entran cotizaciones de bodas y cumpleaños y un mensaje de WhatsApp. La cámara empieza cerca del contador y retrocede.
- 1580 a 1800 · Logo: golpe de sonido, la puerta se abre con luz, "Efatá Web", "Abrimos las puertas de tu negocio", el botón "Cotiza gratis · efataweb.com" con un reflejo de luz y "WhatsApp 787-247-9936".

La historia se cierra sola: la misma búsqueda del principio ("no te encuentran") tiene su respuesta al final ("te encuentran"), y esa respuesta es un trabajo real.

**Acabado:** barridos de luz dorada en cada corte (cuadros 150, 300, 1035, 1185, 1395 y 1580), grano de película sutil y fondos con retícula, arcos y partículas.

**Sonido (sin voz):** música hecha en código (intro tensa, el ritmo entra a los 5 s, subida antes del logo y acorde final), más efectos sincronizados: whoosh en los cortes, teclado al escribir, clics en Enviar, en el interruptor y al tocar La Patrona, "pops" al aparecer cada elemento, campanitas en "Listo", tics del contador y un golpe con el logo.

**Portada del Reel:** `out/efataweb-portada-reel.png` (1080 × 1920): la puerta, "Efatá Web", "Páginas web para tu negocio" y "Puerto Rico", dentro del recorte de la cuadrícula del perfil.
