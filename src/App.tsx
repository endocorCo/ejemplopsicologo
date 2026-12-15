import { businessConfig } from "./config/business";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutPsychologist from "./components/AboutPsychologist";
import Specialties from "./components/Specialties";
import TherapeuticApproach from "./components/TherapeuticApproach";
import Process from "./components/Process";
import Modalities from "./components/Modalities";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Appointment from "./components/Appointment";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

// El orden de las secciones se define aquí. Para ocultar una sección,
// usa businessConfig.sections en src/config/business.ts.
export default function App() {
  const s = businessConfig.sections;
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-cream"
      >
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <Hero />
        {s.about && <AboutPsychologist />}
        {s.specialties && <Specialties />}
        {s.approach && <TherapeuticApproach />}
        {s.process && <Process />}
        {s.modalities && <Modalities />}
        {s.testimonials && <Testimonials />}
        {s.faq && <FAQ />}
        {s.appointment && <Appointment />}
        {s.finalCta && <FinalCTA />}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
