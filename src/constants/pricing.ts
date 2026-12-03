export type PlanGroup = "web" | "tienda" | "medida";

export interface Plan {
  id: string;
  group: PlanGroup;
  title: string;
  /** Nombre corto para el selector. */
  short: string;
  description: string;
  bestSeller: boolean;
  /** Precio "desde" en pesos. Sin precio = se cotiza. */
  priceArs?: number;
  delivery: string;
  features: string[];
}

export const planGroups: { id: PlanGroup; label: string }[] = [
  { id: "web", label: "Webs" },
  { id: "tienda", label: "Tiendas online" },
  { id: "medida", label: "A medida" },
];

export const pricing: Plan[] = [
  {
    id: "landing",
    group: "web",
    title: "Landing Page",
    short: "Landing Page",
    description: "Para lanzamientos y campañas",
    bestSeller: false,
    priceArs: 390000,
    delivery: "1-2 semanas",
    features: [
      "Diseño responsive",
      "Optimización SEO",
      "1 página",
    ],
  },
  {
    id: "corporativa",
    group: "web",
    title: "Web Corporativa",
    short: "Web Corporativa",
    description: "Para empresas y profesionales",
    bestSeller: true,
    priceArs: 590000,
    delivery: "2-3 semanas",
    features: [
      "Diseño responsive",
      "Optimización SEO",
      "Hasta 5 páginas (Sobre mí, Servicios, Proyectos, Contacto)",
    ],
  },
  {
    id: "tiendanube",
    group: "tienda",
    title: "Tienda Online con Tiendanube",
    short: "Tiendanube",
    description:
      "Tu tienda profesional en la plataforma líder de Latam. Solución rápida y completa.",
    bestSeller: false,
    priceArs: 300000,
    delivery: "1-2 semanas",
    features: [
      "Plan mensual de Tiendanube aparte (lo pagás directo a la plataforma)",
      "Diseño responsive",
      "Medios de pago y envío básicos configurados",
      "Carga inicial de hasta 20 productos",
      "Integración con Mercado Pago y pasarelas",
      "Capacitación de uso del panel",
    ],
  },
  {
    id: "empretienda",
    group: "tienda",
    title: "Tienda Online con Empretienda",
    short: "Empretienda",
    description:
      "La opción más económica y simple para lanzar tu tienda. Ideal para emprendedores que recién arrancan.",
    bestSeller: false,
    priceArs: 300000,
    delivery: "1-2 semanas",
    features: [
      "Plan mensual de Empretienda aparte (lo pagás directo a la plataforma)",
      "Diseño responsive",
      "Medios de pago y envío básicos configurados",
      "Carga inicial de hasta 20 productos",
      "Capacitación de uso del panel",
    ],
  },
  {
    id: "woocommerce",
    group: "tienda",
    title: "E-commerce WordPress + WooCommerce",
    short: "WooCommerce",
    description:
      "Tienda online completa con control total, SEO avanzado y escalabilidad ilimitada.",
    bestSeller: true,
    priceArs: 920000,
    delivery: "3-4 semanas",
    features: [
      "Diseño responsive y a medida",
      "Optimización SEO avanzada",
      "Catálogo, carrito y pasarela de pagos",
      "Panel de administración avanzado",
      "WordPress (open source): es 100% tuyo",
    ],
  },
  {
    id: "personalizado",
    group: "medida",
    title: "Sistema Personalizado",
    short: "Apps y sistemas",
    description: "Apps y sistemas complejos, pensados para tu operación.",
    bestSeller: false,
    delivery: "Según alcance",
    features: [
      "Aplicaciones web complejas",
      "Sistemas de gestión",
      "Automatizaciones",
      "Integraciones API",
    ],
  },
];
