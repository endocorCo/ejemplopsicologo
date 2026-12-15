import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { businessConfig } from "../config/business";
import { waLink, externalLinkProps } from "../lib/whatsapp";
import { Reveal, SectionHeading } from "./ui";

export default function FAQ() {
  const { faq } = businessConfig;
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  if (faq.length === 0) return null;

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="bg-paper py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow="Preguntas frecuentes" title="Dudas antes de empezar." />
          <Reveal delay={80}>
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-stone">
              Si tu pregunta no está aquí, puedes escribir directamente y se responde con gusto.
            </p>
            <a href={waLink("general")} {...externalLinkProps} className="link-underline mt-6 text-[15px]">
              Hacer una pregunta
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="lg:col-span-8">
          <ul className="border-t border-forest/12">
            {faq.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li key={item.q} className="border-b border-forest/12">
                  <h3 className="font-sans">
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] font-semibold text-forest sm:text-[18px]"
                    >
                      {item.q}
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                          isOpen ? "rotate-45 border-forest bg-forest text-cream" : "border-forest/20 text-forest"
                        }`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="max-w-2xl pb-7 pr-12 text-[16px] leading-relaxed text-stone">{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
