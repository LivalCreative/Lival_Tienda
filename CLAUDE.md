# Tienda Lival Creative Studio

Sitio estático publicado con GitHub Pages: https://livalcreative.github.io/Lival_Tienda/
Todo en español (México). La dueña es Lilian; los clientes compran desde el celular.

## Estructura
- `index.html` — inicio con las secciones (estilo Lival: lavanda y durazno, `assets/lival.css`).
- Barra de arriba (`.barra`, igual en todas las páginas): se queda fija al bajar; logo a la izquierda, categorías y el carrito "Mi pedido" con su número (en celular solo el ícono y el número).
- `duende/index.html` — la sección Travesuras del Duende (paquete de 24) se quitó en nov 2026; solo redirige los links viejos al inicio.
- `pedido/index.html` — checkout compartido (carrito, fechas, lugares, datos bancarios y mensaje de WhatsApp). Se edita directo; ya no se genera.
- `disfraces/index.html` — "Disfraces para tu duende" **en pausa** (temporada terminada, dic 2026): la página manda al inicio (bloque `DISFRACES-PAUSA` en su `<head>`) y su enlace está comentado en la barra de cada página. `assets/carrito.js` (`TIPOS_TERMINADOS`) quita los disfraces de los carritos guardados con un aviso. Para reactivarlos: borra el bloque, descomenta los enlaces, regresa el aviso `.aviso-dz`, el botón y la banda del inicio (están en el historial de git) y quita `disfraces` de `TIPOS_TERMINADOS`.
- `navidad/index.html` — **Navidad quitada** (1 ene 2027): ahora solo redirige; hasta el 4 de enero a `reyes/` (con el producto si el link lo traía) y después al inicio. La página completa (rejilla de productos, chimenea, focos, casitas) está en el historial de git; sus productos siguen en `tools/navidad_productos.py` / `assets/navidad-productos.js` para la próxima temporada. `assets/carrito.js` quita de los carritos guardados todo lo navideño (FOCO-, CASA-, CORONA-, NV…, chimenea) con un aviso.
- `reyes/index.html` — "Día de Reyes" (temporal): muestra solo la Carta para los Reyes Magos (NV118434, pedidos hasta el 2 ene) y los portabilletes (NV2196859, hasta el 4 ene), tomados de navidad-productos.js. Después del 4 de enero la página manda al inicio y los enlaces con `data-hasta` se esconden solos (`assets/tienda.js`). Pasada la fecha se puede borrar la carpeta y los enlaces.
- Inicio: portada con "Ver productos" (Más productos) y "Día de Reyes" (se esconde después del 4 ene), banda rosa de la lotería de dulces (`.banda-lot`) justo después de la portada y carril "Para todo el año" con productos de Más productos.
- `productos/index.html` — "Más productos" (todo el año). Productos en `assets/mas-productos.js` (mismo formato que Navidad, se dibujan con navidad-render.js; también lo carga el pedido). Fotos en `img/mas/`. Un producto con `"oculto": true` está listo pero sin fotos: no se ve en la tienda (revísalo con `?ver-ocultos`); al llegar las fotos, ponlas en `fotos` y borra `oculto`.
- `assets/carrito.js` — carrito compartido (localStorage), precios y horas de los productos fuera del duende, productos personalizados (chimenea).
- `assets/tienda.js` — detalles compartidos de la vista (número del carrito en la barra, animaciones, nieve, cuenta regresiva, fotos protegidas). No toca precios ni pedidos.
- Estilo "Taller de regalos": `assets/lival.css` (lavanda y durazno, letra Bricolage Grotesque + Nunito en `fonts/`). La página de pedido usa verde pino, rojo y oro.
- Tema de temporada **Año Nuevo, rumbo al 2027** (activo hasta el 7 ene 2027: el `<body>` lleva `data-tema-hasta="2027-01-07"` y `assets/tienda.js` lo quita solo después; ya pasada la cuenta, la franja dice "Te deseamos un 2027 lleno de detalles"): `assets/temporada-ano-nuevo.css` + clase `temporada-ano-nuevo` en `<body>` (confeti, serpentina en la portada, franja `.cuenta-top` justo debajo de la barra en cada página: silueta de ciudad estilo Nueva York con ventanas iluminadas (también en la banda del pie), esfera estilo Times Square en su poste, arriba de una torre con pantallas y el letrero "2027" (baja hasta el techo de la torre) y la cuenta regresiva al 1 de enero de 2027 (etiqueta chica, el tiempo en grande, dato secundario); en el último minuto la esfera baja y a las 12:00 dice "Te deseamos un 2027 lleno de detalles. ¡Feliz Año Nuevo!" con fuegos artificiales. Para verlo antes, abre cualquier página con `?prueba-bola` (la cuenta empieza en 1:15), banda `.rumbo-pie` con fuegos artificiales antes del pie, marcos dorados). La lógica está en `assets/tienda.js`. Para quitarlo: borra la clase, el `<link>`, la franja `.cuenta-top` y los bloques `.rumbo` de inicio, Navidad, Más productos y pedido.
- Tema navideño (guardado para la próxima temporada): `assets/temporada.css` + clase `temporada-navidad` (nieve, aldea de jengibre en `data-aldea`, marcos de jengibre). Para usarlo, cambia la clase y el `<link>` y pon de nuevo los `<div class="aldea" data-aldea>`.
- `ocupacion.json` — fechas ocupadas, lo actualiza una tarea programada desde el tablero privado "Pedidos 3D". No contiene nombres ni montos; nunca agregues datos de clientes al repositorio.
- `tools/` — `ocupacion.py`, `navidad_productos.py`, `marca_agua.py`.
- Lo privado del negocio (licencias, costos y precios, archivos 3D, fotos originales) va en Google Drive, carpeta "Catalogo Lival"; este repositorio solo tiene lo que usa la tienda.
- `img/` — fotos con marca de agua "LIVAL CREATIVE STUDIO". Toda foto nueva de producto lleva marca de agua.

## Productos nuevos (proceso de Lilian)
1. **Mientras se preparan**, todo lo de un producto nuevo vive aparte, sin mezclarse con lo que ya está en la tienda:
   - Fotos de MakerWorld: Drive `Catalogo Lival / Productos / Imagenes / Nuevos` (función `organizarNuevos` del Apps Script "Fotos Catalogo Lival": mueve y baja fotos).
   - Precio: pestaña **Nuevos** de `Lival_lista_de_precios` (mismas columnas; costo = gramos × Supuestos!B2 + horas × Supuestos!B3; la ganancia la pone Lilian).
   - Descripción, medidas y texto para la foto realista: pestaña **Nuevos** de `Lival_imagenes_y_descripciones`.
   - Las fotos propias de Lilian se quedan en "Fotos propias" (no se mueven).
2. **Cuando Lilian confirme que están listos**: tomar sus fotos de "Fotos propias", ponerles marca de agua y subirlos a la tienda; luego pasar las filas de las pestañas Nuevos a la pestaña general de cada documento y las fotos de `Imagenes/Nuevos` a `Imagenes`, y dejar Nuevos vacío.
3. Grupos actuales en Nuevos: A (listos, ya con precio y fotos propias), B (nuevos de la colección Xmas 2026, falta precio y fotos), C (ya en la tienda pero ocultos con precio 0).

## Reglas del negocio
- Pedidos por WhatsApp 442 279 1488; anticipo siempre por transferencia (BBVA, CLABE 012680004682074457, a nombre de Lilian Valladares López).
- Anticipo: 50 % redondeado a decenas; paquete de 24: $750.
- Entregas: lunes a viernes y domingo; sábados no hay. Puntos de entrega en `pedido/index.html` (LUGARES). La hora se confirma por WhatsApp.
- Fechas: máximo 4 entregas por día; 16 horas de impresión = 1 día de trabajo. Primera fecha (pedido/index.html, DIAS_CHICO/DIAS_GRANDE/HORAS_CHICO): hasta 8 h de impresión → hoy + 2 días; hasta 16 h → + 3; más → + 1 día por cada 16 h extra.
- Cupo de Navidad: `tools/ocupacion.py` suma las horas reales de lo pendiente en el tablero y calcula las horas libres hasta el 23 de diciembre (sin sábados, reservando 25 % o mínimo 32 h para piezas chicas). Las piezas de 8 h o más que ya no caben se marcan "Agotado" en la tienda y se quitan de los carritos (`assets/carrito.js` → `LIVAL.cerrado`). Ajustes al inicio de `ocupacion.py`.
- Precios: los pone Lilian en su lista de Google Drive (Catalogo Lival / Precios) y se pasan a `tools/precios_lilian.json`. Costos, márgenes y regla de precio son privados: viven en Drive, nunca en este repositorio (es público).
- Decir "duende navideño", nunca la marca registrada del muñeco.
- La dueña ya tiene las licencias comerciales de los diseños que pide subir.

## Al cambiar algo
- Si cambias `assets/lival.css`, `assets/tienda.js` o `assets/carrito.js`, sube el número `?v=` con el que los cargan todas las páginas; si no, los celulares mezclan archivos viejos del caché con los nuevos.
- Probar en un celular de 390 px de ancho (Playwright) y que no haya errores en consola.
- Mantener el carrito compartido funcionando entre Duende, Navidad y Pedido.
