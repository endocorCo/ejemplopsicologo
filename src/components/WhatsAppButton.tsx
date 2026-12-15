import { useEffect, useState } from "react";
import { waLink, externalLinkProps } from "../lib/whatsapp";
import { WhatsAppIcon } from "./ui";

/* Botón flotante discreto: aparece después del primer scroll. */
export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={waLink("general")}
      {...externalLinkProps}
      aria-label="Escribir por WhatsApp"
      className={`group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full bg-forest pl-[17px] pr-[17px] text-cream shadow-[0_18px_40px_-16px_rgba(34,48,42,0.7)] ring-1 ring-cream/10 transition-all duration-500 hover:gap-2.5 hover:pr-6 sm:bottom-7 sm:right-7 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-[22px] w-[22px] shrink-0" />
      <span className="max-w-0 whitespace-nowrap text-[14px] font-semibold transition-all duration-500 group-hover:max-w-40">
        Escríbenos
      </span>
    </a>
  );
}
