// Portfolio real. Mientras esté vacío, la sección no se muestra.
// Ejemplo: { name: "Panadería Lola", type: "Landing Page", url: "https://...", image: "/images/projects/lola.webp" }
export interface Project {
  name: string;
  type: string;
  url: string;
  image: string;
  summary?: string;
}

export const projects: Project[] = [];
