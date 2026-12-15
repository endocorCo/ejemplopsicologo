/* Piezas visuales compartidas: revelado al scroll, imágenes con respaldo,
   logotipo, etiquetas de demo e íconos de marcas. */
import { useEffect, useRef, useState, type ReactNode, type ElementType } from "react";
import {
  Compass,
  Feather,
  Flower2,
  HandHeart,
  Heart,
  Infinity as InfinityIcon,
  Leaf,
  Route,
  Sprout,
  Sun,
  Users,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { businessConfig } from "../config/business";
import type { IconName, ImageAsset } from "../lib/types";

/* ---------- Revelado suave al entrar en pantalla ---------- */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return setVisible(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/* ---------- Imagen con respaldo gráfico ----------
   Si la foto no existe o falla, se muestra una composición en los colores
   de la marca (arco de luz), nunca un ícono de imagen rota. */
export function ImageFrame({
  image,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(!image.src);
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <FallbackArt label={failed ? image.alt : undefined} />
      {!failed && (
        <img
          src={image.src}
          alt={image.alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function FallbackArt({ label }: { label?: string }) {
  return (
    <div
      className="absolute inset-0"
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 70% 15%, color-mix(in srgb, var(--brand-surface) 85%, transparent) 0%, transparent 55%), linear-gradient(160deg, var(--brand-sand) 0%, color-mix(in srgb, var(--brand-primary) 45%, var(--brand-sand)) 100%)",
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="fa-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--brand-surface)" stopOpacity="0.95" />
            <stop offset="1" stopColor="var(--brand-surface)" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {/* ventana en arco con luz */}
        <path d="M150 360V170a70 70 0 0 1 140 0v190Z" fill="url(#fa-light)" />
        <path d="M220 100v260M150 250h140" stroke="var(--brand-sand)" strokeWidth="3" opacity="0.8" />
        {/* luz proyectada en el piso */}
        <path d="M150 360 L290 360 L340 500 L60 500Z" fill="var(--brand-surface)" opacity="0.28" />
        {/* hojas de planta */}
        <g fill="var(--brand-secondary)" opacity="0.55">
          <path d="M70 420c-10-60 10-110 40-140-5 50-15 95-40 140Z" />
          <path d="M80 430c20-55 55-85 95-95-30 40-55 70-95 95Z" />
          <path d="M66 430c-30-45-35-90-20-130 20 45 25 85 20 130Z" />
        </g>
        <rect x="52" y="420" width="46" height="50" rx="6" fill="var(--brand-muted)" opacity="0.55" />
      </svg>
    </div>
  );
}

/* ---------- Logotipo ----------
   Si branding.logo tiene una ruta, se usa esa imagen. Si no, el logotipo
   tipográfico generado con el nombre de la marca. */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const { logo } = businessConfig.branding;
  if (logo) return <img src={logo} alt={businessConfig.name} className={`h-9 w-auto ${className}`} />;
  const color = light ? "text-cream" : "text-forest";
  return (
    <span className={`inline-flex items-center gap-2.5 ${color} ${className}`}>
      <svg viewBox="0 0 32 36" className="h-8 w-auto shrink-0" aria-hidden="true">
        <path
          d="M5 35V16a11 11 0 0 1 22 0v19"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="20" r="3.2" fill="var(--brand-primary)" />
      </svg>
      <span className="font-serif text-[23px] leading-none tracking-tight">{businessConfig.name}</span>
    </span>
  );
}

/* ---------- Etiqueta de contenido de ejemplo (solo en demoMode) ---------- */
export function DemoTag({
  children = "Contenido de ejemplo",
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  if (!businessConfig.demoMode) return null;
  return <span className={`demo-tag ${className}`}>{children}</span>;
}

/* ---------- Íconos de especialidades ---------- */
const ICONS: Record<IconName, LucideIcon> = {
  leaf: Leaf,
  sprout: Sprout,
  users: Users,
  wind: Wind,
  feather: Feather,
  heart: Heart,
  compass: Compass,
  sun: Sun,
  "hand-heart": HandHeart,
  flower: Flower2,
  infinity: InfinityIcon,
  route: Route,
};
export function SpecialtyIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = ICONS[name] ?? Leaf;
  return <Icon className={className} strokeWidth={1.4} aria-hidden="true" />;
}

/* ---------- Íconos de marcas (SVG propios) ---------- */
export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.08.8.82-3-.2-.31a8.2 8.2 0 1 1 6.94 3.84Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.9 4.9 0 0 0 1.02 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.69 2.23.75 3.03.63.49-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}
export function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  );
}
export function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.86.25-1.45 1.5-1.45h1.5V4.47A20 20 0 0 0 14.3 4.3c-2.2 0-3.7 1.34-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
    </svg>
  );
}
export function LinkedinIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.4c0-3.1-1.66-4.54-3.87-4.54a3.34 3.34 0 0 0-3.02 1.66V8.5h-3.38V20h3.38v-6.2c0-1.63.31-3.2 2.33-3.2 1.99 0 2.02 1.86 2.02 3.3V20h3.38l-.01-6.6Z" />
    </svg>
  );
}

/* ---------- Encabezado de sección reutilizable ---------- */
export function SectionHeading({
  eyebrow,
  title,
  id,
  light = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  id: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <p className={`eyebrow ${light ? "!text-sage before:!bg-sage" : ""}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-5 text-[clamp(2.1rem,4.6vw,3.5rem)] leading-[1.04] ${light ? "text-cream" : "text-forest"}`}
      >
        {title}
      </h2>
    </Reveal>
  );
}
