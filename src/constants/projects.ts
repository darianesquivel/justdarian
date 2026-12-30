// Proyectos reales que se muestran en la home (sección "Proyectos").
// Mientras la lista esté vacía, la sección no se muestra.
//
// PARA AGREGAR UNO NUEVO: sumar un objeto al principio o al final de la lista.
//   name    -> nombre del proyecto
//   type    -> qué es, en pocas palabras (ej. "Tienda online", "App web", "Landing page")
//   url     -> dirección completa, con https://
//   image   -> captura del inicio del sitio en /public/images/projects/ (1400x700, .webp)
//   summary -> una o dos oraciones: para quién es y qué resuelve. Sin precios.
// El orden de la lista es el orden en que aparecen.
export interface Project {
  name: string;
  type: string;
  url: string;
  image: string;
  summary: string;
}

export const projects: Project[] = [
  {
    name: "Repnora",
    type: "App web · Entrenadores y alumnos",
    url: "https://www.repnora.com.ar",
    image: "/images/projects/repnora.webp",
    summary:
      "El profe arma rutinas y gestiona alumnos y cuotas; los alumnos registran cada entreno desde el celu y ven su progreso.",
  },
  {
    name: "Festoria",
    type: "App web · Eventos",
    url: "https://www.festoria.com.ar",
    image: "/images/projects/festoria.webp",
    summary:
      "Los invitados escanean un QR, suben sus fotos y videos y firman el muro. Todo queda guardado en el Google Drive del organizador.",
  },
  {
    name: "Ally Tackle",
    type: "Tienda online · Equipos de pesca",
    url: "https://allytackle.com",
    image: "/images/projects/allytackle.webp",
    summary:
      "Tienda de equipos de pesca de alta gama, con catálogo, carrito y secciones de notas y blog.",
  },
  {
    name: "Dra. Pamela J. Fernandez",
    type: "Web profesional · Salud",
    url: "https://drafernandez.com.ar",
    image: "/images/projects/drafernandez.webp",
    summary:
      "Sitio de una cirujana con sus especialidades, consultorio y preguntas frecuentes, y pedido de turno directo por WhatsApp.",
  },
];
