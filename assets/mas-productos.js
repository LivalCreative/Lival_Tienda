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
  "nombre": "Placa con nombre para Owala FreeSip",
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
 }
];
window.NAVIDAD = (window.NAVIDAD || []).concat(window.MAS);
