import { businessConfig } from "../config/business";

/** Aplica los colores de business.ts como variables CSS en todo el sitio. */
export function applyTheme() {
  const c = businessConfig.branding.colors;
  const root = document.documentElement.style;
  root.setProperty("--brand-primary", c.primary);
  root.setProperty("--brand-secondary", c.secondary);
  root.setProperty("--brand-background", c.background);
  root.setProperty("--brand-surface", c.surface);
  root.setProperty("--brand-muted", c.muted);
  root.setProperty("--brand-sand", c.sand);
  root.setProperty("--brand-ink", c.ink);
}

/** Navegación generada a partir de las secciones activas. */
export function navItems() {
  const s = businessConfig.sections;
  return [
    { id: "inicio", label: "Inicio", show: true },
    { id: "sobre-mi", label: "Sobre mí", show: s.about },
    { id: "especialidades", label: "Especialidades", show: s.specialties },
    { id: "modalidades", label: "Modalidades", show: s.modalities },
    { id: "contacto", label: "Contacto", show: true },
  ].filter((i) => i.show);
}
