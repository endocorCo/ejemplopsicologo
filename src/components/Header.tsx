import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { businessConfig } from "../config/business";
import { navItems } from "../lib/theme";
import { bookingHref, bookingLinkProps } from "../lib/links";
import { Logo, WhatsAppIcon } from "./ui";
import { waLink, externalLinkProps } from "../lib/whatsapp";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const items = navItems();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open ? "bg-cream/90 shadow-[0_1px_0_rgba(52,75,64,0.08)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <a href="#inicio" aria-label={`${businessConfig.name}, ir al inicio`} onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[14.5px] font-medium text-ink/80">
              {items.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} className="transition-colors hover:text-forest">
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={bookingHref()} {...bookingLinkProps()} className="btn btn-primary !min-h-11 !px-5 !text-[14px]">
              <span className="sm:hidden">Agendar</span>
              <span className="hidden sm:inline">Agendar una sesión</span>
            </a>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full text-forest transition hover:bg-forest/5 lg:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil (fuera del header para que el desenfoque no lo recorte) */}
      <div
        id="menu-movil"
        className={`fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-cream transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Menú móvil" className="container-x flex h-full flex-col pb-10 pt-6">
          <ul className="flex flex-col">
            {items.map((i, idx) => (
              <li key={i.id} className="border-b border-forest/10">
                <a
                  href={`#${i.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-serif text-[34px] leading-tight text-forest"
                >
                  {i.label}
                  <span className="font-sans text-[13px] text-stone">{String(idx + 1).padStart(2, "0")}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3 pt-8">
            <a
              href={bookingHref()}
              {...bookingLinkProps()}
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Agendar una sesión
            </a>
            <a href={waLink("general")} {...externalLinkProps} className="btn btn-ghost w-full">
              <WhatsAppIcon className="h-5 w-5" /> Escribir por WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
