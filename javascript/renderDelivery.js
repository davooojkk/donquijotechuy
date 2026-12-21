import { deliveryData } from "./deliveryData.js";
import { renderCarta } from "./renderCarta.js";

export function renderDelivery() {
  renderCarta(deliveryData, {
    showPortion: true,
    friendlyNames: {
      MARISCOS: "Mariscos y Pescados",
      SANDWICH: "Sándwiches",
      BAURU: "Baurú",
      HELADOS: "Helados Crufi",
    },
  });
}
