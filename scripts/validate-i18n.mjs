import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath) =>
  fs.readFileSync(path.join(root, relativePath), "utf8");

const loadModule = async (relativePath) => {
  const source = read(relativePath);
  return import(
    `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`
  );
};

const errors = [];
const fail = (message) => errors.push(message);

const { uiEs } = await loadModule("i18n/ui.es.js");
const { uiEn } = await loadModule("i18n/ui.en.js");
const { uiPt } = await loadModule("i18n/ui.pt.js");
const { menuEs } = await loadModule("i18n/menu.es.js");
const { menuEn } = await loadModule("i18n/menu.en.js");
const { menuPt } = await loadModule("i18n/menu.pt.js");
const { cartaData } = await loadModule("javascript/cartaData.js");
const { deliveryData } = await loadModule("javascript/deliveryData.js");

const uiCatalogs = { es: uiEs, en: uiEn, pt: uiPt };
const menuCatalogs = { es: menuEs, en: menuEn, pt: menuPt };

const placeholders = (value) =>
  [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort().join(",");

const esUiKeys = Object.keys(uiEs);
for (const locale of ["en", "pt"]) {
  const catalog = uiCatalogs[locale];
  for (const key of esUiKeys) {
    const value = catalog[key];
    if (typeof value !== "string" || !value.trim()) {
      fail(`UI ${locale}: missing or empty key "${key}"`);
      continue;
    }
    if (placeholders(value) !== placeholders(uiEs[key])) {
      fail(`UI ${locale}: placeholder mismatch for "${key}"`);
    }
  }
  for (const key of Object.keys(catalog)) {
    if (!(key in uiEs)) fail(`UI ${locale}: unknown key "${key}"`);
  }
}

const htmlFiles = ["index.html", "cartadelivery.html"];
for (const file of htmlFiles) {
  const html = read(file);
  const referencedKeys = new Set();
  for (const match of html.matchAll(/\bdata-i18n="([^"]+)"/g)) {
    referencedKeys.add(match[1]);
  }
  for (const match of html.matchAll(/\bdata-i18n-html="([^"]+)"/g)) {
    referencedKeys.add(match[1]);
  }
  for (const match of html.matchAll(/\bdata-i18n-attr="([^"]+)"/g)) {
    for (const pair of match[1].split(";")) {
      const separator = pair.indexOf(":");
      if (separator === -1) {
        fail(`${file}: malformed data-i18n-attr pair "${pair}"`);
        continue;
      }
      referencedKeys.add(pair.slice(separator + 1).trim());
    }
  }

  for (const key of referencedKeys) {
    for (const locale of ["es", "en", "pt"]) {
      const value = uiCatalogs[locale][key];
      if (typeof value !== "string" || !value.trim()) {
        fail(`${file}: missing ${locale} UI key "${key}"`);
      }
    }
  }

  for (const locale of ["es", "en", "pt"]) {
    if (!html.includes(`data-locale="${locale}"`)) {
      fail(`${file}: missing language button for "${locale}"`);
    }
  }
  if (!html.includes('type="module" src="./javascript/site.js"')) {
    fail(`${file}: site.js must be loaded as a module`);
  }
}

const sourceCategories = new Set();
const sourceSubcategories = new Set();
const sourceNames = new Set();
const sourceDescriptions = new Set();

for (const data of [cartaData, deliveryData]) {
  for (const [categoryKey, category] of Object.entries(data)) {
    if (!["simple", "subcategorias"].includes(category?.tipo)) continue;
    sourceCategories.add(categoryKey);

    const groups =
      category.tipo === "simple"
        ? [category.items || []]
        : Object.entries(category.subcategorias || {}).map(
            ([subcategoryKey, subcategory]) => {
              sourceSubcategories.add(`${categoryKey}.${subcategoryKey}`);
              return subcategory.items || [];
            },
          );

    for (const items of groups) {
      for (const item of items) {
        if (item.nombre) sourceNames.add(item.nombre);
        const description =
          typeof item.descripcion === "string" ? item.descripcion.trim() : "";
        if (description) sourceDescriptions.add(description);
      }
    }
  }
}

const checkMenuSection = (locale, section, source, label) => {
  const catalog = menuCatalogs[locale][section] || {};
  for (const key of source) {
    const value = catalog[key];
    if (typeof value !== "string" || !value.trim()) {
      fail(`Menu ${locale}: missing ${label} "${key}"`);
    }
  }
  if (section === "categories" || section === "subcategories") {
    for (const key of Object.keys(catalog)) {
      if (!source.has(key)) fail(`Menu ${locale}: unknown ${label} "${key}"`);
    }
  }
};

for (const locale of ["es", "en", "pt"]) {
  const sections = [
    ["categories", sourceCategories, "category"],
    ["subcategories", sourceSubcategories, "subcategory"],
  ];
  if (locale !== "es") {
    sections.push(
      ["names", sourceNames, "item name"],
      ["descriptions", sourceDescriptions, "description"],
    );
  }
  for (const [section, source, label] of sections) {
    checkMenuSection(locale, section, source, label);
  }
}

const spanishCategoryLabels = {
  PIZZAS: "Pizzas",
  PARRILLA: "Parrilla",
  GUARNICIONES: "Guarniciones",
  PASTAS: "Pastas",
  MINUTAS: "Minutas",
  MARISCOSYPESCADOS: "Mariscos y Pescados",
  MARISCOS: "Mariscos y Pescados",
  ENSALADAS: "Ensaladas",
  CAFETERIA: "Cafetería",
  POSTRES: "Postres",
  HELADOS: "Helados Crufi",
  VINOS: "Vinos",
  BEBIDAS: "Bebidas",
  MENUKIDS: "Menú Kids",
  SANDWICH: "Sándwiches",
  PANCHOS: "Panchos",
  BAURU: "Baurú",
};
for (const [key, expected] of Object.entries(spanishCategoryLabels)) {
  if (menuEs.categories[key] !== expected) {
    fail(`Menu es: category "${key}" must stay "${expected}"`);
  }
}
for (const key of sourceSubcategories) {
  const expected = key.slice(key.indexOf(".") + 1);
  if (menuEs.subcategories[key] !== expected) {
    fail(`Menu es: subcategory "${key}" must stay "${expected}"`);
  }
}

for (const flag of [
  "img/icons/Uruguay.svg",
  "img/icons/Unitedstates.svg",
  "img/icons/Brasil.svg",
]) {
  if (!fs.existsSync(path.join(root, flag))) fail(`Missing flag asset ${flag}`);
  else if (!read(flag).trimStart().startsWith("<svg")) {
    fail(`${flag} is not a valid SVG file`);
  }
}

if (errors.length) {
  console.error(`i18n validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("i18n validation passed");
console.log(
  `UI keys: ${esUiKeys.length}; categories: ${sourceCategories.size}; subcategories: ${sourceSubcategories.size}; item names: ${sourceNames.size}; descriptions: ${sourceDescriptions.size}`,
);
