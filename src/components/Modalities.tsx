import { Clock, MapPin, Navigation, Video, Wifi } from "lucide-react";
import type { ReactNode } from "react";
import { businessConfig } from "../config/business";
import { waLink, externalLinkProps } from "../lib/whatsapp";
import type { ImageAsset } from "../lib/types";
import { ImageFrame, Reveal, SectionHeading, WhatsAppIcon } from "./ui";

interface Detail {
  icon: typeof MapPin;
  label: string;
  value: ReactNode;
}

function Panel({
  image,
  icon: Icon,
  title,
  description,
  details,
  href,
  cta,
  className = "",
}: {
  image: ImageAsset;
  icon: typeof MapPin;
  title: string;
  description: string;
  details: Detail[];
  href: string;
  cta: string;
  className?: string;
}) {
  return (
    <Reveal as="article" className={className}>
      <ImageFrame
        image={image}
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="aspect-[4/3] w-full rounded-[24px]"
      />
      <div className="mt-8 flex items-center gap-3 text-sage">
        <Icon className="h-5 w-5" strokeWidth={1.5} />
        <span className="h-px w-10 bg-sage/50" />
      </div>
      <h3 className="mt-4 text-[clamp(2rem,3.4vw,2.6rem)] leading-tight text-forest">{title}</h3>
      <p className="mt-3 max-w-md text-[16px] leading-relaxed text-stone">{description}</p>
      <dl className="mt-7 space-y-4 border-t border-forest/10 pt-6 text-[15px]">
        {details.map((d) => (
          <div key={d.label} className="flex gap-4">
            <d.icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-sage" strokeWidth={1.6} aria-hidden="true" />
            <div>
              <dt className="text-[13px] font-semibold text-forest">{d.label}</dt>
              <dd className="mt-0.5 text-ink/75">{d.value}</dd>
            </div>
          </div>
        ))}
      </dl>
      <a href={href} {...externalLinkProps} className="btn btn-ghost mt-8">
        <WhatsAppIcon className="h-[18px] w-[18px]" /> {cta}
      </a>
    </Reveal>
  );
}

export default function Modalities() {
  const { modalities, location, appointment, images } = businessConfig;
  const fullAddress = [location.address, location.city, location.state].filter(Boolean).join(", ");

  const inPersonDetails: Detail[] = [
    {
      icon: MapPin,
      label: "Dirección",
      value: fullAddress ? (
        location.mapUrl ? (
          <a
            href={location.mapUrl}
            {...externalLinkProps}
            className="underline decoration-sage underline-offset-4 hover:text-forest"
          >
            {fullAddress}
          </a>
        ) : (
          fullAddress
        )
      ) : (
        "La dirección exacta se comparte al confirmar la cita."
      ),
    },
    appointment.schedule && { icon: Clock, label: "Horario", value: appointment.schedule },
    { icon: Navigation, label: "Cómo llegar", value: modalities.inPerson.howToArrive },
  ].filter(Boolean) as Detail[];

  const onlineDetails: Detail[] = [
    { icon: Wifi, label: "Cómo se coordina", value: modalities.online.howItWorks },
    appointment.schedule && { icon: Clock, label: "Horario", value: appointment.schedule },
  ].filter(Boolean) as Detail[];

  const both = modalities.inPerson.enabled && modalities.online.enabled;

  return (
    <section id="modalidades" aria-labelledby="modalities-title" className="bg-sand/45 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="modalities-title"
          eyebrow="Modalidades de atención"
          title="En consultorio o a distancia, el mismo cuidado."
          className="max-w-3xl"
        />
        <div className={`mt-16 grid gap-16 ${both ? "lg:grid-cols-2 lg:gap-14" : "max-w-2xl"}`}>
          {modalities.inPerson.enabled && (
            <Panel
              image={images.office}
              icon={MapPin}
              title={modalities.inPerson.title}
              description={modalities.inPerson.description}
              details={inPersonDetails}
              href={waLink("inPerson")}
              cta="Información presencial"
            />
          )}
          {modalities.online.enabled && (
            <Panel
              image={images.online}
              icon={Video}
              title={modalities.online.title}
              description={modalities.online.description}
              details={onlineDetails}
              href={waLink("online")}
              cta="Información en línea"
              className={both ? "lg:mt-28" : ""}
            />
          )}
        </div>
      </div>
    </section>
  );
}
