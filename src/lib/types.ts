// Tipos de la configuración. Normalmente no necesitas tocar este archivo.

export type IconName =
  | "leaf"
  | "sprout"
  | "users"
  | "wind"
  | "feather"
  | "heart"
  | "compass"
  | "sun"
  | "hand-heart"
  | "flower"
  | "infinity"
  | "route";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Specialty {
  enabled: boolean;
  icon: IconName;
  name: string;
  description: string;
}

export interface Education {
  degree: string;
  institution: string;
  year?: string;
}

export interface BusinessConfig {
  demoMode: boolean;
  name: string;
  tagline: string;
  professionalName: string;
  profession: string;
  professionalTitle: string;
  contact: { whatsapp: string; phone: string; email: string };
  branding: {
    colors: {
      primary: string;
      secondary: string;
      background: string;
      surface: string;
      muted: string;
      sand: string;
      ink: string;
    };
    logo: string;
    favicon: string;
  };
  images: Record<"hero" | "professional" | "office" | "online" | "finalCta", ImageAsset>;
  sections: Record<
    | "about"
    | "specialties"
    | "approach"
    | "process"
    | "modalities"
    | "testimonials"
    | "faq"
    | "appointment"
    | "finalCta",
    boolean
  >;
  hero: { title: string; subtitle: string; primaryCta: string; secondaryCta: string };
  professional: {
    sectionTitle: string;
    biography: string[];
    education: Education[];
    certifications: string[];
    license: string;
    experience: string;
  };
  specialties: Specialty[];
  approach: {
    title: string;
    approachName: string;
    description: string;
    pillars: { title: string; text: string }[];
  };
  process: { title: string; steps: { title: string; text: string }[] };
  modalities: {
    inPerson: { enabled: boolean; title: string; description: string; howToArrive: string };
    online: { enabled: boolean; title: string; description: string; howItWorks: string };
  };
  location: { address: string; city: string; state: string; country: string; mapUrl: string };
  appointment: {
    duration: string;
    price: string;
    schedule: string;
    preferredDays: string[];
    preferredTimes: string[];
    bookingProvider: "whatsapp" | "external";
    bookingUrl: string;
  };
  whatsappMessages: Record<
    "general" | "firstSession" | "about" | "inPerson" | "online" | "specialty" | "appointment",
    string
  >;
  testimonials: { text: string; context: string }[];
  faq: { q: string; a: string }[];
  socialMedia: { instagram: string; facebook: string; linkedin: string };
  privacy: { url: string; text: string[] };
  seo: {
    title: string;
    description: string;
    siteUrl: string;
    ogImage: string;
    locale: string;
    keywords: string;
    enableLocalBusinessSchema: boolean;
  };
}
