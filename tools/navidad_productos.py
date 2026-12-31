"""Genera assets/navidad-productos.js con los productos de la colección Navidad 2026.

Los precios salen de tools/precios_lilian.json (la lista de precios de Lilian en Google Drive).
Los costos y la regla de precio son privados: viven en Drive (Catalogo Lival / Precios), no aquí.
Uso: python3 tools/navidad_productos.py
"""
import json

FOTO = 0  # el costo de la foto impresa vive en la lista de precios de Drive
CDN = "https://makerworld.bblmw.com/makerworld/model/"

# Fotos propias de Lilian (con marca de agua, tools/marca_agua.py): van primero, la del producto y luego la de medidas.
# Lista = fotos de todo el producto; dict {número de opción: fotos} = cada versión con sus fotos (al elegirla, la galería salta a ellas).
def _p(*n): return ["../img/navidad/" + x + ".jpg" for x in n]
PROPIAS = {
 "1891706": _p("grinch-mano", "grinch-mano-medidas"),
 "3533521": _p("adorno-bota", "adorno-bota-medidas"),
 "3355184": _p("adorno-esfera", "adorno-esfera-medidas"),
 "1996511": _p("adorno-foquito", "adorno-foquito-medidas"),
 "2109874": _p("adorno-galleta", "adorno-galleta-medidas"),
 "2057491": _p("adorno-reno-inicial", "adorno-reno-inicial-medidas"),
 "3394419": _p("adorno-sueter", "adorno-sueter-medidas"),
 "2128543": _p("adorno-estrella", "adorno-estrella-medidas"),
 "3373774": _p("adorno-reno-nariz", "adorno-reno-nariz-medidas"),
 "3338545": {0: _p("arbol-espiral-uno", "arbol-espiral-uno-medidas"), 1: _p("arbol-espiral-set", "arbol-espiral-set-medidas")},
 "3176140": _p("arbol-japandi", "arbol-japandi-medidas"),
 "2073409": _p("bandeja-botanas", "bandeja-botanas-medidas"),
 "3348753": _p("bandeja-querido-santa", "bandeja-querido-santa-medidas"),
 "3397234": _p("bandejas-baston", "bandejas-baston-medidas"),
 "3471108": _p("broche-acebo", "broche-acebo-medidas"),
 "3175033": _p("cascanueces", "cascanueces-medidas", "cascanueces-medidas-alt"),
 "3485874": _p("casita-familiar", "casita-familiar-medidas"),
 "3430824": {0: _p("corona-acebo-uno", "corona-acebo-uno-medidas"), 1: _p("corona-acebo-colores", "corona-acebo-colores-medidas")},
 "3412717": _p("corona-reno-letrero", "corona-reno-letrero-medidas"),
 "2000058": {0: _p("cuenta-casita", "cuenta-casita-medidas")},
 "1993434": _p("cuenta-estrellada", "cuenta-estrellada-medidas"),
 "3536610": _p("cuenta-reno", "cuenta-reno-medidas"),
 "807759": _p("cuenta-grinch", "cuenta-grinch-medidas"),
 "2047031": _p("camara-adorno", "camara-adorno-medidas"),
 "3420091": _p("camara-caseta", "camara-caseta-medidas"),
 "797351": _p("camara-domo", "camara-domo-medidas"),
 "2052441": _p("gato-jengibre", "gato-jengibre-medidas"),
 "2083881": _p("globo-nieve", "globo-nieve-medidas"),
 "1935739": _p("hombre-jengibre-2", "hombre-jengibre-2-medidas"),
 "2087313": {0: _p("kit-pueblito-marco", "kit-pueblito-marco-medidas")},
 "14093": {0: _p("jojojo-santa", "jojojo-santa-medidas"), 1: _p("jojojo-duende", "jojojo-duende-medidas")},
 "2027611": _p("letreros-calle", "letreros-calle-medidas"),
 "3489920": _p("mickey-desinfectante"),
 "3531613": {1: _p("paneton-duende-mini", "paneton-duende-mini-medidas")},
 "3523645": _p("paneton-santa", "paneton-santa-medidas"),
 "2101416": {0: _p("porta-papel-1", "porta-papel-1-medidas"), 1: _p("porta-papel-2", "porta-papel-2-medidas"), 2: _p("porta-papel-3", "porta-papel-3-medidas")},
 "3407142": _p("porta-rollos-gorro", "porta-rollos-gorro-medidas"),
 "3517846": _p("grinch-portarrollos", "grinch-portarrollos-medidas"),
 "3289273": _p("grinch-portavelas", "grinch-portavelas-medidas"),
 "2070704": _p("pueblito-4", "pueblito-4-medidas"),
 "3337730": {0: _p("reno-tejido-chico", "reno-tejido-chico-medidas"), 1: _p("reno-tejido-grande", "reno-tejido-grande-medidas"), 2: _p("reno-tejido-pareja", "reno-tejido-pareja-medidas")},
 "2001561": _p("grinch-rompecabezas", "grinch-rompecabezas-medidas"),
 "2030448": _p("grinch-tarro", "grinch-tarro-medidas"),
 "1887801": _p("arbol-fidget", "arbol-fidget-medidas"),
 "817845": _p("arbol-familia", "arbol-familia-medidas"),
 "3500858": _p("sueter-reno-nombre", "adorno-sueter-reno", "adorno-sueter-reno-medidas"),
 "3542565": _p("adorno-regalo", "adorno-regalo-familia", "adorno-regalo-vacio", "adorno-regalo-medidas"),
 "3488535": _p("portarretratos-arbol", "portarretratos-arbol-medidas"),
}


def propias(mid, n):
    """Fotos propias de un modelo: (fotos, primera foto de cada opción, dueño de cada foto)."""
    v = PROPIAS.get(mid)
    if v is None: return [], None, []
    if isinstance(v, list): return list(v), [0] * n, [0] * len(v)
    fotos, ini, dueno = [], {}, []
    for i in sorted(v):
        ini[i] = len(fotos); fotos += v[i]; dueno += [ini[i]] * len(v[i])
    return fotos, [ini.get(i, 0) for i in range(n)], dueno


def costo(h, g, extra=0):
    return 0  # privado: ver la lista de precios en Drive


def precio(h, g, extra=0):
    return 0  # se llena con tools/precios_lilian.json


# id, nombre, badge, lead, bullets, fotos (rutas CDN), opciones [(clave, etiqueta, sub, h, g, extra)], personal
P = [
 ("14093", "Letrero ¡Jo, Jo, Jo!", "🎄 Decoración", "Las letras de ¡HO HO HO! convertidas en personajes navideños. Perfecto para la mesa de dulces, un librero o la entrada de tu casa.",
  ["Cada letra es un personaje: Santa, muñeco de nieve, reno y más.", "Base de una pieza que se para sola.", "Colores vivos y alegres."],
  ["US17955e7a9c0e2f/design/2023-09-02_79xbtwml7vhs.jpeg", "US17955e7a9c0e2f/design/2023-09-02_9431aur72zuy.jpeg"],
  [("a", "Santa, muñeco de nieve y reno", "", 5.02, 178, 0), ("b", "Duende, esfera y muñeco de nieve", "", 5.05, 179, 0)], None),
 ("797351", "Cámara de Santa (domo)", "🎅 Para la magia", "Una cámara de vigilancia de mentira que \"transmite al Polo Norte\". Ideal para que los niños se porten bien en diciembre.",
  ["Mide 8 cm de diámetro: discreta pero se nota.", "Ligera, se cuelga con un tornillo o cinta.", "En rojo y negro con la palabra SANTA."],
  ["US4a91d42924f20f/design/2024-11-17_97caa375d97958.jpg", "US4a91d42924f20f/design/2024-11-17_4c0c796c20338.jpg"],
  [("u", "Cámara de Santa", "", 3.39, 81, 0)], None),
 ("817845", "Árbol de la Familia con Nombres", "🎁 Personalizado", "Un arbolito con una esfera para cada integrante de la familia y su nombre. Para colgar en el árbol o regalar.",
  ["De 3 a 5 integrantes.", "Cada esfera lleva un nombre.", "Ligero, perfecto para el árbol."],
  ["US8dd726cfee8dad/design/2024-11-24_1f0761859207.jpg", "US8dd726cfee8dad/design/2024-11-24_dcf1e45992b03.jpg"],
  [("u", "Árbol familiar", "3 a 5 nombres", 0.81, 18, 0)],
  {"label": "Nombres (de 3 a 5, separados por coma)", "ph": "Ej. Ana, Luis, Sofía, Mateo", "max": 60}),
 ("1935739", "Hombre de Jengibre Flexible", "🍪 Para jugar", "Un hombrecito de jengibre articulado que se mueve y se dobla. Divertido para los niños y para decorar.",
  ["Articulado: brazos y piernas que se mueven.", "Sin gorro o con gorro de Santa, o el paquete con uno de cada uno.", "Ideal para detalles y bolsitas de regalo."],
  ["USc6cf2d8e796cb6/design/2025-10-28_5eeb9e2ed79818.jpeg", "USc6cf2d8e796cb6/design/2025-10-28_1368592091f4b.png"],
  [("s", "Sin gorro", "", 3.62, 43.9, 0), ("g", "Con gorro de Santa", "", 6.22, 70.5, 0), ("p", "Paquete: 1 sin gorro y 1 con gorro", "", 9.84, 114.4, 0)], None),
 ("1993434", "Cuenta Regresiva Estrellada", "⭐ Cuenta regresiva", "Una tira con los números del 1 al 24 y una estrellita que avanza cada día hasta Navidad.",
  ["Mueve la estrella un lugar cada día de diciembre.", "Con arbolito al final del camino.", "Diseño sencillo y elegante."],
  ["USd05b0f73f61365/design/2025-11-13_7fe437d7d8f91.jpeg", "USd05b0f73f61365/design/2025-11-13_74eb9e56280ad.jpeg"],
  [("u", "Cuenta regresiva", "", 1.9, 50, 0)], None),
 ("1996511", "Foquito Navideño con Nombre", "🎁 Personalizado", "Un foquito de colores con el nombre que tú quieras. Para el árbol, como etiqueta de regalo o llavero.",
  ["Nombre en relieve.", "Sirve como adorno, etiqueta o llavero.", "Varios colores para toda la familia."],
  ["US24c696b4e6dc33/design/2025-11-14_ce398ee5bddbe8.png", "US24c696b4e6dc33/design/2025-11-14_13657fb3a857a8.png"],
  [("a", "Nombre sencillo", "", 0.58, 16, 0), ("b", "Nombre con efecto de sombra", "", 0.75, 17, 0)],
  {"label": "Nombre", "ph": "Ej. Valentina", "max": 12}),
 ("2000058", "Cuenta Regresiva Casita de Jengibre", "⭐ Cuenta regresiva", "Una casita de jengibre con calendario: cambia los números cada día y cuenta los días para Navidad.",
  ["Números intercambiables.", "Techo nevado y detalles de dulce.", "Para repisa, mesa o recámara de los niños."],
  ["US840511436be8d9/design/2025-11-15_aef822da13a27.jpeg", "US840511436be8d9/design/2025-11-15_d9a8b906f25dc.jpeg"],
  [("a", "Clásica", "", 6.64, 212, 0), ("b", "Multicolor premium", "Más detalle de color", 21.08, 462, 0)], None),
 ("2027611", "Letreros de Calle Navideños", "🎄 Decoración", "Un set de letreros tipo calle con nombres navideños, como en los mercaditos de Navidad.",
  ["Set de varios letreros.", "Con orificios para colgarlos o clavarlos.", "Para casa o jardín."],
  ["US8398591f161690/design/2025-11-22_29651ff52d6b88.jpg", "US8398591f161690/design/2025-11-22_197c31e86b96b8.jpg"],
  [("u", "Set de letreros", "", 3.71, 125, 0)], None),
 ("2047031", "Adorno Cámara del Polo Norte", "🎅 Para la magia", "Una mini cámara de seguridad con gorro de Santa que \"vigila\" quién se porta bien. Para el árbol o una repisa.",
  ["Con gorrito de Santa.", "Para colgar en el árbol o poner en un estante.", "Perfecta para las escenas del duende navideño."],
  ["USb0158389fa401d/design/2025-11-26_c6bfc0933b7348.jpeg", "USb0158389fa401d/design/2025-11-26_48f86ac0fe1bd.jpeg"],
  [("u", "Cámara del Polo Norte", "", 4.14, 104, 0)], None),
 ("2052441", "Gato Navideño de Jengibre", "🎲 Juego", "El clásico juego de gato (tic-tac-toe) en versión navideña: tablero de casita de jengibre y fichas de bastones y galletas.",
  ["Fichas de bastón de caramelo y de galleta.", "Imanes que mantienen las fichas en su lugar.", "Para jugar en familia en las posadas."],
  ["US29a4c6f9b1a2d/design/2025-11-28_f1e1c3075d08c.jpg", "US29a4c6f9b1a2d/design/2025-11-28_8651009527b5b8.jpg"],
  [("u", "Juego completo", "", 4.09, 114, 0)], None),
 ("2057491", "Reno con Inicial y Nombre", "🎁 Personalizado", "Un renito con la inicial y el nombre que elijas. Un detalle perfecto para cada niño de la casa.",
  ["Inicial grande y nombre.", "Para colgar en el árbol.", "Ideal para regalo de intercambio."],
  ["US7e51b3ea62710a/design/2025-11-29_59f16cf901dda8.jpg", "US7e51b3ea62710a/design/2025-11-29_8b10e6c1271b8.jpg"],
  [("u", "Reno con nombre", "", 1.95, 43, 0)],
  {"label": "Nombre", "ph": "Ej. Mateo", "max": 10}),
 ("2070704", "Pueblito Navideño de Jengibre", "🏠 Decoración", "Cuatro casitas estilo jengibre con glaseado blanco. Ponle una lucecita atrás y se ilumina por las ventanas.",
  ["Set de 4 piezas.", "Detalles de nieve y glaseado.", "Se ve precioso con luz detrás."],
  ["UScdb32891953d6b/design/2025-12-02_482c8d43b7c94.jpg", "UScdb32891953d6b/design/2025-12-02_3ee904bf042fe8.jpg"],
  [("u", "Set de 4 casitas", "", 6.13, 122, 0)], None),
 ("2073409", "Bandeja de Botanas para Santa", "🥛 Para Santa", "La charolita para dejarle a Santa sus galletas y su leche en Nochebuena.",
  ["Espacios marcados para las galletas y la leche.", "Con letras de Santa.", "Una tradición para repetir cada año."],
  ["US3fe224c6f79bac/design/2025-12-03_450a1e89021698.jpg", "US3fe224c6f79bac/design/2025-12-03_5c8168508fc93.jpg"],
  [("u", "Bandeja", "", 2.75, 119, 0)], None),
 ("2078410", "Esfera Gigante Iluminada", "✨ Gran formato", "Una esfera navideña gigante que se ilumina por dentro. Luce de día y de noche, dentro o fuera de casa.",
  ["Tamaño gigante: es el centro de atención.", "Diseñada para iluminarse por dentro.", "No incluye el cable con foco; pregúntanos por WhatsApp."],
  ["US7a8606324ee066/design/2025-12-04_393f58689fa1c8.jpeg", "US7a8606324ee066/design/2025-12-04_36c1fa422d011.jpeg"],
  [("u", "Esfera gigante (sin luz)", "", 27.98, 661, 0)], None),
 ("2083881", "Globo de Nieve de Jengibre con Nombres", "🎁 Personalizado", "Una esfera tipo globo de nieve con galletitas de jengibre y los nombres de tu familia.",
  ["Lleva el apellido y los nombres de la familia.", "Para colgar en el árbol.", "Un recuerdo para cada Navidad."],
  ["USd0533a5916ad32/design/2025-12-07_e6ec323ac5a3c.jpg", "USd0533a5916ad32/design/2025-12-06_bc6bc41eb1ad2.jpg"],
  [("u", "Globo de nieve familiar", "", 3.14, 69, 0)],
  {"label": "Apellido y nombres", "ph": "Ej. Familia López: Ana, Luis, Sofía", "max": 70}),
 ("2087313", "Pueblito de Jengibre para Armar", "✉️ Tarjeta", "Una tarjeta con las piezas de un pueblito de jengibre listas para desprender y armar. Un detalle original para regalar.",
  ["Las piezas se desprenden y se arman.", "Con su marco para regalar.", "Perfecta como tarjeta de Navidad."],
  ["USf75902674a33b2/design/2025-12-07_1026252695f36.jpg", "USf75902674a33b2/design/2025-12-07_83216c0b0273f8.jpg"],
  [("a", "Con marco", "", 1.51, 30, 0), ("b", "Sin marco", "", 1.23, 25, 0)], None),
 ("2101416", "Porta Papel de Baño Ho-Ho-Ho", "🧻 Para el baño", "Un porta rollos navideño con las letras HO HO HO. Hasta el baño se pone en modo Navidad.",
  ["Guarda los rollos de papel de baño.", "Elige de 1 a 3 niveles.", "Firme y fácil de limpiar."],
  ["USbf9b5aa3d0fd0d/design/2025-12-10_a494d86d1dd2e8.png", "USbf9b5aa3d0fd0d/design/2025-12-10_6baf72a097c8e8.jpg"],
  [("a", "1 nivel", "HO", 7.28, 257, 0), ("b", "2 niveles", "HO HO", 13.48, 483, 0), ("c", "3 niveles", "HO HO HO", 19.61, 712, 0)], None),
 ("2109874", "Galleta de Jengibre con Nombre", "🎁 Personalizado", "Un adorno de galleta de jengibre con el nombre de quien tú quieras.",
  ["Nombre en relieve.", "Para el árbol o como etiqueta de regalo.", "Un detalle para cada invitado."],
  ["USf3320125cc8cf5/design/2025-12-13_5bd7669a3150e.jpg", "USf3320125cc8cf5/design/2025-12-13_4fde47af3b1aa.jpg"],
  [("u", "Galleta con nombre", "", 2.65, 53, 0)],
  {"label": "Nombre", "ph": "Ej. Camila", "max": 10}),
 ("2128543", "Adorno Estrella con tu Foto", "📸 Con tu foto", "Una estrella brillante que enmarca tu foto favorita para colgar en el árbol.",
  ["Va con tu foto: mándanosla por WhatsApp después de tu pedido.", "Acabado brillante tipo dorado.", "Incluye listón para colgar."],
  ["US5cf8191d8344f3/design/2025-12-17_a276a4543318c8.png", "US5cf8191d8344f3/design/2025-12-17_9200abdea6595.png"],
  [("u", "Estrella con foto", "Mándanos tu foto por WhatsApp", 0.32, 7, FOTO)], None),
 ("3175033", "Cascanueces Decorativo", "🎄 Decoración", "El clásico soldadito cascanueces en un estilo moderno de un solo color.",
  ["Elegante para repisa o mesa.", "Combina con decoración minimalista.", "Ligero y resistente."],
  ["US5a9c8ec5102a4a/design/a39f594ee5ccd690.png", "US5a9c8ec5102a4a/design/ccab4d303478ac29.jpg"],
  [("u", "Cascanueces", "", 1.52, 19, 0)], None),
 ("3176140", "Arbolito Japandi", "🌲 Minimalista", "Un arbolito de diseño moderno con líneas suaves. Para una Navidad elegante y minimalista.",
  ["Con base y estrella.", "Para repisa, mesa, chimenea o ventana.", "Estilo nórdico-japonés."],
  ["USe2c2ad920a85f/design/82598bd2d40761ba.png", "USe2c2ad920a85f/design/f8dec2b23123cfae.png"],
  [("u", "Arbolito", "", 4.35, 59, 0)], None),
 ("3337730", "Reno Estilo Tejido", "🦌 Decoración", "Un renito con textura de tejido a gancho. Se ve hecho a mano y le da un toque acogedor a tu casa.",
  ["Textura que parece tejida.", "Elige tamaño o la pareja.", "Para repisa, mesa o centro de mesa."],
  ["USb811a8f846c088/design/783c5450daf345dc.jpg", "USb811a8f846c088/design/5fea1ded5fb79145.jpg"],
  [("a", "Chico (11 cm)", "", 4.48, 40.02, 0), ("b", "Grande (12.5 cm)", "", 5.73, 53.99, 0), ("c", "Pareja (chico y grande)", "", 10.2, 94.01, 0)], None),
 ("3338545", "Árbol Espiral Minimalista", "🌲 Minimalista", "Un arbolito en espiral con textura que proyecta sombras preciosas. Moderno y elegante.",
  ["Forma de espiral con estrella.", "Uno solo o set de 2 tamaños.", "Para decoración nórdica o minimalista."],
  ["USe11a183eb1e66c/design/ecf8cf92cb6b63fa.png", "USe11a183eb1e66c/design/d2a419d12fba15e8.jpg"],
  [("a", "Un árbol", "", 2.04, 40, 0), ("b", "Set de 2 tamaños", "", 4.45, 72, 0)], None),
 ("3348753", "Bandeja de Galletas para Santa", "🥛 Para Santa", "\"Querido Santa\": la charola con lugar para la galleta, la leche y la zanahoria del reno.",
  ["Espacios para galleta, leche y zanahoria.", "Orilla ondulada y detalles en rojo.", "Para la noche del 24."],
  ["USc8d881c97f1b64/design/a866a6dab7b08bc6.png", "USc8d881c97f1b64/design/a3b4716c6dc30025.png"],
  [("u", "Bandeja", "", 3.85, 134, 0)], None),
 ("3355184", "Esfera Muñeco de Nieve con Nombre", "🎁 Personalizado", "Una esfera con muñeco de nieve, copos y arbolitos, y el nombre que elijas al centro.",
  ["Nombre grande al centro.", "Colores rojo, verde y blanco.", "Para colgar en el árbol."],
  ["US48fa87708a0023/design/90bd0438157c84df.jpg", "US48fa87708a0023/design/2e7d949031106474.jpg"],
  [("u", "Esfera con nombre", "", 1.14, 30, 0)],
  {"label": "Nombre", "ph": "Ej. Nicole", "max": 10}),
 ("3371427", "Árbol de Cuerda Trenzada", "🌲 Minimalista", "Un arbolito con una cuerda esculpida que lo envuelve y una estrella arriba. Se ve hecho a mano.",
  ["Detalle de cuerda trenzada.", "Estrella en la punta.", "Para repisa o mesa."],
  ["US5b4a0cf914e933/design/5118d05dd1556803.jpg", "US5b4a0cf914e933/design/a6fba2e468d2d141.jpg"],
  [("u", "Árbol de cuerda", "", 2.96, 56, 0)], None),
 ("3373774", "Marco de Foto Reno de Nariz Roja", "📸 Con tu foto", "Un renito de nariz roja que enmarca tu foto para colgar en el árbol.",
  ["Va con tu foto: mándanosla por WhatsApp después de tu pedido.", "Nariz roja en relieve.", "Incluye listón para colgar."],
  ["US57c20a2b0c71c/design/75969e0a59301fc7.jpg", "US57c20a2b0c71c/design/d5c567c5b268410e.png"],
  [("u", "Marco con foto", "Mándanos tu foto por WhatsApp", 0.62, 10, FOTO)], None),
 ("3394419", "Suéter Navideño con Nombre", "🎁 Personalizado", "Un adorno con forma de suéter navideño y el nombre que tú quieras.",
  ["Nombre al centro del suéter.", "Para el árbol o como etiqueta de regalo.", "Divertido para toda la familia."],
  ["USf1b71cb7199f2c/design/791deb16919bcfc0.jpeg", "USf1b71cb7199f2c/design/7592d319314e6c86.jpeg"],
  [("u", "Suéter con nombre", "", 0.94, 16, 0)],
  {"label": "Nombre", "ph": "Ej. Daniel", "max": 10}),
 ("3397234", "Bandejas Bastón de Caramelo", "🍬 Para la mesa", "Un bastón de caramelo gigante que se separa en charolitas para botanas, dulces o galletas.",
  ["Módulos que se juntan en forma de bastón.", "Para botanas, dulces o galletas.", "Para tus posadas y cenas."],
  ["US4dd15aa2752a26/design/e047c3c8c7aafa15.jpeg", "US4dd15aa2752a26/design/5d892dfb561a4d78.jpeg"],
  [("u", "Set de bandejas", "", 5.69, 265, 0)], None),
 ("3407142", "Porta Rollos de Cocina Gorro de Santa", "🍪 Para la cocina", "Un porta rollos de papel de cocina con forma de gorro de Santa. Lo de diario, en modo Navidad.",
  ["Gorro rojo con orilla blanca texturizada y pompón.", "Para rollos de papel de cocina.", "Firme y estable sobre la barra."],
  ["US38908b1488b29c/design/7b8f7032a54d8e5d.png", "US38908b1488b29c/design/d4cd2d3b42539374.png"],
  [("u", "Porta rollos", "", 8.19, 480, 0)], None),
 ("3412717", "Corona con Reno y Letrero", "🎁 Personalizado", "Una corona navideña con renito, moño, piñas, hojas y un letrero con el texto que tú quieras.",
  ["Letrero con tu texto (ej. Feliz Navidad o tu apellido).", "Detalles de moño, piñas y acebo.", "Para puerta o pared."],
  ["US95b1cf38e7a98/design/e3d2864b746f126d.png", "US95b1cf38e7a98/design/d9f97595d065d0dc.png"],
  [("u", "Corona con letrero", "", 9.86, 181, 0)],
  {"label": "Texto del letrero", "ph": "Ej. Familia Pérez", "max": 20}),
 ("3420091", "Caseta Cámara de Santa", "🎅 Para la magia", "Una casetita con cámara y gorro de Santa que vigila quién se porta bien. Para escenas del duende o repisa.",
  ["Con gorrito de Santa y letrero SANTA CAM.", "Se para sola.", "Colores rojo, verde y blanco."],
  ["USce19a6c44403ff/design/ff4c786ec057ba3e.png", "USce19a6c44403ff/design/e1ac848cf8d1ef82.jpeg"],
  [("u", "Caseta Santa Cam", "", 1.06, 33, 0)], None),
 ("3430824", "Corona de Acebo con tu Apellido", "🎁 Personalizado", "Una corona de acebo con moño, moritas y un listón con el apellido de tu familia. Para dar la bienvenida en tu puerta.",
  ["Lleva el apellido de tu familia.", "Hojas de acebo, moritas y moño.", "Un solo color o a 4 colores."],
  ["US35e54453a34f1b/design/b1bbae716ac2de91.png", "US35e54453a34f1b/design/bd95548cd849e2b7.png"],
  [("a", "Un solo color", "", 2.08, 40, 0), ("b", "4 colores", "", 3.67, 70, 0)],
  {"label": "Apellido", "ph": "Ej. Rossi", "max": 12}),
 ("3471108", "Broche de Acebo para Chongo", "🎀 Accesorio", "Una coronita de acebo con su palito con estrella para sujetar el chongo. El peinado más navideño.",
  ["Corona de acebo con moritas.", "Palito con estrella.", "Para posadas y fiestas."],
  ["USb7e20bd848011e/design/b92e7113617a4e4c.png", "USb7e20bd848011e/design/5bc5758394cdaa04.jpeg"],
  [("u", "Broche y palito", "", 2.32, 28, 0)], None),
 ("1891706", "Mano del Grinch para Pared", "🖐️ Para la pared", "La mano verde y peluda del Grinch que sale de tu pared para robarse una esfera del árbol. El detalle travieso que todos van a notar esta Navidad.",
  ["Sostiene una esfera navideña con la punta del dedo.", "Se cuelga en la pared con el ojal de atrás.", "La esfera no está incluida."],
  ["USa2b87c0cd202c3/design/2025-10-15_ea3ece3855062.png", "USa2b87c0cd202c3/design/2025-10-15_cfd64d61f0712.png", "USa2b87c0cd202c3/467378643/instance/2025-10-17_b458c373b98dc8.png"],
  [("u", "Mano del Grinch", "", 10.75, 308, 0)], None),
 ("3485874", "Casita Navideña con tu Apellido", "🎁 Personalizado", "Una casita navideña con techo nevado, coronita, puerta roja, arbolitos y el apellido de tu familia.",
  ["Lleva el apellido de tu familia.", "Se para sola: para repisa o mesa.", "Detalles de nieve, ventanas y arbolitos."],
  ["USa6c3046be13b15/design/1281c9e18ecff55d.jfif", "USa6c3046be13b15/design/9ba98520e5713930.jfif"],
  [("u", "Casita familiar", "", 19.84, 536, 0)],
  {"label": "Apellido de la familia", "ph": "Ej. Familia Hernández", "max": 22}),
 ("3500990", "Porta Panetón Reno", "🎁 Para regalar", "Convierte un panetón en un regalo encantador con este porta panetón de reno.",
  ["Para panetón tradicional.", "Con cara de reno y astas.", "No incluye el panetón."],
  ["US5f744af03bb00b/design/20c1eb396c3cb2ce.jpeg", "US5f744af03bb00b/design/68727216d4397c49.jpeg"],
  [("u", "Porta panetón reno", "", 7.79, 230, 0)], None),
 ("3523645", "Porta Mini Panetón Santa", "🎁 Para regalar", "Un porta mini panetón con el traje de Santa: cinturón negro, hebilla dorada y orilla blanca.",
  ["Para mini panetón.", "Traje de Santa con hebilla dorada.", "No incluye el panetón."],
  ["US7fbdc0502b85a4/design/456ee765ed7e39aa.jpeg", "US7fbdc0502b85a4/design/ab75324c6cd78d42.jpeg"],
  [("u", "Porta mini panetón", "", 4.43, 110, 0)], None),
 ("3531613", "Porta Panetón Duende", "🎁 Para regalar", "Un porta panetón con el traje del duende navideño: verde, rojo y hebilla dorada.",
  ["Dos tamaños: panetón tradicional o mini.", "Traje de duende con hebilla dorada.", "No incluye el panetón."],
  ["US6653332aef5ed9/design/1e6c1a412779c5c9.png", "US6653332aef5ed9/design/c418530ee1728ff7.jpeg"],
  [("a", "Panetón tradicional (500 g)", "15.6 × 10 cm", 6.66, 206, 0), ("b", "Mini panetón", "9 × 6 cm", 2.89, 72, 0)], None),
 ("3533521", "Bota Navideña con Nombre", "🎁 Personalizado", "Un adorno de bota navideña con el nombre que elijas. Uno para cada integrante de la familia.",
  ["Nombre grande en la bota.", "Moño y copo de nieve.", "Para el árbol o como etiqueta de regalo."],
  ["USe32837fe204709/design/a8ba757367d594a7.png", "USe32837fe204709/design/b4db5a5c3000e4ed.png"],
  [("u", "Bota con nombre", "", 0.71, 20, 0)],
  {"label": "Nombre", "ph": "Ej. Emma", "max": 10}),
 ("3500858", "Suéter de Reno con Nombre", "🎁 Personalizado", "Un adorno con forma de suéter navideño con renos y copos, y el nombre que tú quieras al centro.",
  ["Nombre en relieve.", "Para el árbol o como etiqueta de regalo."],
  [], [("u", "Suéter de reno", "", 2.1, 0, 0)],
  {"label": "Nombre", "ph": "Ej. Alex", "max": 10}),
 ("3542565", "Adorno Regalo con Moño con tu Foto", "📸 Con tu foto", "Un marco en forma de regalo con moño que enmarca tu foto para colgar en el árbol.",
  ["Va con tu foto: mándanosla por WhatsApp después de tu pedido."],
  [], [("u", "Regalo con moño", "Mándanos tu foto por WhatsApp", 0.7, 0, FOTO)], None),
 ("3488535", "Portarretratos Árbol de los Recuerdos", "📸 Con tu foto", "Un portarretratos en forma de árbol de Navidad con estrella y guirnaldas, con tu foto favorita.",
  ["Árbol con estrella y guirnaldas.", "Va con tu foto: mándanosla por WhatsApp después de tu pedido."],
  [], [("u", "Árbol de los recuerdos", "Mándanos tu foto por WhatsApp", 0.9, 0, FOTO)], None),
 ("3536610", "Cuenta Regresiva del Reno", "⭐ Cuenta regresiva", "Un renito asomado sobre un letrero con cubos de números para contar los días que faltan para Navidad.",
  ["Cubos de números intercambiables.", "Reno con nariz roja.", "Para repisa o mesa."],
  ["USac916bd566b7dc/design/f56fc8a56e67cdfe.jfif", "USac916bd566b7dc/design/893c17366dc08733.jfif"],
  [("u", "Cuenta regresiva", "", 12.36, 366, 0)], None),

 # ---- Nuevos de la colección Xmas 2026 (precio 0 en precios_lilian.json = oculto hasta que Lilian ponga precio) ----
 ("3517846", "Portarrollos de cocina del Grinch", "🎄 Para la cocina", "Un portarrollos de cocina con la cabeza del Grinch arriba. Navidad traviesa en tu cocina.",
  ["Base de 17.7 cm y poste de 24.9 cm de alto.", "Para rollos de papel de cocina.", "El rollo no está incluido."],
  ["US8aadb2c0f72328/design/a951e85a4cbef96a.png"], [("u", "Portarrollos", "", 10.31, 335, 0)], None),
 ("807759", "Cuenta regresiva navideña del Grinch", "⭐ Cuenta regresiva", "Las manos del Grinch en forma de corazón marcan cuántos días faltan para Navidad.",
  ["Aro con los números del 1 al 25.", "3 piezas que se arman en capas.", "Mide 20.3 × 23.1 cm."],
  ["USc5bc7a602178e6/design/2024-11-20_c05921ee24b08.jpeg"], [("u", "Cuenta regresiva", "", 6.6, 238, 0)], None),
 ("3289273", "Portavelas del Grinch", "🕯️ Decoración", "Las manos y pies del Grinch sostienen tu vela. Un centro de mesa travieso para Navidad.",
  ["Para vela en vaso.", "La vela no está incluida.", "Va en piezas que se arman."],
  ["USe0e48f5996894d/design/7d9d4cc80c9ad81f.png"], [("u", "Portavelas", "", 10.7, 205, 0)], None),
 ("2030448", "Tarro de galletas del Grinch con gorro de Santa", "🍪 Para la cocina", "Un tarro grande para galletas con la cara del Grinch y su gorro de Santa como tapa.",
  ["Tarro de 21.3 cm de ancho y 16 cm de alto.", "El gorro de Santa es la tapa.", "Las galletas no están incluidas."],
  ["US55c2a005b32b43/design/2025-11-23_6d717df3dccde.jpg"], [("u", "Tarro con gorro", "", 13.53, 520.37, 0)], None),
 ("2001561", "Rompecabezas familiar del Grinch", "🧩 Para jugar", "Una familia del Grinch en piezas que encajan: papá, mamá e hijos.",
  ["Papá de 15.5 cm, mamá de 14.6 cm e hijos de 8.1 y 5.8 cm.", "Piezas de 1 cm de grosor.", "Para decorar o jugar en familia."],
  ["US2cb92b4c537bc3/design/2025-11-15_a44ccec0cb05b.jpg"], [("u", "Familia completa", "", 4.01, 108, 0)], None),
 ("1970765", "Adornos navideños de Mickey", "🎄 Para el árbol", "Un set de adornos de Mickey para tu árbol de Navidad.",
  ["Set de 5 adornos.", "Cada uno de aprox. 10 × 8.6 cm.", "Para colgar en el árbol."],
  ["US336cc67510e4e6/design/2025-11-08_89de0d990f983.jpg"], [("u", "Set de 5", "", 9.01, 208, 0)], None),
 ("3479232", "Portavelas de Mickey de jengibre", "🕯️ Decoración", "Un portavelas de Mickey estilo galleta de jengibre.",
  ["Mide 17.5 × 15.9 cm.", "La vela no está incluida.", "Ideal como centro de mesa."],
  ["UScbd1a86fd006dc/design/49ea5a93791bef88.png"], [("u", "Portavelas", "", 7.93, 289, 0)], None),
 ("3489920", "Porta desinfectante de Mickey de menta", "🎁 Detalle", "Un porta gel antibacterial de Mickey con estilo de dulce de menta.",
  ["Mide 8.8 × 7.8 cm.", "El gel no está incluido.", "Detalle ideal para intercambio."],
  ["US5de14eedf3f038/design/bb391cb3a0d18ac4.png"], [("u", "Porta desinfectante", "", 1.3, 25, 0)], None),
 ("3381067", "Esferas de Pokémon colección 1", "🎄 Para el árbol", "Esferas navideñas de Pokémon.", ["Set de 5 esferas."], 
  ["US9052d806d0f496/design/61426a3a372efb8b.jfif"], [("u", "Colección 1", "", 7.67, 110, 0)], None),
 ("3411187", "Esferas de Pokémon colección 2", "🎄 Para el árbol", "Esferas navideñas de Pokémon.", ["Set de 5 esferas."],
  ["USc3c2204a65b981/design/57ea3ec7c7770887.jfif"], [("u", "Colección 2", "", 8.8, 150, 0)], None),
 ("1887801", "Árbol navideño antiestrés", "🎄 Para jugar", "Un arbolito antiestrés de 2 piezas para tener en las manos o en el escritorio.",
  ["2 piezas.", "Mide 4.7 × 7.4 cm.", "Para niños y grandes."],
  ["US4fcdc97a20c080/design/ce15bfa8aa9ae507.png"], [("u", "Árbol Fidget", "", 4.63, 52, 0)], None),
 ("3450520", "Cámara del duende navideño", "✨ Para la magia", "Una cámara para que el duende navideño vigile si los niños se portan bien.",
  ["Cámara de 11.8 × 14.1 cm.", "Con soporte de 9.6 cm."],
  ["USfa1bfe2feecdb3/design/bbf3817d1e775f4c.png"], [("u", "Cámara", "", 2.25, 63, 0)], None),
 ("57353", "Plato de galletas para Santa", "🎅 Para Santa", "Un plato para dejarle a Santa sus galletas en Nochebuena.",
  ["Mide 24.4 × 24.4 cm.", "Una tradición para cada año."],
  ["USb94e4225e4976e/design/2023-11-10_4553c5f299f98.jpg"], [("u", "Plato", "", 5.5, 165.5, 0)], None),
 ("798364", "Lámpara de muñeco de nieve", "🕯️ Decoración", "Un muñeco de nieve sonriente que sirve de portavelas para una velita.",
  ["Cuerpo de 7.9 cm y 10.6 cm de alto, con sombrero.", "Para velita tipo tealight.", "La velita no está incluida."],
  ["US11277a8935812f/design/2024-11-17_88020acc5b9bb.jpg"], [("u", "Lámpara", "", 2.06, 31.3, 0)], None),
 ("804252", "Adorno de huellita con el nombre de tu perro", "🐾 Personalizado", "Una huellita para el árbol con el nombre de tu perrito.",
  ["Mide 10 × 9.5 cm.", "Nombre en relieve.", "Para colgar en el árbol."],
  ["US4df69ee1264db9/design/2024-11-19_8de17f85e9e2.png"], [("u", "Huellita con nombre", "", 0.72, 22.1, 0)],
  {"label": "Nombre de tu perrito", "ph": "Ej. Firulais", "max": 12}),
 ("808697", "Corona articulada", "", "", [], ["US9caacd8aef78e4/design/1b0f3672cf651906.png"], [("u", "Corona", "", 1.67, 28.33, 0)], None),
 ("798887", "Copo de nieve articulado", "", "", [], ["USe0020303d983a/design/2024-11-18_dfc3de863ee0a.jpg"], [("u", "Copo", "", 1.37, 25.8, 0)], None),
 ("762992", "Esferas articuladas", "", "", [], ["US9d76b4fdfe9309/design/2024-11-06_b7a6ca089f3d5.jpeg"], [("u", "Esferas", "", 0.85, 13.7, 0)], None),
 ("774384", "Regalo articulado", "", "", [], ["US17b718713f37ee/design/2024-11-10_9a2c5340a7cde.jpg"], [("u", "Regalo", "", 3.13, 89.9, 0)], None),
 ("779430", "Árbol con manos y piernas", "", "", [], ["USa0cb396809e894/design/423d55fc2dfb9c4f.png"], [("u", "Árbol", "", 1.53, 26.74, 0)], None),
]

PROPIOS = ["Santa", "Grinch", "Mickey", "Pokémon", "Ho-Ho-Ho", "Japandi", "Polo Norte", "Jo, Jo, Jo"]


def oracion(t):
    """Primera letra en mayúscula y el resto en minúscula, respetando nombres propios (estilo de la tienda)."""
    s = t[0] + t[1:].lower()
    for n in PROPIOS:
        s = s.replace(n.lower(), n)
    return s


def sin_emoji(t):
    return "".join(ch for ch in t if ord(ch) < 0x2600).strip()


# ---------- Construcción: productos sueltos + grupos (cosas iguales = un producto con versiones) ----------
SRC = {}
for mid, nombre, badge, lead, bullets, fotos, ops, personal in P:
    opciones = [{"k": k, "label": label, "sub": sub, "precio": precio(h, g, extra), "costo": costo(h, g, extra),
                 "horas": h, "gramos": g, "mw": mid} for k, label, sub, h, g, extra in ops]
    own, ini, dueno = propias(mid, len(opciones))
    if ini:
        for o, i in zip(opciones, ini): o["f"] = i
    cdn = [CDN + f + "?x-oss-process=image/resize,w_900" for f in fotos]
    SRC[mid] = {"id": "NV" + mid, "mw": mid, "nombre": oracion(nombre), "badge": sin_emoji(badge), "lead": lead,
                "bullets": bullets, "fotos": own or cdn, "_dueno": dueno if own else [-1] * len(cdn),   # con fotos propias ya no van las de MakerWorld; -1 = foto de todo el producto
                "opciones": opciones, "personal": personal}

# Adorno corona con foto (antes era un producto aparte en la página; foto propia de Lilian)
CORONA = [{"k": "corona", "label": "Corona", "sub": "Con 1 foto", "precio": 59, "costo": costo(0.34, 7, FOTO), "horas": 0.34, "gramos": 7, "mw": "2128558"},
          {"k": "corona3", "label": "Corona, paquete de 3", "sub": "Con 3 fotos distintas · ahorras $18", "precio": 159, "costo": costo(1.02, 21, 3 * FOTO), "horas": 1.02, "gramos": 21, "mw": "2128558"}]

GRUPOS = [
 ("bandeja-santa", "Bandeja para Santa", "Para Santa",
  "La charolita para dejarle a Santa sus galletas y su leche en Nochebuena. Elige tu modelo.",
  ["Dos modelos: botanas para Santa o \"Querido Santa\" con lugar para la zanahoria del reno.", "Espacios marcados para galletas y leche.", "Una tradición para repetir cada año."],
  [("2073409", "Botanas para Santa"), ("3348753", "Querido Santa, con zanahoria para el reno")], None),
 ("camara-santa", "Cámara de Santa", "Para la magia",
  "Una cámara de vigilancia de mentira que \"transmite al Polo Norte\" para que los niños se porten bien. Elige tu modelo.",
  ["Domo: 8 cm, se cuelga en la pared.", "Caseta: con gorro de Santa, se para sola.", "Adorno: con gorrito, para el árbol o una repisa."],
  [("797351", "Domo de pared"), ("3420091", "Caseta con gorro"), ("2047031", "Adorno para el árbol")], None),
 ("cuenta-regresiva", "Cuenta regresiva navideña", "Cuenta regresiva",
  "Cuenten juntos los días que faltan para Navidad. Elige el modelo que más te guste.",
  ["Estrellada: una estrellita avanza del 1 al 24.", "Casita de jengibre: números intercambiables.", "Reno: cubos de números con nariz roja."],
  [("1993434", "Estrellada"), ("2000058", "Casita de jengibre"), ("3536610", "Reno con cubos")], None),
 ("porta-paneton", "Porta panetón", "Para regalar",
  "Convierte un mini panetón en un regalo encantador. Elige tu personaje.",
  ["Duende o Santa.", "Para mini panetón.", "No incluye el panetón."],
  [("3500990", "Reno · tradicional"), ("3531613", "Duende"), ("3523645", "Santa")], None),
 ("arbolitos", "Arbolitos de diseño", "Minimalista",
  "Arbolitos modernos para una Navidad elegante: en repisa, mesa, chimenea o ventana. Elige tu estilo.",
  ["Japandi: líneas suaves, estilo nórdico-japonés.", "Espiral: con estrella, uno o set de 2 tamaños."],
  [("3176140", "Japandi"), ("3338545", "Espiral"), ("3371427", "Cuerda trenzada")], None),
 ("adorno-foto", "Adorno con tu foto", "Con tu foto",
  "Un adorno para el árbol que enmarca tu foto favorita. El regalo perfecto para abuelos, padrinos y maestras.",
  ["Va con tu foto: mándanosla por WhatsApp después de tu pedido.", "Elige corona, estrella, reno de nariz roja o regalo con moño.", "Paquete de 3: combina los modelos que quieras y ahorra $20.", "Incluye listón para colgar."],
  [("CORONA", "Corona"), ("2128543", "Estrella"), ("3373774", "Reno de nariz roja"), ("3542565", "Regalo con moño")], None),
 ("adorno-nombre", "Adorno con nombre", "Personalizado",
  "Un adorno con el nombre que tú quieras: uno para cada integrante de la familia o como etiqueta de regalo.",
  ["Elige el modelo: bota, esfera, galleta, suéter, suéter de reno, foquito o reno.", "Nombre en relieve.", "Para el árbol, como etiqueta de regalo o llavero."],
  [("3533521", "Bota"), ("3355184", "Esfera muñeco de nieve"), ("2109874", "Galleta de jengibre"), ("3394419", "Suéter navideño"), ("1996511", "Foquito"), ("2057491", "Reno con inicial"), ("3500858", "Suéter de reno")],
  {"label": "Nombre", "ph": "Ej. Valentina", "max": 12}),
 ("articulados", "Figuritas articuladas", "Para jugar",
  "Figuritas navideñas articuladas que se mueven. Para decorar el árbol, el escritorio o regalar.",
  ["Elige: corona, copo de nieve, esferas, regalo o arbolito.", "Tienen partes que se mueven.", "Medidas en cada modelo."],
  [("808697", "Corona con manos y pies"), ("798887", "Copo de nieve"), ("762992", "Esferas"), ("774384", "Regalo"), ("779430", "Arbolito con manos y piernas")], None),
 ("corona-texto", "Corona personalizada", "Personalizado",
  "Una corona navideña para tu puerta o pared con el apellido de tu familia o el texto que quieras.",
  ["Acebo: con moño, moritas y listón con tu apellido.", "Reno: con moño, piñas y letrero con tu texto.", "Para dar la bienvenida en tu puerta."],
  [("3430824", "Acebo"), ("3412717", "Reno con letrero")],
  {"label": "Apellido o texto del letrero", "ph": "Ej. Familia Pérez", "max": 20}),
]

usados = set()
grupos = {}
for gid, nombre, badge, lead, bullets, partes, personal in GRUPOS:
    ops, fotos, dueno = [], [], []   # dueno: a qué versión pertenece cada foto (índice de su primera foto)
    for mid, etiqueta in partes:
        if mid == "CORONA":
            i0 = len(fotos)
            fotos.extend(_p("adorno-corona", "adorno-corona-medidas")); dueno += [i0] * (len(fotos) - i0)
            for o in CORONA[:1]:
                ops.append(dict(o, f=i0))
            continue
        src = SRC[mid]; usados.add(mid)
        i0 = len(fotos)
        own, ini, du = propias(mid, len(src["opciones"]))
        if not own: own, ini, du = src["fotos"][:1], [0] * len(src["opciones"]), [0]
        fotos.extend(own); dueno += [i0 + x for x in du]
        for o, i in zip(src["opciones"], ini):
            label = etiqueta if len(src["opciones"]) == 1 else f"{etiqueta} · {o['label'][0].lower() + o['label'][1:]}"
            ops.append(dict(o, k=f"{mid}{o['k']}", label=label, f=i0 + i))
    nota = "mándanos la foto por WhatsApp" if gid == "adorno-foto" else ""
    paquete = {"n": 3, "ahorro": 20} if gid == "adorno-foto" else None
    grupos[gid] = {"paquete": paquete, "nota": nota, "id": "NVG-" + gid, "mw": ",".join(m for m, _ in partes), "nombre": nombre, "badge": badge, "lead": lead,
                   "bullets": bullets, "fotos": fotos, "_dueno": dueno, "opciones": ops, "personal": personal}

# Orden de la rejilla
ORDEN = ["G:adorno-nombre", "G:adorno-foto", "3485874", "G:corona-texto", "817845", "2083881", "3488535",
         "G:cuenta-regresiva", "G:bandeja-santa", "G:camara-santa", "G:porta-paneton", "G:arbolitos",
         "14093", "2070704", "2087313", "2027611", "3175033", "3337730", "3397234", "3407142", "2101416",
         "2052441", "1935739", "3471108", "1891706", "2078410",
         "2030448", "807759", "3517846", "3289273", "2001561", "1970765", "3479232", "3489920", "3381067", "3411187",
         "3450520", "57353", "798364", "804252", "1887801", "G:articulados"]
# Precios que puso Lilian en su lista (tools/precios_lilian.json). Precio 0 = se quita de la tienda.
out = [grupos[x[2:]] if x.startswith("G:") else SRC[x] for x in ORDEN]
LIL = json.load(open("tools/precios_lilian.json", encoding="utf-8"))["productos"]
_a=[n for n, _ in LIL]; _b=[d["nombre"] for d in out]; assert _a == _b, [x for x in zip(_a,_b) if x[0]!=x[1]]
quitados = []
for d, (_, ops) in zip(out, LIL):
    assert len(ops) == len(d["opciones"]), d["nombre"]
    for o, (_, precio) in zip(d["opciones"], ops):
        o["precio"] = precio
    quitados += [f'{d["nombre"]} · {o["label"]}' for o in d["opciones"] if not o["precio"]]
    d["opciones"] = [o for o in d["opciones"] if o["precio"]]
    usadas = sorted({o["f"] for o in d["opciones"] if "f" in o})
    dueno = d.pop("_dueno", None) or list(range(len(d["fotos"])))
    if usadas:   # quitar las fotos de las versiones que ya no están
        quedan = [k for k in range(len(d["fotos"])) if dueno[k] in usadas or dueno[k] < 0]
        d["fotos"] = [d["fotos"][k] for k in quedan]
        for o in d["opciones"]: o["f"] = quedan.index(o["f"])
out = [d for d in out if d["opciones"]]

# Adornos para tu mascota: el cliente escoge 1 o 3 adornos, el diseño de cada uno y el nombre de cada mascota.
# Precios de Lilian (lista de precios, pestaña Nuevos): 1 × $50 o 3 × $120. Horas = una pieza (la placa rinde 4 esferas o 6 adornos).
_M = "../img/navidad/mascota-"
MASCOTA_OPS = [("e1", "Esfera huella con hueso", "esfera-1", 0.8, "793255"), ("e2", "Esfera huella", "esfera-2", 0.8, "793255"),
               ("e3", "Esfera copo con hueso", "esfera-3", 0.8, "793255"), ("e4", "Esfera hueso con copos", "esfera-4", 0.8, "793255"),
               ("a1", "Esfera con gato", "adorno-1", 0.57, "3541306"), ("a2", "Árbol con gato", "adorno-2", 0.57, "3541306"),
               ("a3", "Campana con perro", "adorno-3", 0.57, "3541306"), ("a4", "Árbol con perro", "adorno-4", 0.57, "3541306"),
               ("a5", "Esfera con perro", "adorno-5", 0.57, "3541306"), ("a6", "Campana con gato", "adorno-6", 0.57, "3541306")]
MASCOTA = {"id": "NVG-mascota", "mw": "793255,3541306", "nombre": "Adornos para tu mascota", "badge": "Personalizado",
           "lead": "Que tu perrito o tu gatito también tenga su adorno esta Navidad, con su nombre.",
           "bullets": ["1 adorno por $50 o 3 por $120: combina los diseños que quieras.", "Cada uno lleva el nombre de tu mascota.", "Para colgar en el árbol."],
           "fotos": [_M + f + ".jpg" for _, _, f, _, _ in MASCOTA_OPS],
           "opciones": [{"k": k, "label": l, "precio": 50, "horas": h, "gramos": 0, "mw": mw, "f": i} for i, (k, l, _, h, mw) in enumerate(MASCOTA_OPS)],
           "lote": {"tam": [[1, 50], [3, 120]], "label": "Nombre", "ph": "Ej. Firulais", "max": 12}, "personal": None}
out.insert([d["id"] for d in out].index("NVG-adorno-foto") + 1, MASCOTA)

# Aldea de casitas de jengibre: el cliente escoge 1, 3 o 6 casitas, y el diseño y color de cada una (precios de Lilian: 1 × $99, 3 × $229, 6 × $419).
# Horas = una casita (21.5 h las 6, con el soporte trasero repartido). Fotos propias de Lilian; rojo y verde aún no tiene foto de "dos picos" ni "dulce en el techo".
_A = "../img/navidad/aldea-"
ALDEA_DIS = [("alta", "Alta con ventana redonda", "16.1 × 21.2 cm"), ("picos", "Dos picos con moño en la puerta", "18.8 × 19.1 cm"),
             ("rizos", "Techo de nieve con rizos", "16.2 × 16.8 cm"), ("torre", "Con torre", "21.2 × 18.8 cm"),
             ("mono", "Moño en el techo", "18.8 × 17.8 cm"), ("menta", "Dulce de menta en el techo", "18.6 × 19.1 cm")]
ALDEA_COL = [("rb", "Rojo y blanco"), ("rv", "Rosa y verde menta"), ("rve", "Rojo y verde")]
_af = [(c, d) for c, _ in ALDEA_COL for d, _, _ in ALDEA_DIS if __import__("os").path.exists(f"img/navidad/aldea-{c}-{d}.jpg")]
ALDEA = {"id": "NVG-aldea", "mw": "3484761", "nombre": "Aldea de casitas de jengibre", "badge": "Decoración",
         "lead": "Casitas de jengibre llenas de dulces para armar tu propia aldea navideña en una repisa o una mesa.",
         "bullets": ["1 casita por $99, 3 por $229 o la aldea completa de 6 por $419.", "Escoge el diseño y el color de cada una.", "Se paran solas con su soporte de atrás."],
         "fotos": [_A + f"{c}-{d}.jpg" for c, d in _af],
         "opciones": [{"k": f"{c}-{d}", "label": f"{dn} · {cn.lower()}", "d": d, "c": c, "precio": 99, "horas": 3.6, "gramos": 0, "mw": "3484761",
                       **({"f": _af.index((c, d))} if (c, d) in _af else {})}
                      for c, cn in ALDEA_COL for d, dn, _ in ALDEA_DIS],
         "lote": {"tam": [[1, 99], [3, 229], [6, 419]], "sinNombre": True, "pieza": ["casita", "casitas"],
                  "dis": [[d, dn] for d, dn, _ in ALDEA_DIS], "col": [[c, cn] for c, cn in ALDEA_COL]},
         "personal": None, "_medidas": {dn: m for _, dn, m in ALDEA_DIS}}
out.insert([d["id"] for d in out].index("NV2070704") + 1, ALDEA)

# Peluches navideños con nombre (no son impresión 3D: horas 0, no cuentan para el cupo). Texto y precios de Lilian.
# Fotos de Lilian: dos ya traen su logo de marca de agua; la foto real lleva la marca de agua de la tienda.
_P = "../img/navidad/"
PELUCHES = {"id": "NVG-peluches", "nombre": "Peluches navideños con nombre", "badge": "Personalizado",
            "lead": "¡Vuelven los favoritos de cada Navidad! Después de más de 300 peluches vendidos en los últimos 4 años, llega nuevamente la colección más tierna y pedida de la temporada.",
            "bullets": ["Renos 22 cm: incluyen certificado de adopción para hacer el momento aún más especial.",
                        "Grinch 30 cm: el villano más amado convertido en tu peluche personalizado.",
                        "Todos se personalizan con vinil textil duradero y hermoso.",
                        "Ideales para regalos escolares, intercambios, detalles navideños y sesiones de fotos. ¡Se van rapidísimo todos los años!"],
            "fotos": [_P + "peluche-grinch.jpg", _P + "peluche-reno.jpg", _P + "peluches-coleccion.jpg", _P + "peluche-grinch-real.jpg"],
            "opciones": [{"k": "reno", "label": "Reno 22 cm", "sub": "Incluye certificado de adopción", "precio": 130, "horas": 0, "gramos": 0, "f": 1, "medida": "22 cm"},
                         {"k": "grinch", "label": "Grinch 30 cm", "precio": 190, "horas": 0, "gramos": 0, "f": 0, "medida": "30 cm"}],
            "personal": {"label": "Nombre", "ph": "Ej. Shadya", "max": 12, "tal": True}, "_medidas": None}
del PELUCHES["_medidas"]
out.insert([d["id"] for d in out].index("NVG-mascota") + 1, PELUCHES)

# Broches navideños para chongo: un solo producto con los pines del Grinch, Mickey y reno (precios de Lilian:
# 1 × $80, 2 × $150, trío 3 × $210; se puede repetir el mismo). Horas y gramos de MakerWorld (2 placas cada uno):
# Grinch 3628451 (39 g, 1.77 h), Mickey 3564636 (71 g, 3.64 h), Reno 3597182 (37 g, 2.83 h).
# El reno aparece en cuanto haya foto propia en img/navidad/broche-reno.jpg.
import os as _os
_B = "../img/navidad/"
_bro = [("grinch", "Grinch con gorro de Santa", "3628451", 1.77, 39, "Broche de 10.4 × 12.3 cm · palito con corazón de 14 cm",
         ["broche-grinch.jpg", "broche-grinch-1.jpg", "broche-grinch-2.jpg"]),
        ("mickey", "Corona de Mickey", "3564636", 3.64, 71, "Corona de 12 × 11 cm · palito de bastón de caramelo de 12.8 cm",
         ["corona-mickey.jpg", "corona-mickey-1.jpg", "corona-mickey-2.jpg"]),
        ("reno", "Horquilla de reno", "3597182", 2.83, 37, "Reno de 11.9 × 10.2 cm · palito con acebo de 16 cm",
         ["broche-reno.jpg", "broche-reno-1.jpg", "broche-reno-2.jpg"])]
_bro = [x for x in _bro if _os.path.exists("img/navidad/" + x[6][0])]
_bf, _bo = [], []
for k, l, mw, h, g, med, fs in _bro:
    fs = [f for f in fs if _os.path.exists("img/navidad/" + f)]
    _bo.append({"k": k, "label": l, "precio": 80, "horas": h, "gramos": g, "mw": mw, "f": len(_bf), "medida": med})
    _bf += [_B + f for f in fs]
BROCHES = {"id": "NVG-broches", "mw": ",".join(x[2] for x in _bro), "nombre": "Broches navideños para chongo", "badge": "Accesorio",
           "lead": "El peinado más navideño: una figura con su palito para sujetar el chongo. Escoge el que más te guste o arma tu trío.",
           "bullets": ["1 broche por $80, 2 por $150 o el trío navideño de 3 por $210.", "Escoge el diseño de cada uno; puedes repetir el mismo.", "Para posadas, fiestas y fotos navideñas."],
           "fotos": _bf, "opciones": _bo,
           "lote": {"tam": [[1, 80], [2, 150], [3, 210]], "sinNombre": True, "pieza": ["broche", "broches"]},
           "personal": None}
out.insert([d["id"] for d in out].index("NV3471108") + 1, BROCHES)

# Arbolito navideño con nombres (MakerWorld 3563546). Precios de Lilian: $180 sin vela, $200 con vela LED.
# Hasta 6 nombres, solo letras sin acentos (la Ñ se imprime como N). Fotos de Lilian (ya traen su logo).
# Slicer de Lilian (A1, 0.20 mm, 6 nombres): 2 placas, 108.3 g, 6 h 38 min.
ARBOLITO = {"id": "NV3563546", "mw": "3563546", "nombre": "Arbolito navideño con nombres", "badge": "Personalizado",
            "lead": "Un arbolito de Navidad hecho de anillos con los nombres de tu familia, con su estrella dorada. Con vela LED se ilumina por dentro.",
            "bullets": ["Hasta 6 nombres, uno por anillo.", "Escoge sin vela o con vela LED para que brille de noche.", "Ideal para la mesa de Navidad o para regalar."],
            "fotos": ["../img/navidad/arbolito-nombres.jpg", "../img/navidad/arbolito-nombres-vela.jpg"],
            "opciones": [{"k": "sin", "label": "Sin vela", "precio": 180, "horas": 6.63, "gramos": 108, "mw": "3563546", "f": 0, "medida": "15 cm de diámetro × 19.2 cm de alto, más la estrella de 4.4 cm"},
                         {"k": "vela", "label": "Con vela LED", "precio": 200, "horas": 6.63, "gramos": 108, "mw": "3563546", "f": 1, "medida": "15 cm de diámetro × 19.2 cm de alto, más la estrella de 4.4 cm"}],
            "personal": {"label": "Nombres (hasta 6)", "ph": "Ej. SOFIA", "max": 10, "n": 6, "limpio": True,
                         "nota": "Solo letras, sin acentos ni símbolos. La Ñ se imprime como N."}}
out.insert([d["id"] for d in out].index("NV817845") + 1, ARBOLITO)

# Bastón para vaso con nombre (MakerWorld 3476997; membresía comercial de Jinx). Precios de Lilian: 6 × $110, 12 × $180, 20 o más a $12 c/u.
# Slicer (A1): 2.52 g, 18 min 4 s por pieza; 2.84 × 4.47 cm. Nombre en cursiva tal cual lo escribe el cliente, máx. 7 letras, sin acentos ni Ñ.
BASTON = {"id": "NV3476997", "mw": "3476997", "nombre": "Bastón con nombre para vaso", "badge": "Personalizado",
          "lead": "Un bastón de dulce con nombre que se cuelga en el borde del vaso, para que en la cena de Navidad o la posada cada quien sepa cuál es el suyo.",
          "bullets": ["6 por $110, 12 por $180, o de 20 en adelante a $12 cada uno. ¿Te faltan unos? Agrega bastones extra a $15 c/u.", "Cada bastón lleva su nombre en letra cursiva (máximo 7 letras, sin acentos ni Ñ).", "Van en rojo con blanco y una estrella a cada lado del nombre; solo escribe el nombre de cada uno."],
          "fotos": ["../img/navidad/baston-vaso.jpg", "../img/navidad/baston-vaso-2.jpg"],
          "opciones": [{"k": "u", "label": "Rojo con blanco", "precio": 110, "horas": 0.3, "gramos": 2.52, "mw": "3476997", "f": 0, "medida": "2.8 × 4.5 cm"}],
          "lote": {"tam": [[6, 110], [12, 180]], "libre": {"desde": 20, "cu": 12, "max": 100}, "extra": {"cu": 15, "hasta": 19}, "pieza": ["bastón", "bastones"], "masc": True,
                   "label": "Nombre", "ph": "Ej. Mateo", "max": 7, "tal": True, "limpio": True},
          "personal": None}
out.insert([d["id"] for d in out].index("NVG-mascota") + 1, BASTON)

# Coronas "12 uvas, 12 deseos" para Año Nuevo (MakerWorld 3725333; licencia confirmada por Lilian 15 dic 2026).
# Slicer (A1, 0.20 mm): 33.05 g, 1 h 21 min por pieza; 12.6 × 14 cm. Verde, blanco y rojo fijos.
# Se publican solas en cuanto estén sus fotos con marca de agua (img/navidad/corona-uvas*.jpg, corona-uvas-nombre*.jpg).
import os as _os
_raiz = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..")
def _fotos(base): return [f"../img/navidad/{base}{s}.jpg" for s in ["", "-2", "-3", "-4"] if _os.path.exists(_os.path.join(_raiz, f"img/navidad/{base}{s}.jpg"))]
_cor = {"medida": "12.6 × 14 cm", "horas": 1.35, "gramos": 33.05, "mw": "3725333", "f": 0}
CORONA = {"id": "NV3725333", "mw": "3725333", "nombre": "Corona 12 uvas, 12 deseos", "badge": "Año Nuevo",
          "lead": "La corona para recibir el Año Nuevo: un círculo de 12 uvas con el letrero \"12 UVAS 12 DESEOS\". Para la mesa de la cena o para regalar.",
          "bullets": ["Diseño fijo en verde, blanco y rojo, con el texto \"12 UVAS 12 DESEOS\".", "Pide una o arma tu paquete para toda la mesa."],
          "fotos": _fotos("corona-uvas"),
          "opciones": [dict(_cor, k="u", label="Corona clásica", precio=55)],
          "lote": {"tam": [[1, 55], [2, 100], [4, 190], [6, 270], [8, 350], [10, 420]], "sinNombre": True, "pieza": ["corona", "coronas"]},
          "personal": None}
CORONA_N = {"id": "NV3725333-n", "mw": "3725333", "nombre": "Corona 12 uvas con nombre", "badge": "Año Nuevo",
            "lead": "La corona de las 12 uvas con el nombre de cada invitado al centro, para que cada quien tenga la suya en la cena de Año Nuevo.",
            "bullets": ["Diseño en verde, blanco y rojo con el nombre al centro.", "Cada corona puede llevar un nombre distinto: máximo 8 letras, en MAYÚSCULAS y sin acentos ni Ñ (la Ñ sale como N)."],
            "fotos": _fotos("corona-uvas-nombre"),
            "opciones": [dict(_cor, k="u", label="Corona con nombre", precio=65)],
            "lote": {"tam": [[1, 65], [2, 120], [4, 230], [6, 330], [8, 430], [10, 520]], "pieza": ["corona", "coronas"],
                     "label": "Nombre", "ph": "Ej. SOFIA", "max": 8, "limpio": True},
            "personal": None}
# Cupo limitado: cuando Lilian diga que ya no acepta más, poner CORONAS_AGOTADAS = True y volver a generar.
CORONAS_AGOTADAS = False
for _c in (CORONA, CORONA_N):
    _c["badge"] = "Año Nuevo · Cupo limitado"
    _c["bullets"].append("Cupo limitado: aceptamos pocos pedidos para entregarlos antes del 31 de diciembre.")
    if CORONAS_AGOTADAS: _c["agotado"] = "Ya se nos acabó el cupo de coronas para este Año Nuevo. Escríbenos por WhatsApp por si se libera algún lugar."
    if _c["fotos"]: out.insert(0, _c)

# Carta para los Reyes Magos (MakerWorld 118434, diseñador Josedj). Licencia: pendiente el permiso comercial (16 dic 2026).
# Slicer: placa 1 59 g / 11.6 h (2 piezas) + placa 2 5 g / 59 min = 64 g, ~12.6 h por carta. Blanco y rojo fijos, se pega.
# Se publica sola en cuanto estén sus fotos con marca de agua (img/navidad/carta-reyes*.jpg). Pedidos hasta el 2 de enero (campo "hasta").
CARTA = {"id": "NV118434", "mw": "118434", "nombre": "Carta para los Reyes Magos", "badge": "Reyes Magos · Pedidos hasta el 2 de enero",
         "lead": "Un sobre con el nombre de tu niño para su carta a los Reyes Magos. Tiene una bolsita para meter la carta o la lista de regalos.",
         "bullets": ["Blanco con detalles en rojo (diseño fijo).", "Un nombre por carta: máximo 8 letras, sin acentos, Ñ ni otros caracteres especiales (la Ñ sale como N).",
                     "Pedidos hasta el 2 de enero, para entregarlas antes del Día de Reyes (6 de enero)."],
         "fotos": _fotos("carta-reyes"),
         "opciones": [{"k": "u", "label": "Carta para los Reyes Magos", "precio": 100, "horas": 12.6, "gramos": 64, "mw": "118434", "f": 0, "medida": "15 × 16.7 cm"}],
         "lote": {"tam": [[1, 100], [2, 190], [3, 280]], "pieza": ["carta", "cartas"], "label": "Nombre", "ph": "Ej. Mateo", "max": 8, "tal": True, "limpio": True},
         "hasta": "2027-01-02", "hastaMsg": "Ya cerramos los pedidos de cartas para este Día de Reyes.", "sinCupo": True,
         "personal": None}
if CARTA["fotos"]: out.insert(0, CARTA)

# Reyes Magos portabilletes (MakerWorld 2196859, perfil 2385974; licencia pagada a AVLR 3D STUDIO, 31 dic 2026).
# Slicer (A1, 0.20 mm, PLA, 1 por placa): Melchor 23.79 g 57 min · Gaspar 26.76 g 1h02 · Baltasar 41.86 g 1h24. 4 mm de grosor.
# Texto "Feliz Día de Reyes" o nombre (+$10 por figura). Máx. letras por confirmar en Bambu Studio (provisional 8).
# Se publica solo en cuanto estén sus fotos con marca de agua (img/navidad/reyes-billete*.jpg y, si hay, una por rey).
_rf = _fotos("reyes-billete")
def _fr(base, i): f = _fotos(base); return (_rf + f).index(f[0]) if f else (i if i < len(_rf) else 0)
_rf_todas = _rf + [x for b in ("reyes-billete-melchor", "reyes-billete-gaspar", "reyes-billete-baltasar") for x in _fotos(b)]
REYES = {"id": "NV2196859", "mw": "2196859", "nombre": "Reyes Magos portabilletes", "badge": "Reyes Magos · Pedidos hasta el 4 de enero",
         "lead": "Los tres Reyes Magos con su camello, caballo y elefante para regalar un billete el Día de Reyes. Con el texto \"Feliz Día de Reyes\" o con el nombre que tú quieras.",
         "bullets": ["Melchor con camello (café), Gaspar con caballo (verde) y Baltasar con elefante (amarillo), con letras blancas.",
                     "Escoge un rey, dos o el set de los 3. El billete lo pones tú.",
                     "Con nombre: +$10 por figura. Máximo 8 letras, sin acentos, Ñ ni otros caracteres especiales (la Ñ sale como N). Si lo dejas vacío lleva \"Feliz Día de Reyes\".",
                     "Pedidos hasta el 4 de enero, para entregarlos antes del Día de Reyes (6 de enero)."],
         "fotos": _rf_todas,
         "opciones": [{"k": "melchor", "label": "Melchor (camello)", "precio": 50, "horas": 0.95, "gramos": 23.79, "mw": "2196859", "f": _fr("reyes-billete-melchor", 0), "medida": "14.7 × 16.3 cm"},
                      {"k": "gaspar", "label": "Gaspar (caballo)", "precio": 50, "horas": 1.03, "gramos": 26.76, "mw": "2196859", "f": _fr("reyes-billete-gaspar", 0), "medida": "14.4 × 16.1 cm"},
                      {"k": "baltasar", "label": "Baltasar (elefante)", "precio": 50, "horas": 1.4, "gramos": 41.86, "mw": "2196859", "f": _fr("reyes-billete-baltasar", 0), "medida": "17.5 × 19 cm"}],
         "lote": {"tam": [[1, 50], [2, 95], [3, 130]], "pieza": ["rey", "reyes"], "label": "Nombre", "ph": "Nombre (opcional, +$10)", "max": 8, "tal": True, "limpio": True,
                  "distintos": True, "nombreOpc": {"cu": 10, "vacio": "Feliz Día de Reyes"}},
         "hasta": "2027-01-04", "hastaMsg": "Ya cerramos los pedidos de Reyes Magos portabilletes para este año.", "sinCupo": True,
         "personal": None}
if _rf_todas: out.insert(0, REYES)

# Categorías de la tienda (filtros arriba de la rejilla). Un producto puede estar en varias.
# nombre = Personalizables · arbol = Esferas y adornos · deco = Decoración · cocina = Cocina y baño · ninos = Para niños
CAT = {
 "NVG-adorno-nombre": "nombre arbol", "NVG-adorno-foto": "nombre arbol", "NV3485874": "nombre deco", "NVG-corona-texto": "nombre deco",
 "NVG-mascota": "nombre arbol", "NV3476997": "nombre cocina", "NV3725333": "deco", "NV3725333-n": "nombre deco", "NV118434": "nombre ninos", "NV2196859": "nombre ninos", "NVG-aldea": "deco", "NVG-peluches": "nombre ninos", "NVG-broches": "ninos", "NV3563546": "nombre deco", "NV817845": "nombre arbol", "NV3488535": "nombre deco", "NV2083881": "nombre arbol", "NVG-cuenta-regresiva": "deco ninos", "NVG-bandeja-santa": "cocina ninos",
 "NVG-camara-santa": "ninos arbol deco", "NVG-porta-paneton": "cocina", "NVG-arbolitos": "deco", "NV14093": "deco", "NV2070704": "deco",
 "NV2087313": "deco ninos", "NV2027611": "deco", "NV3175033": "deco", "NV3337730": "deco", "NV3397234": "cocina", "NV3407142": "cocina",
 "NV2101416": "cocina", "NV2052441": "ninos", "NV1935739": "ninos", "NV3471108": "ninos", "NV1891706": "deco", "NV2078410": "deco",
 "NV2030448": "cocina", "NV807759": "deco ninos", "NV3517846": "cocina", "NV3289273": "deco", "NV2001561": "ninos", "NV1970765": "arbol",
 "NV3479232": "deco", "NV3489920": "cocina", "NV3381067": "arbol ninos", "NV3411187": "arbol ninos", "NV3450520": "ninos",
 "NV57353": "cocina ninos", "NV798364": "deco", "NV804252": "nombre arbol", "NV1887801": "ninos", "NVG-articulados": "ninos arbol",
}
for d in out:
    assert d["id"] in CAT, "Falta categoría: " + d["id"]
    d["cat"] = CAT[d["id"]]
for d in out:   # si de un modelo quedó una sola versión, se nombra solo con el modelo
    for o in d["opciones"]:
        base = o["label"].split(" · ")[0]
        if " · " in o["label"] and sum(x["label"].startswith(base + " · ") for x in d["opciones"]) == 1:
            o["label"] = base

# Medidas para el cliente (salen de los archivos 3MF / lista "Lival imágenes y descripciones"; solo las confirmadas).
MEDIDAS = {
 "Adorno con nombre": {"Bota": "8.1 × 12 cm", "Esfera muñeco de nieve": "8 × 8.7 cm", "Galleta de jengibre": "13 × 8.3 cm",
                       "Suéter navideño": "10.3 × 8 cm", "Foquito": "4.7 × 10.1 cm", "Reno con inicial": "Aprox. 6.1 × 9.3 cm", "Suéter de reno": "6.6 × 6.4 cm"},
 "Adorno con tu foto": {"Corona": "6.7 × 7.4 cm · foto de 5.5 cm", "Estrella": "7 × 7.4 cm", "Reno de nariz roja": "7.2 × 7.7 cm · foto de 5.5 cm", "Regalo con moño": "10 × 10.9 cm"},
 "Portarretratos árbol de los recuerdos": {"*": "10.3 × 15.4 cm"},
 "Adornos para tu mascota": {"Esfera huella con hueso": "10 × 7.6 cm", "Esfera huella": "8.2 × 9 cm", "Esfera copo con hueso": "11 × 7.8 cm", "Esfera hueso con copos": "8.2 × 9 cm",
                             "Esfera con gato": "6 × 7.1 cm", "Esfera con perro": "6 × 7.1 cm", "Árbol con gato": "6 × 7 cm", "Árbol con perro": "6 × 7 cm", "Campana con gato": "6 × 6.8 cm", "Campana con perro": "6 × 6.8 cm"},
 "Casita navideña con tu apellido": {"*": "20.2 × 23.3 cm"},
 "Corona personalizada": {"Acebo · un solo color": "21.9 × 21.7 cm", "Acebo · 4 colores": "21.9 × 21.7 cm", "Reno con letrero": "22 × 19.2 cm"},
 "Árbol de la familia con nombres": {"*": "9.7 × 12.4 cm"},
 "Globo de nieve de jengibre con nombres": {"*": "13.1 × 16 cm"},
 "Cuenta regresiva navideña": {"Estrellada": "23.1 × 23.1 cm", "Casita de jengibre": "Aprox. 14 cm de ancho", "Reno con cubos": "Aprox. 15 cm de ancho"},
 "Bandeja para Santa": {"*": "24 × 24 cm"},
 "Cámara de Santa": {"Domo de pared": "8 × 8.1 cm, 5 cm de fondo", "Caseta con gorro": "Aprox. 6.5 cm", "Adorno para el árbol": "9.5 × 15.1 cm"},
 "Arbolitos de diseño": {"Japandi": "Aprox. 15 cm de alto armado", "Espiral · un árbol": "Aprox. 15 cm de alto con estrella", "Espiral · set de 2 tamaños": "Aprox. 15 y 13 cm de alto con estrella"},
 "Cascanueces decorativo": {"*": "10 cm de alto · 3.5 × 3.2 cm"},
 "Porta panetón": {"Duende": "Aprox. 10.5 cm de diámetro y 7 cm de alto", "Santa": "Bote de 9.2 × 9.2 cm, 8.4 cm de alto"},
 "Letrero ¡Jo, Jo, Jo!": {"Santa, muñeco de nieve y reno": "Base de 15.4 × 14.7 cm", "Duende, esfera y muñeco de nieve": "Base de 20.5 × 19.6 cm"},
 "Pueblito de jengibre para armar": {"*": "Tarjeta de 14 × 13.5 cm"},
 "Pueblito navideño de jengibre": {"*": "Se arma de tarjetas de hasta 10 × 21.5 cm"},
 "Letreros de calle navideños": {"*": "3 letreros de 22.5 × 9.8 cm"},
 "Reno estilo tejido": {"Chico (11 cm)": "11 cm de alto · 4.9 × 7.2 cm", "Grande (12.5 cm)": "12.5 cm de alto · 5.6 × 8.2 cm", "Pareja (chico y grande)": "11 y 12.5 cm de alto"},
 "Bandejas bastón de caramelo": {"*": "Base de 16.3 × 28.8 cm"},
 "Porta rollos de cocina gorro de Santa": {"*": "Base de 17.7 cm, 24.9 cm de alto"},
 "Porta papel de baño Ho-Ho-Ho": {"*": "Cada letra H: 15.8 × 12.4 cm, 9.5 cm de fondo"},
 "Gato navideño de jengibre": {"*": "Tablero de 11.1 × 16.4 cm · fichas de 3 cm"},
 "Broche de acebo para chongo": {"*": "Corona de 6.3 × 7 cm · palito de 9.6 cm"},
 "Hombre de jengibre flexible": {"Sin gorro": "3.1 × 5.5 cm", "Con gorro de Santa": "3.6 × 6.5 cm", "Paquete: 1 sin gorro y 1 con gorro": "3.1 × 5.5 cm y 3.6 × 6.5 cm"},
 "Portarrollos de cocina del Grinch": {"*": "Base de 17.7 cm, 24.9 cm de alto"},
 "Cuenta regresiva navideña del Grinch": {"*": "20.3 × 23.1 cm"},
 "Tarro de galletas del Grinch con gorro de Santa": {"*": "Tarro de 21.3 cm de ancho y 16 cm de alto, más el gorro"},
 "Rompecabezas familiar del Grinch": {"*": "Papá 15.5 cm, mamá 14.6 cm, hijos 8.1 y 5.8 cm de alto"},
 "Adornos navideños de Mickey": {"*": "5 adornos de aprox. 10 × 8.6 cm"},
 "Portavelas de Mickey de jengibre": {"*": "17.5 × 15.9 cm"},
 "Porta desinfectante de Mickey de menta": {"*": "8.8 × 7.8 cm"},
 "Esferas de Pokémon colección 1": {"*": "5 esferas de 7 cm (una de 9.3 cm)"},
 "Esferas de Pokémon colección 2": {"*": "5 esferas de 7 cm"},
 "Árbol navideño antiestrés": {"*": "4.7 × 7.4 cm"},
 "Cámara del duende navideño": {"*": "11.8 × 14.1 cm"},
 "Plato de galletas para Santa": {"*": "24.4 × 24.4 cm"},
 "Lámpara de muñeco de nieve": {"*": "7.9 cm de ancho, 10.6 cm de alto"},
 "Adorno de huellita con el nombre de tu perro": {"*": "10 × 9.5 cm"},
 "Figuritas articuladas": {"Corona con manos y pies": "7.6 × 6.5 cm", "Copo de nieve": "8.1 × 6.2 cm", "Esferas": "6.2 × 7 cm", "Regalo": "Caja de 14.3 × 10.5 cm", "Arbolito con manos y piernas": "7 cm de alto"},
 "Mano del Grinch para pared": {"*": "Aprox. 28-30 cm de alto × 15 cm de ancho × 13 cm de fondo"},
}
for d in out:
    if "_medidas" in d:   # aldea: la medida va por diseño
        dm = d.pop("_medidas")
        for o in d["opciones"]: o["medida"] = dm[o["label"].split(" · ")[0]]
        continue
    m = MEDIDAS.get(d["nombre"], {})
    for o in d["opciones"]:
        v = m.get(o["label"]) or m.get("*")
        if v: o["medida"] = v
# Vista previa del nombre sobre la foto (foto propia sin nombre; x, y = centro del texto; w = ancho máximo; h = alto de las mayúsculas; rec = recorte para la vista chica junto al campo; todo en fracción de la foto)
VISTA = {("Adorno con nombre", "Suéter de reno"): {"src": "../img/navidad/sueter-reno-vacio.jpg", "x": 0.499, "y": 0.491, "w": 0.40, "h": 0.081, "rec": [0.12, 0.15, 0.88, 0.77]}}
for d in out:
    for o in d["opciones"]:
        v = VISTA.get((d["nombre"], o["label"]))
        if v: o["prev"] = v
sin = [d["nombre"] for d in out if not any("medida" in o for o in d["opciones"])]
print("Sin medidas:", sin)
print("Quitados:", quitados)
faltan = [m for m in SRC if m not in usados and m not in ORDEN]
assert not faltan, faltan

# Lo público (la página) no lleva costos ni gramos; las horas sí, para el cupo de Navidad.
import copy
publico = copy.deepcopy(out)
for d in publico:
    for o in d["opciones"]:
        for k in ("costo", "gramos", "sub"):
            o.pop(k, None)
for d in out:
    for o in d["opciones"]:
        o.pop("costo", None)
js = "// Generado con tools/navidad_productos.py — no editar a mano.\nwindow.NAVIDAD = " + json.dumps(publico, ensure_ascii=False, indent=1) + ";\n"
open("assets/navidad-productos.js", "w", encoding="utf-8").write(js)
json.dump(out, open("tools/navidad_productos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(out), "productos")
for p in out:
    print(p["id"], p["nombre"], [(o["label"], o["precio"]) for o in p["opciones"]])
