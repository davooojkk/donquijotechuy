import { DEFAULT_LOCALE, LOCALES, normalizeLocale } from "../i18n/locales.js";
import { uiEs } from "../i18n/ui.es.js";
import { uiEn } from "../i18n/ui.en.js";
import { uiPt } from "../i18n/ui.pt.js";
import { menuEs } from "../i18n/menu.es.js";
import { menuEn } from "../i18n/menu.en.js";
import { menuPt } from "../i18n/menu.pt.js";

const UI_CATALOGS = { es: uiEs, en: uiEn, pt: uiPt };
const MENU_CATALOGS = { es: menuEs, en: menuEn, pt: menuPt };
const WHATSAPP_NUMBER = "59899764857";

let currentLocale = DEFAULT_LOCALE;
let initialized = false;
const listeners = new Set();

function translate(locale, key) {
  const catalog = UI_CATALOGS[locale] || UI_CATALOGS[DEFAULT_LOCALE];
  const fallback = UI_CATALOGS[DEFAULT_LOCALE];
  const value = catalog[key] ?? fallback[key];
  return value === undefined ? key : value;
}

export function t(key, params = {}) {
  const template = translate(currentLocale, key);
  if (typeof template !== "string") return template;
  return template.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match,
  );
}

export function getLocale() {
  return currentLocale;
}

export function getMenuCatalog(locale = currentLocale) {
  return MENU_CATALOGS[locale] || MENU_CATALOGS[DEFAULT_LOCALE];
}

export function onLocaleChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function applyStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translate(currentLocale, element.dataset.i18n);
    if (typeof value === "string") element.textContent = value;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const value = translate(currentLocale, element.dataset.i18nHtml);
    if (typeof value === "string") element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(";").forEach((pair) => {
      const separator = pair.indexOf(":");
      if (separator === -1) return;
      const attribute = pair.slice(0, separator).trim();
      const key = pair.slice(separator + 1).trim();
      const value = translate(currentLocale, key);
      if (attribute && typeof value === "string") {
        element.setAttribute(attribute, value);
      }
    });
  });

  document.querySelectorAll("a[data-whatsapp]").forEach((link) => {
    const type = link.dataset.whatsapp;
    const message = t(`whatsapp.${type}Message`);
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  });
}

function updateLocaleControls() {
  document.querySelectorAll("[data-locale]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.locale === currentLocale));
  });
}

function restoreScrollPosition(x, y) {
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(x, y);
  if (previousBehavior) root.style.scrollBehavior = previousBehavior;
  else root.style.removeProperty("scroll-behavior");
}

function restoreAnchor(previousValue) {
  const root = document.documentElement;
  if (previousValue) root.style.overflowAnchor = previousValue;
  else root.style.removeProperty("overflow-anchor");
}

export function setLocale(nextLocale) {
  const locale = normalizeLocale(nextLocale);
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  const root = document.documentElement;
  const previousAnchor = root.style.overflowAnchor;
  root.style.overflowAnchor = "none";
  currentLocale = locale;

  const meta = LOCALES[locale];
  root.lang = meta.htmlLang;

  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.setAttribute("content", meta.ogLocale);

  applyStaticTranslations();
  updateLocaleControls();
  listeners.forEach((listener) => listener(locale));
  document.dispatchEvent(
    new CustomEvent("localechange", { detail: { locale } }),
  );

  restoreScrollPosition(scrollX, scrollY);
  window.requestAnimationFrame(() => {
    restoreScrollPosition(scrollX, scrollY);
    restoreAnchor(previousAnchor);
  });
}

export function initI18n() {
  if (initialized) return;
  initialized = true;

  document.querySelectorAll("[data-locale]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.locale !== currentLocale) {
        setLocale(button.dataset.locale);
      }
    });
  });

  setLocale(DEFAULT_LOCALE);
}
