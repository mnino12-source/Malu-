# MALÚ — Portafolio web

## Abrir en Visual Studio Code
1. Descomprime el ZIP.
2. Abre Visual Studio Code → **File → Open Folder**.
3. Selecciona `Malu_Portafolio_VSCode`.
4. Abre `index.html`.
5. Para previsualizar, instala la extensión **Live Server** y pulsa **Open with Live Server**.

## Estructura
- `index.html`: contenido y estructura.
- `styles.css`: diseño, animaciones y responsive.
- `script.js`: menú, filtros, casos de proyecto, paleta y formulario.
- `assets/`: imágenes de proyectos y las 12 poses recortadas del personaje.

## Datos de contacto
Ya están incorporados:
- Correo: malunino2509@gmail.com
- Teléfono: +57 316 324 6365
- Instagram: @maaluuun

Los botones de correo, teléfono, Instagram y WhatsApp usan esos datos. El formulario abre el programa de correo del visitante con el mensaje preparado.

## Logo oficial
El logo que mencionas no apareció como archivo adjunto accesible en esta conversación. El encabezado tiene por ahora un monograma provisional. Cuando recibamos el logo correcto, reemplaza ese elemento en `index.html` y ajusta su tamaño en `styles.css`.

## Antes de publicar
Revisa las descripciones de cada proyecto en `script.js`: se dejaron textos editables para que puedas precisar tu rol, piezas y resultados reales. No inventes métricas o resultados.


## Actualizaciones V4
- Se incorporaron las cuatro capturas de perfiles de Instagram que compartió Malú, en PNG y sin recortes dentro de los mockups de teléfonos.
- La sección de proyectos y sus ventanas de detalle usan las capturas completas.
- Se añadió la sección **Emprendedora: Vincere Joyería**.
- Se eliminaron las texturas superpuestas que ensuciaban la lectura visual.
- Las ilustraciones usan `object-fit: contain` para evitar cortar cabeza, cabello, accesorios o zapatos.


## Optimización final de imágenes (V5)
- Todas las imágenes de `assets/` están convertidas a WebP.
- Fotografías y capturas de proyectos: WebP de alta calidad (95).
- Ilustraciones y logotipo con transparencia: WebP lossless para conservar bordes y transparencia.
- Se sustituyeron las poses individuales de menor resolución por recortes más grandes del personaje original para evitar que la portada se vea pixelada o demasiado pequeña.
- HTML, CSS y JavaScript apuntan a archivos `.webp`.
