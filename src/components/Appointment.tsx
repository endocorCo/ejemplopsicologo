import { useMemo, useState } from "react";
import { CalendarClock, Info, Mail, Phone } from "lucide-react";
import { businessConfig } from "../config/business";
import { externalBookingUrl, getBookingProvider } from "../lib/booking";
import { externalLinkProps } from "../lib/whatsapp";
import { Reveal, SectionHeading, WhatsAppIcon } from "./ui";

/* Solicitud de cita: el paciente elige su preferencia y se abre WhatsApp con
   el mensaje listo. NO es una reserva confirmada ni muestra disponibilidad
   en tiempo real. Para integrar un sistema de reservas, ver src/lib/booking.ts */

function Choice({
  name,
  legend,
  step,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  step: number;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="border-t border-forest/10 pt-6 first:border-t-0 first:pt-0">
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="float-left flex w-full items-center gap-3 p-0 text-[14px] font-semibold text-forest">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-sage/20 text-[12px]">{step}</span>
          {legend}
        </legend>
        <div className="clear-both flex flex-wrap gap-2 pt-4">
          {options.map((opt) => {
            const id = `${name}-${opt}`.replace(/\s+/g, "-").toLowerCase();
            const checked = value === opt;
            return (
              <label
                key={opt}
                htmlFor={id}
                className={`cursor-pointer rounded-full border px-4 py-2.5 text-[14.5px] transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sage ${
                  checked ? "border-forest bg-forest text-cream" : "border-forest/20 text-ink/80 hover:border-forest/50"
                }`}
              >
                <input
                  id={id}
                  type="radio"
                  name={name}
                  value={opt}
                  checked={checked}
                  onChange={() => onChange(opt)}
                  className="sr-only"
                />
                {opt}
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

export default function Appointment() {
  const { modalities, appointment, contact } = businessConfig;
  const provider = getBookingProvider();
  const externalUrl = externalBookingUrl();

  const modalityOptions = [
    modalities.inPerson.enabled && "Presencial",
    modalities.online.enabled && "En línea",
    modalities.inPerson.enabled && modalities.online.enabled && "Aún no lo decido",
  ].filter(Boolean) as string[];

  const [modality, setModality] = useState(modalityOptions.length === 1 ? modalityOptions[0] : "");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [firstName, setFirstName] = useState("");
  const [opened, setOpened] = useState(false);

  const ready = Boolean(modality && day && time);
  const href = useMemo(
    () => (ready ? provider.buildRequestUrl({ modality, day, time, firstName }) : undefined),
    [ready, provider, modality, day, time, firstName],
  );

  return (
    <section id="contacto" aria-labelledby="appointment-title" className="py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading id="appointment-title" eyebrow="Agendar" title="Solicita tu primera sesión." />
          <Reveal delay={80}>
            <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-stone">
              Elige tus preferencias y se abrirá WhatsApp con un mensaje listo para enviar. Después recibirás respuesta
              con la disponibilidad real para confirmar tu cita.
            </p>

            <ul className="mt-10 space-y-5 text-[15px]">
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-sage/15 text-forest">
                  <Phone className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
                <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="hover:text-forest">
                  {contact.phone}
                </a>
              </li>
              {contact.email && (
                <li className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sage/15 text-forest">
                    <Mail className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-forest">
                    {contact.email}
                  </a>
                </li>
              )}
              {appointment.schedule && (
                <li className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-sage/15 text-forest">
                    <CalendarClock className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  {appointment.schedule}
                </li>
              )}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-7">
          <form
            className="rounded-[28px] bg-paper p-6 shadow-[0_30px_60px_-40px_rgba(34,48,42,0.35)] sm:p-10"
            onSubmit={(e) => e.preventDefault()}
            aria-describedby="appointment-note"
          >
            <div className="space-y-6">
              <Choice
                name="modalidad"
                step={1}
                legend="Modalidad de consulta"
                options={modalityOptions}
                value={modality}
                onChange={setModality}
              />
              <Choice
                name="dia"
                step={2}
                legend="Día de preferencia"
                options={[...appointment.preferredDays, "Cualquier día"]}
                value={day}
                onChange={setDay}
              />
              <Choice
                name="horario"
                step={3}
                legend="Horario de preferencia"
                options={[...appointment.preferredTimes, "Cualquier horario"]}
                value={time}
                onChange={setTime}
              />

              <div className="border-t border-forest/10 pt-6">
                <label htmlFor="nombre" className="text-[14px] font-semibold text-forest">
                  Tu nombre <span className="font-normal text-stone">(opcional)</span>
                </label>
                <input
                  id="nombre"
                  type="text"
                  autoComplete="given-name"
                  maxLength={40}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Solo tu nombre de pila"
                  className="mt-3 block min-h-12 w-full rounded-xl border border-forest/15 bg-cream/60 px-4 text-[16px] placeholder:text-stone/70 focus:border-forest focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8">
              {ready && href ? (
                <a
                  href={href}
                  {...externalLinkProps}
                  onClick={() => setOpened(true)}
                  className="btn btn-primary w-full !min-h-14 text-[16px]"
                >
                  <WhatsAppIcon className="h-5 w-5" /> {provider.submitLabel}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="btn w-full !min-h-14 cursor-not-allowed bg-forest/15 text-[16px] text-forest/60"
                >
                  Elige modalidad, día y horario
                </button>
              )}
              {externalUrl && (
                <a href={externalUrl} {...externalLinkProps} className="btn btn-ghost mt-3 w-full">
                  Ver calendario de reservas
                </a>
              )}

              <p aria-live="polite" className="mt-4 min-h-[1.25rem] text-center text-[14px] text-forest">
                {opened && "Se abrió WhatsApp con tu mensaje. Envíalo para completar la solicitud."}
              </p>

              <p id="appointment-note" className="mt-2 flex gap-2.5 text-[13px] leading-relaxed text-stone">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                Esto es una solicitud, no una cita confirmada. Por privacidad, no compartas detalles de salud por este
                medio; se platican en sesión.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
