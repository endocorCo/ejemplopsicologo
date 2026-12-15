import { businessConfig } from "../config/business";
import { waLink, externalLinkProps } from "./whatsapp";

/** Destino de los botones principales de "Agendar".
 *  Con la sección de citas activa, lleva al formulario de solicitud;
 *  si está oculta, abre WhatsApp directamente. */
export function bookingHref(): string {
  return businessConfig.sections.appointment ? "#contacto" : waLink("firstSession");
}

export function bookingLinkProps() {
  return businessConfig.sections.appointment ? {} : externalLinkProps;
}
