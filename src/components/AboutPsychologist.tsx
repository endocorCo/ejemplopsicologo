import { ArrowUpRight } from "lucide-react";
import { businessConfig } from "../config/business";
import { waLink, externalLinkProps } from "../lib/whatsapp";
import { DemoTag, ImageFrame, Reveal, SectionHeading } from "./ui";

export default function AboutPsychologist() {
  const { professional: p, professionalName, professionalTitle, images } = businessConfig;
  const education = p.education.filter((e) => e.degree);

  const rows = [
    education.length > 0 && {
      label: "Formación",
      content: (
        <ul className="space-y-2">
          {education.map((e) => (
            <li key={e.degree}>
              <span className="text-ink">{e.degree}</span>
              {e.institution && (
                <span className="block text-stone">
                  {e.institution}
                  {e.year ? `, ${e.year}` : ""}
                </span>
              )}
            </li>
          ))}
        </ul>
      ),
    },
    p.certifications.length > 0 && {
      label: "Certificaciones",
      content: (
        <ul className="space-y-1">
          {p.certifications.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      ),
    },
    p.license && { label: "Cédula profesional", content: <span className="text-ink">{p.license}</span> },
    p.experience && { label: "Experiencia", content: <span className="text-stone">{p.experience}</span> },
  ].filter(Boolean) as { label: string; content: React.ReactNode }[];

  return (
    <section id="sobre-mi" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-5">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 right-10 top-10 rounded-[28px] bg-sand sm:-bottom-8 sm:-left-8"
            />
            <ImageFrame
              image={images.professional}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="relative aspect-[4/5] w-full rounded-[28px]"
            />
          </div>
          {businessConfig.demoMode && (
            <p className="relative mt-10 text-[13px] text-stone sm:mt-12">
              Aquí va la fotografía profesional del psicólogo.
            </p>
          )}
        </Reveal>

        <div className="lg:col-span-7 lg:pt-6">
          <SectionHeading id="about-title" eyebrow="Sobre mí" title={p.sectionTitle} />

          <Reveal delay={100} className="mt-10">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-serif text-[28px] leading-none text-forest">{professionalName}</p>
              <DemoTag />
            </div>
            <p className="mt-2 text-[14px] font-medium text-sage">{professionalTitle}</p>
            <div className="mt-6 max-w-[38rem] space-y-4 text-[16.5px] leading-relaxed text-ink/80">
              {p.biography.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </Reveal>

          {rows.length > 0 && (
            <Reveal delay={180}>
              <dl className="mt-10 max-w-[38rem] divide-y divide-forest/10 border-y border-forest/10 text-[15px]">
                {rows.map((r) => (
                  <div key={r.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="text-[13px] font-semibold text-forest">{r.label}</dt>
                    <dd>{r.content}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}

          <Reveal delay={240} className="mt-9">
            <a href={waLink("about")} {...externalLinkProps} className="link-underline text-[15px]">
              Conversemos sobre tu proceso <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
