import { businessConfig } from "../config/business";
import { Reveal, SectionHeading } from "./ui";

export default function Process() {
  const { process } = businessConfig;
  return (
    <section aria-labelledby="process-title" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          eyebrow="Cómo funcionan las sesiones"
          title={process.title}
          className="max-w-2xl"
        />

        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {/* línea que conecta los pasos */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-forest/15 md:block" />
          {process.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 140} className="relative flex gap-6 md:block">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-forest/20 bg-cream font-serif text-[22px] text-forest">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="md:mt-8">
                <h3 className="text-[28px] leading-tight text-forest">{s.title}</h3>
                <p className="mt-3 max-w-sm text-[15.5px] leading-relaxed text-stone">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
