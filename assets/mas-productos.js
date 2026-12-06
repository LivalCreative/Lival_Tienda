// Productos de "Más productos" (todo el año). Mismo formato que assets/navidad-productos.js.
// Se suman a window.NAVIDAD para que el carrito (carrito.js) y el pedido los conozcan; cárgalo ANTES de carrito.js.
// En productos/ se dibujan con navidad-render.js; en Navidad no se carga este archivo.
window.MAS = [
 {
  "id": "MP1709436",
  "mw": "1709436",
  "nombre": "Joyero lata de sardinas",
  "badge": "Regalo",
  "lead": "Una lata de sardinas que en vez de sardinas guarda tus aretes, anillos y collares. La tapa se desliza para abrir y tiene su anillita como lata de verdad.",
  "bullets": ["Tapa deslizable con anillita.", "Para aretes, anillos, collares o cositas chiquitas.", "Ideal para regalar o para llevar en la bolsa de viaje."],
  "fotos": ["../img/mas/joyero-sardinas.jpg", "../img/mas/joyero-sardinas-abierto.jpg"],
  "opciones": [{"k": "u", "label": "Joyero", "precio": 130, "horas": 3.5, "gramos": 66, "mw": "1709436", "f": 0}],
  "personal": null,
  "cat": "regalo"
 },
 {
  "id": "MPplaca-termo",
  "mw": "",
  "nombre": "Owala nametag",
  "badge": "Personalizado",
  "lead": "Una placa con tu nombre que se pone en la tapa de tu termo Owala FreeSip, para que nadie se confunda de termo.",
  "bullets": ["1 placa por $50, 2 por $85 o 3 por $120.", "Cada placa lleva su nombre y escoges el color de la placa y de las letras.", "Se coloca a presión en la tapa, sin pegamento."],
  "fotos": ["../img/mas/placa-termo.jpg", "../img/mas/placa-termo-2.jpg", "../img/mas/placa-termo-3.jpg"],
  "opciones": [{"k": "u", "label": "Placa", "precio": 50, "horas": 0.2, "gramos": 3, "mw": "", "f": 0, "medida": "5.1 × 3.6 cm"}],
  "lote": {"tam": [[1, 50], [2, 85], [3, 120]], "pieza": ["placa", "placas"], "label": "Nombre", "ph": "Ej. Lilian", "max": 10, "tal": true,
           "sels": [["Placa", ["blanco", "negro", "rosa", "morado", "lila", "azul", "rojo", "verde", "amarillo"]],
                    ["Letras", ["blanco", "negro", "rosa", "morado", "lila", "azul", "rojo", "verde", "amarillo"]]]},
  "personal": null,
  "cat": "nombre"
 },
 {
  "id": "MP2775567",
  "mw": "2775567",
  "nombre": "Portalápices con nombre",
  "badge": "Personalizado",
  "lead": "Un portalápices con el nombre en letras grandes al frente. Para el escritorio, la escuela o la oficina, y queda perfecto para regalar.",
  "bullets": ["Escribe el nombre (máximo 7 letras) y escoge el color.", "Con hasta 5 letras es el Chico ($160); con 6 o 7 letras, el Grande ($200).", "Las letras van en mayúsculas, sin acentos ni Ñ (la Ñ sale como N)."],
  "fotos": ["../img/mas/portalapices.jpg", "../img/mas/portalapices-2.jpg", "../img/mas/portalapices-3.jpg"],
  "opciones": [
   {"k": "ch", "label": "Chico (hasta 5 letras)", "precio": 160, "horas": 4.75, "gramos": 147, "mw": "2775567", "f": 0, "medida": "15.8 × 6.5 × 8.5 cm"},
   {"k": "gr", "label": "Grande (6 o 7 letras)", "precio": 200, "horas": 5.3, "gramos": 198, "mw": "2775567", "f": 0, "medida": "23.9 × 7 × 7.5 cm"}
  ],
  "personal": {"label": "Nombre", "ph": "Ej. MARIANA", "max": 7, "limpio": true,
               "color": ["blanco", "negro", "rosa", "morado", "lila", "azul", "rojo", "verde", "amarillo"],
               "auto": [[5, "ch"], [7, "gr"]]},
  "cat": "nombre"
 }
];
window.NAVIDAD = (window.NAVIDAD || []).concat(window.MAS);
