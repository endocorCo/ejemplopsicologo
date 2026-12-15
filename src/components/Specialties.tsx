import { ArrowUpRight } from "lucide-react";
import { businessConfig } from "../config/business";
import { waLink, externalLinkProps } from "../lib/whatsapp";
import { Reveal, SectionHeading, SpecialtyIcon } from "./ui";

export default function Specialties() {
  const items = businessConfig.specialties.filter((s) => s.enabled);
  if (items.length === 0) return null;

  return (
    <section id="especialidades" aria-labelledby="specialties-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="specialties-title"
            eyebrow="Especialidades"
            title="Áreas en las que puedo acompañarte."
            className="lg:col-span-7"
          />
          <Reveal delay={80} className="lg:col-span-5">
            <p className="max-w-md text-[16.5px] leading-relaxed text-stone">
              Cada persona llega con una historia distinta. Estas son algunas de las situaciones que se trabajan en
              consulta; si no ves la tuya, también puedes escribir.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid border-t border-forest/12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <Reveal
              as="li"
              key={s.name}
              delay={(i % 3) * 90}
              className="group relative border-b border-forest/12 sm:max-lg:[&:nth-child(odd)]:border-r lg:[&:not(:nth-child(3n))]:border-r"
            >
              <a
                href={waLink("specialty", { especialidad: s.name.toLowerCase() })}
                {...externalLinkProps}
                className="flex h-full flex-col px-1 py-9 transition-colors duration-500 hover:bg-cream sm:px-8 sm:py-11"
                aria-label={`${s.name}: solicitar información por WhatsApp`}
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-sage/40 text-forest transition-colors duration-500 group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                    <SpecialtyIcon name={s.icon} className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-sage opacity-0 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </div>
                <h3 className="mt-8 text-[27px] leading-tight text-forest">{s.name}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-stone">{s.description}</p>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
