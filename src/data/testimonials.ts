export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
  program?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "María Fernández",
    role: "Directora de Marketing, Madrid",
    avatar: "https://ui-avatars.com/api/?name=Maria+Fernandez&background=F59E0B&color=000&size=100",
    quote: "El libro 'Infinita Tú' llegó a mi vida en el momento exacto. En 12 semanas transformé mi relación con mi cuerpo, mi energía y mis prioridades. Por primera vez en años me siento verdaderamente bien.",
    rating: 5,
    program: "Infinita Tú",
  },
  {
    id: "2",
    name: "Ana Lucía Torres",
    role: "Emprendedora, Ciudad de México",
    avatar: "https://ui-avatars.com/api/?name=Ana+Torres&background=F59E0B&color=000&size=100",
    quote: "Asistí a la conferencia de Sofía en el Summit de Mujeres Líderes y fue un antes y un después. Su forma de combinar ciencia con practicidad es incomparable.",
    rating: 5,
    program: "Conferencia",
  },
  {
    id: "3",
    name: "Valentina Ríos",
    role: "Médica especialista, Bogotá",
    avatar: "https://ui-avatars.com/api/?name=Valentina+Rios&background=F59E0B&color=000&size=100",
    quote: "Como médica, soy escéptica de los libros de 'bienestar'. Cuerpo Sabio me sorprendió por su rigor científico y su aplicabilidad práctica. Lo recomiendo a mis pacientes.",
    rating: 5,
    program: "Cuerpo Sabio",
  },
  {
    id: "4",
    name: "Camila Morales",
    role: "Profesora universitaria, Buenos Aires",
    avatar: "https://ui-avatars.com/api/?name=Camila+Morales&background=F59E0B&color=000&size=100",
    quote: "El programa de mindfulness cambió completamente mi forma de manejar el estrés académico. En 8 semanas noté cambios que no había logrado en años de terapia convencional.",
    rating: 5,
    program: "Mente Plena, Vida Plena",
  },
  {
    id: "5",
    name: "Isabella García",
    role: "Coach de vida, Miami",
    avatar: "https://ui-avatars.com/api/?name=Isabella+Garcia&background=F59E0B&color=000&size=100",
    quote: "Sofía es una de las pocas personas que camina su propio camino. Su autenticidad y su profundidad intelectual crean una combinación rarísima. Transformadora.",
    rating: 5,
    program: "Programa Premium",
  },
  {
    id: "6",
    name: "Gabriela Muñoz",
    role: "Ejecutiva financiera, Santiago",
    avatar: "https://ui-avatars.com/api/?name=Gabriela+Munoz&background=F59E0B&color=000&size=100",
    quote: "Llevaba 3 años con síndrome de burnout severo. El programa de Infinito Wellness fue la única intervención que logró resultados sostenibles. Hoy tengo mi vida de vuelta.",
    rating: 5,
    program: "Programa Burnout Recovery",
  },
];
