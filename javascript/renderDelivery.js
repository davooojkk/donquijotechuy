import { deliveryData } from "./deliveryData.js";
import { renderCarta } from "./renderCarta.js";
import { getLocale, getMenuCatalog, onLocaleChange, t } from "./i18n.js";

export function renderDelivery() {
  const buildOptions = () => ({
    locale: getLocale(),
    t,
    catalog: getMenuCatalog(),
    showPortion: true,
  });

  const controller = renderCarta(deliveryData, buildOptions());
  if (controller) {
    onLocaleChange(() => controller.update(buildOptions()));
  }
}
