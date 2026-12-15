import { businessConfig } from "../config/business";
import { Reveal, SectionHeading } from "./ui";

export default function TherapeuticApproach() {
  const { approach } = businessConfig;
  return (
    <section aria-labelledby="approach-title" className="relative overflow-hidden bg-forest py-24 text-cream sm:py-32">
      {/* arco decorativo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 500"
        className="pointer-events-none absolute -right-24 -top-10 h-[130%] w-auto text-sage/10 sm:-right-10"
      >
        <path d="M40 500V200a160 160 0 0 1 320 0v300" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M90 500V210a110 110 0 0 1 220 0v290" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            id="approach-title"
            eyebrow="Enfoque terapéutico"
            title={approach.title}
            light
            className="lg:col-span-7"
          />
          <Reveal delay={100} className="lg:col-span-5 lg:pt-14">
            <p className="text-[17px] leading-relaxed text-cream/80">{approach.description}</p>
            {approach.approachName && (
              <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-cream/20 px-4 py-2 text-[14px]">
                <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                Enfoque {approach.approachName}
              </p>
            )}
          </Reveal>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-0">
          {approach.pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 120}
              className={`border-t border-cream/15 pt-8 md:pr-10 ${i > 0 ? "md:border-l md:pl-10" : ""}`}
            >
              <h3 className="font-serif text-[30px] italic leading-tight text-cream">{p.title}</h3>
              <p className="mt-4 max-w-xs text-[15.5px] leading-relaxed text-cream/70">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
