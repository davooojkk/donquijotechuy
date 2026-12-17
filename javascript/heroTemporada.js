/*
 * Hero de temporada
 * -----------------
 * Cambia el contenido y la paleta del hero según la etapa del año.
 * También permite forzar una temporada con ?tema=navidad para revisarla.
 *
 * Calendario:
 * - Navidad: 15 de noviembre al 6 de enero
 * - Verano: 7 de enero al 28/29 de febrero
 * - Otoño: marzo a mayo
 * - Invierno: junio a agosto
 * - Primavera: septiembre al 14 de noviembre
 */

const TEMPORADAS = {
  navidad: {
    etiqueta: "Navidad en Don Quijote",
    titulo: "Esta Navidad, la mesa <em>se comparte.</em>",
    escena: "Especial de Navidad",
    fondo: {
      src: "./img/src/hero/navidad-bokeh.jpg",
      ancho: 900,
      alto: 1350,
      alt: "",
    },
    principal: {
      src: "./img/src/hero/navidad-cafe.jpg",
      ancho: 900,
      alto: 634,
      alt: "Café con latte art navideño, manzanas rojas y piñas de pino sobre una mesa de madera",
    },
    secundaria: {
      src: "./img/src/hero/navidad-dulces.jpg",
      ancho: 900,
      alto: 584,
      alt: "Torta de chocolate con una esfera navideña roja junto al árbol de Navidad",
    },
    cutout: {
      src: "./img/src/hero/navidad-santa.png",
      ancho: 600,
      alto: 1095,
      alt: "",
    },
  },
  verano: {
    etiqueta: "Verano en Don Quijote",
    titulo: "El verano se disfruta <em>sin apuro.</em>",
    escena: "Nuestra cocina en verano",
    fondo: null,
    principal: {
      src: "./img/src/hero/hero-cafeteria-hd.jpg",
      ancho: 1024,
      alto: 1536,
      alt: "Jugos cítricos, café y sándwiches tostados de Don Quijote",
    },
    secundaria: {
      src: "./img/src/hero/hero-pizzeria-hd.jpg",
      ancho: 1014,
      alto: 1551,
      alt: "Pizza rectangular de Don Quijote",
    },
    cutout: null,
  },
  otono: {
    etiqueta: "Otoño en Don Quijote",
    titulo: "El otoño pide <em>fuego lento.</em>",
    escena: "Nuestra cocina en otoño",
    fondo: null,
    principal: {
      src: "./img/src/hero/hero-pizzeria-hd.jpg",
      ancho: 1014,
      alto: 1551,
      alt: "Pizza rectangular de Don Quijote",
    },
    secundaria: {
      src: "./img/src/hero/hero-parrilla-hd.jpg",
      ancho: 1024,
      alto: 1536,
      alt: "Plato de parrilla de Don Quijote",
    },
    cutout: null,
  },
  invierno: {
    etiqueta: "Invierno en Don Quijote",
    titulo: "En invierno, el fuego <em>se comparte.</em>",
    escena: "Nuestra cocina en invierno",
    fondo: null,
    principal: {
      src: "./img/src/hero/hero-parrilla-hd.jpg",
      ancho: 1024,
      alto: 1536,
      alt: "Plato de parrilla de Don Quijote",
    },
    secundaria: {
      src: "./img/src/hero/hero-cafeteria-hd.jpg",
      ancho: 1024,
      alto: 1536,
      alt: "Café, jugos y sándwiches de Don Quijote",
    },
    cutout: null,
  },
  primavera: {
    etiqueta: "Primavera en Don Quijote",
    titulo: "La primavera llega <em>a la mesa.</em>",
    escena: "Nuestra cocina en primavera",
    fondo: null,
    principal: {
      src: "./img/src/hero/hero-cafeteria-hd.jpg",
      ancho: 1024,
      alto: 1536,
      alt: "Jugos cítricos, café y sándwiches tostados de Don Quijote",
    },
    secundaria: {
      src: "./img/src/hero/hero-parrilla-hd.jpg",
      ancho: 1024,
      alto: 1536,
      alt: "Plato de parrilla de Don Quijote",
    },
    cutout: null,
  },
};

const temporadaPorFecha = (fecha = new Date()) => {
  const mes = fecha.getMonth() + 1;
  const dia = fecha.getDate();

  if (mes === 12) return "navidad";
  if (mes === 1) return dia <= 6 ? "navidad" : "verano";
  if (mes === 11) return dia >= 15 ? "navidad" : "primavera";
  if (mes === 2) return "verano";
  if (mes >= 3 && mes <= 5) return "otono";
  if (mes >= 6 && mes <= 8) return "invierno";
  return "primavera";
};

const temporadaDesdeUrl = () => {
  const parametro = new URLSearchParams(window.location.search).get("tema");
  return parametro && TEMPORADAS[parametro] ? parametro : null;
};

const pintarImagen = (imagen, datos) => {
  if (!imagen) return;

  if (!datos) {
    imagen.hidden = true;
    return;
  }

  imagen.hidden = false;
  imagen.src = datos.src;
  imagen.width = datos.ancho;
  imagen.height = datos.alto;
  imagen.alt = datos.alt || "";
};

const aplicarTemporada = (id) => {
  const hero = document.querySelector("[data-hero-theme]");
  const temporada = TEMPORADAS[id];
  if (!hero || !temporada) return;

  hero.dataset.heroTheme = id;

  const etiqueta = hero.querySelector('[data-hero="etiqueta"]');
  const titulo = hero.querySelector('[data-hero="titulo"]');
  const escena = hero.querySelector('[data-hero="escena"]');

  if (etiqueta) etiqueta.textContent = temporada.etiqueta;
  if (titulo) titulo.innerHTML = temporada.titulo;
  if (escena) escena.setAttribute("aria-label", temporada.escena);

  pintarImagen(hero.querySelector('[data-hero="fondo"]'), temporada.fondo);
  pintarImagen(hero.querySelector('[data-hero="principal"]'), temporada.principal);
  pintarImagen(hero.querySelector('[data-hero="secundaria"]'), temporada.secundaria);
  pintarImagen(hero.querySelector('[data-hero="cutout"]'), temporada.cutout);
};

const iniciarHeroTemporada = () => {
  aplicarTemporada(temporadaDesdeUrl() || temporadaPorFecha());
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarHeroTemporada, { once: true });
} else {
  iniciarHeroTemporada();
}
