import { DEFAULT_LOCALE, LOCALES } from "../i18n/locales.js";

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function countItems(category) {
  if (category.tipo === "simple") return category.items?.length || 0;
  return Object.values(category.subcategorias || {}).reduce(
    (total, subcategory) => total + (subcategory.items?.length || 0),
    0,
  );
}

export function renderCarta(data, options = {}) {
  const menuContainer = document.getElementById("carta");
  const categoryContainer = document.getElementById("categorias");
  if (!menuContainer || !categoryContainer) return null;

  const state = {
    locale: options.locale || DEFAULT_LOCALE,
    translate: options.t || ((key) => key),
    catalog: options.catalog || {},
  };
  const showPortion = options.showPortion !== false;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const categories = Object.entries(data).filter(([, category]) =>
    ["simple", "subcategorias"].includes(category.tipo),
  );

  let numberFormatter = createNumberFormatter();
  const buttons = new Map();

  function createNumberFormatter() {
    const meta = LOCALES[state.locale] || LOCALES[DEFAULT_LOCALE];
    return new Intl.NumberFormat(meta.intlLocale, { maximumFractionDigits: 0 });
  }

  function categoryLabel(name) {
    return (
      state.catalog.categories?.[name] ||
      name.charAt(0).toUpperCase() + name.slice(1).toLocaleLowerCase(state.locale)
    );
  }

  function subcategoryLabel(categoryKey, subcategoryName) {
    return (
      state.catalog.subcategories?.[`${categoryKey}.${subcategoryName}`] ||
      subcategoryName
    );
  }

  function itemName(item) {
    return state.catalog.names?.[item.nombre] || item.nombre;
  }

  function itemDescription(item) {
    const source =
      typeof item.descripcion === "string" ? item.descripcion.trim() : "";
    if (!source) return "";
    return state.catalog.descriptions?.[source] || source;
  }

  function formatPrice(value) {
    if (value == null || value === "") return null;
    return `$${typeof value === "number" ? numberFormatter.format(value) : value}`;
  }

  function appendPrice(container, labelKey, value) {
    const formattedPrice = formatPrice(value);
    if (!formattedPrice) return;

    const price = document.createElement("span");
    if (labelKey) {
      const priceLabel = document.createElement("small");
      priceLabel.textContent = state.translate(labelKey);
      price.appendChild(priceLabel);
    }
    price.append(document.createTextNode(formattedPrice));
    container.appendChild(price);
  }

  function createDishCard(item) {
    const card = document.createElement("article");
    card.classList.add("dish-card");

    const copy = document.createElement("div");
    copy.classList.add("dish-card__copy");

    const name = document.createElement("h4");
    name.textContent = itemName(item);
    copy.appendChild(name);

    const descriptionText = itemDescription(item);
    if (descriptionText) {
      const description = document.createElement("p");
      description.classList.add("dish-card__description");
      description.textContent = descriptionText;
      copy.appendChild(description);
    }

    const prices = document.createElement("div");
    prices.classList.add("dish-card__prices");

    if (item.medioMetro != null) {
      appendPrice(prices, "menu.price.halfMeter", item.medioMetro);
      if (showPortion && item.porcion != null) {
        appendPrice(prices, "menu.price.portion", item.porcion);
      }
    } else {
      appendPrice(prices, "", item.precio);
    }

    card.appendChild(copy);
    if (prices.childElementCount) {
      card.appendChild(prices);
    } else {
      card.classList.add("dish-card--no-price");
    }

    return card;
  }

  function createDishGrid(items) {
    const grid = document.createElement("div");
    grid.classList.add("dish-grid");
    items.forEach((item) => grid.appendChild(createDishCard(item)));
    return grid;
  }

  if (!categories.length) {
    menuContainer.innerHTML = `<p class="menu-empty">${state.translate(
      "menu.error.unavailable",
    )}</p>`;
    menuContainer.setAttribute("aria-busy", "false");
    return null;
  }

  const categoryBySlug = new Map(
    categories.map(([name, category]) => [slugify(name), { name, category }]),
  );
  const initialSlug = decodeURIComponent(window.location.hash.slice(1));
  let selectedSlug = categoryBySlug.has(initialSlug)
    ? initialSlug
    : slugify(categories[0][0]);

  function centerActiveButton(button) {
    if (!button) return;

    const targetLeft =
      button.offsetLeft - (categoryContainer.clientWidth - button.offsetWidth) / 2;
    categoryContainer.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotionQuery.matches ? "auto" : "smooth",
    });
  }

  function renderSelectedCategory(animate = true) {
    const selected = categoryBySlug.get(selectedSlug);
    if (!selected) return;

    const { name, category } = selected;
    const fragment = document.createDocumentFragment();
    const intro = document.createElement("header");
    intro.classList.add("category-intro");

    const heading = document.createElement("h2");
    heading.id = `categoria-${selectedSlug}`;
    heading.textContent = categoryLabel(name);

    const itemCount = countItems(category);
    const count = document.createElement("p");
    count.textContent = state.translate(
      `menu.options.${itemCount === 1 ? "one" : "other"}`,
      { count: itemCount },
    );

    intro.append(heading, count);
    fragment.appendChild(intro);

    if (category.tipo === "simple") {
      fragment.appendChild(createDishGrid(category.items || []));
    } else {
      const subcategoryList = document.createElement("div");
      subcategoryList.classList.add("subcategory-list");

      Object.entries(category.subcategorias || {}).forEach(
        ([subcategoryName, subcategory]) => {
          const section = document.createElement("section");
          section.classList.add("subcategory");

          const subheading = document.createElement("h3");
          subheading.textContent = subcategoryLabel(name, subcategoryName);

          section.append(
            subheading,
            createDishGrid(subcategory.items || []),
          );
          subcategoryList.appendChild(section);
        },
      );

      fragment.appendChild(subcategoryList);
    }

    menuContainer.replaceChildren(fragment);
    menuContainer.setAttribute("aria-labelledby", heading.id);
    menuContainer.setAttribute("aria-busy", "false");

    buttons.forEach((button, slug) => {
      button.setAttribute("aria-pressed", String(slug === selectedSlug));
    });

    centerActiveButton(buttons.get(selectedSlug));

    if (
      animate &&
      !reducedMotionQuery.matches &&
      typeof menuContainer.animate === "function"
    ) {
      menuContainer.animate(
        [
          { opacity: 0.35, transform: "translateY(0.5rem)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }
  }

  function updateButtonLabels() {
    buttons.forEach((button, slug) => {
      const selected = categoryBySlug.get(slug);
      if (selected) button.textContent = categoryLabel(selected.name);
    });
  }

  categories.forEach(([name]) => {
    const slug = slugify(name);
    const button = document.createElement("button");
    button.type = "button";
    button.classList.add("category-button");
    button.textContent = categoryLabel(name);
    button.setAttribute("aria-controls", "carta");
    button.setAttribute("aria-pressed", String(slug === selectedSlug));
    button.addEventListener("click", () => {
      if (slug === selectedSlug) return;
      selectedSlug = slug;
      window.history.replaceState(null, "", `#${slug}`);
      renderSelectedCategory();
    });
    buttons.set(slug, button);
    categoryContainer.appendChild(button);
  });

  const handleHashChange = () => {
    const nextSlug = decodeURIComponent(window.location.hash.slice(1));
    if (categoryBySlug.has(nextSlug) && nextSlug !== selectedSlug) {
      selectedSlug = nextSlug;
      renderSelectedCategory();
    }
  };

  window.addEventListener("hashchange", handleHashChange);
  renderSelectedCategory();

  return {
    update(nextOptions = {}) {
      if (nextOptions.locale) state.locale = nextOptions.locale;
      if (nextOptions.t) state.translate = nextOptions.t;
      if (nextOptions.catalog) state.catalog = nextOptions.catalog;
      numberFormatter = createNumberFormatter();
      updateButtonLabels();
      renderSelectedCategory(false);
    },
    getSelectedSlug() {
      return selectedSlug;
    },
    destroy() {
      window.removeEventListener("hashchange", handleHashChange);
    },
  };
}
