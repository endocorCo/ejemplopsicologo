import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { businessConfig } from "../config/business";
import { navItems } from "../lib/theme";
import { waLink, externalLinkProps } from "../lib/whatsapp";
import { FacebookIcon, InstagramIcon, LinkedinIcon, Logo, WhatsAppIcon } from "./ui";

function PrivacyDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="privacy-title"
      className="m-auto w-[min(92vw,40rem)] rounded-[24px] bg-cream p-0 text-ink backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-8 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 id="privacy-title" className="text-[32px] leading-tight text-forest">
            Aviso de privacidad
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-forest/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-stone">
          {businessConfig.privacy.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export default function Footer() {
  const {
    name,
    professionalName,
    profession,
    professionalTitle,
    contact,
    location,
    socialMedia,
    privacy,
    professional,
    sections,
  } = businessConfig;
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const year = new Date().getFullYear();
  const place = [location.city, location.state].filter(Boolean).join(", ");
  const socials = [
    socialMedia.instagram && { href: socialMedia.instagram, label: "Instagram", Icon: InstagramIcon },
    socialMedia.facebook && { href: socialMedia.facebook, label: "Facebook", Icon: FacebookIcon },
    socialMedia.linkedin && { href: socialMedia.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof InstagramIcon }[];

  return (
    <footer id={sections.appointment ? undefined : "contacto"} className="pb-28 pt-20 sm:pb-12">
      <div className="container-x">
        <div className="grid gap-12 border-b border-forest/10 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 text-[15px] font-semibold text-forest">{professionalName}</p>
            <p className="text-[14px] text-stone">
              {profession} · {professionalTitle}
            </p>
            {professional.license && (
              <p className="mt-1 text-[14px] text-stone">Cédula profesional {professional.license}</p>
            )}
          </div>

          <nav aria-label="Pie de página" className="md:col-span-3">
            <p className="text-[13px] font-semibold text-forest">Navegación</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink/75">
              {navItems().map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`} className="hover:text-forest">
                    {i.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[13px] font-semibold text-forest">Contacto</p>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink/75">
              <li>
                <a
                  href={waLink("general")}
                  {...externalLinkProps}
                  className="inline-flex items-center gap-2 hover:text-forest"
                >
                  <WhatsAppIcon className="h-4 w-4" /> {contact.phone}
                </a>
              </li>
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-forest">
                    {contact.email}
                  </a>
                </li>
              )}
              {place && <li>{place}</li>}
            </ul>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...externalLinkProps}
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-forest/15 text-forest transition hover:bg-forest hover:text-cream"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-[13px] text-stone sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {name}. Todos los derechos reservados.
          </p>
          <p className="max-w-md sm:text-right">
            Este sitio no ofrece atención de emergencias. Si tu vida o la de alguien más está en riesgo, llama al 911.
          </p>
          {privacy.url ? (
            <a href={privacy.url} {...externalLinkProps} className="underline underline-offset-4 hover:text-forest">
              Aviso de privacidad
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="text-left underline underline-offset-4 hover:text-forest"
            >
              Aviso de privacidad
            </button>
          )}
        </div>
      </div>
      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  );
}
