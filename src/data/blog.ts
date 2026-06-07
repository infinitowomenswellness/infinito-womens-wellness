export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: number;
  image: string;
  featured?: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "como-equilibrar-hormonas-naturalmente",
    title: "Cómo equilibrar tus hormonas naturalmente: Guía completa 2024",
    excerpt:
      "Descubre los métodos más efectivos y respaldados por la ciencia para equilibrar tus hormonas sin medicamentos. Desde la alimentación hasta el manejo del estrés.",
    category: "Salud Hormonal",
    tags: ["hormonas", "salud femenina", "nutrición", "equilibrio hormonal"],
    date: "2024-11-15",
    readTime: 8,
    image: "/blog/hormonas.jpg",
    featured: true,
    content: `El equilibrio hormonal es fundamental para el bienestar femenino. Las hormonas regulan prácticamente todos los procesos de nuestro cuerpo: el sueño, el estado de ánimo, el metabolismo, la fertilidad y mucho más.

## ¿Por qué se desequilibran las hormonas?

Los desequilibrios hormonales pueden surgir por múltiples factores: estrés crónico, alimentación inadecuada, falta de sueño, exposición a toxinas ambientales y cambios naturales del ciclo de vida.

## 5 estrategias basadas en evidencia

### 1. Alimentación antiinflamatoria
Una dieta rica en vegetales de colores, grasas saludables y proteínas de calidad es la base del equilibrio hormonal. Los omega-3 del salmón salvaje, las semillas de lino y las nueces son especialmente beneficiosos.

### 2. Gestión del estrés
El cortisol elevado suprime la producción de progesterona y desequilibra el eje HPA. Prácticas como el yoga, la meditación y la respiración diafragmática son herramientas poderosas.

### 3. Sueño reparador
Durante el sueño profundo se producen y regulan numerosas hormonas. Prioriza 7-9 horas de sueño de calidad en un ambiente oscuro y fresco.

### 4. Movimiento inteligente
El ejercicio de alta intensidad puede elevar el cortisol si se realiza en exceso. Complementa con caminatas, yoga y entrenamiento de fuerza moderado adaptado a tu ciclo menstrual.

### 5. Reducción de disruptores endocrinos
Evita plásticos con BPA, pesticidas en alimentos, productos de cuidado personal con parabenos y ftalatos. Opta por productos naturales y orgánicos cuando sea posible.

## Señales de que tus hormonas necesitan atención

- Fatiga crónica a pesar de dormir bien
- Cambios de humor intensos o irritabilidad
- Aumento de peso sin cambios en la dieta
- Ciclos menstruales irregulares o dolorosos
- Problemas de piel como acné adulto
- Dificultad para concentrarse (brain fog)

Recuerda: siempre consulta con un profesional de la salud antes de realizar cambios significativos en tu estilo de vida o iniciar suplementación.`,
  },
  {
    id: "2",
    slug: "mindfulness-para-mujeres-ocupadas",
    title: "Mindfulness para mujeres ocupadas: 10 minutos que cambian todo",
    excerpt:
      "No necesitas horas de meditación. Estas prácticas de mindfulness de 10 minutos están diseñadas para mujeres con agendas llenas que quieren resultados reales.",
    category: "Mindfulness",
    tags: ["mindfulness", "meditación", "productividad", "bienestar mental"],
    date: "2024-11-08",
    readTime: 6,
    image: "/blog/mindfulness.jpg",
    content: `El mindfulness no es un lujo reservado para quienes tienen tiempo libre. Es una herramienta de supervivencia para las mujeres modernas que equilibran carreras, familias y proyectos personales.

## La ciencia detrás del mindfulness

Investigaciones de Harvard y la Universidad de Wisconsin muestran que apenas 8 semanas de práctica regular de mindfulness producen cambios estructurales en el cerebro: mayor densidad en la corteza prefrontal (responsable de la toma de decisiones) y reducción de la amígdala (el centro del miedo y el estrés).

## Práctica #1: La respiración 4-7-8 (4 minutos)
Inhala durante 4 segundos, retén 7 segundos, exhala durante 8 segundos. Activa el sistema nervioso parasimpático en cuestión de minutos.

## Práctica #2: Body scan express (5 minutos)
Recorre mentalmente tu cuerpo desde los pies hasta la cabeza, notando sensaciones sin juzgarlas. Ideal para hacer en el coche antes de entrar al trabajo.

## Práctica #3: La pausa STOP (1 minuto)
S - Stop (Para lo que estás haciendo)
T - Take a breath (Toma una respiración profunda)
O - Observe (Observa tus sensaciones, pensamientos y emociones)
P - Proceed (Continúa con mayor consciencia)

## Cómo integrar el mindfulness en tu día

El secreto no está en sesiones largas sino en momentos de consciencia frecuentes: mientras te cepillas los dientes, esperando el café, en el ascensor. La constancia supera la duración.`,
  },
  {
    id: "3",
    slug: "nutricion-ciclica-sincronizar-ciclo-menstrual",
    title: "Nutrición cíclica: Cómo sincronizar tu alimentación con tu ciclo",
    excerpt:
      "La nutrición cíclica es el enfoque más revolucionario en salud femenina. Aprende a comer según tu ciclo hormonal para maximizar energía, metabolismo y bienestar.",
    category: "Nutrición",
    tags: ["nutrición", "ciclo menstrual", "hormonas", "alimentación consciente"],
    date: "2024-10-28",
    readTime: 10,
    image: "/blog/nutricion-ciclica.jpg",
    featured: true,
    content: `La nutrición cíclica parte de una premisa simple pero revolucionaria: el cuerpo femenino no es un cuerpo masculino que menstrúa. Tiene sus propios ritmos, necesidades y capacidades que cambian a lo largo del mes.

## Las 4 fases del ciclo

### Fase menstrual (días 1-5)
El cuerpo necesita: hierro, zinc, magnesio y omega-3.
Alimentos estrella: lentejas, espinacas, chocolate negro 85%, salmón.

### Fase folicular (días 6-13)
Energía en ascenso. El cuerpo procesa mejor los carbohidratos y la estrogénica predomina.
Alimentos estrella: germinados, brócoli, pollo, quinoa, frutos del bosque.

### Fase ovulatoria (días 14-16)
Pico de energía y fuerza. Mayor capacidad de detoxificación.
Alimentos estrella: alcachofas, col, semillas de girasol, huevos, vegetales crucíferos.

### Fase lútea (días 17-28)
Mayor necesidad calórica (hasta 300 kcal adicionales). Cravings intensificados.
Alimentos estrella: batata, arroz integral, nueces, manzanas, legumbres.

## Beneficios documentados

Las mujeres que practican la nutrición cíclica reportan: reducción del síndrome premenstrual, mayor energía estable a lo largo del mes, mejor calidad del sueño y metabolismo más eficiente.`,
  },
  {
    id: "4",
    slug: "rutina-manana-mujer-exitosa",
    title: "La rutina matutina de 5 pasos que usan las mujeres más exitosas",
    excerpt:
      "Las mujeres más exitosas del mundo tienen algo en común: una rutina matutina poderosa. Descubre cómo diseñar la tuya en 5 pasos basados en neurociencia.",
    category: "Productividad",
    tags: ["rutina", "mañana", "productividad", "hábitos", "éxito femenino"],
    date: "2024-10-15",
    readTime: 7,
    image: "/blog/rutina-manana.jpg",
    content: `La diferencia entre una mañana reactiva y una mañana intencional puede cambiar completamente el rumbo de tu día, y en consecuencia, de tu vida.

## Por qué importa la rutina matutina

El cortisol alcanza su pico natural entre las 6-9am (Cortisol Awakening Response). Este período es neurológicamente óptimo para la toma de decisiones, el aprendizaje y el establecimiento de intenciones.

## Los 5 pasos

### 1. Hidratación intencional (5 min)
500ml de agua con limón y una pizca de sal del Himalaya. Reactiva el sistema linfático y el metabolismo.

### 2. Movimiento consciente (20 min)
No tiene que ser intenso. Yoga suave, estiramientos o una caminata son suficientes para activar el cerebro y reducir el cortisol.

### 3. Silencio y meditación (10 min)
El cerebro en estado alpha (meditación ligera) es más receptivo, creativo y menos reactivo.

### 4. Journaling de intención (10 min)
3 cosas por las que estás agradecida + 3 intenciones para el día + 1 acción prioritaria.

### 5. Nutrición de alto rendimiento (15 min)
Un desayuno rico en proteínas y grasas saludables estabiliza el azúcar en sangre durante toda la mañana.

Total: 60 minutos que cambian todo.`,
  },
  {
    id: "5",
    slug: "autocuidado-verdadero-vs-superficial",
    title: "Autocuidado real vs. superficial: La diferencia que nadie te cuenta",
    excerpt:
      "Los baños de burbujas y las velas aromáticas son lindos, pero no son autocuidado real. Descubre qué es el autocuidado profundo y cómo practicarlo.",
    category: "Bienestar",
    tags: ["autocuidado", "bienestar", "salud mental", "límites", "autosuficiencia"],
    date: "2024-10-01",
    readTime: 5,
    image: "/blog/autocuidado.jpg",
    content: `El autocuidado se ha convertido en una industria millonaria que vende burbujas, velas y faciales como si fueran la solución a nuestro agotamiento. Pero el verdadero autocuidado es mucho más profundo y, a veces, mucho menos instagrameable.

## El autocuidado superficial

Mascarillas faciales, baños de sales, compras terapéuticas, series de Netflix. Nada está mal con esto, pero no resuelve las causas raíz del agotamiento femenino.

## El autocuidado real

### Poner límites (aunque incomode)
Decir no sin culpa. Proteger tu tiempo y energía de personas y situaciones que te drenan.

### Procesar emociones difíciles
La terapia, el journaling profundo, las conversaciones difíciles que llevas posponiendo.

### Dejar de postergarte
Ir al médico cuando lo necesitas. Hacer esa revisión que llevas meses evitando.

### Rediseñar tu vida
Si estás crónicamente exhausta, quizás el problema no es que necesitas más velas, sino que necesitas cambiar algo estructural en tu vida.

### Invertir en tu crecimiento
Terapia, coaching, educación. Las cosas que te hacen crecer como persona.

## La pregunta clave

¿Esto que estoy haciendo me ayuda a escapar de mi vida o a construir una mejor?`,
  },
  {
    id: "6",
    slug: "sueño-femenino-guia-completa",
    title: "Guía completa del sueño femenino: Por qué dormimos diferente",
    excerpt:
      "El sueño femenino tiene características únicas que los estudios durante décadas ignoraron. Aprende a optimizar tu descanso con estrategias específicas para mujeres.",
    category: "Sueño",
    tags: ["sueño", "descanso", "hormonas", "salud femenina", "melatonina"],
    date: "2024-09-20",
    readTime: 9,
    image: "/blog/sueno.jpg",
    content: `Durante décadas, los estudios sobre el sueño se realizaron casi exclusivamente con sujetos masculinos. El resultado: millones de mujeres con trastornos del sueño que no encajan en los "estándares" diseñados para hombres.

## Las diferencias son reales

Las mujeres tienen ciclos de sueño de 23 horas (versus 24 de los hombres), lo que las hace naturalmente madrugar más. El insomnio afecta a las mujeres un 40% más que a los hombres. Las hormonas impactan directamente la arquitectura del sueño.

## El ciclo hormonal y el sueño

- **Fase folicular**: Sueño más profundo y reparador
- **Ovulación**: Temperatura corporal elevada puede fragmentar el sueño
- **Fase lútea**: Mayor insomnio pre-menstrual
- **Menstruación**: El dolor puede interrumpir el sueño

## Estrategias específicas para mujeres

### Regulación térmica
El cuerpo femenino es más sensible a la temperatura. Una habitación a 18-20°C es óptima.

### Timing de la progesterona
La progesterona tiene efectos sedantes naturales. En la fase lútea, esto puede usarse a tu favor.

### Manejo del estrés pre-menstrual
El estrés amplifica el insomnio premenstrual. Las técnicas de relajación son cruciales en los días 20-28.

### Suplementación consciente
Magnesio glicinato, L-teanina y ashwagandha son los suplementos más respaldados por la ciencia para el sueño femenino.`,
  },
  {
    id: "7",
    slug: "como-superar-burnout-femenino",
    title: "Burnout femenino: Señales tempranas y cómo recuperarse",
    excerpt:
      "El burnout femenino tiene síntomas distintos al masculino y suele ser más difícil de detectar. Aprende a identificarlo y a recuperarte con un plan estructurado.",
    category: "Salud Mental",
    tags: ["burnout", "estrés", "recuperación", "salud mental", "agotamiento"],
    date: "2024-09-10",
    readTime: 8,
    image: "/blog/burnout.jpg",
    content: `El burnout femenino rara vez llega con señales de neón. Llega silenciosamente, disfrazado de "soy solo un poco cansada" hasta que ya no puedes ignorarlo.

## Por qué las mujeres son más vulnerables

La "doble carga" (trabajo + hogar), el perfeccionismo aprendido, la dificultad para pedir ayuda y los ciclos hormonales que amplifican el estrés hacen que las mujeres sean especialmente vulnerables al burnout.

## Las 5 etapas del burnout femenino

1. **Entusiasmo** → Sobrecarga voluntaria
2. **Estancamiento** → Inicio de frustración
3. **Frustración** → Primeros síntomas físicos
4. **Apatía** → Desconexión emocional
5. **Desesperación** → Burnout completo

## Señales de alerta tempranas

- Dificultad para dormir aunque estés agotada
- Pérdida de placer en actividades que antes disfrutabas
- Irritabilidad desproporcionada
- Sensación de "ir a través de los movimientos"
- Síntomas físicos recurrentes (jaquecas, tensión, digestión)

## Plan de recuperación en 4 fases

### Fase 1: Reconocer y parar (semana 1-2)
Admitir que estás en burnout es el primer paso. Reduce compromisos no esenciales.

### Fase 2: Recuperación básica (semana 3-6)
Sueño prioritario, nutrición básica, movimiento suave.

### Fase 3: Rediseño (mes 2-3)
Identificar las causas raíz. ¿Qué cambios estructurales son necesarios?

### Fase 4: Nuevo equilibrio (mes 4+)
Construir sistemas sostenibles. Aprender a decir no.`,
  },
  {
    id: "8",
    slug: "inteligencia-emocional-liderazgo-femenino",
    title: "Inteligencia emocional: La ventaja oculta del liderazgo femenino",
    excerpt:
      "Las mujeres tienen una ventaja natural en inteligencia emocional. Descubre cómo potenciar esta habilidad para el liderazgo, las relaciones y el bienestar personal.",
    category: "Liderazgo",
    tags: ["inteligencia emocional", "liderazgo femenino", "empatía", "autoconciencia"],
    date: "2024-08-25",
    readTime: 7,
    image: "/blog/ie-liderazgo.jpg",
    content: `Durante años, la sensibilidad y la empatía femeninas fueron catalogadas como "debilidades" en el mundo profesional. La neurociencia moderna ha demostrado exactamente lo contrario.

## La ciencia de la IE femenina

Los estudios del Dr. Daniel Goleman y del Consortium for Research on Emotional Intelligence muestran consistentemente que las mujeres puntúan más alto en empatía, consciencia social y gestión de relaciones.

## Los 5 componentes de la IE

1. **Autoconciencia**: Reconocer tus propias emociones
2. **Autorregulación**: Gestionar tus respuestas emocionales
3. **Motivación intrínseca**: Actuar desde valores internos
4. **Empatía**: Reconocer las emociones de otros
5. **Habilidades sociales**: Gestionar relaciones efectivamente

## Cómo potenciar tu IE

### Práctica de la pausa
Antes de reaccionar, toma 3 respiraciones. Este pequeño espacio cambia todo.

### Journaling emocional
Nominar las emociones las debilita. Escribe sobre lo que sientes.

### Escucha activa
Escuchar para entender, no para responder. La diferencia es enorme.

### Cultiva la curiosidad, no el juicio
Frente a comportamientos que no entiendes: ¿Qué habrá detrás de esto?`,
  },
  {
    id: "9",
    slug: "microbioma-intestinal-salud-femenina",
    title: "Tu microbioma: El universo invisible que controla tu salud",
    excerpt:
      "El microbioma intestinal es considerado el 'segundo cerebro'. Para las mujeres, cuidarlo es especialmente crucial. Guía completa basada en la ciencia más reciente.",
    category: "Nutrición",
    tags: ["microbioma", "intestino", "probióticos", "salud digestiva", "inflamación"],
    date: "2024-08-12",
    readTime: 9,
    image: "/blog/microbioma.jpg",
    content: `Tienes más bacterias en tu intestino que células en todo tu cuerpo. Este ecosistema de 38 billones de microorganismos influye en tu estado de ánimo, tu sistema inmune, tus hormonas y hasta tu peso.

## El eje intestino-cerebro-hormonas

La conexión entre el intestino y el cerebro es bidireccional a través del nervio vago. El 95% de la serotonina (la hormona del bienestar) se produce en el intestino. Un microbioma desequilibrado impacta directamente la salud mental.

## Factores que dañan el microbioma

- Antibióticos (necesarios a veces, pero con impacto)
- Alimentación ultra-procesada
- Estrés crónico
- Falta de fibra
- Alcohol en exceso

## Estrategias para nutrir tu microbioma

### Fibra diversa (30 variedades de plantas a la semana)
Cada tipo de fibra alimenta diferentes cepas bacterianas. La diversidad es clave.

### Alimentos fermentados
Kéfir, kombucha, chucrut, miso, tempeh. Son fuentes naturales de probióticos.

### Polifenoles
Blueberries, té verde, aceite de oliva, chocolate negro. Son prebióticos naturales.

### Gestión del estrés
El estrés crónico daña la barrera intestinal. El mindfulness literalmente cuida tu microbioma.

## Test del microbioma

Compañías como Viome o Gut Zoomer ofrecen análisis detallados del microbioma que pueden personalizar tus estrategias.`,
  },
  {
    id: "10",
    slug: "yoga-femenino-beneficios",
    title: "Yoga para mujeres: Más allá de la flexibilidad",
    excerpt:
      "El yoga tiene beneficios específicos para la salud femenina que van mucho más allá de la flexibilidad. Desde la regulación hormonal hasta la salud mental.",
    category: "Movimiento",
    tags: ["yoga", "movimiento", "hormonas", "flexibilidad", "salud mental"],
    date: "2024-07-30",
    readTime: 6,
    image: "/blog/yoga.jpg",
    content: `El yoga lleva 5,000 años evolucionando. Y las investigaciones modernas están confirmando lo que los yogis antiguos ya sabían: es una de las prácticas más completas para el bienestar humano, especialmente femenino.

## Por qué el yoga es especialmente poderoso para mujeres

Los estilos de yoga sincronizados con el ciclo menstrual pueden reducir los síntomas del SPM hasta un 40%. La práctica regular equilibra el cortisol, la hormona del estrés, y tiene efectos positivos documentados sobre el eje HPG (hipotálamo-hipófisis-gónadas).

## Yoga según tu ciclo

### Menstruación: Yin yoga y poses restaurativas
Poses de suelo, apoyadas, poses de inversión ligeras. Respeta el proceso de limpieza.

### Fase folicular: Vinyasa y flows dinámicos
Aprovecha la energía ascendente. Prueba poses que requieren fuerza y equilibrio.

### Ovulación: Clases más intensas
El pico hormonal te da mayor fuerza y flexibilidad. Ideal para flows desafiantes.

### Fase lútea: Hatha y yin
Prácticas más lentas y conscientes que honran la necesidad de introspección.

## Beneficios respaldados por la ciencia

- Reducción del 30% en síntomas del SPM (Journal of Alternative Medicine)
- Mejora significativa en calidad del sueño
- Reducción de cortisol equivalente a terapia cognitiva
- Mayor autocompasión y bienestar subjetivo`,
  },
  {
    id: "11",
    slug: "relaciones-toxicas-senales-salir",
    title: "Relaciones que drenan: 7 señales y cómo liberarte",
    excerpt:
      "No todas las relaciones que nos hacen daño son obvias. Aprende a identificar los patrones sutiles de las relaciones que drenan tu energía y bienestar.",
    category: "Relaciones",
    tags: ["relaciones", "límites", "salud emocional", "comunicación", "autoestima"],
    date: "2024-07-15",
    readTime: 7,
    image: "/blog/relaciones.jpg",
    content: `Algunas relaciones nos vacían sin que nos demos cuenta. No siempre hay gritos o manipulación obvia. A veces es solo una sensación persistente de agotamiento después de estar con cierta persona.

## Las 7 señales

1. **Sientes que caminas sobre cáscara de huevo** — Calibrando constantemente tu comportamiento para evitar conflictos

2. **Tu energía desciende después de interactuar** — El contacto te deja agotada, no energizada

3. **Tus necesidades siempre quedan en segundo lugar** — La relación es sistemáticamente unilateral

4. **Gaslight frecuente** — "Eso nunca pasó", "Estás exagerando", "Eres muy sensible"

5. **Crítica disfrazada de humor** — Comentarios hirientes presentados como bromas

6. **Tu crecimiento amenaza la relación** — La otra persona se incomoda cuando avanzas

7. **Sientes que debes ser menos para que ellos sean más**

## El proceso de liberación

### Paso 1: Nombrar
Reconocer el patrón sin justificarlo.

### Paso 2: Establecer límites
Comunicar claramente lo que es y no es aceptable.

### Paso 3: Evaluar la respuesta
Una persona saludable respetará tus límites. Una persona tóxica los atacará.

### Paso 4: Tomar decisiones desde la claridad
A veces el límite es la distancia o el fin de la relación.

Recuerda: salir de una relación dañina —sea de pareja, familia o amistad— puede requerir apoyo profesional. No tienes que hacerlo sola.`,
  },
  {
    id: "12",
    slug: "menopausia-transicion-poder",
    title: "Menopausia: Transformando la narrativa del 'fin' en comienzo",
    excerpt:
      "La menopausia no es el final de nada. Es una transición poderosa que puede ser vivida con vitalidad, claridad y plenitud. Guía integral basada en la ciencia.",
    category: "Salud Hormonal",
    tags: ["menopausia", "climaterio", "hormonas", "perimenopausia", "bienestar femenino"],
    date: "2024-07-01",
    readTime: 10,
    image: "/blog/menopausia.jpg",
    content: `La cultura occidental ha secuestrado la narrativa de la menopausia, reduciéndola a sofocones, sequedad y el fin de la feminidad. Las culturas que honran a las mujeres mayores tienen tasas significativamente menores de síntomas de la menopausia. Esto no es coincidencia.

## La ciencia real de la menopausia

La menopausia es una transición hormonal, no una enfermedad. El declive de estrógenos, progesterona y testosterona es natural y evolutivo. Los síntomas son reales pero en gran parte manejables.

## Las 3 fases

**Perimenopausia** (40-51 años aprox.): Los ciclos se vuelven irregulares. Síntomas como sofocos, cambios de humor y trastornos del sueño comienzan.

**Menopausia** (1 año sin menstruación): El promedio de edad es 51 años.

**Postmenopausia**: Los síntomas se estabilizan. Muchas mujeres reportan mayor claridad, libertad y poder.

## Manejo natural de los síntomas

### Nutrición
- Fitoestrógenos: soja fermentada, lino, legumbres
- Calcio y vitamina D para la densidad ósea
- Reducir alcohol, azúcar y cafeína (amplifican sofocos)

### Movimiento
- Entrenamiento de fuerza: esencial para la densidad ósea y la composición corporal
- Yoga para el equilibrio hormonal
- Caminatas para la salud cardiovascular

### Suplementación (siempre con supervisión médica)
- Maca para el equilibrio hormonal
- Magnesio para el sueño
- Vitamina D3+K2 para huesos

## Terapia Hormonal Sustitutiva (THS)

Para síntomas severos, la THS bioidentical puede ser una opción valiosa. Consulta con un ginecólogo especializado en menopausia.`,
  },
  {
    id: "13",
    slug: "finanzas-bienestar-dinero-mujeres",
    title: "Bienestar financiero femenino: Porque el dinero también es salud",
    excerpt:
      "El estrés financiero es una de las principales causas de mala salud en las mujeres. Aprende a construir una relación sana con el dinero desde el bienestar.",
    category: "Bienestar Integral",
    tags: ["finanzas", "dinero", "estrés financiero", "bienestar", "independencia"],
    date: "2024-06-20",
    readTime: 8,
    image: "/blog/finanzas.jpg",
    content: `La APA (American Psychological Association) reporta que el dinero es la principal fuente de estrés en los adultos. Para las mujeres, esto se amplifica por la brecha salarial, las interrupciones de carrera y el menor acceso histórico a la educación financiera.

## La conexión dinero-bienestar

El estrés financiero crónico eleva el cortisol, suprime el sistema inmune, deteriora el sueño y puede derivar en ansiedad y depresión. La seguridad financiera, por otro lado, activa el sistema nervioso parasimpático y contribuye directamente al bienestar.

## Reescribir tu historia con el dinero

Muchas de nuestras creencias sobre el dinero se forman en la infancia y operan de manera inconsciente. Explorar estas creencias es el primer paso:
- ¿Qué mensajes recibiste sobre el dinero en tu familia?
- ¿El dinero es abundante o escaso en tu mente?
- ¿Te sientes merecedora de prosperidad?

## 5 pilares del bienestar financiero femenino

1. **Fondo de emergencia**: 3-6 meses de gastos en cuenta separada
2. **Inversión para el futuro**: Pensión, fondos indexados, activos
3. **Seguros adecuados**: Salud, vida, discapacidad
4. **Ingresos múltiples**: Reducir dependencia de una sola fuente
5. **Educación continua**: La mejor inversión es en ti misma

## Recursos recomendados

Libros: "Mujeres y Dinero" de Suze Orman, "La Psicología del Dinero" de Morgan Housel. Comunidades: grupos de inversión para mujeres, círculos de ahorro femeninos.`,
  },
  {
    id: "14",
    slug: "creatividad-bienestar-femenino",
    title: "La creatividad como medicina: Cómo crear para sanar",
    excerpt:
      "La creatividad no es solo para artistas. Es una necesidad humana profunda que, cuando se reprime, genera angustia. Descubre cómo cultivarla como práctica de bienestar.",
    category: "Bienestar",
    tags: ["creatividad", "arteterapia", "expresión", "bienestar", "sanación"],
    date: "2024-06-05",
    readTime: 6,
    image: "/blog/creatividad.jpg",
    content: `Brené Brown, en su investigación con miles de personas, encontró que todos los sujetos que describían su vida como significativa compartían una característica: tenían alguna forma de expresión creativa.

## La ciencia de la creatividad sanadora

El acto de crear activa el córtex prefrontal y el sistema de recompensa simultáneamente. Durante la creación, el cerebro entra en un estado de "flow" similar a la meditación: reducción del cortisol, aumento de dopamina y mayor integración hemisférica.

## Por qué nos desconectamos de la creatividad

La educación tradicional premia la "respuesta correcta" sobre la exploración. Los roles femeninos tradicionales dejan poco espacio para la expresión personal. La cultura de la productividad convierte todo en "trabajo".

## Formas de recuperar tu creatividad

### Journaling sin censura
Julia Cameron llama a esto "morning pages": 3 páginas manuscritas al despertar, sin editar, sin releer. Pure stream of consciousness.

### Arteterapia
No necesitas talento. El proceso importa más que el resultado. Pintar, moldear arcilla, hacer collage.

### Danza libre
El movimiento espontáneo es una de las formas más directas de expresión creativa. Sin coreografía, sin reglas.

### Cocina como arte
Experimentar sin receta, combinar sabores, presentar con intención.

### Fotografía contemplativa
No para redes sociales. Para capturar lo que llama tu atención.`,
  },
  {
    id: "15",
    slug: "proposito-vida-encontrar",
    title: "Encontrar tu propósito: El mapa que nadie te dio",
    excerpt:
      "El ikigai japonés, el dharma védico y la psicología positiva moderna convergen en una verdad: vivir con propósito transforma la salud. Aprende a encontrar el tuyo.",
    category: "Crecimiento Personal",
    tags: ["propósito", "ikigai", "sentido de vida", "valores", "vocación"],
    date: "2024-05-20",
    readTime: 8,
    image: "/blog/proposito.jpg",
    featured: true,
    content: `Victor Frankl, superviviente del Holocausto y fundador de la logoterapia, observó que quienes mantenían un sentido de propósito sobrevivían en condiciones que mataban a otros. El propósito no es un lujo. Es una necesidad biológica.

## La ciencia del propósito

Estudios longitudinales del British Medical Journal muestran que las personas con alto sentido de propósito tienen:
- 23% menos riesgo de muerte prematura
- Telómeros más largos (asociados a longevidad celular)
- Mayor volumen en el hipocampo (memoria y aprendizaje)
- Menor inflamación sistémica

## Los 4 círculos del ikigai

El concepto japonés de ikigai (razón de ser) emerge de la intersección de:
1. **Lo que amas** (pasión)
2. **En lo que eres buena** (misión)
3. **Lo que el mundo necesita** (vocación)
4. **Por lo que te pueden pagar** (profesión)

## Ejercicios para encontrar tu propósito

### La pregunta de los 5 "porqués"
Elige algo que hagas con naturalidad. Pregunta "¿por qué?" cinco veces consecutivas. Llegarás a algo muy profundo.

### La carta de tu yo del futuro
Escribe una carta de tu yo de 80 años a tu yo actual. ¿Qué lamentaría? ¿Qué valoraría?

### El inventario de energía
Durante una semana, anota qué actividades te dan energía y cuáles te la quitan. Los patrones revelan mucho.

### La pregunta de la herencia
¿Qué quieres que digan de ti cuando ya no estés?

El propósito no se encuentra, se construye. Y se construye en la intersección entre quién eres y a qué le dices sí.`,
  },
  {
    id: "16",
    slug: "respiracion-herramienta-bienestar",
    title: "La respiración como medicina: Técnicas avanzadas de breathwork",
    excerpt:
      "El breathwork está respaldado por la ciencia como una de las herramientas más poderosas para regular el sistema nervioso, la salud mental y hasta la inflamación.",
    category: "Mindfulness",
    tags: ["respiración", "breathwork", "sistema nervioso", "ansiedad", "meditación"],
    date: "2024-05-05",
    readTime: 7,
    image: "/blog/respiracion.jpg",
    content: `Controlamos conscientemente pocas funciones corporales. La respiración es la más poderosa que tenemos. A través de ella, podemos influir directamente en el sistema nervioso autónomo, la frecuencia cardíaca, la presión arterial y el estado mental.

## Por qué la respiración es tan poderosa

El nervio vago conecta el cerebro con los pulmones, el corazón y el intestino. La respiración lenta y profunda activa este nervio, poniendo en marcha el sistema nervioso parasimpático (descanso y digestión) y frenando el simpático (lucha o huida).

## Técnicas por objetivo

### Para la ansiedad aguda: Respiración en caja (Box Breathing)
4 segundos inhalar → 4 retener → 4 exhalar → 4 retener. Repite 4-8 ciclos. Usada por los Navy SEALs.

### Para el sueño: Respiración 4-7-8
Inhalar 4s → Retener 7s → Exhalar 8s. La exhalación larga activa el nervio vago.

### Para la energía: Kapalabhati (Respiración del fuego)
Inhalaciones pasivas, exhalaciones cortas y fuertes por la nariz. Activa el sistema simpático de manera controlada.

### Para el procesamiento emocional: Respiración holotrópica
Sesiones de 1-2 horas de respiración conectada. Puede inducir estados alterados de consciencia con valor terapéutico. Solo con instructores certificados.

### Para la práctica diaria: Coherencia cardíaca
5 segundos de inhalaión, 5 de exhalación. 5 minutos. Tres veces al día. Transforma el HRV (Heart Rate Variability).`,
  },
  {
    id: "17",
    slug: "comunidad-femenina-importancia",
    title: "Por qué las mujeres necesitamos tribu: La ciencia de la comunidad femenina",
    excerpt:
      "La investigación de UCLA reveló que las mujeres tienen una respuesta al estrés única: tend-and-befriend. Descubre por qué la comunidad femenina es medicina.",
    category: "Relaciones",
    tags: ["comunidad", "amistad femenina", "sororidad", "apoyo social", "bienestar"],
    date: "2024-04-20",
    readTime: 6,
    image: "/blog/comunidad.jpg",
    content: `Durante décadas, el modelo de respuesta al estrés fue el clásico "lucha o huida". Un modelo basado en estudios realizados casi exclusivamente con hombres. En 2000, la Dra. Shelley Taylor de UCLA reveló algo transformador: las mujeres tienen una respuesta al estrés diferente.

## Tend-and-befriend: La respuesta femenina al estrés

Bajo estrés, las mujeres liberan oxitocina (la hormona del vínculo) además de adrenalina. Esta combinación las lleva a cuidar de sus hijos y buscar conexión con otras mujeres. Esta respuesta evolutiva tiene un poderoso efecto calmante.

## La ciencia de la amistad femenina

Las mujeres con fuertes redes de amistad femenina tienen:
- 45% más probabilidad de sobrevivir a un cáncer de mama (Harvard)
- Menor riesgo de demencia en la vejez
- Presión arterial más baja
- Mayor longevidad en general

## Por qué se nos hace difícil

La cultura competitiva, el "girl boss" aislado, la escasez percibida de éxito, las heridas de traición pasadas, y el poco tiempo que dejamos para las amistades.

## Cómo construir tribu

### Sé la iniciadora
No esperes que te inviten. Invita tú.

### Prioriza la profundidad sobre la cantidad
3 amigas que te conocen de verdad valen más que 300 conocidas.

### Comunidades de interés compartido
Grupos de lectura, clases de yoga, círculos de mujeres, programas de desarrollo.

### Vulnerabilidad como pegamento
La vulnerabilidad auténtica crea vínculos profundos. Brené Brown dixit.`,
  },
  {
    id: "18",
    slug: "detox-digital-para-mujeres",
    title: "Detox digital femenino: Recupera tu atención, energía y paz mental",
    excerpt:
      "Las mujeres pasan en promedio 7 horas diarias frente a pantallas. Esto tiene consecuencias directas en hormonas, sueño y bienestar mental. Plan de detox de 7 días.",
    category: "Bienestar",
    tags: ["detox digital", "redes sociales", "dopamina", "atención", "descanso mental"],
    date: "2024-04-05",
    readTime: 7,
    image: "/blog/detox-digital.jpg",
    content: `El smartphone promedio recibe 96 notificaciones al día. Cada notificación interrumpe el flujo mental y activa el eje del estrés. Multiplicado por 365 días... el impacto en nuestra salud es enorme.

## Cómo el exceso digital afecta a las mujeres específicamente

Las redes sociales están diseñadas para activar la comparación social, que es especialmente intensa en mujeres (investigación de Pew Research). La exposición a imágenes de cuerpos "perfectos" eleva el cortisol y disminuye la autoestima en cuestión de minutos.

## El plan de detox de 7 días

### Día 1-2: Auditoría
Revisa el screen time. Identifica qué apps consumen más tiempo y qué emociones generan.

### Día 3-4: Desactivación
Desactiva TODAS las notificaciones excepto llamadas y mensajes urgentes.

### Día 5: Zonas sin pantalla
Comedor, dormitorio y primer/última hora del día: sin pantallas.

### Día 6: Día analógico
Un día completo sin redes sociales. Lee un libro físico, sal a caminar, llama a alguien.

### Día 7: Diseño intencional
Decide qué apps y cuánto tiempo de manera consciente. Herramientas: AppBlock, One Sec, Forest.

## Señales de que necesitas el detox

- Revisar el móvil es lo primero y último que haces cada día
- Sientes ansiedad cuando no tienes el teléfono cerca
- Comparas tu vida con lo que ves en redes frecuentemente
- Tienes dificultad para concentrarte por más de 20 minutos`,
  },
  {
    id: "19",
    slug: "ayuno-intermitente-mujeres",
    title: "Ayuno intermitente para mujeres: Lo que nadie te dice",
    excerpt:
      "El ayuno intermitente no funciona igual en mujeres que en hombres. Descubre las diferencias hormonales y cómo adaptar el protocolo a tu ciclo para obtener resultados reales.",
    category: "Nutrición",
    tags: ["ayuno intermitente", "ciclo menstrual", "metabolismo", "nutrición femenina"],
    date: "2024-03-20",
    readTime: 8,
    image: "/blog/ayuno.jpg",
    content: `La mayoría de estudios sobre ayuno intermitente se han realizado en hombres. Los pocos estudios en mujeres muestran resultados mixtos. La razón: el sistema reproductivo femenino es extremadamente sensible a las señales de disponibilidad de energía.

## Por qué el ayuno afecta diferente a las mujeres

El hipotálamo femenino es más sensible al estrés calórico que el masculino. El ayuno prolongado puede elevar el cortisol y GnRH (hormona liberadora de gonadotropinas), potencialmente afectando la función ovulatoria.

## Lo que la investigación real dice

Para mujeres sanas sin historial de trastornos alimentarios ni condiciones hormonales, períodos de ayuno de 12-14 horas pueden ser seguros y beneficiosos. Los ayunos más largos (16+ horas) requieren más precaución.

## Protocolos adaptados para mujeres

### El 12:12 (la opción más segura)
12 horas de alimentación, 12 de ayuno. Básicamente no comer después de las 8pm y antes de las 8am.

### El 14:10 cíclico
Ayuno de 14 horas en las fases folicular y ovulatoria. Reducir a 12:12 en fase lútea y menstruación.

### Lo que debes EVITAR
- Ayunos de 16+ horas si tienes ciclos irregulares
- Ayunar durante la menstruación
- Combinar ayuno con ejercicio intenso en ayunas

## Señales de alerta

- Ciclos irregulares o ausentes
- Pérdida de cabello excesiva
- Fatiga extrema
- Cambios de humor intensos
Si experimentas alguno de estos síntomas, suspende el ayuno.`,
  },
  {
    id: "20",
    slug: "gratitud-neurociencia-bienestar",
    title: "La neurociencia de la gratitud: Cómo un diario cambia tu cerebro",
    excerpt:
      "La gratitud no es solo una actitud positiva. Es una práctica neurológica que literalmente recablea el cerebro hacia el bienestar. La ciencia es contundente.",
    category: "Mindfulness",
    tags: ["gratitud", "neurociencia", "bienestar", "journaling", "hábitos"],
    date: "2024-03-05",
    readTime: 5,
    image: "/blog/gratitud.jpg",
    content: `El Dr. Robert Emmons de UC Davis lleva 20 años investigando la gratitud. Sus conclusiones son inequívocas: la práctica regular de gratitud produce cambios medibles en el cerebro, la salud física y el bienestar subjetivo.

## Qué pasa en el cerebro con la gratitud

La gratitud activa el hipocampo y la amígdala regulando el estrés, el miedo y el dolor. Libera dopamina y serotonina. Inhibe el cortisol. Activa el córtex prefrontal.

Con la práctica regular, el cerebro literalmente desarrolla nuevas conexiones que hacen más fácil notar lo positivo. Es neuroplasticidad en acción.

## Los resultados documentados

Personas que mantienen diarios de gratitud reportan:
- 25% mejor calidad del sueño
- Menos síntomas de enfermedad
- Mayor sensación de bienestar
- Más empatía y menos agresividad
- Relaciones más satisfactorias

## Cómo practicar la gratitud efectivamente

### No cantidad, sino especificidad
"Estoy agradecida por cómo mi amiga Ana me llamó ayer cuando supo que estaba triste" > "Estoy agradecida por mis amigos".

### El timing importa
Antes de dormir activa el descanso reparador. Por la mañana establece el tono del día.

### Varía las entradas
Agradecida por lo mismo cada día produce habitualización. Busca cosas nuevas.

### Escribe sobre personas
La gratitud hacia personas específicas es más poderosa que hacia situaciones abstractas.

### La carta de gratitud
Una vez al mes, escribe una carta de gratitud a alguien importante en tu vida. Léela en persona si puedes.`,
  },
];

export const BLOG_CATEGORIES = [
  "Todos",
  "Salud Hormonal",
  "Mindfulness",
  "Nutrición",
  "Productividad",
  "Bienestar",
  "Sueño",
  "Salud Mental",
  "Liderazgo",
  "Movimiento",
  "Relaciones",
  "Bienestar Integral",
  "Crecimiento Personal",
];
