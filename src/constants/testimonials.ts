// Testimonios reales de clientes. Mientras esté vacío, la sección no se muestra.
// Ejemplo: { quote: "...", name: "Laura Gómez", business: "Estudio LG" }
export interface Testimonial {
  quote: string;
  name: string;
  business: string;
}

export const testimonials: Testimonial[] = [];
