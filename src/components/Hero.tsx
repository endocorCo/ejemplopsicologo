import { ArrowRight, MapPin, Video } from "lucide-react";
import { businessConfig } from "../config/business";
import { bookingHref, bookingLinkProps } from "../lib/links";
import { ImageFrame } from "./ui";

export default function Hero() {
  const { hero, modalities, sections, images, name, tagline } = businessConfig;
  const modes = [
    modalities.inPerson.enabled && { icon: MapPin, label: "Atención presencial" },
    modalities.online.enabled && { icon: Video, label: "Sesiones en línea" },
  ].filter(Boolean) as { icon: typeof MapPin; label: string }[];

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-[72px]">
      {/* bloque de color que ancla la fotografía */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[38%] bg-sand/70 lg:block" />

      <div className="container-x relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-8">
        <div className="lg:col-span-7 lg:pr-10">
          <p className="eyebrow">{tagline}</p>
          <h1 id="hero-title" className="mt-6 text-[clamp(2.8rem,7.2vw,5.6rem)] leading-[0.98] text-forest">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-[34rem] text-[17px] leading-relaxed text-stone sm:text-[18px]">{hero.subtitle}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={bookingHref()} {...bookingLinkProps()} className="btn btn-primary group">
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            {sections.about && (
              <a href="#sobre-mi" className="btn btn-ghost">
                {hero.secondaryCta}
              </a>
            )}
          </div>

          {modes.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-forest/10 pt-6 text-[14px] text-ink/75">
              {modes.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-sage/15 text-forest">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative lg:col-span-5">
          <ImageFrame
            image={images.hero}
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-[28px] shadow-[0_40px_80px_-40px_rgba(34,48,42,0.45)] sm:mx-auto sm:max-w-[460px] lg:max-w-none"
          />
          {/* sello circular */}
          <div className="absolute -bottom-8 -left-2 grid h-32 w-32 place-items-center rounded-full bg-cream shadow-[0_20px_40px_-24px_rgba(34,48,42,0.5)] sm:-left-6 sm:h-36 sm:w-36 lg:-left-14">
            <svg
              viewBox="0 0 120 120"
              className="spin-slow absolute inset-0 h-full w-full text-forest"
              aria-hidden="true"
            >
              <defs>
                <path id="circle-text" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text className="fill-current text-[10.5px] font-semibold">
                <textPath href="#circle-text" textLength="272" lengthAdjust="spacing">
                  {`${name} · ${name} · `.toUpperCase()}
                </textPath>
              </text>
            </svg>
            <svg viewBox="0 0 32 36" className="h-9 w-auto text-forest" aria-hidden="true">
              <path
                d="M5 35V16a11 11 0 0 1 22 0v19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="16" cy="20" r="3.2" fill="var(--brand-primary)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
