# Efatá Web — efataweb.com

Página web de Efatá Web. Es una página "estática": solo archivos, sin programas ni base de datos.
Por eso Netlify la puede publicar **gratis**.

## Qué es cada archivo

| Archivo | Para qué sirve |
|---|---|
| `index.html` | El contenido de la página (textos, secciones). |
| `styles.css` | El diseño: colores, letras, tamaños. Los colores están arriba del todo. |
| `script.js` | Las animaciones y el menú del celular. |
| `gracias.html` | La página que ve el cliente después de enviar el formulario. |
| `favicon.svg` | El iconito dorado de la pestaña del navegador. |
| `netlify.toml` | Ajustes para Netlify. No hay que tocarlo. |

## Cambiar un texto
Abre `index.html`, busca el texto (Ctrl+F o Cmd+F), cámbialo y guarda. Nada más.

## Publicar en Netlify (gratis) · ✅ ya está publicada
- Proyecto en Netlify: **efataweb** → https://efataweb.netlify.app
- Está conectada a GitHub: **cada vez que se guarda un cambio en GitHub, Netlify la publica sola** en un minuto. No hay que tocar "Trigger deploy".

## Recibir el formulario en tu email · ✅ ya está activado
- "Form detection" está encendido y el formulario se llama `cotizacion`.
- Los mensajes llegan a `efatawebpr@gmail.com` (aviso confirmado).
- También se ven en Netlify: https://app.netlify.com/projects/efataweb/forms
- Si un mensaje cae en Spam, márcalo como "No es spam" para que los próximos lleguen bien.

## Conectar efataweb.com
1. Compra el dominio (Namecheap, Porkbun, GoDaddy… unos $10–15 al año; Netlify también lo vende).
2. En Netlify: **Domain management → Add a domain** → escribe `efataweb.com` y sigue los pasos.
3. Netlify pone el candadito de seguridad (HTTPS) gratis y solo.

## Las animaciones
Todo lo que se mueve está en `script.js` y funciona solo:
- **La puerta:** se entreabre al cargar; al bajar se abre del todo, entras por la luz dorada y llegas a los servicios.
- **El versículo (al final de la página, antes del pie):** las palabras se iluminan una por una al bajar.
- **Fluidez en el celular:** el código guarda las medidas de la página y solo mueve lo que se ve en pantalla; la puerta tiene un tope de tamaño al acercarse y los rayos de luz quedan quietos en el celular.
- **La franja de palabras** se desliza al bajar.
- **Portafolio:** la pantalla se endereza y el celular sube.
- **Proceso:** la línea dorada se dibuja y prende cada paso.
- **En computadora:** las tarjetas se inclinan con el ratón y una luz sigue el ratón en la portada.

Si alguien tiene activado "reducir movimiento" en su celular o computadora,
la página se muestra quieta, con la puerta ya abierta.

## Logo y colores
Los archivos del logo están en la carpeta `marca`.
Azul marino `#0A2543` · Dorado `#F1AF34` · Azul noche `#13305C` · Dorado oscuro para fondo blanco `#A7730A`.

## Añadir un trabajo nuevo al portafolio
En `index.html` busca `ESPACIO 2` (o `ESPACIO 3`). Ahí hay una tarjeta de "Próximamente".
1. Copia la tarjeta completa de La Patrona (desde `<article class="work">` hasta su `</article>`).
2. Borra la tarjeta de "Próximamente" (desde `<article class="work work--open">` hasta su `</article>`) y pega la copia en su lugar.
3. Cambia el nombre del negocio, el enlace (aparece 3 veces), el tipo de negocio y las 4 líneas de lo que tiene.
