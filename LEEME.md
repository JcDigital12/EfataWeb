# EfataWeb — efataweb.com

Página web de EfataWeb. Es una página "estática": solo archivos, sin programas ni base de datos.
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

## Publicar en Netlify (gratis)
1. Entra a https://app.netlify.com y crea una cuenta con tu GitHub.
2. **Add new site → Import an existing project → GitHub** y escoge el repositorio `EfataWeb`.
3. No llenes nada en "Build command". Presiona **Deploy**.
4. En un minuto tendrás una dirección como `algo.netlify.app`.
   Cada vez que se guarde un cambio en GitHub, Netlify la actualiza sola.

## Recibir el formulario en tu email
1. En Netlify: tu sitio → **Forms** → activa "Form detection".
2. Vuelve a publicar (Deploys → Trigger deploy).
3. En **Forms → Form notifications → Add notification → Email** pon `efatawebpr@gmail.com`.

## Conectar efataweb.com
1. Compra el dominio (Namecheap, Porkbun, GoDaddy… unos $10–15 al año; Netlify también lo vende).
2. En Netlify: **Domain management → Add a domain** → escribe `efataweb.com` y sigue los pasos.
3. Netlify pone el candadito de seguridad (HTTPS) gratis y solo.
