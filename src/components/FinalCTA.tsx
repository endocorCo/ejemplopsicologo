import { ArrowRight } from "lucide-react";
import { businessConfig } from "../config/business";
import { bookingHref, bookingLinkProps } from "../lib/links";
import { ImageFrame, Reveal } from "./ui";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-title" className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[32px] bg-forest text-cream">
        <div className="container-x grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 id="final-cta-title" className="text-[clamp(2.6rem,6vw,4.8rem)] leading-[1] text-cream">
              Empezar también es parte del proceso.
            </h2>
            <p className="mt-7 max-w-lg text-[17px] leading-relaxed text-cream/75">
              Si estás considerando iniciar terapia, puedes dar el primer paso y conocer más sobre el espacio de
              atención.
            </p>
            <a href={bookingHref()} {...bookingLinkProps()} className="btn btn-light group mt-10">
              Agendar una primera sesión
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
          <Reveal delay={150} className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <ImageFrame
              image={businessConfig.images.finalCta}
              sizes="30vw"
              className="aspect-[3/4] w-full rounded-t-[999px] rounded-b-[20px] opacity-90"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
