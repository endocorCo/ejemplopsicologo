# Espacio Interior · Plantilla de landing page para psicólogos

Landing page premium para psicólogos y consultorios, lista para usarse como demo comercial y para personalizarse por cliente editando un solo archivo.

Hecha con React, Vite, TypeScript, Tailwind CSS 4 y Lucide React.

## Arrancar

```bash
npm install
npm run dev       # servidor local en http://localhost:5173
npm run build     # compila a /dist (listo para Netlify, Vercel, Hostinger, etc.)
npm run preview   # sirve la versión compilada
```

## Personalizar para un nuevo cliente

Casi todo se cambia en **`src/config/business.ts`**. Busca las marcas `✏️ CLIENTE`.

1. **Marca**: cambia `BRAND` al inicio del archivo (actualiza logo tipográfico, footer y SEO).
2. **Profesional**: nombre, título, biografía, formación, cédula y experiencia. Lo que quede vacío se oculta solo. No pongas credenciales que el cliente no pueda comprobar.
3. **Contacto**: número de WhatsApp con lada de país (puede llevar espacios o guiones, se limpian solos), teléfono y correo.
4. **Colores**: `branding.colors`. Se aplican a todo el sitio.
5. **Logo**: pon el archivo en `/public` (por ejemplo `/public/logo.svg`) y escribe `logo: "/logo.svg"`. Para el favicon, reemplaza `/public/favicon.svg`.
6. **Fotografías**: sube las fotos del cliente a `/public/images/` y cambia las rutas en `images` (por ejemplo `src: "/images/consultorio.jpg"`). Recomendado: JPG o WebP de 1400 px de ancho como máximo. Si una foto falla, se muestra un fondo gráfico de la marca en lugar de una imagen rota.
7. **Especialidades**: activa o desactiva con `enabled`, cambia nombre, descripción e ícono.
8. **Enfoque terapéutico**: escribe `approachName` solo con el enfoque real del profesional.
9. **Ubicación y horarios**: `location` y `appointment`. Sin dirección, el sitio dice que se comparte al confirmar la cita.
10. **Mensajes de WhatsApp**: cada botón tiene su propio mensaje en `whatsappMessages`.
11. **Secciones**: en `sections` pon `false` para ocultar cualquier sección (también sale del menú).
12. **Testimonios**: solo con autorización expresa y sin datos que identifiquen al paciente. Si no hay, pon `testimonials: false` en `sections`.
13. **Preguntas frecuentes**: ajusta las respuestas con precio, duración y políticas reales.
14. **Aviso de privacidad**: enlaza el aviso real en `privacy.url` o reemplaza el texto. Debe cumplir con la legislación vigente de protección de datos personales.
15. **SEO**: `seo.description`, `seo.siteUrl` (dominio final) y, si hay dirección verificable, `enableLocalBusinessSchema: true` para posicionamiento local. Reemplaza `/public/og-image.jpg` (1200 × 630) con la imagen que aparecerá al compartir el enlace.
16. **Entrega**: cambia `demoMode` a `false` para quitar las etiquetas de "Contenido de ejemplo".

## Cómo funciona la solicitud de citas

El formulario no reserva ni muestra disponibilidad: el paciente elige modalidad, día y horario de preferencia y se abre WhatsApp con el mensaje listo. El profesional confirma después.

Para integrar Calendly o Google Calendar más adelante:

* Rápido: en `appointment` pon `bookingProvider: "external"` y `bookingUrl` con el enlace de reservas. Aparece un botón adicional.
* Completo: crea un nuevo proveedor en `src/lib/booking.ts` que implemente `BookingProvider`. El componente no cambia.

## Privacidad

* El sitio no guarda datos en localStorage, cookies ni servicios de terceros.
* El formulario solo pide nombre de pila opcional y preferencias de horario. No pide información clínica.
* Los testimonios no llevan nombres ni fotografías.

## Estructura

```
src/
  config/business.ts      ← todo lo editable
  components/             ← una sección por archivo
  lib/
    whatsapp.ts           enlaces wa.me
    booking.ts            capa de reservas (extensible)
    theme.ts              colores y navegación
    seo-plugin.ts         inyecta SEO y Open Graph al compilar
public/                   favicon, imagen para compartir, fotos locales
```

## Fotografías de la demo

Las fotos de la demo vienen de Unsplash (licencia gratuita para uso comercial) y se cargan desde sus servidores. Para cada cliente, reemplázalas por fotos propias en `/public/images/`.
