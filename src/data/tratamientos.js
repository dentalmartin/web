// Contenido de cada tratamiento. Textos redactados para la web: los datos médicos y plazos los valida la clínica
// antes de publicar. Lo que está entre corchetes está pendiente de confirmar.
//
// Estructura de cada ficha:
//   resumen   → respuesta corta (la que Google puede mostrar como fragmento destacado)
//   datos     → cifras rápidas de la cabecera
//   queEs, paraQuien, destacado (opcional), pasos, dudas (miedos habituales), despues, faqs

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
    nombre: "Odontopediatría y pacientes especiales",
    corto: "Odontopediatría",
    titulo: ["Odontopediatría", "con calma y a su ritmo"],
    grupo: "peques",
    cats: ["peques"],
    quien: "dra-mariana-gavila",
    descripcion: "Dentista infantil y atención a pacientes con necesidades especiales, sin prisas y con mucha paciencia.",
    seo: {
      titulo: "Dentista infantil en Valencia (Jesús) | Dental Martín",
      descripcion: "Odontopediatría y pacientes especiales en Jesús (Valencia): revisiones, prevención y caries infantil, con calma y a su ritmo. Valoración sin coste.",
    },
    resumen:
      "La odontopediatría cuida la boca de bebés, niños y adolescentes. Nos centramos en prevenir, en detectar a tiempo y en que cada visita sea una experiencia tranquila. También atendemos a pacientes con necesidades especiales, adaptando el tiempo y el trato.",
    datos: [
      { k: "Primera visita", v: "Con el primer diente o antes del año" },
      { k: "Revisiones", v: "Cada 6 meses" },
      { k: "Enfoque", v: "Prevención" },
      { k: "Para", v: "0 a 14 años" },
    ],
    queEs: [
      "Los dientes de leche importan: guardan el sitio de los definitivos, permiten masticar y hablar bien e influyen en el crecimiento de la cara. Una caries en un diente de leche también duele y puede infectarse.",
      "En la consulta infantil explicamos lo que vamos a hacer con palabras que el niño entienda, le dejamos tocar y ver los instrumentos y avanzamos a su ritmo. El objetivo es que crezca sin miedo al dentista.",
    ],
    paraQuien: [
      "Bebés: primera visita con la salida del primer diente o antes del primer año.",
      "Niños con caries, manchas o dientes que salen torcidos.",
      "Niños que se chupan el dedo, respiran por la boca o rechinan los dientes.",
      "Pacientes con necesidades especiales que requieren más tiempo y adaptación.",
    ],
    pasos: [
      { t: "Primera toma de contacto", d: "Conocemos al niño y a la familia y dejamos que se familiarice con la consulta." },
      { t: "Revisión", d: "Exploración sencilla y, si hace falta, radiografías adaptadas." },
      { t: "Prevención", d: "Flúor, selladores de fisuras y técnica de cepillado según la edad." },
      { t: "Tratamiento si hace falta", d: "Empastes, pulpotomías o mantenedores de espacio, explicados antes a padres y niños." },
      { t: "Seguimiento", d: "Revisiones cada seis meses para vigilar el crecimiento y la salida de los dientes." },
    ],
    dudas: [
      { q: "Mi hijo tiene miedo", a: "Es normal. Vamos poco a poco, sin forzar, y nunca empezamos un tratamiento sin que el niño esté preparado. Muchas veces la primera visita es solo para conocernos." },
      { q: "¿Puedo entrar con él?", a: "Sí. En los más pequeños tu presencia les da seguridad. Te iremos indicando cómo ayudar." },
      { q: "Son dientes de leche, ¿hace falta tratarlos?", a: "Sí. Una caries en un diente de leche puede doler, infectarse y afectar al diente definitivo que está debajo." },
    ],
    despues: [
      "Te damos pautas de cepillado, uso de pasta con flúor según la edad y consejos de alimentación para reducir el riesgo de caries.",
    ],
    faqs: [
      { q: "¿Cuándo debe ir mi hijo al dentista por primera vez?", a: "Con la salida del primer diente o, como tarde, al cumplir un año. Así prevenimos problemas y el niño se acostumbra a la consulta." },
      { q: "¿Qué son los selladores?", a: "Una capa fina que se aplica sobre las muelas para proteger las fisuras donde suele empezar la caries. Es rápido e indoloro." },
      { q: "¿Qué pasta de dientes debe usar?", a: "Pasta con flúor adaptada a su edad, en la cantidad que te indicaremos: un grano de arroz en menores de 3 años y un guisante a partir de esa edad." },
      { q: "¿Atendéis a pacientes con necesidades especiales?", a: "Sí. Adaptamos el tiempo, el entorno y la comunicación. Cuéntanos antes de la visita lo que necesitáis." },
    ],
    relacionados: ["ortodoncia", "limpieza-revision", "ortodoncia-invisible"],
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
  },

  {
    slug: "endodoncia",
    nombre: "Endodoncia",
    corto: "Endodoncia",
    titulo: ["Endodoncia", "para salvar el diente"],
    grupo: "salud",
    cats: ["adultos"],
    quien: "dra-mariana-gavila",
    descripcion: "Tratamos el nervio dañado para conservar tu diente natural y eliminar el dolor.",
    seo: {
      titulo: "Endodoncia en Valencia (Jesús) | Dental Martín",
      descripcion: "Endodoncia en Jesús (Valencia): tratamos el nervio para conservar tu diente, con anestesia local y explicado paso a paso. Urgencias sin cita.",
    },
    resumen:
      "La endodoncia, conocida como matar el nervio, elimina la pulpa dañada o infectada del interior del diente, desinfecta los conductos y los sella. Permite conservar el diente natural en lugar de extraerlo. Se hace con anestesia local y no duele.",
    datos: [
      { k: "Sesiones", v: "1 o 2" },
      { k: "Anestesia", v: "Local" },
      { k: "Duración", v: "60–90 min*" },
      { k: "Para", v: "Adultos y adolescentes" },
    ],
    queEs: [
      "Dentro de cada diente hay un tejido con nervios y vasos sanguíneos: la pulpa. Cuando una caries profunda, una fractura o un golpe la dañan, se inflama o se infecta y aparece el dolor.",
      "En la endodoncia retiramos ese tejido, limpiamos y desinfectamos los conductos con instrumental de precisión y los rellenamos con un material sellador. Después el diente se reconstruye y, a menudo, se protege con una corona.",
    ],
    paraQuien: [
      "Dolor intenso o espontáneo, sobre todo por la noche.",
      "Sensibilidad al frío o al calor que dura mucho tiempo.",
      "Flemón, inflamación o una bolita en la encía.",
      "Diente oscurecido tras un golpe.",
      "Caries muy profundas que llegan al nervio.",
    ],
    pasos: [
      { t: "Diagnóstico", d: "Exploración, pruebas de sensibilidad y radiografía." },
      { t: "Anestesia", d: "Dormimos la zona para que no notes dolor." },
      { t: "Limpieza de conductos", d: "Retiramos la pulpa y desinfectamos el interior del diente." },
      { t: "Sellado", d: "Rellenamos y sellamos los conductos." },
      { t: "Reconstrucción", d: "Reconstruimos el diente y valoramos si necesita una corona." },
    ],
    dudas: [
      { q: "La endodoncia duele", a: "Es un mito. Con anestesia local el tratamiento es indoloro. De hecho, alivia el dolor que trae al paciente." },
      { q: "¿No es mejor sacar el diente?", a: "Conservar el diente natural casi siempre es la mejor opción: mantiene la mordida y evita tener que reponerlo después con un implante o un puente." },
      { q: "¿El diente queda débil?", a: "Un diente endodonciado puede ser más frágil, por eso valoramos protegerlo con una corona." },
    ],
    despues: [
      "Es normal notar molestia al masticar unos días. Evita masticar fuerte con ese diente hasta la reconstrucción definitiva y toma la medicación indicada si hace falta.",
    ],
    faqs: [
      { q: "¿Cuánto dura una endodoncia?", a: "Suele hacerse en una sesión de 60 a 90 minutos. Algunos casos necesitan dos." },
      { q: "¿Puedo trabajar después?", a: "Sí, normalmente puedes hacer vida normal ese mismo día." },
      { q: "¿Se puede repetir una endodoncia?", a: "Sí. Si una endodoncia antigua falla, a veces se puede retratar para salvar el diente." },
      { q: "¿Necesitaré una corona?", a: "En muelas y dientes muy destruidos suele recomendarse para protegerlos. Te lo explicamos en cada caso." },
    ],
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
];

// Sin prototipo: una dirección como /…/constructor o /…/__proto__ no encuentra nada.
export const tratamientoPorSlug = Object.assign(Object.create(null), Object.fromEntries(TRATAMIENTOS.map((t) => [t.slug, t])));
export const tratamientosDeGrupo = (grupo) => TRATAMIENTOS.filter((t) => t.grupo === grupo);
