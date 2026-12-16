export const deliveryData = {
  PIZZAS: {
    tipo: "subcategorias",

    subcategorias: {
      Tradicionales: {
        items: [
          { nombre: "Muzzarella", medioMetro: 650 },
          { nombre: "Muzzarella con Jamón", medioMetro: 700 },
          { nombre: "Muzzarella con Panceta", medioMetro: 700 },
          { nombre: "Muzzarella con Aceitunas", medioMetro: 700 },
          { nombre: "Muzzarella con Palmitos", medioMetro: 700 },
          { nombre: "Muzzarella con Morrón", medioMetro: 700 },
          { nombre: "Muzzarella con Cebolla", medioMetro: 700 },
          { nombre: "Muzzarella con Ajo", medioMetro: 700 },
          { nombre: "Muzzarella con Calabresa", medioMetro: 700 },
          { nombre: "Muzzarella con Longaniza", medioMetro: 700 },
          { nombre: "Muzzarella con Atún", medioMetro: 700 },
          { nombre: "Muzzarella con Sardina", medioMetro: 700 },
          { nombre: "Muzzarella a la Provenzal", medioMetro: 700 },
          {
            nombre: "Del Monte",
            descripcion: "Palmitos y aceitunas.",
            medioMetro: 700,
          },
          {
            nombre: "Primavera",
            descripcion: "Choclo y jamón.",
            medioMetro: 700,
          },
          {
            nombre: "Marea",
            descripcion: "Atún y cebolla.",
            medioMetro: 700,
          },
          {
            nombre: "Napolitana",
            descripcion: "Jamón y tomate.",
            medioMetro: 700,
          },
        ],
      },
      Especiales: {
        items: [
          // TODO: descripción pendiente (consultar restaurant: cuáles son los 4 quesos).
          { nombre: "Muzzarella 4 Quesos", medioMetro: 780 },
          { nombre: "Muzzarella con Roquefort", medioMetro: 780 },
          {
            nombre: "Norteña",
            descripcion: "Panceta, jamón y huevo cocido.",
            medioMetro: 780,
          },
          {
            nombre: "Pollo Catupiry",
            descripcion: "Pollo con crema de queso Catupiry.",
            medioMetro: 780,
          },
          {
            nombre: "Portuguesa",
            descripcion: "Jamón, morrón, cebolla, aceitunas y huevo.",
            medioMetro: 780,
          },
          { nombre: "Rúcula y Tomate", medioMetro: 780 },
          {
            nombre: "Gauchita",
            descripcion: "Panceta y queso Catupiry.",
            medioMetro: 780,
          },
          {
            nombre: "Vegetariana",
            descripcion: "Rúcula, tomate, palmito y morrón.",
            medioMetro: 780,
          },
          { nombre: "Muzzarella con Champiñones", medioMetro: 780 },
          {
            nombre: "Granjera",
            descripcion: "Panceta, cebolla y huevo cocido.",
            medioMetro: 780,
          },
        ],
      },
      "Súper Especiales": {
        items: [
          { nombre: "Muzzarella con Camarón", medioMetro: 850 },
          {
            nombre: "Muzzarella Don Quijote",
            descripcion: "Jamón, aceitunas, panceta, huevo frito y morrón rojo.",
            medioMetro: 850,
          },
        ],
      },
    },
  },
  PARRILLA: {
    tipo: "subcategorias",

    subcategorias: {
      Individual: {
        items: [
          {
            nombre: "Asado",
            descripcion: "Acompañado de guarnición.",
            precio: 600,
          },
          {
            nombre: "Entrecot",
            descripcion: "Acompañado de guarnición.",
            precio: 700,
          },
          {
            nombre: "Entrecot con 'Champi'",
            descripcion: "Bañado en crema de champiñones.",
            precio: 750,
          },
          { nombre: "Entrecot con Pimienta", precio: 650 },
          { nombre: "Entrecot con Mostaza", precio: 650 },
          {
            nombre: "Muslo",
            descripcion: "Acompañado de guarnición.",
            precio: 450,
          },
          {
            nombre: "Entrecot para Uno",
            descripcion:
              "Acompañado de ensaladas rusa y mixta, arroz, huevo, muzzarella y papas.",
            precio: 800,
          },
          {
            nombre: "Entrecot a la Pizza",
            descripcion:
              "Cubierto con salsa de tomate y muzzarella gratinada.",
            precio: 750,
          },
        ],
      },
      "Para Compartir": {
        items: [
          {
            nombre: "Entrecot para Dos",
            descripcion:
              "Acompañado de ensaladas rusa y mixta, arroz, huevo, muzzarella y papas.",
            precio: 1400,
          },
          {
            nombre: "Brasero para Dos",
            descripcion:
              "Parrillada con asado, entrecot, chorizo, salchicha, morrón al ajillo, chinchulín, riñón, papa, cebolla y morcilla.",
            precio: 2050,
          },
          {
            nombre: "Brasero para Cuatro",
            descripcion:
              "Parrillada con asado, entrecot, chorizo, salchicha, morrón al ajillo, chinchulín, riñón, papa, cebolla y morcilla.",
            precio: 2900,
          },
        ],
      },
    },
  },
  MARISCOS: {
    tipo: "simple",
    items: [
      { nombre: "Camarón con Arroz", precio: 700 },
      { nombre: "Miniatura de Pescado", precio: 450 },
      { nombre: "Mejillones con arroz", precio: 600 },
      { nombre: "Milanesa de Pescado", precio: 510 },
      {
        nombre: "Lenguado a la Plancha",
        descripcion: "Acompañado de guarnición.",
        precio: 650,
      },
      {
        nombre: "Salmón a la Plancha",
        descripcion: "Preparado con manteca y alcaparras o al limón.",
        precio: 850,
      },
      {
        nombre: "Cazón a la Plancha",
        descripcion: "Acompañado de guarnición.",
        precio: 600,
      },
    ],
  },
  SANDWICH: {
    tipo: "simple",
    items: [
      {
        nombre: "Sándwich Frío",
        descripcion: "Jamón y queso.",
        precio: 200,
      },
      {
        nombre: "Sándwich Caliente",
        descripcion: "Jamón y queso, tostado a la plancha.",
        precio: 220,
      },
      {
        nombre: "Sándwich Napolitano",
        descripcion: "Jamón, queso y tomate.",
        precio: 300,
      },
      {
        nombre: "Sándwich Olímpico",
        descripcion:
          "Jamón, queso, huevo duro, lechuga, tomate, aceitunas y mayonesa.",
        precio: 380,
      },
      { nombre: "Sándwich con Muzzarella", precio: 270 },
      // TODO: descripción pendiente (consultar restaurant).
      { nombre: "Sándwich Don Quijote", precio: 370 },
    ],
  },
  PANCHOS: {
    tipo: "simple",
    items: [
      { nombre: "Pancho", precio: 170 },
      { nombre: "Pancho con Muzzarella", precio: 190 },
      { nombre: "Pancho con Panceta", precio: 190 },
      {
        nombre: "Pancho Porteño",
        descripcion: "Pancho gratinado con jamón y queso.",
        precio: 190,
      },
      {
        nombre: "Pancho Completo",
        descripcion: "Panceta y muzzarella gratinadas.",
        precio: 220,
      },
    ],
  },
  BAURU: {
    tipo: "simple",
    items: [
      {
        nombre: "Baurú Carne o Pollo",
        descripcion:
          "Baurú de carne o pollo con jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 270,
      },
      {
        nombre: "Baurú Pancho",
        descripcion:
          "Baurú de pancho con jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 310,
      },
      {
        nombre: "Baurú Don Quijote",
        descripcion:
          "Baurú completo con carne, pollo, jamón, queso, huevo, calabresa, panceta, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 350,
      },
      {
        nombre: "Baurú Calabresa",
        descripcion:
          "Baurú de calabresa con jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 310,
      },
      {
        nombre: "Baurú Corazón de Pollo",
        descripcion:
          "Baurú de corazón de pollo con jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 310,
      },
      {
        nombre: "Porción de Fritas",
        descripcion: "Porción de papas fritas para acompañar el Baurú.",
        precio: 50,
      },
    ],
  },
  PASTAS: {
    tipo: "subcategorias",
    subcategorias: {
      Pastas: {
        items: [
          { nombre: "Sorrentinos", precio: 520 },
          { nombre: "Raviolones", precio: 500 },
          {
            nombre: "Espagueti",
            descripcion: "Incluye una salsa a elección.",
            precio: 300,
          },
        ],
      },
      Salsas: {
        items: [
          { nombre: "Boloñesa" },
          { nombre: "Cuatro Quesos" },
          {
            nombre: "Caruso",
            descripcion: "Salsa cremosa con jamón y champiñones.",
          },
          // TODO: descripción pendiente (consultar restaurant).
          { nombre: "Fileto" },
          {
            nombre: "Rosa",
            descripcion: "Salsa de tomate y crema.",
          },
        ],
      },
    },
  },
  MINUTAS: {
    tipo: "subcategorias",
    subcategorias: {
      Hamburguesas: {
        items: [
          { nombre: "Hamburguesa al Pan", precio: 360 },
          {
            nombre: "Hamburguesa Completa",
            descripcion: "Hamburguesa con lechuga, tomate, jamón cocido, queso y huevo.",
            precio: 390,
          },
          {
            nombre: "Hamburguesa Completa",
            descripcion:
              "Hamburguesa con lechuga, tomate, jamón cocido, queso y huevo. Acompañada de papas fritas.",
            precio: 460,
          },
          {
            nombre: "Hamburguesa Kids",
            descripcion: "Acompañada de papas fritas.",
            precio: 310,
          },
        ],
      },
      Milanesas: {
        items: [
          {
            nombre: "Milanesa Napolitana",
            descripcion: "Acompañada de guarnición.",
            precio: 480,
          },
          {
            nombre: "Milanesa Napolitana",
            descripcion: "Para 2 personas. Acompañada de guarnición.",
            precio: 910,
          },
          {
            nombre: "Milanesa",
            descripcion: "A elección: carne o pollo. Acompañada de guarnición.",
            precio: 410,
          },
          { nombre: "Milanesa al Pan", precio: 410 },
          {
            nombre: "Milanesa al Pan Completa",
            descripcion: "Milanesa al pan con jamón, queso, lechuga y tomate.",
            precio: 430,
          },
          {
            nombre: "Milanesa al Pan Completa",
            descripcion:
              "Milanesa al pan con jamón, queso, lechuga y tomate. Acompañada de papas fritas.",
            precio: 480,
          },
        ],
      },
      Chivitos: {
        items: [
          {
            nombre: "Chivito al pan",
            descripcion:
              "Chivito con carne, jamón, muzzarella, lechuga, tomate y mayonesa.",
            precio: 370,
          },
          {
            nombre: "Chivito Canadiense",
            descripcion: "Chivito al pan con panceta.",
            precio: 510,
          },
          {
            nombre: "Chivito para Uno",
            descripcion:
              "Chivito con carne o pollo, rusa, mixta, panceta, jamón, huevo, muzzarella y fritas.",
            precio: 510,
          },
          {
            nombre: "Chivito para Dos",
            descripcion:
              "Chivito con carne o pollo, rusa, mixta, panceta, jamón, huevo, muzzarella y fritas.",
            precio: 1020,
          },
        ],
      },
      Tortillas: {
        items: [
          { nombre: "Tortilla con Cebolla", precio: 320 },
          {
            nombre: "Tortilla Española",
            descripcion: "Cebolla, morrón y chorizo.",
            precio: 370,
          },
          // TODO: descripción pendiente (consultar restaurant).
          { nombre: "Tortilla Don Quijote", precio: 450 },
        ],
      },
      Otros: {
        items: [
          {
            nombre: "Nuggets",
            descripcion: "Acompañados de papas fritas.",
            precio: 370,
          },
          {
            nombre: "Gramajo",
            descripcion: "Revuelto de papas fritas, jamón, huevo, arvejas, morrón, cebolla y panceta.",
            precio: 450,
          },
          {
            nombre: "Pollo",
            descripcion: "Acompañado de guarnición.",
            precio: 400,
          },
        ],
      },
    },
  },
  GUARNICIONES: {
    tipo: "simple",
    items: [
      { nombre: "Fritas", precio: 220 },
      {
        nombre: "Fritas Champi",
        descripcion: "Papas fritas con crema de champiñones.",
        precio: 270,
      },
      { nombre: "Fritas Cuatro Quesos", precio: 270 },
      { nombre: "Fritas Cheddar", precio: 270 },
      // TODO: descripción pendiente (consultar restaurant).
      { nombre: "Fritas Don Quijote", precio: 380 },
      {
        nombre: "Papas Noisette",
        descripcion: "Bolitas de papa crocantes.",
        precio: 260,
      },
      { nombre: "Fritas con Cheddar y Panceta", precio: 310 },
    ],
  },
  ENSALADAS: {
    tipo: "simple",
    items: [
      {
        nombre: "Don Quijote",
        descripcion:
          "Combinado de lechuga, tomate, zanahoria, morrón, aceitunas, palmitos, huevo, cebolla y pepino.",
        precio: 380,
      },
      {
        nombre: "Ensalada César",
        descripcion: "Lechuga, crutones de pan, queso parmesano y aderezo César.",
        precio: 430,
      },
      { nombre: "Remolacha y Zanahoria", precio: 250 },
      {
        nombre: "Ensalada Primavera",
        descripcion: "Lechuga, tomate, pepino, cebolla, morrón, aceitunas, queso, huevo duro, salsa.",
        precio: 430,
      },
      { nombre: "Rúcula y Tomate", precio: 260 },
      { nombre: "Palmito, Zanahoria y Remolacha", precio: 310 },
      {
        nombre: "Ensalada Mixta",
        descripcion: "Lechuga y tomate frescos.",
        precio: 200,
      },
      {
        nombre: "Ensalada Rusa",
        descripcion: "Ensalada de papa, zanahoria y arvejas con mayonesa.",
        precio: 200,
      },
    ],
  },
  BEBIDAS: {
    tipo: "simple",
    items: [
      { nombre: "Cerveza Litro", precio: 280 },
      { nombre: "Zillertal Litro", precio: 310 },
      { nombre: "Stella Artois Litro", precio: 310 },
      { nombre: "Coca Cola 2L", precio: 130 },
      { nombre: "Refresco Línea Pepsi 600ml", precio: 90 },
      { nombre: "Agua Salus", precio: 80 },
      { nombre: "Salus Saborizada", precio: 90 },
    ],
  },
  POSTRES: {
    tipo: "simple",
    items: [
      {
        nombre: "Torta 3X3",
        descripcion: "Torta helada.",
        precio: 250,
      },
      { nombre: "Flan", precio: 180 },
      {
        nombre: "Flan con Dulce",
        descripcion: "Flan con dulce de leche.",
        precio: 200,
      },
      // TODO: confirmar si el nombre correcto es "Ramona" o "Romana".
      {
        nombre: "Torta Ramona",
        descripcion: "Torta helada.",
        precio: 250,
      },
      {
        nombre: "Príncipe Humberto",
        descripcion: "Postre de galletitas, dulce de leche, crema y merengue.",
        precio: 250,
      },
    ],
  },
};
