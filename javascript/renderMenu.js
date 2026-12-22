import { cartaData } from "./cartaData.js";
import { renderCarta } from "./renderCarta.js";
import { getLocale, getMenuCatalog, onLocaleChange, t } from "./i18n.js";

export function renderMenu() {
  const buildOptions = () => ({
    locale: getLocale(),
    t,
    catalog: getMenuCatalog(),
    showPortion: true,
  });

  const controller = renderCarta(cartaData, buildOptions());
  if (controller) {
    onLocaleChange(() => controller.update(buildOptions()));
  }
}
