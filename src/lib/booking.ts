/* --------------------------------------------------------------------------
   CAPA DE RESERVAS
   Hoy las citas se SOLICITAN por WhatsApp: no hay reserva confirmada ni
   disponibilidad en tiempo real. Para integrar Google Calendar, Calendly u
   otro sistema, crea un nuevo "provider" que implemente BookingProvider y
   selecciónalo en getBookingProvider(). El componente Appointment no cambia.
   -------------------------------------------------------------------------- */
import { businessConfig } from "../config/business";
import { waLink } from "./whatsapp";

export interface AppointmentRequest {
  modality: string;
  day: string;
  time: string;
  firstName?: string;
}

export interface BookingProvider {
  id: string;
  /** Texto del botón que envía la solicitud. */
  submitLabel: string;
  /** Devuelve la URL a la que se envía la solicitud. */
  buildRequestUrl(req: AppointmentRequest): string;
}

const whatsappProvider: BookingProvider = {
  id: "whatsapp",
  submitLabel: "Solicitar cita por WhatsApp",
  buildRequestUrl: ({ modality, day, time, firstName }) =>
    waLink("appointment", {
      modalidad: modality,
      dia: day,
      horario: time,
      nombre: firstName?.trim() ? `, soy ${firstName.trim()}` : "",
    }),
};

export function getBookingProvider(): BookingProvider {
  // Punto de extensión: aquí se puede devolver un provider de Calendly/Google.
  return whatsappProvider;
}

/** URL externa de reservas (Calendly, Google Calendar…), si está configurada. */
export function externalBookingUrl(): string | null {
  const { bookingProvider, bookingUrl } = businessConfig.appointment;
  return bookingProvider === "external" && bookingUrl ? bookingUrl : null;
}
