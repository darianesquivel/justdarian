export const PHONE = "5491177438910";
export const EMAIL = "info@justdarian.com";
export const GITHUB = "https://github.com/darianesquivel";
export const LINKEDIN = "https://www.linkedin.com/in/darianesquivel/";

/** Link de WhatsApp con el mensaje ya escrito. */
export const waLink = (message = "¡Hola Darian! Quiero consultarte por un proyecto.") =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export const formatArs = (value: number) =>
  new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(value);
