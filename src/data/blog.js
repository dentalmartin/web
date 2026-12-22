// Artículos del blog. Estructura de cada artículo:
//   respuesta → respuesta corta al principio (la que busca Google)
//   secciones → { id, titulo, bloques }; cada bloque es { p }, { ul }, { tabla: { columnas, filas } } o { consulta: { pregunta, respuesta } }
//   faqs      → preguntas frecuentes (salen también como datos estructurados)

import DESDE_NOTION from "./blog-notion.json" with { type: "json" };

// Las pestañas solo aparecen si hay algún artículo de esa categoría.
const TODAS_LAS_CATEGORIAS = [
  { id: "ortodoncia", nombre: "Ortodoncia" },
  { id: "implantes", nombre: "Implantes" },
  { id: "protesis", nombre: "Prótesis" },
  { id: "estetica", nombre: "Estética" },
  { id: "peques", nombre: "Peques" },
  { id: "salud", nombre: "Salud dental" },
];

// Artículos con borrador: true solo se ven en local (npm run dev): no se publican hasta que la clínica los apruebe.
const TODOS_LOS_POSTS = [
  {
    slug: "cuanto-dura-ortodoncia-invisible",
    titulo: "¿Cuánto dura un tratamiento de ortodoncia invisible?",
    cat: "ortodoncia",
    catNombre: "Ortodoncia",
    autor: "dra-angela-martin",
    fecha: "2026-11-01",
    minutos: 5,
    resumen: "Plazos reales, de qué dependen y qué puedes hacer tú para no alargarlo.",
    seo: {
      titulo: "¿Cuánto dura la ortodoncia invisible? | Dental Martín",
      descripcion: "Cuánto dura un tratamiento con Invisalign, de qué depende y qué puedes hacer para no alargarlo. Lo explica la Dra. Ángela Martín (Valencia).",
    },
    respuesta:
      "Depende de cuánto tengan que moverse los dientes. Los casos sencillos pueden resolverse en unos seis meses y los más complejos superan el año. En la primera visita, con la simulación 3D, te damos un plazo estimado por escrito.",
    tratamiento: "ortodoncia-invisible",
    secciones: [
      {
        id: "plazos",
        titulo: "Plazos orientativos",
        bloques: [
          { p: "Cada boca es distinta. Esta tabla sirve para hacerse una idea, no para sustituir una valoración." },
          {
            tabla: {
              columnas: ["Tipo de caso", "Qué se corrige", "Plazo orientativo"],
              filas: [
                ["Sencillo", "Pequeños apiñamientos o espacios", "4–6 meses"],
                ["Moderado", "Apiñamiento más marcado, mordida", "6–12 meses"],
                ["Complejo", "Varios problemas a la vez", "12–18 meses o más"],
              ],
            },
          },
        ],
      },
      {
        id: "depende",
        titulo: "De qué depende",
        bloques: [
          {
            ul: [
              "Cuánto tienen que moverse los dientes y en qué dirección.",
              "Cómo encaja la mordida.",
              "La edad y la salud de las encías y el hueso.",
              "Si hace falta algún tratamiento antes, como una limpieza o un empaste.",
            ],
          },
        ],
      },
      {
        id: "tu-parte",
        titulo: "Lo que depende de ti",
        bloques: [
          { p: "La ortodoncia invisible funciona si los alineadores están puestos. Ese es el punto clave." },
          {
            tabla: {
              columnas: ["Hábito", "Por qué importa"],
              filas: [
                ["Llevarlos 20–22 horas al día", "Si no están puestos, los dientes no se mueven."],
                ["Cambiar de juego cuando toca", "Cada alineador está pensado para un momento concreto del plan."],
                ["No saltarse revisiones", "Así corregimos a tiempo cualquier desvío."],
              ],
            },
          },
          {
            consulta: {
              pregunta: "Si un día me olvido de ponérmelos, ¿tengo que empezar de nuevo?",
              respuesta: "No. Un despiste puntual no echa a perder el tratamiento. Vuelve a ponértelos y, si ha pasado más de un día, escríbenos y te decimos qué hacer.",
            },
          },
        ],
      },
      {
        id: "despues",
        titulo: "Después del tratamiento",
        bloques: [
          { p: "Al terminar, los dientes tienden a volver a su sitio. Por eso llevarás un retenedor. Te explicamos cuál y durante cuánto tiempo." },
        ],
      },
    ],
    faqs: [
      { q: "¿Cuánto tiempo al día hay que llevar los alineadores?", a: "Entre 20 y 22 horas. Solo te los quitas para comer, beber algo que no sea agua y lavarte los dientes." },
      { q: "¿Se puede acortar el tratamiento?", a: "Lo que más ayuda es llevarlos el tiempo indicado y no saltarse revisiones. Así el plan avanza como está previsto." },
      { q: "¿Qué pasa al terminar?", a: "Llevarás un retenedor para que los dientes no vuelvan a moverse. Te explicamos cómo y cuánto tiempo." },
      { q: "¿Duele?", a: "Al cambiar de alineador puedes notar presión uno o dos días. Es la señal de que los dientes se están moviendo." },
    ],
  },
  {
    slug: "primera-visita-dentista-ninos",
    titulo: "¿Cuándo llevar a los peques al dentista por primera vez?",
    cat: "peques",
    catNombre: "Peques",
    autor: null,
    fecha: "2026-11-01",
    minutos: 4,
    resumen: "La edad, qué se hace en la primera visita y cómo prepararla en casa.",
    seo: {
      titulo: "Primera visita al dentista de los niños | Dental Martín",
      descripcion: "A qué edad llevar a los niños al dentista, qué se hace en la primera visita y cómo prepararla para que vengan tranquilos. Dental Martín, Valencia.",
    },
    respuesta:
      "Con la salida del primer diente o, como tarde, al cumplir el primer año. La primera visita es corta y tranquila: sirve para revisar, dar pautas a la familia y que el niño se familiarice con la consulta.",
    tratamiento: "odontopediatria",
    secciones: [
      {
        id: "edad",
        titulo: "¿A qué edad?",
        bloques: [
          { p: "Las sociedades de odontopediatría recomiendan la primera revisión cuando sale el primer diente, normalmente entre los 6 y los 12 meses, y siempre antes del primer año." },
          { p: "Ir pronto no significa que haya un problema: se trata de prevenir y de que el niño asocie el dentista con una experiencia agradable." },
        ],
      },
      {
        id: "que-se-hace",
        titulo: "Qué se hace en la primera visita",
        bloques: [
          {
            ul: [
              "Conocemos al niño y le dejamos explorar la consulta.",
              "Revisamos dientes, encías y la forma de la boca, a menudo en brazos de la madre o el padre.",
              "Hablamos de alimentación, biberón, chupete y cepillado.",
              "Resolvemos todas las dudas de la familia.",
            ],
          },
        ],
      },
      {
        id: "preparar",
        titulo: "Cómo prepararla en casa",
        bloques: [
          {
            tabla: {
              columnas: ["Qué hacer", "Por qué ayuda"],
              filas: [
                ["Hablar del dentista con naturalidad", "El niño copia nuestras emociones."],
                ["Evitar frases como no te va a doler", "Introducen una idea de dolor que no tenía."],
                ["Elegir una hora en la que esté descansado", "Un niño con sueño o hambre colabora menos."],
                ["Leer un cuento sobre el dentista", "Anticipa lo que va a vivir de forma positiva."],
              ],
            },
          },
          {
            consulta: {
              pregunta: "¿Y si llora?",
              respuesta: "Es normal y no pasa nada. No forzamos: si hoy no es el día, volvemos a intentarlo con calma. Lo importante es que se lleve un buen recuerdo.",
            },
          },
        ],
      },
    ],
    faqs: [
      { q: "¿Hay que llevarle si no tiene caries?", a: "Sí. La primera visita es sobre todo preventiva y ayuda a evitar que aparezcan." },
      { q: "¿Cuándo empezar a cepillarle los dientes?", a: "Desde que sale el primer diente, con un cepillo infantil y una cantidad de pasta con flúor del tamaño de un grano de arroz." },
      { q: "¿Cada cuánto deben ir a revisión?", a: "En general, cada seis meses, o con la frecuencia que te indiquemos según su riesgo de caries." },
    ],
  },
  {
    slug: "que-es-diseno-de-sonrisa",
    titulo: "Qué es un diseño de sonrisa y para quién tiene sentido",
    cat: "estetica",
    catNombre: "Estética",
    autor: "dr-federico-mahiques",
    fecha: "2026-11-01",
    minutos: 5,
    resumen: "Cómo se planifica, qué incluye y qué preguntas hacer antes.",
    seo: {
      titulo: "Qué es un diseño de sonrisa | Dental Martín, Valencia",
      descripcion: "Qué es el diseño de sonrisa digital, qué incluye y para quién tiene sentido. Lo explica el Dr. Federico Mahiques en Dental Martín (Valencia).",
    },
    respuesta:
      "Un diseño de sonrisa es un estudio que planifica la forma, el tamaño y el color ideales de tus dientes según tu cara. Lo pruebas en boca con una maqueta antes de tocar ningún diente y, a partir de ahí, se eligen los tratamientos para conseguirlo.",
    tratamiento: "diseno-de-sonrisa",
    secciones: [
      {
        id: "como-se-planifica",
        titulo: "Cómo se planifica",
        bloques: [
          { p: "Partimos de fotografías, vídeo y un escaneo 3D. Analizamos la línea de los labios, la simetría de la cara y cuánto diente enseñas al hablar y al sonreír." },
          { p: "Con esos datos proponemos un diseño digital y lo trasladamos a tu boca con una maqueta provisional de resina: el mock-up." },
        ],
      },
      {
        id: "que-incluye",
        titulo: "Qué incluye",
        bloques: [
          {
            ul: [
              "Estudio fotográfico y escaneo digital.",
              "Diseño de la nueva sonrisa en armonía con tu cara.",
              "Prueba en boca (mock-up) para verte y ajustar.",
              "Plan de tratamiento y presupuesto por escrito.",
            ],
          },
        ],
      },
      {
        id: "para-quien",
        titulo: "Para quién tiene sentido",
        bloques: [
          { p: "Para quien quiere cambiar la estética de su sonrisa y desea ver el resultado antes de decidir: dientes desgastados, manchas que no mejoran con blanqueamiento, espacios, asimetrías o sonrisas que enseñan mucha encía." },
          {
            consulta: {
              pregunta: "¿Siempre acaba en carillas?",
              respuesta: "No. A veces el diseño muestra que basta con ortodoncia invisible y blanqueamiento, o con pequeños retoques. El diseño decide el tratamiento, no al revés.",
            },
          },
        ],
      },
      {
        id: "preguntas-antes",
        titulo: "Qué preguntar antes de empezar",
        bloques: [
          {
            ul: [
              "¿Podré ver y probar el resultado antes?",
              "¿Cuánto diente natural hay que tocar?",
              "¿Qué materiales se usan y cuánto duran?",
              "¿Qué mantenimiento necesita?",
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: "¿Cuánto cuesta un diseño de sonrisa?", a: "El estudio se presupuesta aparte y el tratamiento depende de lo que incluya. Te damos el precio cerrado por escrito antes de empezar." },
      { q: "¿Es reversible?", a: "La prueba en boca sí, totalmente. El tratamiento posterior depende de la técnica: buscamos siempre la opción más conservadora." },
      { q: "¿Cuánto tarda?", a: "El estudio y la prueba se hacen en una o dos citas. El tratamiento, desde unas semanas a unos meses." },
    ],
  },
  {
    slug: "carillas-dentales-composite-o-porcelana",
    // Borrador: lo ha redactado El Atelier. Se publica cuando la clínica lo apruebe y el Dr. Mahiques valide los datos.
    borrador: true,
    titulo: "Carillas dentales: composite o porcelana, cuál elegir",
    cat: "estetica",
    catNombre: "Estética",
    autor: "dr-federico-mahiques",
    fecha: "2026-12-21",
    minutos: 6,
    resumen: "Qué son, en qué se diferencian, para quién tienen sentido y cómo es el proceso, contado por el Dr. Federico Mahiques.",
    seo: {
      titulo: "Carillas dentales en Valencia: composite o porcelana | Dental Martín",
      descripcion: "Carillas de composite o de porcelana: diferencias, para quién son y cómo es el proceso. Lo explica el Dr. Federico Mahiques en Dental Martín (Jesús, Valencia).",
    },
    respuesta:
      "Las carillas son láminas finas que se adhieren a la cara visible del diente para cambiar su forma, tamaño o color. Las de composite se hacen en la clínica, normalmente en una cita. Las de porcelana se fabrican en laboratorio y mantienen mejor el color con los años. El Dr. Federico Mahiques te ayuda a elegir según tu boca y lo que buscas.",
    tratamiento: "estetica-dental",
    secciones: [
      {
        id: "que-son",
        titulo: "Qué son las carillas dentales",
        bloques: [
          { p: "Una carilla es una lámina fina del color del diente que se pega sobre su cara visible. Sirve para corregir la forma, el tamaño o el color de uno o varios dientes." },
          { p: "En Dental Martín, en el barrio de Jesús (Valencia), las carillas las planifica y coloca el Dr. Federico Mahiques, responsable de prótesis y estética. Su criterio es sencillo: tocar el diente lo menos posible y que el resultado se vea natural." },
        ],
      },
      {
        id: "diferencias",
        titulo: "Composite o porcelana: las diferencias",
        bloques: [
          { p: "Las dos opciones funcionan. Lo que cambia es cómo se hacen, cómo envejecen y cómo se reparan." },
          {
            tabla: {
              columnas: ["", "Composite", "Porcelana"],
              filas: [
                ["Dónde se hace", "En la clínica, directamente sobre el diente", "En el laboratorio, a partir de un escaneo"],
                ["Citas", "Normalmente una", "Normalmente dos o tres"],
                ["Color con los años", "Puede perder brillo; se repule en revisión", "Muy estable"],
                ["Si se daña", "Se repara en consulta", "Suele cambiarse la carilla"],
                ["Precio", "Más económico", "Mayor inversión"],
              ],
            },
          },
          {
            consulta: {
              pregunta: "¿Cuál es mejor?",
              respuesta: "Ninguna es mejor en todos los casos. Para retocar uno o dos dientes, el composite suele bastar. Para cambiar el color y la forma de toda la sonrisa, la porcelana suele dar un resultado más estable. Lo decidimos contigo en la valoración.",
            },
          },
        ],
      },
      {
        id: "para-quien",
        titulo: "Para quién tienen sentido",
        bloques: [
          {
            ul: [
              "Dientes con manchas que no mejoran con un blanqueamiento.",
              "Dientes desgastados, con el borde roto o irregular.",
              "Pequeños espacios entre dientes.",
              "Dientes con una forma o un tamaño que desentona.",
            ],
          },
          { p: "No siempre son la primera opción. Si los dientes están torcidos, a veces es mejor alinearlos antes con ortodoncia invisible. Si solo molesta el color, puede bastar un blanqueamiento. Y si hay caries o problemas de encías, primero se tratan." },
        ],
      },
      {
        id: "proceso",
        titulo: "Cómo es el proceso con el Dr. Mahiques",
        bloques: [
          {
            ul: [
              "Revisión y limpieza: comprobamos que la boca está sana.",
              "Estudio: fotos, escaneo 3D y conversación sobre lo que te gustaría cambiar.",
              "Prueba en boca: cuando el caso lo pide, una maqueta provisional para que veas el resultado antes de empezar.",
              "Preparación: en composite, a veces no hace falta tocar el diente; en porcelana, suele hacerse un tallado mínimo.",
              "Colocación y ajuste de la mordida.",
              "Revisión para comprobar que todo está bien.",
            ],
          },
          { p: "Antes de empezar te damos el plan y el presupuesto por escrito." },
        ],
      },
      {
        id: "cuidados",
        titulo: "Cómo se cuidan",
        bloques: [
          { p: "Las carillas se cuidan como los dientes naturales: cepillado, limpieza entre dientes y revisiones. Conviene no morder objetos duros, como bolígrafos o uñas. Si aprietas o rechinas los dientes por la noche, te recomendaremos una férula de descarga para protegerlas." },
        ],
      },
    ],
    faqs: [
      { q: "¿Duele ponerse carillas?", a: "No suele doler. Cuando hace falta preparar el diente, usamos anestesia local." },
      { q: "¿Cuánto duran las carillas?", a: "Depende del material, de la mordida y de los hábitos. Con revisiones y buenos cuidados duran muchos años. La porcelana suele durar más que el composite." },
      { q: "¿Se pueden blanquear las carillas?", a: "No. El material no cambia de color con un blanqueamiento. Por eso, si quieres aclarar el resto de dientes, lo hacemos antes de colocarlas." },
      { q: "¿Cuánto cuestan las carillas en Valencia?", a: "Depende del material y del número de dientes. Te damos el precio cerrado por escrito tras la valoración." },
      { q: "¿Quién pone las carillas en Dental Martín?", a: "Las planifica y coloca el Dr. Federico Mahiques, responsable de prótesis y estética de la clínica." },
    ],
  },
];

// blog-notion.json lo escribe scripts/publicar-desde-notion.mjs (martes y jueves). Los más recientes, primero.
export const POSTS = [...TODOS_LOS_POSTS, ...DESDE_NOTION]
  .filter((p) => !p.borrador || import.meta.env?.DEV)
  .sort((a, b) => b.fecha.localeCompare(a.fecha));

export const CATEGORIAS_BLOG = [{ id: "todos", nombre: "Todos" }, ...TODAS_LAS_CATEGORIAS.filter((c) => POSTS.some((p) => p.cat === c.id))];

// Sin prototipo: una dirección como /…/constructor o /…/__proto__ no encuentra nada.
export const postPorSlug = Object.assign(Object.create(null), Object.fromEntries(POSTS.map((p) => [p.slug, p])));
