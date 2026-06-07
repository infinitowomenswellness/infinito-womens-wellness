import { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { About } from "@/components/sections/about";
import { Filosofia } from "@/components/sections/filosofia";
import { BooksPreview } from "@/components/sections/books-preview";
import { Speaking } from "@/components/sections/speaking";
import { Ecosistema } from "@/components/sections/ecosistema";
import { SocialProof } from "@/components/sections/social-proof";
import { Testimonials } from "@/components/sections/testimonials";
import { Contact } from "@/components/sections/contact";
import { buildMetadata, personSchema, faqSchema } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  path: "/",
  keywords: [
    "bienestar femenino",
    "wellness mujeres",
    "conferencias bienestar",
    "libros salud femenina",
    "coach bienestar",
    "mindfulness mujeres",
    "nutricion femenina",
    "Infinito Wellness",
  ],
});

const HOME_FAQS = [
  {
    question: "¿Qué es Infinito Women's Wellness?",
    answer: SITE.description,
  },
  {
    question: "¿Quién es la fundadora?",
    answer: `${SITE.founder.name} es ${SITE.founder.bio}`,
  },
  {
    question: "¿Cómo puedo contratar una conferencia?",
    answer:
      "Puedes solicitar una conferencia a través de nuestro formulario de contacto en infinitowellness.com/#contacto. Respondemos en menos de 48 horas hábiles.",
  },
  {
    question: "¿Dónde puedo comprar los libros?",
    answer:
      "Nuestros libros están disponibles en Amazon, Casa del Libro, El Corte Inglés y las principales librerías de España y Latinoamérica.",
  },
  {
    question: "¿Tienen programas online?",
    answer:
      "Sí, contamos con programas online de bienestar disponibles globalmente. Visita nuestra sección de libros para más información.",
  },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(HOME_FAQS)),
        }}
      />
      <Hero />
      <Stats />
      <About />
      <Filosofia />
      <BooksPreview />
      <Speaking />
      <Ecosistema />
      <SocialProof />
      <Testimonials />
      <Contact />
    </>
  );
}
