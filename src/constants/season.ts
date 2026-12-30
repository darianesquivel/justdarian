// Temporada navideña. Para apagarla: active = false (o esperar a que pase `until`).
//
// Doble seguro:
// - Build: con active = false no se renderiza nada navideño.
// - Navegador: un script en <head> agrega `is-xmas` a <html> sólo antes de
//   `until`. Si alguien entra el 1/1 sin deploy nuevo, ve precios normales.
//   Sin JS también se ven los precios normales.
export const xmas = {
  active: false,
  /** Descuento sobre todos los planes con precio. */
  discount: 0.15,
  /** Fin de la oferta (hora Argentina). */
  until: "2026-12-31T23:59:59-03:00",
  untilLabel: "31 de diciembre",
};

export const xmasPercent = Math.round(xmas.discount * 100);

/** Precio con el descuento navideño, redondeado a la centena. */
export const salePrice = (price: number) => Math.round((price * (1 - xmas.discount)) / 100) * 100;
