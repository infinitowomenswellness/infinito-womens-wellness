export interface Book {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  subtitle: string;
  subtitleEn: string;
  description: string;
  descriptionEn: string;
  cover: string;
  year: number;
  pages: number;
  isbn: string;
  amazonUrl: string;
  genre: string;
  tags: string[];
  highlights: string[];
}

export const BOOKS: Book[] = [
  {
    id: "1",
    slug: "infinita-tu",
    title: "Infinita Tú",
    titleEn: "Infinite You",
    subtitle: "El método para despertar tu bienestar interior",
    subtitleEn: "The method to awaken your inner wellness",
    description:
      "Un viaje transformador de 12 semanas que integra neurociencia, mindfulness y nutrición consciente para que las mujeres reconecten con su poder interior y construyan una vida de bienestar sostenible. Este libro ha cambiado la vida de más de 50,000 mujeres en 18 países.",
    descriptionEn:
      "A transformative 12-week journey integrating neuroscience, mindfulness, and conscious nutrition for women to reconnect with their inner power and build a sustainable wellness life. This book has changed over 50,000 women's lives in 18 countries.",
    cover: "/books/infinita-tu.jpg",
    year: 2022,
    pages: 320,
    isbn: "978-0-000-00001-0",
    amazonUrl: "https://amazon.com",
    genre: "Bienestar / Autoayuda",
    tags: ["bienestar", "mindfulness", "neurociencia", "mujer", "transformación"],
    highlights: [
      "Bestseller #1 en Amazon Latinoamérica",
      "+50,000 copias vendidas",
      "Traducido a 5 idiomas",
      "Prólogo de Dra. Alejandra Ruiz",
    ],
  },
  {
    id: "2",
    slug: "cuerpo-sabio",
    title: "Cuerpo Sabio",
    titleEn: "Wise Body",
    subtitle: "Escucha las señales de tu cuerpo y transforma tu salud",
    subtitleEn: "Listen to your body's signals and transform your health",
    description:
      "Una guía revolucionaria que te enseña a interpretar los mensajes de tu cuerpo para optimizar tu energía, equilibrar tus hormonas y alcanzar un estado de salud vibrante. Con protocolos prácticos basados en la medicina funcional y la sabiduría ancestral femenina.",
    descriptionEn:
      "A revolutionary guide that teaches you to interpret your body's messages to optimize energy, balance hormones, and achieve vibrant health. With practical protocols based on functional medicine and ancestral feminine wisdom.",
    cover: "/books/cuerpo-sabio.jpg",
    year: 2023,
    pages: 280,
    isbn: "978-0-000-00002-7",
    amazonUrl: "https://amazon.com",
    genre: "Salud / Bienestar",
    tags: ["salud", "hormonas", "nutrición", "medicina funcional", "energía"],
    highlights: [
      "Premio al Mejor Libro de Salud 2023",
      "Recomendado por +200 médicos",
      "+30,000 copias vendidas",
      "Curso online complementario incluido",
    ],
  },
  {
    id: "3",
    slug: "mente-plena-vida-plena",
    title: "Mente Plena, Vida Plena",
    titleEn: "Full Mind, Full Life",
    subtitle: "Mindfulness y neurociencia para mujeres ocupadas",
    subtitleEn: "Mindfulness and neuroscience for busy women",
    description:
      "El programa de mindfulness diseñado específicamente para mujeres que lo tienen todo pero sienten que les falta algo. Combina las últimas investigaciones en neurociencia con prácticas contemplativas accesibles para construir una mente más clara, serena y poderosa.",
    descriptionEn:
      "The mindfulness program designed specifically for women who have everything but feel something is missing. Combines the latest neuroscience research with accessible contemplative practices to build a clearer, calmer, more powerful mind.",
    cover: "/books/mente-plena.jpg",
    year: 2024,
    pages: 256,
    isbn: "978-0-000-00003-4",
    amazonUrl: "https://amazon.com",
    genre: "Mindfulness / Psicología",
    tags: ["mindfulness", "meditación", "neurociencia", "estrés", "bienestar mental"],
    highlights: [
      "Nuevo bestseller 2024",
      "Pre-orden agotada en 48 horas",
      "Curso de 8 semanas incluido",
      "Audiolibro narrado por la autora",
    ],
  },
];
