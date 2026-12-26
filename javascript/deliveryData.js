export const deliveryData = {
  PIZZAS: {
    tipo: "subcategorias",

    subcategorias: {
      Tradicionales: {
        items: [
          { nombre: "Muzzarella", medioMetro: 600, porcion: 320 },
          { nombre: "Muzzarella con Jamón", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Panceta", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Aceitunas", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Palmitos", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Morrón", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Cebolla", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Ajo", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Calabresa", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Longaniza", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Atún", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella con Sardina", medioMetro: 700, porcion: 380 },
          { nombre: "Muzzarella a la Provenzal", medioMetro: 700, porcion: 380 },
          {
            nombre: "Del Monte",
            descripcion: "Palmitos y aceitunas.",
            medioMetro: 700,
            porcion: 380,
          },
          {
            nombre: "Primavera",
            descripcion: "Choclo y jamón.",
            medioMetro: 700,
            porcion: 380,
          },
          {
            nombre: "Marea",
            descripcion: "Atún y cebolla.",
            medioMetro: 700,
            porcion: 380,
          },
          {
            nombre: "Napolitana",
            descripcion: "Jamón y tomate.",
            medioMetro: 700,
            porcion: 380,
          },
        ],
      },
      Especiales: {
        items: [
          { nombre: "Muzzarella 4 Quesos", medioMetro: 780, porcion: 400 },
          { nombre: "Muzzarella con Roquefort", medioMetro: 780, porcion: 400 },
          {
            nombre: "Norteña",
            descripcion: "Panceta, jamón y huevo cocido.",
            medioMetro: 780,
            porcion: 400,
          },
          {
            nombre: "Pollo Catupiry",
            descripcion: "Pollo con queso Catupiry.",
            medioMetro: 780,
            porcion: 400,
          },
          {
            nombre: "Portuguesa",
            descripcion: "Jamón, morrón, cebolla, aceitunas y huevo.",
            medioMetro: 780,
            porcion: 400,
          },
          { nombre: "Rúcula y Tomate", medioMetro: 780, porcion: 400 },
          {
            nombre: "Gauchita",
            descripcion: "Panceta y queso Catupiry.",
            medioMetro: 780,
            porcion: 400,
          },
          {
            nombre: "Vegetariana",
            descripcion: "Rúcula, tomate, palmito y morrón.",
            medioMetro: 780,
            porcion: 400,
          },
          { nombre: "Muzzarella con Champiñones", medioMetro: 780, porcion: 400 },
          {
            nombre: "Granjera",
            descripcion: "Panceta, cebolla y huevo cocido.",
            medioMetro: 780,
            porcion: 400,
          },
        ],
      },
      "Súper Especiales": {
        items: [
          { nombre: "Muzzarella con Camarón", medioMetro: 850, porcion: 450 },
          {
            nombre: "Muzzarella Don Quijote",
            descripcion: "Jamón, aceitunas, panceta, huevo frito y morrón rojo.",
            medioMetro: 850,
            porcion: 450,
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
            nombre: "Asado con Guarnición",
            precio: 600,
          },
          {
            nombre: "Entrecot con Guarnición",
            precio: 700,
          },
          {
            nombre: "Entrecot con 'Champi'",
            descripcion: "A la crema con champiñones.",
            precio: 750,
          },
          { nombre: "Entrecot con Pimienta", precio: 650 },
          { nombre: "Entrecot con Mostaza", precio: 650 },
          {
            nombre: "Muslo",
            precio: 450,
          },
          {
            nombre: "Entrecot para Uno",
            descripcion:
              "Arroz, fritas, rusa y mixta, huevo y muzzarella.",
            precio: 800,
          },
          {
            nombre: "Entrecot a la Pizza",
            descripcion:
              "Salsa de tomate y muzzarella gratinada.",
            precio: 750,
          },
        ],
      },
      "Para Compartir": {
        items: [
          {
            nombre: "Entrecot para Dos",
            descripcion:
              "Arroz, fritas, rusa y mixta, huevo y muzzarella.",
            precio: 1400,
          },
          {
            nombre: "Brasero para Dos",
            descripcion:
              "Asado, entrecot, chorizo, salchicha, morcilla, chinchulín, riñón, papa, cebolla, boniato y morrón al ajillo.",
            precio: 2050,
          },
          {
            nombre: "Brasero para Cuatro",
            descripcion:
              "Asado, entrecot, chorizo, salchicha, morcilla, chinchulín, riñón, papa, cebolla, boniato y morrón al ajillo.",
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
        precio: 650,
      },
      {
        nombre: "Salmón a la Plancha",
        descripcion: "Manteca y alcaparras o al limón.",
        precio: 850,
      },
      {
        nombre: "Cazón a la Plancha",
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
        descripcion: "Jamón y queso.",
        precio: 220,
      },
      {
        nombre: "Sándwich Napolitano",
        descripcion: "Jamón, queso, muzzarella y tomate gratinado.",
        precio: 300,
      },
      {
        nombre: "Sándwich Olímpico",
        descripcion:
          "Jamón, queso, huevo duro, lechuga, tomate, aceitunas y mayonesa.",
        precio: 380,
      },
      { nombre: "Sándwich con Muzzarella", precio: 270 },
      {
        nombre: "Sándwich Don Quijote",
        descripcion: "Jamón y queso, pollo, aceituna, tomate, muzzarella.",
        precio: 370,
      },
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
          "Carne o pollo, jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 270,
      },
      {
        nombre: "Baurú Pancho",
        descripcion:
          "Pancho, jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 310,
      },
      {
        nombre: "Baurú Don Quijote",
        descripcion:
          "Carne, pollo, jamón, queso, huevo, calabresa, panceta, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 350,
      },
      {
        nombre: "Baurú Calabresa",
        descripcion:
          "Calabresa, jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 310,
      },
      {
        nombre: "Baurú Corazón de Pollo",
        descripcion:
          "Corazón de pollo, jamón, queso, lechuga, tomate, choclo, arvejas y aderezos.",
        precio: 310,
      },
      {
        nombre: "Porción de Fritas",
        descripcion: "Porción de papas fritas.",
        precio: 50,
      },
    ],
  },
  PASTAS: {
    tipo: "subcategorias",
    subcategorias: {
      Pastas: {
        items: [
          { nombre: "Sorrentinos de Jamón y Queso", precio: 520 },
          { nombre: "Raviolones de Verduras", precio: 500 },
          { nombre: "Espagueti", precio: 300 },
        ],
      },
      Salsas: {
        items: [
          { nombre: "Boloñesa" },
          { nombre: "Cuatro Quesos" },
          { nombre: "Caruso" },
          { nombre: "Fileto" },
          { nombre: "Rosa" },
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
            descripcion: "Lechuga, tomate, jamón cocido, queso y huevo.",
            precio: 390,
          },
          {
            nombre: "Hamburguesa Completa con Papas",
            descripcion:
              "Lechuga, tomate, jamón cocido, queso y huevo.",
            precio: 460,
          },
          {
            nombre: "Hamburguesa Kids",
            precio: 310,
          },
        ],
      },
      Milanesas: {
        items: [
          {
            nombre: "Milanesa Napolitana",
            precio: 480,
          },
          {
            nombre: "Milanesa Napolitana para Dos",
            precio: 910,
          },
          {
            nombre: "Milanesa",
            descripcion: "Carne o pollo.",
            precio: 410,
          },
          {
            nombre: "Milanesa al Pan",
            descripcion: "Lechuga, tomate y aderezos.",
            precio: 410,
          },
          {
            nombre: "Milanesa al Pan Completa",
            descripcion: "Jamón, queso, lechuga y tomate.",
            precio: 430,
          },
          {
            nombre: "Milanesa al Pan Completa con Fritas",
            descripcion: "Jamón, queso, lechuga y tomate.",
            precio: 480,
          },
        ],
      },
      Chivitos: {
        items: [
          {
            nombre: "Chivito al pan",
            descripcion:
              "Carne, jamón, muzzarella, lechuga, tomate y mayonesa.",
            precio: 370,
          },
          {
            nombre: "Chivito Canadiense",
            precio: 510,
          },
          {
            nombre: "Chivito para Uno",
            descripcion:
              "Rusa, mixta y fritas, carne o pollo, panceta, jamón, huevo y muzzarella.",
            precio: 510,
          },
          {
            nombre: "Chivito para Dos",
            descripcion:
              "Rusa, mixta y fritas, carne o pollo, panceta, jamón, huevo y muzzarella.",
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
          {
            nombre: "Tortilla Don Quijote",
            descripcion:
              "Jamón, aceituna, muzzarella, morrón, cebolla y tomate.",
            precio: 450,
          },
        ],
      },
      Otros: {
        items: [
          {
            nombre: "Nuggets",
            precio: 370,
          },
          {
            nombre: "Gramajo",
            descripcion: "Revuelto de papas fritas, jamón, huevo, arvejas, morrón, cebolla y panceta.",
            precio: 450,
          },
          {
            nombre: "Suprema a la plancha con guarnición",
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
      {
        nombre: "Fritas Don Quijote",
        descripcion: "Panceta, morrón, cebolla y carne salteada.",
        precio: 380,
      },
      {
        nombre: "Papas Noisette",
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
          "Lechuga, tomate, zanahoria, morrón, aceitunas, palmitos, huevo, cebolla y pepino.",
        precio: 380,
      },
      {
        nombre: "Ensalada César",
        descripcion: "Lechuga, tomate cherry, pollo, pan croutons, salsa César.",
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
      {
        nombre: "Ensalada de Camarones",
        descripcion: "Lechuga, tomate cherry, rúcula, pepino, naranja y camarones.",
        precio: 550,
      },
      {
        nombre: "Vegetales Salteados",
        descripcion: "Repollo morado, repollo blanco, calabacín, zanahoria, brócoli, cebolla y morrón.",
        precio: 350,
      },
    ],
  },
  BEBIDAS: {
    tipo: "simple",
    items: [
      { nombre: "Cerveza Patricia Litro", precio: 280 },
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
        precio: 250,
      },
      { nombre: "Flan", precio: 180 },
      {
        nombre: "Flan con Dulce",
        precio: 200,
      },
      {
        nombre: "Torta Romana",
        precio: 250,
      },
      {
        nombre: "Príncipe Humberto",
        precio: 250,
      },
    ],
  },
  HELADOS: {
    tipo: "simple",
    items: [
      { nombre: "Crufi Max", precio: 120 },
      { nombre: "Casata Triple", precio: 140 },
      { nombre: "Casata Mixta", precio: 120 },
      { nombre: "Sándwich Helado", precio: 140 },
      { nombre: "Barrita Crufi", precio: 120 },
      { nombre: "Copa Helada", precio: 130 },
      { nombre: "Palito de Agua", precio: 40 },
    ],
  },
};
