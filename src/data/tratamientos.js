// Contenido de cada tratamiento. Textos redactados para la web: los datos médicos y plazos los valida la clínica
// antes de publicar. Lo que está entre corchetes está pendiente de confirmar.
//
// Estructura de cada ficha:
//   resumen   → respuesta corta (la que Google puede mostrar como fragmento destacado)
//   datos     → cifras rápidas de la cabecera
//   queEs, paraQuien, destacado (opcional), pasos, dudas (miedos habituales), despues, faqs
//   Opcionales (fichas con texto de la clínica): queEsTitulo, paraQuienTitulo/Intro/Nota, apartados
//   [{ id, indice, titulo, bloques }], pasosTitulo/Indice/Intro, dudasTitulo/Intro, despuesTitulo,
//   quienTitulo/Texto, preguntasTitulo y cierre { titulo, bloques }. Bloques: texto, { fuerte } o { lista }.

export const GRUPOS = [
  { id: "ortodoncia", nombre: "Ortodoncia" },
  { id: "estetica", nombre: "Estética dental" },
  { id: "cirugia", nombre: "Cirugía e implantes" },
  { id: "salud", nombre: "Salud dental" },
  { id: "peques", nombre: "Peques" },
];

export const FILTROS = [
  { id: "todos", nombre: "Todos" },
  { id: "adultos", nombre: "Adultos" },
  { id: "peques", nombre: "Peques" },
  { id: "estetica", nombre: "Estética" },
  { id: "cirugia", nombre: "Cirugía e implantes" },
];

export const TRATAMIENTOS = [
  {
    slug: "ortodoncia-invisible",
    nombre: "Ortodoncia invisible · Invisalign",
    corto: "Invisalign",
    titulo: ["Ortodoncia invisible", "con Invisalign en Valencia"],
    grupo: "ortodoncia",
    cats: ["adultos", "peques", "estetica"],
    quien: "dra-angela-martin",
    destacadoMenu: true,
    descripcion: "Alineadores transparentes Invisalign para corregir la posición de los dientes sin brackets, con el resultado planificado en 3D desde el primer día.",
    seo: {
      titulo: "Invisalign en Valencia (Jesús) | Dental Martín",
      descripcion: "Ortodoncia invisible con Invisalign en Jesús (Valencia) con la Dra. Ángela Martín. Plan en 3D, revisiones cada 4 semanas y valoración sin coste.",
    },
    resumen:
      "Invisalign corrige la posición de los dientes con una serie de alineadores transparentes hechos a medida. Se cambian cada una o dos semanas, se retiran para comer y apenas se ven. Antes de empezar, ves en una simulación 3D cómo se moverán tus dientes y cuál será el resultado.",
    datos: [
      { k: "Duración habitual", v: "6 a 18 meses*" },
      { k: "Uso diario", v: "20–22 horas" },
      { k: "Revisiones", v: "Cada 4 semanas" },
      { k: "Para", v: "Adolescentes y adultos" },
    ],
    queEs: [
      "La ortodoncia invisible es una alternativa a los brackets que mueve los dientes mediante alineadores: fundas finas y transparentes que se ajustan a la dentadura. Cada juego de alineadores aplica una fuerza suave y controlada que desplaza los dientes unas décimas de milímetro. Al completar la serie, los dientes han llegado a la posición planificada.",
      "En Dental Martín trabajamos con Invisalign, el sistema de alineadores con más trayectoria y más casos tratados en el mundo. Todo el tratamiento se diseña por ordenador a partir de un escaneo digital de tu boca, sin moldes de pasta.",
    ],
    paraQuien: [
      "Dientes apiñados, montados o girados.",
      "Espacios o separaciones entre los dientes.",
      "Mordida cruzada, abierta, profunda (sobremordida) o adelantada, según la complejidad del caso.",
      "Recidivas: personas que llevaron brackets y los dientes se han vuelto a mover.",
      "Adultos que necesitan una ortodoncia discreta por su trabajo o su día a día.",
      "Adolescentes con dentición definitiva y un caso adecuado, que valoramos en consulta.",
    ],
    destacado: {
      eyebrow: "Por qué Invisalign",
      titulo: "Por qué recomendamos Invisalign",
      intro:
        "Existen muchas marcas de alineadores. La diferencia no está en el plástico, sino en cómo se planifica y se controla cada movimiento. Estas son las razones por las que elegimos Invisalign para nuestros pacientes:",
      puntos: [
        { t: "Planificación 3D antes de empezar", d: "Con el software ClinCheck diseñamos el movimiento de cada diente y te enseñamos el resultado previsto antes de que decidas." },
        { t: "Material SmartTrack", d: "Un material propio, flexible y cómodo, pensado para que la fuerza sobre el diente sea constante y el alineador se ajuste mejor." },
        { t: "Ataches y SmartForce", d: "Pequeños relieves del color del diente que ayudan a conseguir movimientos complejos, como giros o extrusiones, con más previsibilidad." },
        { t: "Más de 20 años de experiencia", d: "Es el sistema con más casos tratados en el mundo, lo que se traduce en más datos y protocolos más afinados." },
      ],
      tabla: {
        columnas: ["", "Invisalign", "Brackets", "Otros alineadores"],
        filas: [
          ["Estética", "Transparente, casi no se ve", "Visibles (metálicos o cerámicos)", "Transparente"],
          ["Comer", "Sin restricciones: se retiran", "Evitar alimentos duros o pegajosos", "Se retiran"],
          ["Higiene", "Cepillado y seda dental normales", "Más difícil alrededor de los brackets", "Normal"],
          ["Comodidad", "Sin alambres ni rozaduras", "Pueden rozar mejillas y labios", "Variable según el material"],
          ["Ver el resultado antes", "Sí, simulación 3D ClinCheck", "No", "Depende del sistema"],
          ["Casos complejos", "Sí, con ataches y planificación", "Sí", "Limitado en muchos sistemas"],
        ],
        nota: "Los brackets siguen siendo la mejor opción en algunos casos. En la primera visita te decimos con claridad qué sistema te conviene y por qué.",
      },
    },
    pasos: [
      { t: "Primera visita y escaneo", d: "Revisamos tu boca, hacemos fotografías y un escaneo digital 3D en pocos minutos, sin moldes. Si es necesario, pedimos una radiografía." },
      { t: "Plan ClinCheck", d: "Diseñamos el tratamiento por ordenador y te enseñamos la simulación: cómo se moverán tus dientes, cuántos alineadores necesitarás y el plazo estimado." },
      { t: "Presupuesto por escrito", d: "Recibes el plan y el precio cerrado, con las opciones de financiación. Decides sin prisas." },
      { t: "Entrega de alineadores", d: "Colocamos los ataches si hacen falta y te enseñamos a ponerte, quitarte y limpiar los alineadores." },
      { t: "Revisiones", d: "Cada 4 semanas comprobamos que los dientes avanzan según lo previsto. Si hace falta, ajustamos el plan." },
      { t: "Retención", d: "Al terminar, colocamos un retenedor fijo, removible o ambos para que el resultado se mantenga en el tiempo." },
    ],
    dudas: [
      { q: "¿Me va a doler?", a: "No duele. Al estrenar cada juego de alineadores es normal notar presión uno o dos días: es la señal de que los dientes se están moviendo. Desaparece sola y no impide hacer vida normal." },
      { q: "¿Se me va a notar al hablar?", a: "Los primeros dos o tres días puedes notar la lengua algo torpe con algunos sonidos. La boca se adapta enseguida y después no se nota." },
      { q: "¿Y si no soy constante?", a: "Es la duda más habitual. Te ayudamos con pautas sencillas: ponerte los alineadores justo después de cepillarte, llevar siempre el estuche y avisarnos si te saltas un día. Un despiste puntual no echa a perder el tratamiento." },
      { q: "¿Es mucho más caro que los brackets?", a: "La diferencia suele ser menor de lo que se piensa y se puede financiar en cómodas cuotas. Te damos el presupuesto cerrado por escrito para que compares con tranquilidad." },
      { q: "¿Soy demasiado mayor?", a: "No hay edad límite. Lo importante es que las encías y el hueso estén sanos. Muchos de nuestros pacientes de Invisalign son adultos." },
    ],
    despues: [
      "Cuando los dientes llegan a su posición, tienden a volver poco a poco a la de partida. Por eso la fase de retención forma parte del tratamiento: un retenedor fijo, una férula transparente para dormir o ambos.",
      "Te explicamos cómo llevarlo, cómo limpiarlo y cada cuánto revisarlo para que el resultado dure.",
    ],
    faqs: [
      { q: "¿Se nota que llevo ortodoncia invisible?", a: "Muy poco. Los alineadores son transparentes y se ajustan a los dientes. En el día a día casi nadie se da cuenta, ni siquiera en fotos." },
      { q: "¿Cuántas horas al día hay que llevar los alineadores?", a: "Entre 20 y 22 horas al día. Solo se retiran para comer, beber algo distinto del agua y lavarse los dientes." },
      { q: "¿Puedo comer de todo?", a: "Sí. Como te quitas los alineadores para comer, no hay alimentos prohibidos. Después te cepillas los dientes y te los vuelves a poner." },
      { q: "¿Cuánto dura el tratamiento?", a: "Depende del caso. Los casos sencillos pueden resolverse en unos seis meses y los más complejos superan el año. En la primera visita te damos un plazo estimado por escrito." },
      { q: "¿Sirve para niños y adolescentes?", a: "Para adolescentes con un caso adecuado, sí: existe Invisalign Teen, con indicadores de uso para saber si se están llevando el tiempo necesario. En niños pequeños valoramos otras opciones." },
      { q: "¿Qué pasa si pierdo o rompo un alineador?", a: "Avísanos. Según el momento del tratamiento te diremos si pasar al siguiente juego, volver al anterior o pedir uno de reposición." },
      { q: "¿Se puede financiar?", a: "Sí. Te explicamos las opciones de financiación junto con el presupuesto, sin compromiso." },
    ],
    relacionados: ["ortodoncia", "diseno-de-sonrisa", "estetica-dental"],
    post: "cuanto-dura-ortodoncia-invisible",
  },

  {
    slug: "ortodoncia",
    nombre: "Ortodoncia",
    corto: "Ortodoncia con brackets",
    titulo: ["Ortodoncia", "para peques, adolescentes y adultos"],
    grupo: "ortodoncia",
    cats: ["adultos", "peques"],
    quien: "dra-angela-martin",
    descripcion: "Brackets metálicos, estéticos y aparatos de ortodoncia interceptiva para guiar el crecimiento en los más pequeños.",
    seo: {
      titulo: "Ortodoncia en Valencia (Jesús) | Dental Martín",
      descripcion: "Ortodoncia con brackets e interceptiva para niños y adultos en Jesús (Valencia), con la Dra. Ángela Martín. Primera valoración sin coste.",
    },
    resumen:
      "La ortodoncia corrige la posición de los dientes y la forma en que encajan al morder. En niños, además, puede guiar el crecimiento de los maxilares. Usamos brackets metálicos o estéticos y aparatos específicos según la edad y el problema.",
    datos: [
      { k: "Primera revisión", v: "Hacia los 6–7 años" },
      { k: "Duración habitual", v: "12 a 24 meses*" },
      { k: "Revisiones", v: "Cada 4–6 semanas" },
      { k: "Para", v: "Todas las edades" },
    ],
    queEs: [
      "La ortodoncia es la especialidad que se ocupa de que los dientes estén bien alineados y de que la mordida funcione correctamente. Una buena mordida no es solo estética: facilita la higiene, reparte las fuerzas al masticar y protege las articulaciones.",
      "Según la edad hablamos de dos tipos. La ortodoncia interceptiva, en niños, aprovecha el crecimiento para corregir a tiempo problemas de los huesos o de hábitos. La ortodoncia correctiva, en adolescentes y adultos, mueve los dientes a su posición ideal con brackets o con alineadores.",
    ],
    paraQuien: [
      "Niños con mordida cruzada, paladar estrecho o hábitos como chuparse el dedo.",
      "Adolescentes con dientes apiñados, separados o que no encajan.",
      "Adultos que buscan corregir la posición de los dientes o preparar la boca para implantes o prótesis.",
      "Casos complejos en los que los brackets ofrecen más control que los alineadores.",
    ],
    pasos: [
      { t: "Estudio de ortodoncia", d: "Fotografías, escaneo y radiografías para analizar dientes, huesos y mordida." },
      { t: "Diagnóstico y opciones", d: "Te explicamos qué ocurre, qué aparatos son posibles y qué ventajas tiene cada uno." },
      { t: "Presupuesto por escrito", d: "Plan, plazo estimado y precio cerrado, con opciones de financiación." },
      { t: "Colocación", d: "Colocamos los brackets o el aparato en una cita tranquila y te enseñamos a cuidarlo." },
      { t: "Revisiones y ajustes", d: "Cada 4–6 semanas activamos el tratamiento y comprobamos la evolución." },
      { t: "Retención", d: "Al terminar, un retenedor mantiene los dientes en su sitio." },
    ],
    dudas: [
      { q: "¿Cuándo debo llevar a mi hijo?", a: "Recomendamos una primera revisión de ortodoncia hacia los 6 o 7 años. No significa que vaya a llevar aparato, sino detectar a tiempo lo que conviene corregir mientras crece." },
      { q: "¿Los brackets hacen daño?", a: "Los primeros días tras colocarlos o ajustarlos se nota presión y sensibilidad al masticar. Se controla con dieta blanda y, si hace falta, un analgésico suave. Te damos cera por si algo roza." },
      { q: "¿Se van a notar mucho?", a: "Además de los metálicos, hay brackets estéticos de cerámica, del color del diente, mucho más discretos." },
      { q: "¿Es mejor Invisalign?", a: "Depende del caso y de la persona. Hay casos en los que los brackets dan más control y otros en los que los alineadores son más cómodos. Te lo explicamos con honestidad en la primera visita." },
    ],
    despues: [
      "Tras retirar los brackets, llevarás un retenedor para que los dientes no vuelvan a moverse. Te indicamos cuál y durante cuánto tiempo, y lo revisamos en tus visitas de control.",
    ],
    faqs: [
      { q: "¿A qué edad se pone ortodoncia?", a: "No hay una edad única. La revisión conviene hacerla hacia los 6–7 años; la ortodoncia interceptiva suele empezar entre los 7 y los 10 años y la correctiva con la dentición definitiva." },
      { q: "¿Cuánto dura un tratamiento con brackets?", a: "Lo habitual es entre 12 y 24 meses, según la complejidad. Te damos un plazo estimado por escrito antes de empezar." },
      { q: "¿Qué no se puede comer con brackets?", a: "Conviene evitar alimentos muy duros o pegajosos (frutos secos enteros, caramelos, chicle) y cortar en trozos pequeños los alimentos duros, como la manzana." },
      { q: "¿Se puede hacer ortodoncia de adulto?", a: "Sí. Mientras las encías y el hueso estén sanos, no hay edad límite." },
      { q: "¿Se puede financiar?", a: "Sí. Te explicamos las opciones junto con el presupuesto." },
    ],
    relacionados: ["ortodoncia-invisible", "odontopediatria", "limpieza-revision"],
  },

  {
    slug: "diseno-de-sonrisa",
    nombre: "Diseño de sonrisa",
    corto: "Diseño de sonrisa",
    titulo: ["Diseño de sonrisa", "planificado antes de tocar un diente"],
    grupo: "estetica",
    cats: ["estetica", "adultos"],
    quien: "dr-federico-mahiques",
    descripcion: "Planificamos tu nueva sonrisa en digital y la pruebas en boca antes de empezar.",
    seo: {
      titulo: "Diseño de sonrisa en Valencia (Jesús) | Dental Martín",
      descripcion: "Diseño de sonrisa digital en Jesús (Valencia) con el Dr. Federico Mahiques: ves cómo quedará antes de empezar. Primera valoración sin coste.",
    },
    resumen:
      "El diseño de sonrisa es un estudio que planifica la forma, el tamaño, el color y la posición ideal de tus dientes según tu cara, tus labios y tu forma de sonreír. Antes de empezar, pruebas el resultado en tu boca con una maqueta provisional (mock-up).",
    datos: [
      { k: "Estudio", v: "1–2 citas" },
      { k: "Prueba en boca", v: "Sí, mock-up" },
      { k: "Tratamientos", v: "Carillas, ortodoncia, blanqueamiento" },
      { k: "Para", v: "Adultos" },
    ],
    queEs: [
      "Diseñar una sonrisa es planificar el resultado antes de hacer nada. A partir de fotografías, vídeo y un escaneo 3D, estudiamos las proporciones de tu cara, la línea de los labios y cómo enseñas los dientes al hablar y al sonreír.",
      "Con ese estudio proponemos un diseño a medida y lo trasladamos a tu boca con una maqueta de resina, sin tocar los dientes. Así puedes verte, opinar y ajustar hasta que el resultado te convenza. Después elegimos los tratamientos para conseguirlo: ortodoncia, blanqueamiento, carillas, coronas o una combinación.",
    ],
    paraQuien: [
      "Dientes desgastados, cortos o con formas irregulares.",
      "Manchas o color que no mejora con un blanqueamiento.",
      "Espacios, pequeñas fracturas o asimetrías.",
      "Sonrisas que enseñan mucha encía o muy poco diente.",
      "Personas que quieren un cambio estético y desean ver el resultado antes de decidir.",
    ],
    pasos: [
      { t: "Entrevista y fotos", d: "Hablamos de lo que te gustaría cambiar. Tomamos fotografías, vídeo y un escaneo digital." },
      { t: "Diseño digital", d: "Proponemos la nueva sonrisa en el ordenador, en armonía con tu cara." },
      { t: "Prueba en boca", d: "Colocamos una maqueta provisional (mock-up) para que te veas y nos digas qué ajustar." },
      { t: "Plan de tratamiento", d: "Definimos los tratamientos necesarios, su orden, el plazo y el presupuesto por escrito." },
      { t: "Tratamiento", d: "Realizamos el plan, siempre con la máxima conservación del diente natural." },
      { t: "Revisión", d: "Comprobamos el resultado y te damos pautas de mantenimiento." },
    ],
    dudas: [
      { q: "No quiero que se note artificial", a: "Es nuestro objetivo principal. Diseñamos según tu cara y tu edad, y lo pruebas en boca antes. Si algo no te convence, se ajusta antes de empezar." },
      { q: "¿Me van a limar mucho los dientes?", a: "Priorizamos las técnicas más conservadoras. En muchos casos las carillas necesitan un tallado mínimo o ninguno, y a veces basta con ortodoncia y blanqueamiento." },
      { q: "¿Y si luego no me gusta?", a: "Por eso existe la prueba en boca: decides con el resultado delante, no con una imagen de catálogo." },
    ],
    despues: [
      "Los materiales actuales son muy resistentes, pero conviene revisarlos en tus visitas periódicas, hacer limpiezas profesionales y, si aprietas los dientes por la noche, usar una férula de descarga.",
    ],
    faqs: [
      { q: "¿Qué incluye un diseño de sonrisa?", a: "Estudio fotográfico y digital, diseño de la nueva sonrisa y prueba en boca. El tratamiento posterior se presupuesta aparte según lo que necesites." },
      { q: "¿Cuánto dura el proceso?", a: "El estudio y la prueba se hacen en una o dos citas. El tratamiento depende de lo que incluya: desde unas semanas con carillas hasta meses si hay ortodoncia previa." },
      { q: "¿Las carillas son para siempre?", a: "Las carillas de cerámica bien cuidadas duran muchos años. Las de composite son más económicas y necesitan algo más de mantenimiento." },
      { q: "¿Es doloroso?", a: "No. Cuando hace falta preparar el diente se usa anestesia local y el procedimiento es cómodo." },
    ],
    relacionados: ["estetica-dental", "ortodoncia-invisible", "protesis-rehabilitacion-oral"],
    post: "que-es-diseno-de-sonrisa",
  },

  {
    slug: "cirugia-oral-implantes",
    nombre: "Cirugía oral e implantes",
    corto: "Implantes dentales",
    titulo: ["Cirugía oral e implantes", "explicados paso a paso"],
    grupo: "cirugia",
    cats: ["cirugia", "adultos"],
    quien: "dr-alejandro-martinez",
    descripcion: "Extracciones, muelas del juicio e implantes dentales, con planificación digital y todo explicado antes de empezar.",
    seo: {
      titulo: "Implantes dentales en Valencia (Jesús) | Dental Martín",
      descripcion: "Implantes dentales, muelas del juicio y cirugía oral en Jesús (Valencia) con el Dr. Alejandro Martínez. Planificación digital y valoración sin coste.",
    },
    resumen:
      "Un implante dental es una raíz artificial de titanio que se coloca en el hueso para sustituir un diente perdido. Sobre él se fija una corona que se ve y funciona como un diente natural. La cirugía se hace con anestesia local, es rápida y la recuperación suele ser cómoda.",
    datos: [
      { k: "Cirugía", v: "Anestesia local" },
      { k: "Integración del implante", v: "3 a 6 meses*" },
      { k: "Planificación", v: "Guiada por ordenador" },
      { k: "Para", v: "Adultos" },
    ],
    queEs: [
      "La cirugía oral incluye los procedimientos que se realizan sobre los dientes, el hueso y las encías: extracciones simples y complejas, muelas del juicio incluidas, pequeñas cirugías de tejidos blandos e implantes dentales.",
      "Los implantes son la forma más estable de reponer dientes perdidos. No dependen de los dientes vecinos, se integran en el hueso y ayudan a conservarlo. Con planificación guiada por ordenador, estudiamos en 3D el hueso disponible y decidimos la posición exacta de cada implante antes de la cirugía.",
    ],
    paraQuien: [
      "Personas a las que les falta uno o varios dientes.",
      "Portadores de dentaduras removibles que se mueven y quieren fijarlas.",
      "Muelas del juicio que duelen, se infectan o empujan a otros dientes.",
      "Dientes que no se pueden salvar y deben extraerse.",
      "Casos con poco hueso que requieren regeneración o elevación de seno.",
    ],
    pasos: [
      { t: "Estudio 3D", d: "Revisión, escaneo y TAC (CBCT) para medir el hueso con precisión." },
      { t: "Planificación", d: "Diseñamos en el ordenador la posición de cada implante y te enseñamos el plan." },
      { t: "Presupuesto por escrito", d: "Fases, plazos y precio cerrado, con financiación." },
      { t: "Cirugía", d: "Con anestesia local. Suele durar menos de una hora por implante." },
      { t: "Integración", d: "El implante se une al hueso durante unas semanas. Mientras tanto, si hace falta, llevarás un provisional." },
      { t: "Corona definitiva", d: "Colocamos la corona a medida y revisamos la mordida." },
    ],
    dudas: [
      { q: "Me da pánico la cirugía", a: "Es muy común y lo entendemos. Te explicamos cada paso antes, la anestesia local hace que no notes dolor y vamos a tu ritmo durante toda la intervención." },
      { q: "¿Me quedaré sin dientes mientras tanto?", a: "No. En la mayoría de los casos colocamos un diente provisional para que no estés ningún día sin dientes en la zona visible." },
      { q: "Me han dicho que no tengo hueso", a: "Muchas veces hay solución: regeneración ósea, elevación de seno o implantes especiales. El estudio 3D nos dice exactamente qué opciones tienes." },
      { q: "¿Cuánto duele después?", a: "Lo habitual es una molestia moderada uno o dos días, que se controla con la medicación pautada. Te damos instrucciones claras por escrito y un teléfono de contacto." },
    ],
    despues: [
      "Las primeras 48 horas conviene aplicar frío, seguir una dieta blanda y templada, no fumar y tomar la medicación indicada. A los pocos días revisamos la zona.",
      "Un implante bien cuidado puede durar toda la vida. La clave es la higiene diaria y las revisiones periódicas, igual que con los dientes naturales.",
    ],
    faqs: [
      { q: "¿Cuánto tiempo se tarda en tener el diente definitivo?", a: "Habitualmente entre tres y seis meses desde la cirugía, el tiempo que necesita el implante para integrarse en el hueso. En algunos casos se puede colocar un diente provisional el mismo día." },
      { q: "¿Es dolorosa la extracción de una muela del juicio?", a: "Durante la extracción no se siente dolor gracias a la anestesia. Después puede haber inflamación unos días, que se controla con frío y medicación." },
      { q: "¿Puedo ponerme implantes si soy diabético o fumador?", a: "En muchos casos sí, con la enfermedad controlada y precauciones adicionales. Fumar aumenta el riesgo de complicaciones, por lo que recomendamos reducirlo o dejarlo." },
      { q: "¿Se puede financiar?", a: "Sí. Te explicamos las opciones junto con el presupuesto." },
    ],
    relacionados: ["protesis-rehabilitacion-oral", "periodoncia", "diseno-de-sonrisa"],
  },

  {
    slug: "protesis-rehabilitacion-oral",
    nombre: "Prótesis y rehabilitación oral",
    corto: "Prótesis dentales",
    titulo: ["Prótesis y rehabilitación oral", "para volver a masticar con comodidad"],
    grupo: "cirugia",
    cats: ["adultos", "cirugia"],
    quien: "dr-alejandro-martinez",
    descripcion: "Coronas, puentes y dentaduras, también fijas sobre implantes.",
    seo: {
      titulo: "Prótesis dentales en Valencia (Jesús) | Dental Martín",
      descripcion: "Coronas, puentes y dentaduras, también fijas sobre implantes, en Jesús (Valencia). Te explicamos cada opción. Primera valoración sin coste.",
    },
    resumen:
      "La rehabilitación oral devuelve la función y la estética cuando faltan dientes o están muy dañados. Según el caso usamos coronas, puentes, prótesis removibles o prótesis fijas sobre implantes, con el objetivo de que vuelvas a masticar, hablar y sonreír con seguridad.",
    datos: [
      { k: "Tipos", v: "Fijas y removibles" },
      { k: "Sobre implantes", v: "Sí" },
      { k: "Citas", v: "3 a 6*" },
      { k: "Para", v: "Adultos" },
    ],
    queEs: [
      "Una prótesis dental sustituye dientes ausentes o reconstruye dientes muy deteriorados. Las fijas (coronas, puentes y prótesis sobre implantes) solo las retira el dentista; las removibles (parciales o completas) las puedes quitar tú para limpiarlas.",
      "Antes de proponer una prótesis estudiamos la mordida, las encías y el hueso. Así la prótesis no solo queda bien: también reparte bien las fuerzas al masticar y protege los dientes que te quedan.",
    ],
    paraQuien: [
      "Dientes muy destruidos por caries, fracturas o desgaste.",
      "Personas a las que les faltan varios dientes o todos.",
      "Portadores de dentaduras antiguas que se mueven o hacen daño.",
      "Personas que quieren pasar de una dentadura removible a una fija sobre implantes.",
    ],
    pasos: [
      { t: "Valoración", d: "Revisamos dientes, encías, hueso y mordida." },
      { t: "Opciones claras", d: "Te explicamos las alternativas posibles, con ventajas, plazos y precios de cada una." },
      { t: "Preparación", d: "Tratamos antes lo necesario: caries, encías o implantes." },
      { t: "Registros y pruebas", d: "Escaneo o impresiones y pruebas en boca para ajustar forma, color y mordida." },
      { t: "Colocación", d: "Colocamos la prótesis definitiva y comprobamos la mordida." },
      { t: "Revisiones", d: "Ajustes y controles para que siga cómoda con los años." },
    ],
    dudas: [
      { q: "No quiero llevar una dentadura que se mueva", a: "Hay soluciones fijas o con anclaje en implantes que estabilizan la prótesis y te permiten comer con seguridad." },
      { q: "¿Se va a notar que no son mis dientes?", a: "Elegimos color, forma y tamaño contigo, con pruebas en boca, para que el resultado sea natural." },
      { q: "¿Me costará adaptarme?", a: "Las primeras semanas pueden requerir pequeños ajustes. Te acompañamos con revisiones hasta que la sientas como tuya." },
    ],
    despues: [
      "Cepilla la prótesis a diario, retira y limpia las removibles por la noche y acude a tus revisiones. Con el tiempo las encías cambian y una revisión periódica mantiene el ajuste.",
    ],
    faqs: [
      { q: "¿Qué diferencia hay entre una corona y un puente?", a: "Una corona cubre y protege un diente dañado. Un puente sustituye uno o varios dientes ausentes apoyándose en los dientes vecinos o en implantes." },
      { q: "¿Cuánto dura una prótesis?", a: "Depende del tipo y del cuidado. Las fijas bien mantenidas duran muchos años; las removibles suelen necesitar ajustes o renovarse con el tiempo." },
      { q: "¿Puedo comer de todo con una prótesis?", a: "Con prótesis fijas, prácticamente sí. Con removibles conviene adaptarse poco a poco y cortar los alimentos en trozos pequeños." },
      { q: "¿Se puede financiar?", a: "Sí. Te explicamos las opciones junto con el presupuesto." },
    ],
    relacionados: ["cirugia-oral-implantes", "endodoncia", "diseno-de-sonrisa"],
  },

  {
    slug: "odontopediatria",
    nombre: "Odontopediatría",
    corto: "Odontopediatría",
    titulo: ["Odontopediatría", "cuidamos su sonrisa desde pequeños"],
    grupo: "peques",
    cats: ["peques"],
    quien: "dra-mariana-gavila",
    descripcion: "Atención dental adaptada a cada etapa del crecimiento, teniendo en cuenta las necesidades, la edad y el ritmo de cada niño.",
    seo: {
      titulo: "Dentista infantil en Valencia (Jesús) | Dental Martín",
      descripcion: "Odontopediatría en Jesús (Valencia): revisiones, flúor, selladores, empastes infantiles y traumatismos. Atención adaptada a la edad y al ritmo de cada niño.",
    },
    resumen:
      "La salud bucodental de los más pequeños es fundamental para su bienestar y desarrollo. Cuidar sus dientes desde la infancia ayuda a prevenir problemas futuros y a establecer hábitos saludables que les acompañarán durante toda la vida. Nuestro objetivo es que los pequeños aprendan a cuidar su sonrisa y vivan sus visitas al dentista como una experiencia positiva y agradable.",
    datos: [
      { k: "Primera visita", v: "Durante el primer año" },
      { k: "Revisiones", v: "Cada 6 meses*" },
      { k: "Visita", v: "10–60 min*" },
      { k: "Para", v: "Bebés a adolescentes" },
    ],
    queEsTitulo: "¿Qué es la odontopediatría?",
    queEs: [
      "La odontopediatría es la especialidad de la odontología encargada de prevenir, diagnosticar y tratar los problemas bucodentales de bebés, niños y adolescentes.",
      "Se ocupa tanto de los dientes de leche como de los dientes definitivos, acompañando al niño durante el crecimiento y desarrollo de su boca.",
      "Además de tratar las enfermedades dentales, la odontopediatría tiene un papel fundamental en la prevención, la educación en higiene oral y la detección temprana de posibles alteraciones.",
      { fuerte: "Nuestro objetivo es conseguir que los niños crezcan con una boca sana y sin miedo al dentista." },
    ],
    paraQuienTitulo: "¿Para quién está indicada?",
    paraQuienIntro: [
      "La odontopediatría está dirigida a todos los niños, desde la aparición de sus primeros dientes hasta la adolescencia.",
      "Es recomendable acudir al dentista desde el primer año de vida o dentro de los seis meses siguientes a la erupción del primer diente.",
      "Está especialmente indicada para:",
    ],
    paraQuien: [
      "Bebés que comienzan con la erupción de sus primeros dientes.",
      "Niños con caries en dientes temporales o definitivos.",
      "Pequeños que presentan dolor dental o sensibilidad.",
      "Niños que han sufrido golpes o traumatismos en los dientes.",
      "Pacientes con alteraciones en la mordida o en la posición de los dientes.",
      "Niños que necesitan seguimiento del crecimiento y desarrollo dental.",
      "Pacientes que necesitan mejorar sus hábitos de higiene oral.",
    ],
    paraQuienNota: [
      "Las revisiones periódicas permiten detectar problemas a tiempo y evitar tratamientos más complejos en el futuro.",
    ],
    apartados: [
      {
        id: "sesiones",
        indice: "Sesiones",
        titulo: "Sesiones: ¿cuántas visitas necesita mi hijo?",
        bloques: [
          "El número de visitas depende de la edad del niño, sus necesidades y el tratamiento que necesite. En general, diferenciamos dos tipos de visitas:",
          {
            lista: [
              { t: "Revisiones preventivas", d: "permiten comprobar que los dientes y encías están sanos, controlar el crecimiento y reforzar los hábitos de higiene." },
              { t: "Sesiones de tratamiento", d: "cuando existe alguna alteración, como una caries, puede ser necesario programar una o varias visitas para solucionarla." },
            ],
          },
          "En los niños, es especialmente importante respetar sus tiempos y favorecer una adaptación progresiva al entorno dental.",
        ],
      },
      {
        id: "anestesia",
        indice: "Anestesia",
        titulo: "Anestesia: ¿los tratamientos dentales infantiles duelen?",
        bloques: [
          "Una de las preocupaciones más habituales de los padres es que sus hijos puedan sentir dolor durante el tratamiento.",
          "Siempre que sea necesario realizar un procedimiento que pueda producir molestias, utilizamos anestesia local para evitar el dolor.",
          "En determinados tratamientos también puede aplicarse previamente un gel anestésico en la encía para reducir las molestias del pinchazo.",
          "La anestesia se adapta a la edad, el peso y las características de cada paciente.",
          "Además, utilizamos técnicas de comunicación y acompañamiento infantil para ayudar a que los pequeños estén tranquilos y seguros.",
          { fuerte: "Queremos que cada niño se sienta acompañado, comprendido y cuidado." },
        ],
      },
      {
        id: "duracion",
        indice: "Duración",
        titulo: "Duración: ¿cuánto tiempo dura una visita?",
        bloques: [
          "La duración depende del tipo de tratamiento y de la colaboración del niño. Como orientación general:",
          {
            lista: [
              { t: "Primera visita y revisión", d: "30 minutos." },
              { t: "Limpieza dental infantil", d: "20–30 minutos." },
              { t: "Aplicación de flúor", d: "10–15 minutos." },
              { t: "Selladores de fisuras", d: "15–30 minutos." },
              { t: "Empastes infantiles", d: "20–40 minutos." },
              { t: "Tratamientos pulpares en dientes temporales", d: "30–60 minutos." },
            ],
          },
          "Estos tiempos son aproximados y pueden variar según cada caso.",
        ],
      },
    ],
    pasosTitulo: "¿Qué tratamientos realizamos en odontopediatría?",
    pasosIndice: "Tratamientos",
    pasosIntro: ["La odontopediatría incluye diferentes tratamientos destinados a prevenir y solucionar los problemas bucodentales infantiles."],
    pasos: [
      { t: "Revisiones dentales", d: "Comprobamos el estado de los dientes, las encías, la mordida y el desarrollo de la dentición." },
      { t: "Limpiezas dentales", d: "Eliminamos la placa bacteriana y los depósitos que pueden acumularse en los dientes, ayudando a mantener una correcta higiene oral." },
      { t: "Aplicación de flúor", d: "El flúor ayuda a fortalecer el esmalte dental y aumentar su resistencia frente a las caries. Su aplicación se recomienda según el riesgo individual de cada niño." },
      { t: "Selladores de fisuras", d: "Consisten en aplicar una fina capa protectora sobre las superficies de masticación de los molares para dificultar la acumulación de bacterias y prevenir las caries." },
      { t: "Empastes infantiles", d: "Cuando aparece una caries, eliminamos el tejido dental afectado y reconstruimos el diente con materiales adecuados para recuperar su función." },
      { t: "Tratamientos pulpares en dientes temporales", d: "Cuando una caries profunda afecta a la pulpa de un diente de leche, puede ser necesario realizar un tratamiento pulpar para intentar conservarlo hasta su exfoliación natural." },
      { t: "Tratamiento de traumatismos dentales", d: "Atendemos golpes, fracturas y desplazamientos de dientes temporales y definitivos, valorando cada situación para establecer el tratamiento más adecuado." },
      { t: "Control del crecimiento y desarrollo", d: "Realizamos un seguimiento de la posición de los dientes y del desarrollo de los maxilares para detectar posibles alteraciones de forma temprana." },
    ],
    dudasTitulo: "Lo que más preocupa a los padres",
    dudasIntro: ["Sabemos que llevar a un niño al dentista puede generar muchas dudas. Estas son algunas de las preguntas y preocupaciones más frecuentes:"],
    dudas: [
      { q: "¿A qué edad debe ir mi hijo por primera vez al dentista?", a: "Se recomienda realizar la primera visita durante el primer año de vida o dentro de los seis meses siguientes a la aparición del primer diente." },
      { q: "¿Los dientes de leche tienen caries? ¿Es importante tratarlas?", a: "Sí. Los dientes temporales también pueden desarrollar caries y es importante tratarlas. Aunque se vayan a caer, cumplen funciones fundamentales en la masticación, el habla, el desarrollo y el mantenimiento del espacio para los dientes definitivos. Tratarlas también ayuda a evitar infecciones en los dientes definitivos." },
      { q: "¿Qué pasa si mi hijo tiene miedo al dentista?", a: "Es completamente normal que algunos niños sientan miedo o inseguridad. Utilizamos técnicas de adaptación infantil, explicaciones sencillas y refuerzo positivo para ayudarles a familiarizarse con el entorno." },
      { q: "¿Es normal que los dientes definitivos salgan detrás de los de leche?", a: "Puede ocurrir, especialmente en los incisivos inferiores. Es una situación relativamente frecuente durante el recambio dental, pero conviene realizar una valoración para comprobar que la evolución es correcta." },
      { q: "¿Los niños necesitan limpiezas dentales profesionales?", a: "Depende de cada niño. En algunos casos son recomendables para eliminar depósitos que no se consiguen retirar con el cepillado habitual." },
    ],
    despuesTitulo: "Después del tratamiento: ¿qué cuidados necesita mi hijo?",
    despues: [
      "Después de una visita al dentista es importante mantener unos buenos hábitos de higiene y seguir las recomendaciones del profesional. Algunos consejos fundamentales son:",
      {
        lista: [
          "Cepillar los dientes al menos dos veces al día, especialmente antes de dormir.",
          "Utilizar pasta dental fluorada en la cantidad y concentración adecuadas para su edad.",
          "Supervisar el cepillado hasta que el niño tenga suficiente destreza manual.",
          "Limitar el consumo de azúcares y evitar el picoteo frecuente.",
          "Favorecer una alimentación variada y equilibrada.",
          "Acudir a las revisiones periódicas recomendadas.",
        ],
      },
      "Si se ha realizado algún tratamiento, como un empaste o una extracción, seguiremos las indicaciones específicas del odontopediatra.",
      { fuerte: "Recuerda: los padres desempeñan un papel fundamental en la adquisición de buenos hábitos de higiene oral." },
    ],
    quienTitulo: "¿Quién realiza los tratamientos de odontopediatría?",
    quienTexto: [
      "Los tratamientos de odontopediatría son realizados por odontólogos con formación y experiencia en la atención dental infantil.",
      "El odontopediatra conoce las características de la dentición temporal y definitiva, así como las necesidades físicas y emocionales de los niños en cada etapa de su desarrollo.",
      "Además, utiliza técnicas de comunicación y manejo de conducta adaptadas a cada edad para conseguir una experiencia dental positiva.",
      "En los casos que lo requieran, puede trabajar de forma coordinada con otros especialistas, como ortodoncistas.",
    ],
    preguntasTitulo: "Preguntas frecuentes sobre odontopediatría",
    faqs: [
      { q: "¿Cada cuánto tiempo debe acudir mi hijo al dentista?", a: "Generalmente se recomiendan revisiones cada seis meses, aunque la frecuencia debe adaptarse al riesgo de caries y a las necesidades de cada niño." },
      { q: "¿Los dientes de leche tienen raíces?", a: "Sí. Los dientes temporales tienen raíces que, durante el proceso natural de recambio, se van reabsorbiendo hasta que el diente se cae y deja paso al definitivo." },
      { q: "¿Cuándo empiezan a salir los dientes definitivos?", a: "Habitualmente, alrededor de los seis años comienzan a aparecer los primeros molares permanentes y los incisivos definitivos. El proceso de recambio continúa durante varios años." },
      { q: "¿Es necesario tratar una caries en un diente de leche?", a: "Sí. Las caries en dientes temporales pueden avanzar rápidamente y provocar dolor e infección. El tratamiento dependerá de la profundidad de la lesión y del tiempo que falte para la exfoliación del diente." },
      { q: "¿Qué hago si mi hijo se rompe un diente?", a: "Debes contactar con el dentista lo antes posible. Los traumatismos dentales requieren una valoración, especialmente cuando afectan a dientes definitivos. Si se avulsiona un diente permanente, es una urgencia dental." },
      { q: "¿Es malo que mi hijo utilice chupete?", a: "El uso prolongado del chupete, especialmente más allá de los dos o tres años, puede favorecer alteraciones en la mordida. Es recomendable retirar el hábito progresivamente y consultar con el odontopediatra." },
      { q: "¿Cuándo debo empezar a cepillar los dientes de mi bebé?", a: "Desde la aparición del primer diente. Se recomienda utilizar un cepillo infantil y pasta fluorada de al menos 1.000 ppm, en una cantidad adaptada a la edad." },
      { q: "¿Los niños pueden utilizar hilo dental?", a: "Sí. Es recomendable cuando los dientes están en contacto entre sí y el cepillo no consigue limpiar correctamente esos espacios. Los padres deben ayudarles." },
      { q: "¿Qué alimentos favorecen la aparición de caries?", a: "Los alimentos y bebidas ricos en azúcares libres, especialmente cuando se consumen con frecuencia, aumentan el riesgo de caries. Es recomendable limitar zumos, refrescos, dulces y productos azucarados." },
    ],
    cierre: {
      titulo: "Cuidamos hoy su sonrisa para proteger su futuro",
      bloques: [
        "Una buena salud bucodental durante la infancia es una inversión para toda la vida.",
        "En nuestra clínica acompañamos a los más pequeños en cada etapa de su crecimiento, ofreciendo una atención personalizada basada en la prevención, la confianza y el cuidado.",
        "Queremos que venir al dentista sea una experiencia positiva y que aprendan desde pequeños la importancia de cuidar su sonrisa.",
        { fuerte: "Pide una cita para tu hijo y empieza a cuidar su salud bucodental desde hoy." },
      ],
    },
    relacionados: ["pacientes-diversidad-funcional", "ortodoncia", "limpieza-revision"],
    post: "primera-visita-dentista-ninos",
  },

  {
    slug: "estetica-dental",
    nombre: "Estética dental",
    corto: "Blanqueamiento y carillas",
    titulo: ["Estética dental", "para una sonrisa natural"],
    grupo: "estetica",
    cats: ["estetica", "adultos"],
    quien: "dr-federico-mahiques",
    descripcion: "Blanqueamiento, carillas y pequeños retoques para mejorar la sonrisa sin perder naturalidad.",
    seo: {
      titulo: "Estética dental en Valencia (Jesús) | Dental Martín",
      descripcion: "Blanqueamiento, carillas y pequeños retoques en Jesús (Valencia) para una sonrisa natural. Te explicamos cada opción. Valoración sin coste.",
    },
    resumen:
      "La estética dental mejora el color, la forma y la armonía de los dientes. Las opciones más habituales son el blanqueamiento, las carillas de composite o porcelana y los pequeños retoques de forma. Siempre partimos de una boca sana y buscamos un resultado natural.",
    datos: [
      { k: "Blanqueamiento", v: "1–3 semanas*" },
      { k: "Carillas", v: "2–3 citas*" },
      { k: "Anestesia", v: "Normalmente no" },
      { k: "Para", v: "Adultos" },
    ],
    queEs: [
      "El blanqueamiento aclara el color natural de los dientes con productos aplicados de forma controlada, en clínica, en casa con férulas a medida o combinando ambos. Es seguro cuando lo supervisa un dentista.",
      "Las carillas son láminas finas que se adhieren a la cara visible del diente para cambiar su forma, tamaño o color. Las de composite se hacen en la propia clínica; las de porcelana se fabrican en laboratorio y son más duraderas.",
    ],
    paraQuien: [
      "Dientes amarillentos u oscurecidos por la edad, el café, el tabaco o el vino.",
      "Pequeñas fracturas, desgastes o bordes irregulares.",
      "Espacios pequeños entre los dientes.",
      "Dientes con formas o tamaños que desentonan.",
    ],
    pasos: [
      { t: "Revisión y limpieza", d: "Comprobamos que la boca está sana y hacemos una limpieza previa." },
      { t: "Color y objetivos", d: "Registramos tu color de partida y hablamos del resultado que buscas." },
      { t: "Tratamiento", d: "Blanqueamiento en clínica o en casa, carillas o contorneado, según el plan." },
      { t: "Control", d: "Revisamos el resultado y te damos pautas para mantenerlo." },
    ],
    dudas: [
      { q: "¿El blanqueamiento estropea el esmalte?", a: "No, si se hace con productos profesionales y bajo control. Puede aparecer sensibilidad temporal unos días, que se controla con pasta específica." },
      { q: "No quiero dientes demasiado blancos", a: "Elegimos contigo el tono para que encaje con tu piel y tu edad. Buscamos naturalidad." },
      { q: "¿Las carillas se despegan?", a: "Bien adheridas y con buenos hábitos, no. Te indicamos qué evitar, como morder objetos duros." },
    ],
    despues: [
      "El color se mantiene más tiempo si reduces café, té, vino y tabaco, y acudes a tus limpiezas. Las carillas se cuidan como dientes naturales.",
    ],
    faqs: [
      { q: "¿Cuánto dura un blanqueamiento?", a: "Depende de los hábitos. Con cuidados, el resultado suele mantenerse uno o dos años; después se puede hacer un pequeño refuerzo." },
      { q: "¿Sirve el blanqueamiento para empastes o coronas?", a: "No. Los materiales no cambian de color, por eso lo valoramos antes y, si hace falta, renovamos esas restauraciones después." },
      { q: "¿Composite o porcelana?", a: "El composite es más económico y se hace en una cita; la porcelana es más estable de color y más duradera. Te ayudamos a elegir según tu caso." },
      { q: "¿Se puede hacer en embarazadas?", a: "Por precaución, recomendamos esperar a después del embarazo y la lactancia." },
    ],
    relacionados: ["diseno-de-sonrisa", "limpieza-revision", "ortodoncia-invisible"],
    post: "carillas-dentales-composite-o-porcelana", // sale cuando el artículo deje de ser borrador
  },

  {
    slug: "endodoncia",
    nombre: "Endodoncia",
    corto: "Endodoncia",
    titulo: ["Endodoncia", "para conservar tu diente"],
    grupo: "salud",
    cats: ["adultos"],
    quien: "dra-mariana-gavila",
    descripcion: "Eliminamos el dolor, controlamos la infección y mantenemos tu diente natural el mayor tiempo posible.",
    seo: {
      titulo: "Endodoncia en Valencia (Jesús) | Dental Martín",
      descripcion: "Endodoncia o tratamiento de conductos en Jesús (Valencia): sesiones, anestesia, duración y cuidados después. Conservamos tu diente natural siempre que sea posible.",
    },
    resumen:
      "La endodoncia es un tratamiento que permite conservar un diente dañado o infectado, eliminando el tejido pulpar afectado y evitando, siempre que sea posible, tener que extraerlo. Nuestro objetivo es eliminar el dolor, controlar la infección y mantener tu diente natural el mayor tiempo posible, recuperando su funcionalidad y salud.",
    datos: [
      { k: "Sesiones", v: "1 o más" },
      { k: "Anestesia", v: "Local" },
      { k: "Duración", v: "45–90 min*" },
      { k: "Objetivo", v: "Conservar el diente" },
    ],
    queEsTitulo: "¿Qué es una endodoncia?",
    queEs: [
      "La endodoncia, también conocida como tratamiento de conductos o coloquialmente «matar el nervio», es un procedimiento odontológico que consiste en eliminar la pulpa dental (el tejido que contiene los nervios y vasos sanguíneos del interior del diente).",
      "Cuando esta pulpa está inflamada o infectada, puede provocar dolor intenso, sensibilidad prolongada o incluso un absceso.",
      "Mediante la endodoncia limpiamos y desinfectamos el interior del diente, para posteriormente sellar los conductos y evitar nuevas infecciones.",
      { fuerte: "¿El objetivo? Conservar tu diente natural, eliminar la infección y evitar su extracción siempre que sea viable." },
    ],
    paraQuienTitulo: "¿Para quién está indicada?",
    paraQuienIntro: [
      "La endodoncia está indicada para pacientes cuyos dientes presentan daños importantes en la pulpa dental.",
      "Las situaciones más frecuentes son:",
    ],
    paraQuien: [
      "Caries profundas que han llegado al nervio.",
      "Dolor dental intenso o espontáneo.",
      "Sensibilidad al frío o al calor que permanece después de retirar el estímulo.",
      "Fracturas o traumatismos dentales que afectan a la pulpa.",
      "Infecciones o abscesos dentales.",
      "Lesiones en la raíz detectadas mediante radiografías.",
    ],
    paraQuienNota: [
      "No todos los dientes que duelen necesitan una endodoncia. Es necesario realizar una exploración clínica y radiográfica para establecer el diagnóstico adecuado.",
    ],
    apartados: [
      {
        id: "sesiones",
        indice: "Sesiones",
        titulo: "Sesiones: ¿cuántas visitas necesito?",
        bloques: [
          "El número de sesiones depende del estado del diente, la complejidad de sus conductos y la presencia o no de infección.",
          {
            lista: [
              { t: "Una sesión", d: "muchos tratamientos pueden realizarse en una única visita." },
              { t: "Dos o más sesiones", d: "en determinados casos, especialmente cuando existe infección, anatomía compleja o necesidad de medicación entre visitas, y/o en molares puede ser necesario dividir el tratamiento." },
            ],
          },
          "Antes de comenzar, te informaremos de las sesiones previstas y de los pasos que seguiremos.",
        ],
      },
      {
        id: "anestesia",
        indice: "Anestesia",
        titulo: "Anestesia: ¿duele hacerse una endodoncia?",
        bloques: [
          "Una de las preocupaciones más habituales es el miedo al dolor.",
          "La endodoncia se realiza habitualmente bajo anestesia local, por lo que durante el procedimiento no deberías sentir dolor.",
          "Es posible notar presión, vibraciones o pequeñas molestias relacionadas con el tratamiento, pero nuestro equipo trabaja para que la experiencia sea lo más cómoda posible.",
          "Si tienes miedo al dentista o has tenido malas experiencias anteriores, cuéntanoslo. Adaptaremos el tratamiento a tus necesidades.",
          { fuerte: "Nuestro objetivo es que te sientas tranquilo y seguro durante todo el procedimiento." },
        ],
      },
      {
        id: "duracion",
        indice: "Duración",
        titulo: "Duración: ¿cuánto tiempo se tarda?",
        bloques: [
          "La duración depende del tipo de diente y de la dificultad del tratamiento. Como orientación general:",
          {
            lista: [
              { t: "Dientes anteriores", d: "unos 60 minutos." },
              { t: "Premolares", d: "entre 45 y 75 minutos." },
              { t: "Molares", d: "entre 60 y 90 minutos." },
            ],
          },
          "Estos tiempos son aproximados y pueden variar según cada caso clínico.",
        ],
      },
    ],
    pasosTitulo: "El tratamiento paso a paso",
    pasosIntro: ["La endodoncia sigue una serie de pasos para eliminar la infección y conservar el diente:"],
    pasos: [
      { t: "Diagnóstico y valoración", d: "Realizamos una exploración clínica y radiográfica para conocer el estado del diente y determinar si necesita una endodoncia." },
      { t: "Anestesia local", d: "Anestesiamos la zona para evitar molestias durante el procedimiento." },
      { t: "Aislamiento del diente", d: "Colocamos un dique de goma para aislar el diente y mantener la zona limpia y protegida de la saliva." },
      { t: "Acceso a los conductos", d: "Realizamos una pequeña apertura en el diente para acceder a la pulpa dental." },
      { t: "Limpieza y desinfección", d: "Retiramos el tejido pulpar afectado, limpiamos y desinfectamos los conductos radiculares." },
      { t: "Sellado de los conductos", d: "Rellenamos los conductos con un material biocompatible para evitar que las bacterias vuelvan a colonizarlos." },
      { t: "Reconstrucción del diente", d: "Finalmente, restauramos el diente para devolverle su forma y función. En algunos casos será necesaria una corona para protegerlo frente a posibles fracturas." },
    ],
    dudasTitulo: "Lo que más preocupa a la gente",
    dudasIntro: ["Sabemos que someterse a una endodoncia puede generar dudas e incluso cierto miedo. Estas son algunas de las preocupaciones más habituales:"],
    dudas: [
      { q: "¿Voy a sentir dolor?", a: "No debería doler durante el tratamiento, ya que utilizamos anestesia local. En algunos casos puede aparecer sensibilidad o molestia durante los días posteriores." },
      { q: "¿Es mejor extraer el diente?", a: "Siempre que sea posible conservarlo, mantener el diente natural suele ser la opción preferible. La extracción se valora cuando el diente no puede restaurarse o su pronóstico es desfavorable." },
      { q: "¿La endodoncia debilita el diente?", a: "El diente puede quedar más susceptible a fracturas debido a la pérdida de estructura dental previa y a la propia destrucción causada por la caries. Por eso es importante realizar una restauración adecuada después del tratamiento." },
      { q: "¿Puede fracasar una endodoncia?", a: "Aunque tiene una elevada tasa de éxito, ningún tratamiento garantiza resultados al 100 %. En ocasiones puede persistir o reaparecer una infección y ser necesario realizar una nueva endodoncia o valorar otras alternativas." },
    ],
    despuesTitulo: "Después del tratamiento: ¿qué debo tener en cuenta?",
    despues: [
      "Después de una endodoncia es normal experimentar cierta sensibilidad o molestias al morder durante unos días.",
      "Para favorecer una buena recuperación, recomendamos:",
      {
        lista: [
          "Evitar masticar alimentos duros por el lado tratado hasta que el diente esté restaurado definitivamente.",
          "No comer mientras persista el efecto de la anestesia.",
          "Mantener una correcta higiene bucodental.",
          "Seguir las indicaciones del odontólogo/a y tomar medicación únicamente si está prescrita.",
          "Acudir a las revisiones programadas.",
        ],
      },
      "Es importante completar la restauración definitiva del diente, ya que una reconstrucción o corona adecuada ayuda a protegerlo y prolongar su vida útil.",
      "Si aparece inflamación, dolor intenso, fiebre o los síntomas empeoran, debes contactar con la clínica.",
    ],
    quienTitulo: "¿Quién realiza las endodoncias?",
    quienTexto: [
      "Las endodoncias son tratamientos realizados por odontólogos/as con formación y experiencia en endodoncia.",
      "En los casos más complejos, puede ser recomendable acudir a un especialista en endodoncia, que cuenta con formación específica en el diagnóstico y tratamiento de las enfermedades de la pulpa dental y los tejidos que rodean la raíz.",
      "Nuestro equipo valorará cada caso para ofrecerte el tratamiento más adecuado.",
    ],
    preguntasTitulo: "Preguntas frecuentes sobre las endodoncias",
    faqs: [
      { q: "¿Cuánto dura un diente después de una endodoncia?", a: "Un diente endodonciado puede durar muchos años e incluso toda la vida si se restaura correctamente, mantiene una buena higiene y recibe revisiones periódicas." },
      { q: "¿Un diente endodonciado puede volver a doler?", a: "Sí. Aunque se haya eliminado el nervio, pueden aparecer molestias por inflamación de los tejidos que rodean la raíz, infección persistente u otros problemas." },
      { q: "¿Se puede hacer una endodoncia si tengo una infección?", a: "Sí. De hecho, la presencia de infección es uno de los motivos más habituales para realizar este tratamiento. El odontólogo valorará si es necesario realizarlo en una o varias sesiones." },
      { q: "¿Es necesario tomar antibióticos después?", a: "No siempre. Los antibióticos no son necesarios de forma rutinaria después de una endodoncia. Se prescriben únicamente cuando existe una indicación clínica concreta." },
      { q: "¿Puedo comer después de una endodoncia?", a: "Sí, pero es recomendable esperar a que desaparezca la anestesia y evitar alimentos duros o pegajosos con el diente tratado hasta su restauración definitiva." },
      { q: "¿Todos los dientes necesitan una corona después de una endodoncia?", a: "No. Depende de la cantidad de estructura dental que se haya perdido y del tipo de diente. Los molares y premolares suelen necesitar una protección mayor, mientras que algunos dientes anteriores pueden restaurarse con una reconstrucción directa." },
      { q: "¿Qué ocurre si no me hago una endodoncia cuando la necesito?", a: "La infección puede avanzar, provocar dolor, inflamación, formación de abscesos y pérdida del diente. Por eso es importante realizar un diagnóstico y tratamiento a tiempo." },
      { q: "¿Una endodoncia elimina definitivamente el dolor?", a: "Su objetivo es eliminar la causa del dolor cuando este procede de la pulpa dental. Puede existir sensibilidad temporal después del procedimiento, que normalmente disminuye progresivamente." },
    ],
    cierre: {
      titulo: "Tu sonrisa merece conservar sus dientes naturales",
      bloques: [
        "En nuestra clínica apostamos por tratamientos conservadores que permitan mantener tus dientes naturales siempre que sea posible.",
        "Si tienes dolor dental, sensibilidad persistente o sospechas que puedes necesitar una endodoncia, no esperes a que las molestias empeoren.",
        { fuerte: "Pide tu cita y estudiaremos tu caso para ofrecerte la mejor solución." },
      ],
    },
    relacionados: ["protesis-rehabilitacion-oral", "limpieza-revision", "periodoncia"],
  },

  {
    slug: "periodoncia",
    nombre: "Periodoncia",
    corto: "Encías · Periodoncia",
    titulo: ["Periodoncia", "encías sanas, dientes firmes"],
    grupo: "salud",
    cats: ["adultos"],
    quien: null,
    descripcion: "Sangrado, inflamación o dientes que se mueven: tratamos las encías para conservar tus dientes.",
    seo: {
      titulo: "Periodoncia en Valencia (Jesús) | Dental Martín",
      descripcion: "Encías que sangran, inflamadas o dientes que se mueven: periodoncia en Jesús (Valencia). Diagnóstico y tratamiento explicados. Valoración sin coste.",
    },
    resumen:
      "La periodoncia trata las enfermedades de las encías y del hueso que sujeta los dientes. La gingivitis (encías inflamadas que sangran) es reversible; si no se trata puede avanzar a periodontitis o piorrea, que destruye el hueso y hace que los dientes se muevan.",
    datos: [
      { k: "Tratamiento básico", v: "2–4 sesiones*" },
      { k: "Anestesia", v: "Local" },
      { k: "Mantenimiento", v: "Cada 3–6 meses" },
      { k: "Para", v: "Adultos" },
    ],
    queEs: [
      "La placa bacteriana que se acumula en el borde de la encía provoca inflamación. Al principio solo hay sangrado; con el tiempo la bacteria avanza bajo la encía, forma bolsas y destruye el hueso.",
      "El tratamiento consiste en eliminar esa placa y el sarro de las raíces (raspado y alisado radicular), enseñarte a controlar la placa en casa y hacer revisiones periódicas de mantenimiento.",
    ],
    paraQuien: [
      "Encías que sangran al cepillarte o espontáneamente.",
      "Encías rojas, inflamadas o retraídas.",
      "Mal aliento persistente.",
      "Dientes que se mueven o se separan.",
      "Antecedentes familiares de piorrea, diabetes o tabaquismo.",
    ],
    pasos: [
      { t: "Estudio periodontal", d: "Medimos las bolsas de cada diente y hacemos radiografías." },
      { t: "Higiene y pautas", d: "Te enseñamos técnicas y utensilios adecuados para tu caso." },
      { t: "Raspado y alisado", d: "Limpieza profunda de las raíces con anestesia local, por cuadrantes." },
      { t: "Reevaluación", d: "Comprobamos cómo han respondido las encías." },
      { t: "Mantenimiento", d: "Revisiones cada 3–6 meses para que la enfermedad no vuelva." },
    ],
    dudas: [
      { q: "Si sangra, mejor no cepillar", a: "Al contrario: el sangrado es señal de inflamación por placa. Hay que cepillar bien, con suavidad, y tratar la causa." },
      { q: "¿Voy a perder los dientes?", a: "Detectada a tiempo y con mantenimiento, la periodontitis se controla y los dientes se conservan durante muchos años." },
      { q: "¿La limpieza profunda duele?", a: "Se hace con anestesia local, así que no duele. Después puede haber algo de sensibilidad unos días." },
    ],
    despues: [
      "La periodontitis es una enfermedad crónica: se controla, pero necesita mantenimiento. Cepillado, limpieza entre dientes y revisiones periódicas son la clave.",
    ],
    faqs: [
      { q: "¿La piorrea se cura?", a: "Se controla. Con tratamiento y mantenimiento se detiene su avance y se conservan los dientes." },
      { q: "¿Es contagiosa?", a: "Las bacterias pueden transmitirse, pero la enfermedad depende sobre todo de la higiene y de la predisposición de cada persona." },
      { q: "¿Tiene relación con otras enfermedades?", a: "Sí. La periodontitis se relaciona con la diabetes y con la salud cardiovascular, entre otras. Cuidar las encías también es cuidar la salud general." },
      { q: "¿Cada cuánto debo hacer mantenimiento?", a: "Normalmente cada 3 a 6 meses, según la gravedad y tu respuesta al tratamiento." },
    ],
    relacionados: ["limpieza-revision", "cirugia-oral-implantes", "endodoncia"],
  },

  {
    slug: "limpieza-revision",
    nombre: "Limpieza y revisión",
    corto: "Limpieza dental",
    titulo: ["Limpieza y revisión", "explicadas sin prisas"],
    grupo: "salud",
    cats: ["adultos", "peques"],
    quien: null,
    descripcion: "Higiene profesional y una revisión completa, con lo que vemos explicado con claridad.",
    seo: {
      titulo: "Limpieza dental en Valencia (Jesús) | Dental Martín",
      descripcion: "Limpieza dental profesional y revisión en Jesús (Valencia). Retiramos el sarro, pulimos y te explicamos cómo cuidar tu boca, sin prisas.",
    },
    resumen:
      "La limpieza dental profesional elimina el sarro y las manchas que el cepillo no puede quitar. Junto con la revisión, permite detectar caries, problemas de encías u otros problemas cuando todavía son pequeños y fáciles de tratar.",
    datos: [
      { k: "Frecuencia", v: "Cada 6–12 meses" },
      { k: "Duración", v: "30–45 min" },
      { k: "Anestesia", v: "No" },
      { k: "Para", v: "Todas las edades" },
    ],
    queEs: [
      "Con el tiempo, la placa se endurece y forma sarro, que solo se elimina con instrumental profesional. La limpieza lo retira con ultrasonidos, pule los dientes y elimina manchas superficiales.",
      "En la revisión exploramos dientes, encías, mordida y tejidos de la boca. Te contamos lo que vemos y, si hay algo que tratar, te damos opciones y presupuesto por escrito.",
    ],
    paraQuien: [
      "Todas las personas, como prevención, una o dos veces al año.",
      "Quien nota sarro, manchas o mal aliento.",
      "Personas con ortodoncia, implantes o prótesis.",
      "Embarazadas, por los cambios en las encías.",
    ],
    pasos: [
      { t: "Revisión", d: "Exploración completa y radiografías si hacen falta." },
      { t: "Ultrasonidos", d: "Eliminamos el sarro por encima y por debajo de la encía." },
      { t: "Pulido", d: "Pulimos los dientes y eliminamos manchas." },
      { t: "Consejos", d: "Te recomendamos cepillo, pasta y utensilios para tu caso." },
    ],
    dudas: [
      { q: "La limpieza desgasta el esmalte", a: "No. Los ultrasonidos eliminan el sarro, no el esmalte. Es un tratamiento seguro." },
      { q: "Después tengo los dientes separados", a: "El sarro a veces rellena huecos. Al retirarlo se nota el espacio real, que siempre ha estado ahí." },
      { q: "Me molesta mucho", a: "Dinos si tienes sensibilidad: ajustamos la potencia, vamos más despacio o aplicamos anestesia tópica." },
    ],
    despues: [
      "Puedes comer con normalidad. Si notas algo de sensibilidad, usa pasta para dientes sensibles unos días.",
    ],
    faqs: [
      { q: "¿Cada cuánto debo hacerme una limpieza?", a: "En general, cada 6–12 meses. Si tienes problemas de encías, puede ser cada 3–6 meses." },
      { q: "¿Duele una limpieza dental?", a: "No suele doler. Puede haber sensibilidad leve si hay mucho sarro o encías inflamadas." },
      { q: "¿Se puede hacer en el embarazo?", a: "Sí, y es recomendable, porque los cambios hormonales favorecen la inflamación de las encías." },
      { q: "¿La revisión incluye radiografías?", a: "Solo cuando son necesarias para el diagnóstico. Te lo explicamos antes." },
    ],
    relacionados: ["periodoncia", "estetica-dental", "odontopediatria"],
  },

  {
    slug: "pacientes-diversidad-funcional",
    nombre: "Pacientes con diversidad funcional",
    corto: "Diversidad funcional",
    titulo: ["Diversidad funcional", "una sonrisa sin barreras"],
    grupo: "salud",
    cats: ["adultos", "peques"],
    quien: null,
    descripcion: "Atención dental personalizada para personas con diversidad funcional: adaptamos los tratamientos, los tiempos y la forma de comunicarnos.",
    seo: {
      titulo: "Dentista para pacientes con diversidad funcional en Valencia | Dental Martín",
      descripcion: "Odontología para personas con diversidad funcional, autismo o discapacidad en Jesús (Valencia). Citas adaptadas, visitas progresivas y acompañamiento de la familia.",
    },
    resumen:
      "En nuestra clínica creemos que todas las personas merecen una atención bucodental de calidad, independientemente de sus capacidades o necesidades de apoyo. Por eso, ofrecemos una atención odontológica personalizada para personas con diversidad funcional, adaptando los tratamientos, los tiempos y la forma de comunicarnos a las características de cada paciente. Cada persona es diferente. Nuestra atención también debe serlo.",
    datos: [
      { k: "Para", v: "Niños, adolescentes y adultos" },
      { k: "Primera visita", v: "De adaptación" },
      { k: "Visita", v: "10–45 min*" },
      { k: "Anestesia", v: "Local, si hace falta" },
    ],
    queEsTitulo: "¿Qué es la odontología para pacientes con diversidad funcional?",
    queEs: [
      "Es el área de atención odontológica orientada a prevenir, diagnosticar y tratar los problemas bucodentales de personas que, debido a sus características físicas, intelectuales, sensoriales, cognitivas o conductuales, pueden necesitar adaptaciones o apoyos específicos durante la visita al dentista.",
      "No se trata de aplicar un tratamiento diferente por sistema, sino de adaptar la atención a las necesidades de cada persona. Para ello podemos modificar:",
      {
        lista: [
          "La duración y organización de las citas.",
          "La forma de explicar los procedimientos.",
          "El entorno y los estímulos del gabinete.",
          "Las técnicas de comunicación y acompañamiento.",
          "Los procedimientos clínicos y las medidas de apoyo necesarias.",
        ],
      },
      "El objetivo es facilitar el acceso a la atención dental y garantizar el mayor bienestar posible durante todo el proceso.",
      { fuerte: "Nuestro objetivo es cuidar su salud oral, prevenir enfermedades y conseguir que acudir al dentista sea una experiencia cómoda, respetuosa y positiva." },
    ],
    paraQuienTitulo: "¿Para quién está indicada?",
    paraQuienIntro: [
      "Esta atención está dirigida a niños, adolescentes y adultos que pueden necesitar adaptaciones para recibir tratamiento odontológico.",
      "Entre otros, incluye pacientes con:",
    ],
    paraQuien: [
      { t: "Diversidad funcional intelectual", d: "personas con discapacidad intelectual, síndrome de Down o dificultades de comprensión." },
      { t: "Diversidad funcional física", d: "personas con movilidad reducida, parálisis cerebral o dificultades para mantener determinadas posiciones." },
      { t: "Diversidad funcional sensorial", d: "personas con discapacidad visual o auditiva." },
      { t: "Trastornos del neurodesarrollo", d: "personas con autismo u otras condiciones que pueden requerir adaptaciones sensoriales o comunicativas." },
      { t: "Dificultades de comunicación o conducta", d: "pacientes que necesitan apoyos específicos para comprender y colaborar durante el tratamiento." },
      { t: "Enfermedades o situaciones médicas complejas", d: "personas que requieren una planificación odontológica individualizada." },
    ],
    paraQuienNota: [
      "Cada paciente será valorado de manera individual para identificar sus necesidades y establecer el plan de atención más adecuado.",
    ],
    apartados: [
      {
        id: "sesiones",
        indice: "Sesiones",
        titulo: "Sesiones: ¿cuántas visitas necesita el paciente?",
        bloques: [
          "El número de sesiones depende del estado de salud bucodental, del tratamiento necesario y de las características de cada persona.",
          "En algunos pacientes será posible realizar una revisión o tratamiento en una única visita. En otros, será recomendable dividir el procedimiento en varias sesiones. Podemos organizar las visitas de forma progresiva:",
          {
            lista: [
              { t: "Primera visita de adaptación", d: "conocer al paciente, familiarizarse con el entorno y establecer una relación de confianza." },
              { t: "Visita de valoración", d: "explorar la boca y realizar las pruebas diagnósticas necesarias." },
              { t: "Sesiones de tratamiento", d: "realizar los procedimientos indicados, adaptando los tiempos y las pausas." },
              { t: "Revisiones periódicas", d: "controlar la salud bucodental y reforzar las medidas preventivas." },
            ],
          },
          "Respetar el ritmo de cada persona es fundamental para conseguir una atención satisfactoria.",
        ],
      },
      {
        id: "anestesia",
        indice: "Anestesia",
        titulo: "Anestesia: ¿los tratamientos pueden realizarse sin dolor?",
        bloques: [
          "El bienestar del paciente es una prioridad durante cualquier tratamiento odontológico.",
          "Cuando el procedimiento lo requiere, utilizamos anestesia local para evitar el dolor y mejorar la comodidad durante la intervención.",
          "En función de las necesidades individuales, también podemos adaptar la forma de administrar la anestesia, explicar previamente cada paso y permitir pausas cuando sean necesarias.",
          "En determinados pacientes que presentan dificultades importantes para colaborar o necesitan procedimientos más complejos, se puede valorar la sedación o la anestesia general en un entorno sanitario adecuado y por profesionales cualificados.",
          { fuerte: "Cada tratamiento se planifica teniendo en cuenta las necesidades, la situación médica y el nivel de colaboración de cada persona." },
        ],
      },
      {
        id: "duracion",
        indice: "Duración",
        titulo: "Duración: ¿cuánto tiempo dura una visita?",
        bloques: [
          "La duración de las visitas depende del tratamiento y de las necesidades de apoyo del paciente. En ocasiones, una cita más corta y estructurada puede facilitar la colaboración y evitar el cansancio o la sobrecarga sensorial.",
          "Como orientación general:",
          {
            lista: [
              { t: "Primera visita y adaptación", d: "20–30 minutos." },
              { t: "Revisión bucodental", d: "30 minutos." },
              { t: "Limpieza dental", d: "30–40 minutos." },
              { t: "Aplicación de flúor", d: "10–15 minutos." },
              { t: "Empastes", d: "20–45 minutos." },
              { t: "Extracciones", d: "20–45 minutos." },
            ],
          },
          "Estos tiempos son orientativos y pueden variar considerablemente. En algunos casos será preferible realizar tratamientos sencillos en diferentes visitas, en lugar de concentrar todos los procedimientos en una única sesión.",
        ],
      },
    ],
    pasosTitulo: "¿Qué tratamientos realizamos?",
    pasosIndice: "Tratamientos",
    pasosIntro: [
      "Los pacientes con diversidad funcional pueden necesitar los mismos tratamientos odontológicos que cualquier otra persona. La diferencia está en adaptar la forma de realizarlos. Entre los principales tratamientos encontramos:",
    ],
    pasos: [
      { t: "Revisiones y diagnóstico bucodental", d: "Realizamos exploraciones periódicas para detectar caries, enfermedades de las encías, alteraciones de la mordida y otras patologías." },
      { t: "Limpiezas dentales", d: "Eliminamos la placa bacteriana y el sarro acumulado para prevenir enfermedades de las encías y mantener una buena higiene oral." },
      { t: "Tratamientos preventivos", d: "Aplicamos flúor cuando está indicado y realizamos selladores de fisuras para reducir el riesgo de caries." },
      { t: "Empastes y restauraciones", d: "Tratamos las caries y reconstruimos los dientes afectados para recuperar su función y evitar complicaciones." },
      { t: "Endodoncias", d: "Cuando la pulpa dental está afectada, podemos realizar tratamientos de conductos para intentar conservar el diente." },
      { t: "Extracciones dentales", d: "Cuando un diente no puede conservarse o su extracción está indicada, realizamos el procedimiento adaptándolo a las necesidades del paciente." },
      { t: "Tratamientos periodontales", d: "Prevenimos y tratamos las enfermedades de las encías, especialmente importantes en pacientes que presentan dificultades para mantener una higiene oral adecuada." },
      { t: "Prótesis y rehabilitación oral", d: "Cuando existen ausencias dentales o dificultades funcionales, valoramos las opciones de rehabilitación más adecuadas para cada persona." },
    ],
    dudasTitulo: "Lo que más preocupa a los familiares y pacientes",
    dudasIntro: [
      "Sabemos que acudir al dentista puede generar incertidumbre, especialmente cuando existen necesidades específicas de comunicación, movilidad o colaboración. Estas son algunas de las preocupaciones más habituales:",
    ],
    dudas: [
      { q: "¿Y si el paciente no colabora durante el tratamiento?", a: "No todos los pacientes responden de la misma manera ante una exploración dental. Por eso, podemos realizar visitas de adaptación, utilizar técnicas de comunicación sencillas, establecer rutinas y dividir los tratamientos en varias sesiones. No se debe forzar al paciente. Es importante respetar sus límites y valorar alternativas cuando sea necesario." },
      { q: "¿Puede acudir acompañado de un familiar o cuidador?", a: "Sí. La presencia de una persona de confianza puede facilitar la comunicación, reducir la ansiedad y aportar información importante sobre las necesidades del paciente. Siempre que sea posible y adecuado, facilitaremos su acompañamiento." },
      { q: "¿Qué ocurre si tiene miedo al dentista o hipersensibilidad sensorial?", a: "Podemos adaptar el entorno reduciendo estímulos como luces intensas, ruidos o esperas prolongadas. También podemos anticipar los procedimientos mediante fotografías, pictogramas, explicaciones sencillas o secuencias visuales." },
      { q: "¿Y si tiene dificultades para mantener la boca abierta?", a: "Valoraremos diferentes estrategias para facilitar la exploración y el tratamiento, utilizando apoyos y pausas cuando estén indicados." },
      { q: "¿Es más complicado tratar los dientes de una persona con diversidad funcional?", a: "No necesariamente. Muchos tratamientos pueden realizarse en consulta convencional con adaptaciones sencillas. Otros casos requieren una planificación más específica o derivación a un entorno especializado." },
      { q: "¿Es importante acudir al dentista aunque no tenga dolor?", a: "Sí. Las revisiones preventivas son fundamentales, ya que algunas enfermedades bucodentales pueden avanzar sin producir síntomas evidentes." },
    ],
    despuesTitulo: "Después del tratamiento: ¿qué cuidados debemos tener?",
    despues: [
      "El cuidado bucodental diario es especialmente importante para mantener los resultados de los tratamientos y prevenir nuevas enfermedades. Recomendamos:",
      {
        lista: [
          "Cepillar los dientes al menos dos veces al día con pasta fluorada.",
          "Adaptar el cepillo a las capacidades y necesidades de cada persona.",
          "Utilizar cepillos eléctricos o mangos adaptados cuando faciliten la higiene.",
          "Supervisar o ayudar en el cepillado cuando sea necesario.",
          "Limpiar los espacios interdentales con los instrumentos adecuados.",
          "Controlar el consumo frecuente de alimentos y bebidas azucaradas.",
          "Mantener revisiones odontológicas periódicas.",
        ],
      },
      "En pacientes con dificultades para realizar su higiene de forma autónoma, los familiares y cuidadores desempeñan un papel fundamental.",
      { fuerte: "La prevención y la constancia son las mejores herramientas para mantener una boca sana." },
    ],
    quienTitulo: "¿Quién realiza estos tratamientos?",
    quienTexto: [
      "Los tratamientos son realizados por odontólogos y profesionales de la salud bucodental con experiencia en la atención a personas con diferentes necesidades de apoyo.",
      "Es importante que el equipo conozca las características de cada paciente, sus antecedentes médicos, su medicación habitual y las posibles dificultades que puedan aparecer durante la atención.",
      "Cuando el caso lo requiere, se puede trabajar de forma coordinada con otros profesionales sanitarios o derivar al paciente a unidades especializadas en atención odontológica a personas con necesidades especiales.",
      "Nuestro compromiso es ofrecer una atención individualizada, respetuosa y adaptada a cada persona.",
    ],
    preguntasTitulo: "Preguntas frecuentes sobre odontología y diversidad funcional",
    faqs: [
      { q: "¿La Seguridad Social cubre los tratamientos dentales de personas con discapacidad?", a: "En la Comunidad Valenciana existen prestaciones específicas de salud bucodental para personas mayores de 14 años con discapacidad intelectual o con una discapacidad limitante de la movilidad de los miembros superiores que impida realizar correctamente el autocuidado oral. La cobertura está sujeta a los criterios e indicaciones establecidos por el sistema sanitario público." },
      { q: "¿Es necesario acudir con un informe médico?", a: "No siempre, pero es recomendable aportar informes médicos cuando existan enfermedades, tratamientos farmacológicos, alergias o circunstancias que puedan influir en la atención odontológica." },
      { q: "¿Puede acudir una persona con autismo al dentista?", a: "Por supuesto. Es importante adaptar la consulta a sus necesidades individuales. Podemos utilizar apoyos visuales, anticipar los procedimientos, reducir estímulos sensoriales y establecer visitas progresivas para favorecer su adaptación." },
      { q: "¿Qué ocurre si el paciente no puede realizarse el tratamiento en una consulta convencional?", a: "Cuando las necesidades del paciente impiden realizar el tratamiento de forma segura en consulta convencional, valoramos otras alternativas, como la atención en unidades especializadas o tratamientos bajo sedación o anestesia general, cuando estén indicados." },
      { q: "¿Los cuidadores pueden participar en la higiene dental?", a: "Sí. Cuando el paciente necesita ayuda, los familiares y cuidadores pueden colaborar en el cepillado y en el mantenimiento de la higiene oral. También podemos enseñarles técnicas y pautas para facilitar esta tarea." },
      { q: "¿Cada cuánto tiempo debe acudir al dentista?", a: "Depende del riesgo de caries, el estado de las encías, la autonomía para realizar la higiene y las necesidades de cada persona. El odontólogo establecerá la frecuencia de revisión más adecuada." },
      { q: "¿Se pueden utilizar pictogramas para explicar los tratamientos?", a: "Sí. Los pictogramas, fotografías, vídeos y secuencias visuales son recursos muy útiles para anticipar las visitas y facilitar la comprensión de los procedimientos, especialmente en personas con dificultades de comunicación." },
      { q: "¿Qué información debemos facilitar antes de la primera visita?", a: "Es conveniente informar sobre los diagnósticos o condiciones que puedan influir en la atención, la medicación habitual y las alergias, las dificultades de comunicación o comprensión, la sensibilidad a luces, sonidos o determinados estímulos, las experiencias dentales anteriores y los apoyos o estrategias que facilitan la colaboración. Esta información nos permitirá preparar una visita adaptada a sus necesidades." },
    ],
    cierre: {
      titulo: "En nuestra clínica, cada sonrisa cuenta",
      bloques: [
        "Creemos en una odontología accesible, inclusiva y centrada en las personas.",
        "Sabemos que cada paciente tiene unas necesidades, unas capacidades y un ritmo diferentes. Por eso, trabajamos para eliminar barreras y ofrecer una atención dental basada en el respeto, la confianza y la cercanía.",
        "Queremos que tanto los pacientes como sus familiares y cuidadores encuentren en nuestra clínica un espacio donde se sientan escuchados, acompañados y seguros.",
        { fuerte: "Porque cuidar la salud bucodental no debería tener barreras." },
      ],
    },
    relacionados: ["odontopediatria", "limpieza-revision", "endodoncia"],
  },
];

// Sin prototipo: una dirección como /…/constructor o /…/__proto__ no encuentra nada.
export const tratamientoPorSlug = Object.assign(Object.create(null), Object.fromEntries(TRATAMIENTOS.map((t) => [t.slug, t])));
export const tratamientosDeGrupo = (grupo) => TRATAMIENTOS.filter((t) => t.grupo === grupo);
