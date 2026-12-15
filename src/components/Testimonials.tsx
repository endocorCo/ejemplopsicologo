import { useRef } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { businessConfig } from "../config/business";
import { DemoTag, Reveal, SectionHeading } from "./ui";

/* Testimonios sin nombres ni fotografías para proteger la confidencialidad.
   Se oculta con sections.testimonials = false o dejando la lista vacía. */
export default function Testimonials() {
  const { testimonials } = businessConfig;
  const track = useRef<HTMLUListElement>(null);
  if (testimonials.length === 0) return null;

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="testimonials-title" className="overflow-hidden py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <SectionHeading
              id="testimonials-title"
              eyebrow="Experiencias"
              title="Lo que comparten quienes han estado aquí."
              className="max-w-2xl"
            />
            <Reveal delay={80} className="mt-6 flex flex-wrap items-center gap-3">
              <DemoTag>Testimonios ilustrativos de ejemplo</DemoTag>
              <span className="inline-flex items-center gap-2 text-[13px] text-stone">
                <Lock className="h-3.5 w-3.5" /> Publicados sin datos personales
              </span>
            </Reveal>
          </div>
          {testimonials.length > 1 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Testimonio anterior"
                className="grid h-12 w-12 place-items-center rounded-full border border-forest/20 text-forest transition hover:bg-forest hover:text-cream"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Siguiente testimonio"
                className="grid h-12 w-12 place-items-center rounded-full border border-forest/20 text-forest transition hover:bg-forest hover:text-cream"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      </div>

      <ul
        ref={track}
        tabIndex={0}
        aria-label="Testimonios"
        className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [--gutter:1.25rem] [padding-inline:var(--gutter)] [scroll-padding-inline:var(--gutter)] [scrollbar-width:none] sm:[--gutter:2rem] lg:[--gutter:max(3rem,calc((100vw-1240px)/2+3rem))] [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") scrollBy(1);
          if (e.key === "ArrowLeft") scrollBy(-1);
        }}
      >
        {testimonials.map((t, i) => (
          <li
            key={i}
            className="flex w-[86%] min-w-0 shrink-0 snap-start flex-col rounded-[24px] bg-paper p-8 sm:w-[420px] sm:p-10"
          >
            <span aria-hidden="true" className="font-serif text-[64px] leading-[0.6] text-sage">
              “
            </span>
            <blockquote className="mb-10 mt-6 font-serif text-[23px] leading-snug text-forest sm:text-[25px]">
              {t.text}
            </blockquote>
            <p className="mt-auto border-t border-forest/10 pt-5 text-[13px] font-medium text-stone">{t.context}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
