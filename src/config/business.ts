/* ==========================================================================
   CONFIGURACIÓN CENTRAL DEL SITIO
   ==========================================================================
   Este es el ÚNICO archivo que necesitas editar para cada nuevo cliente.
   Todo el sitio (textos, contacto, colores, secciones, SEO y mensajes de
   WhatsApp) se genera a partir de lo que pongas aquí.

   Busca las marcas  ✏️ CLIENTE  para ubicar rápido lo que cambia por cliente.

   Reglas importantes al personalizar:
   • No inventes credenciales, cédulas, universidades ni experiencia.
     Si un campo queda vacío (""), el sitio lo oculta automáticamente.
   • Los testimonios solo deben publicarse con autorización expresa del
     paciente y sin datos que permitan identificarlo.
   • Cuando el sitio ya sea de un cliente real, cambia demoMode a false
     para quitar las etiquetas de "contenido de ejemplo".
   ========================================================================== */

import type { BusinessConfig } from "../lib/types";

// ✏️ CLIENTE: nombre de la marca o del consultorio. Se usa en todo el sitio,
// incluidos el título SEO y las vistas previas al compartir el enlace.
const BRAND = "Espacio Interior";

export const businessConfig: BusinessConfig = {
  /* ------------------------------------------------------------------------
     MODO DEMO
     true  → muestra etiquetas discretas de "Contenido de ejemplo".
     false → sitio de cliente real (las etiquetas desaparecen).
     ✏️ CLIENTE: cambiar a false al entregar.
     ------------------------------------------------------------------------ */
  demoMode: true,

  /* ------------------------------------------------------------------------
     IDENTIDAD
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  name: BRAND,
  tagline: "Acompañamiento psicológico",
  professionalName: "Nombre del profesional",
  profession: "Psicólogo",
  // Texto corto que acompaña al nombre en el footer y en la sección "Sobre mí".
  professionalTitle: "Psicología clínica",

  /* ------------------------------------------------------------------------
     CONTACTO
     whatsapp: solo dígitos, con lada de país (México = 52). Sin +, espacios ni guiones.
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  contact: {
    whatsapp: "525500000000",
    phone: "+52 55 0000 0000",
    email: "contacto@ejemplo.com",
  },

  /* ------------------------------------------------------------------------
     MARCA Y COLORES
     Los colores se aplican a todo el sitio desde aquí (variables CSS).
     logo: ruta a un SVG/PNG en /public (por ejemplo "/logo.svg").
           Si queda vacío se usa el logotipo tipográfico de Espacio Interior.
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  branding: {
    colors: {
      primary: "#879B8B", // verde salvia: acentos, iconos, detalles
      secondary: "#344B40", // verde profundo: botones, títulos, fondos oscuros
      background: "#F6F3EC", // crema: fondo general
      surface: "#FFFFFF", // blanco cálido: superficies
      muted: "#77766F", // gris cálido: textos secundarios
      sand: "#E8E0D3", // beige: bloques y separaciones
      ink: "#22302A", // color del texto principal
    },
    logo: "",
    favicon: "/favicon.svg",
  },

  /* ------------------------------------------------------------------------
     FOTOGRAFÍAS
     Puedes usar rutas locales ("/images/hero.jpg" dentro de /public)
     o URLs externas. Si una imagen falla o queda vacía, el sitio muestra
     un fondo gráfico elegante en su lugar, nunca un ícono roto.
     Las fotos de la demo son de Unsplash (licencia gratuita de uso comercial).
     ✏️ CLIENTE: sustituir por las fotos reales del consultorio y del profesional.
     ------------------------------------------------------------------------ */
  images: {
    hero: {
      src: "https://images.unsplash.com/photo-1773823047253-f393acd0f982?auto=format&fit=crop&w=1400&q=75",
      alt: "Rincón de un espacio de consulta con sillón y plantas bajo luz natural",
    },
    professional: {
      src: "https://images.unsplash.com/photo-1649089475838-00ddaabd1c82?auto=format&fit=crop&w=1000&q=75",
      alt: "Fotografía del profesional",
    },
    office: {
      src: "https://images.unsplash.com/photo-1765447041709-9f1efbc81606?auto=format&fit=crop&w=1200&q=75",
      alt: "Consultorio con dos sillas y luz natural",
    },
    online: {
      src: "https://images.unsplash.com/photo-1764755932155-dabbee87df7e?auto=format&fit=crop&w=1200&q=75",
      alt: "Escritorio con computadora portátil iluminado por luz natural",
    },
    finalCta: {
      src: "https://images.unsplash.com/photo-1765447041709-9f1efbc81606?auto=format&fit=crop&w=1000&q=70",
      alt: "Espacio de consulta tranquilo",
    },
  },

  /* ------------------------------------------------------------------------
     SECCIONES VISIBLES
     Pon false para ocultar una sección completa (también sale del menú).
     ------------------------------------------------------------------------ */
  sections: {
    about: true,
    specialties: true,
    approach: true,
    process: true,
    modalities: true,
    testimonials: true, // ocúltala si el cliente no tiene testimonios autorizados
    faq: true,
    appointment: true,
    finalCta: true,
  },

  /* ------------------------------------------------------------------------
     TEXTOS PRINCIPALES (HERO)
     ------------------------------------------------------------------------ */
  hero: {
    title: "Un espacio para entenderte, escucharte y avanzar.",
    subtitle: "Un acompañamiento psicológico profesional, confidencial y adaptado a tu proceso personal.",
    primaryCta: "Agendar primera sesión",
    secondaryCta: "Conocer al psicólogo",
  },

  /* ------------------------------------------------------------------------
     SOBRE EL PROFESIONAL
     Todo lo que quede vacío ("" o []) se oculta.
     ✏️ CLIENTE: llenar con datos reales y verificables.
     ------------------------------------------------------------------------ */
  professional: {
    sectionTitle: "Un acompañamiento profesional, desde la escucha y el respeto.",
    biography: [
      "Este espacio está pensado para presentar al profesional con un tono cercano: quién es, cómo trabaja y qué puede esperar una persona al llegar a consulta.",
      "Aquí va un párrafo breve sobre su forma de acompañar procesos, escrito en primera persona y sin promesas de resultados.",
    ],
    education: [
      { degree: "Licenciatura en Psicología", institution: "Nombre de la universidad", year: "" },
      { degree: "Especialidad o maestría", institution: "Nombre de la institución", year: "" },
    ],
    certifications: [] as string[],
    license: "", // Cédula profesional. Vacío = no se muestra.
    experience: "Años de práctica y ámbitos de experiencia verificables.",
  },

  /* ------------------------------------------------------------------------
     ESPECIALIDADES
     enabled: false oculta la especialidad sin borrarla.
     icon: leaf | sprout | users | wind | feather | heart | compass | sun |
           hand-heart | flower | infinity | route
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  specialties: [
    {
      enabled: true,
      icon: "wind",
      name: "Ansiedad y estrés",
      description:
        "Acompañamiento para comprender y trabajar las dificultades relacionadas con la ansiedad y el estrés.",
    },
    {
      enabled: true,
      icon: "sprout",
      name: "Autoestima y desarrollo personal",
      description: "Espacio para explorar la relación contigo mismo y fortalecer el autoconocimiento.",
    },
    {
      enabled: true,
      icon: "users",
      name: "Relaciones interpersonales",
      description: "Trabajo sobre vínculos, comunicación y dinámicas personales.",
    },
    {
      enabled: true,
      icon: "feather",
      name: "Duelo y procesos de cambio",
      description: "Acompañamiento durante pérdidas y transiciones importantes.",
    },
    {
      enabled: true,
      icon: "compass",
      name: "Manejo emocional",
      description: "Identificación y comprensión de las emociones.",
    },
    {
      enabled: true,
      icon: "infinity",
      name: "Terapia de pareja",
      description: "Espacio de acompañamiento para trabajar dinámicas de pareja.",
    },
  ],

  /* ------------------------------------------------------------------------
     ENFOQUE TERAPÉUTICO
     approachName: "Cognitivo-conductual" | "Humanista" | "Sistémico" |
                   "Psicodinámico" | cualquier otro | "" (no se muestra).
     En la demo queda vacío a propósito: no se atribuye un enfoque ficticio.
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  approach: {
    title: "Cada proceso es diferente. Tu espacio también debería serlo.",
    approachName: "",
    description:
      "El trabajo terapéutico parte de conocer tu historia, tu contexto y lo que te trae a consulta. A partir de ahí se construye un proceso a tu ritmo, con objetivos que se revisan juntos.",
    pillars: [
      {
        title: "Escucha sin juicios",
        text: "Un espacio donde puedes hablar con libertad, sin sentirte evaluado.",
      },
      {
        title: "Atención personalizada",
        text: "El proceso se adapta a tus necesidades, no al revés.",
      },
      {
        title: "Acompañamiento profesional",
        text: "Trabajo con formación clínica, ética y criterio profesional.",
      },
    ],
  },

  /* ------------------------------------------------------------------------
     CÓMO FUNCIONAN LAS SESIONES
     ------------------------------------------------------------------------ */
  process: {
    title: "Empezar terapia, paso a paso.",
    steps: [
      {
        title: "Primer contacto",
        text: "Escribes para solicitar información y conocer la disponibilidad.",
      },
      {
        title: "Primera sesión",
        text: "Un primer espacio de escucha para conocer qué te trae y qué necesitas.",
      },
      {
        title: "Proceso terapéutico",
        text: "Se acuerda cómo continuar, de acuerdo con tus necesidades y el criterio profesional.",
      },
    ],
  },

  /* ------------------------------------------------------------------------
     MODALIDADES Y UBICACIÓN
     Si address queda vacío, se muestra "La dirección se comparte al agendar".
     mapUrl: enlace de Google Maps del consultorio.
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  modalities: {
    inPerson: {
      enabled: true,
      title: "Consulta presencial",
      description: "Sesiones en un consultorio privado, tranquilo y pensado para conversar con calma.",
      howToArrive: "Al confirmar tu cita recibes la ubicación exacta e indicaciones para llegar.",
    },
    online: {
      enabled: true,
      title: "Consulta en línea",
      description: "Sesiones por videollamada desde un lugar privado donde te sientas en confianza.",
      howItWorks:
        "Al confirmar tu cita recibes el enlace de la videollamada. Solo necesitas conexión estable, audífonos y un espacio donde puedas hablar con privacidad.",
    },
  },

  location: {
    address: "",
    city: "",
    state: "",
    country: "México",
    mapUrl: "",
  },

  /* ------------------------------------------------------------------------
     HORARIOS Y CITAS
     schedule: texto que se muestra tal cual (vacío = no se muestra).
     preferredDays / preferredTimes: opciones del formulario de solicitud.
     NO representan disponibilidad en tiempo real, solo la preferencia del paciente.

     bookingProvider:
       "whatsapp"  → la solicitud se envía por WhatsApp (por defecto).
       "external"  → además muestra un botón hacia bookingUrl
                     (Calendly, Google Calendar Appointment Schedules, etc.).
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  appointment: {
    duration: "", // ej. "50 minutos"
    price: "", // ej. "$900 MXN"
    schedule: "", // ej. "Lunes a viernes, 9:00 a 20:00"
    preferredDays: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
    preferredTimes: ["Mañana", "Mediodía", "Tarde", "Noche"],
    bookingProvider: "whatsapp",
    bookingUrl: "",
  },

  /* ------------------------------------------------------------------------
     MENSAJES DE WHATSAPP
     Cada botón abre WhatsApp con un mensaje distinto, listo para enviar.
     {especialidad}, {modalidad}, {dia}, {horario}, {nombre} se reemplazan solos.
     ------------------------------------------------------------------------ */
  whatsappMessages: {
    general:
      "Hola, me gustaría recibir información sobre las consultas psicológicas y conocer la disponibilidad para agendar una primera sesión.",
    firstSession: "Hola, me gustaría agendar una primera sesión. ¿Podrían compartirme la disponibilidad?",
    about: "Hola, me gustaría conocer más sobre tu forma de trabajo y la posibilidad de agendar una sesión.",
    inPerson:
      "Hola, me interesa la consulta presencial. ¿Podrían darme información sobre la ubicación, horarios y disponibilidad?",
    online:
      "Hola, me interesa la consulta en línea. ¿Podrían explicarme cómo se coordinan las sesiones y su disponibilidad?",
    specialty: "Hola, me gustaría recibir información sobre el acompañamiento en {especialidad}.",
    appointment:
      "Hola{nombre}, me gustaría solicitar una cita.\n\nModalidad: {modalidad}\nDía de preferencia: {dia}\nHorario de preferencia: {horario}\n\nQuedo atento(a) a la disponibilidad para confirmar.",
  },

  /* ------------------------------------------------------------------------
     TESTIMONIOS
     Solo publica testimonios con autorización expresa y sin datos que
     identifiquen al paciente. En la demo son textos ilustrativos.
     ✏️ CLIENTE: reemplazar o desactivar la sección.
     ------------------------------------------------------------------------ */
  testimonials: [
    {
      text: "Aquí se muestra un testimonio breve, compartido con autorización, sobre cómo fue la experiencia de iniciar un proceso.",
      context: "Proceso individual",
    },
    {
      text: "Un segundo ejemplo de testimonio, sin nombre ni fotografía, para cuidar la confidencialidad de quien lo comparte.",
      context: "Consulta en línea",
    },
    {
      text: "Este bloque ilustra cómo se vería un tercer testimonio dentro del diseño de la página.",
      context: "Proceso individual",
    },
  ],

  /* ------------------------------------------------------------------------
     PREGUNTAS FRECUENTES
     Las respuestas por defecto son neutrales: no inventan precios, duración
     ni políticas. ✏️ CLIENTE: ajustarlas con la información real.
     ------------------------------------------------------------------------ */
  faq: [
    {
      q: "¿Cómo puedo agendar mi primera sesión?",
      a: "Puedes escribir por WhatsApp desde cualquier botón de esta página o usar el formulario de solicitud. Recibirás respuesta con la disponibilidad para confirmar tu cita.",
    },
    {
      q: "¿Cuánto dura una consulta?",
      a: "La duración de cada sesión se informa al momento de solicitar información y agendar tu cita.",
    },
    {
      q: "¿Ofreces sesiones en línea?",
      a: "Sí. Las sesiones en línea se realizan por videollamada. Al confirmar tu cita recibes el enlace e indicaciones para conectarte.",
    },
    {
      q: "¿Qué sucede durante la primera sesión?",
      a: "Es un primer espacio de escucha para conocer qué te trae a consulta, resolver tus dudas sobre el proceso y acordar cómo continuar.",
    },
    {
      q: "¿Cuál es el costo de una consulta?",
      a: "El costo y las formas de pago se comparten al solicitar información por WhatsApp.",
    },
    {
      q: "¿Cómo puedo cancelar o cambiar una cita?",
      a: "Puedes escribir por WhatsApp para reprogramar o cancelar. Las condiciones de cancelación se comparten al confirmar tu cita.",
    },
    {
      q: "¿La información que comparto es confidencial?",
      a: "Sí. Lo que compartes en sesión se trata con confidencialidad conforme a la ética profesional. Como en toda práctica psicológica, existen excepciones previstas por la ley y los códigos profesionales, por ejemplo cuando hay riesgo para tu vida o la de otras personas, o por requerimiento de una autoridad. Estas excepciones se explican al inicio del proceso.",
    },
  ],

  /* ------------------------------------------------------------------------
     REDES SOCIALES (vacío = no se muestra)
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  socialMedia: {
    instagram: "",
    facebook: "",
    linkedin: "",
  },

  /* ------------------------------------------------------------------------
     AVISO DE PRIVACIDAD
     url: enlace a un aviso de privacidad externo (PDF o página).
     Si queda vacío, el enlace del footer abre el texto de abajo en una ventana.
     ✏️ CLIENTE: el aviso debe redactarse conforme a la legislación vigente
     de protección de datos personales y revisarse con un profesional.
     ------------------------------------------------------------------------ */
  privacy: {
    url: "",
    text: [
      "Este es un texto de ejemplo para la demostración del sitio. El aviso de privacidad definitivo debe ser redactado por el responsable del tratamiento de datos conforme a la legislación aplicable.",
      "Este sitio no solicita ni almacena información clínica. Los mensajes que envías por WhatsApp se rigen por las condiciones de ese servicio y son atendidos directamente por el profesional.",
    ],
  },

  /* ------------------------------------------------------------------------
     SEO
     Estos valores se inyectan en el HTML al compilar (title, description,
     Open Graph). enableLocalBusinessSchema solo debe activarse cuando haya
     una dirección real y verificable del consultorio.
     ✏️ CLIENTE
     ------------------------------------------------------------------------ */
  seo: {
    title: `${BRAND} · Acompañamiento psicológico presencial y en línea`,
    description:
      "Acompañamiento psicológico profesional y confidencial. Sesiones presenciales y en línea. Agenda tu primera sesión por WhatsApp.",
    siteUrl: "", // ej. "https://www.tudominio.com" (necesario para Open Graph completo)
    ogImage: "/og-image.jpg",
    locale: "es_MX",
    keywords: "psicólogo, terapia psicológica, consulta psicológica, terapia en línea",
    enableLocalBusinessSchema: false,
  },
};
