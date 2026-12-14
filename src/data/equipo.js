import { DOMINIO } from "./sitio.js";

// Lo que falta lo completa la clínica: número de colegiado (colegiado) y, si se quiere, un texto (bio).

// Formación (título y año) oculta de momento en los perfiles. Poner a true para volver a mostrarla.
export const MOSTRAR_FORMACION = false;

export const DOCTORES = [
  {
    slug: "dra-angela-martin",
    seo: { titulo: "Dra. Ángela Martín, ortodoncista en Valencia | Dental Martín", descripcion: "Dra. Ángela Martín Tarazona, directora de Dental Martín (Jesús, Valencia). Ortodoncia e Invisalign para niños y adultos. Formación y cita." },
    nombre: "Dra. Ángela Martín Tarazona",
    corto: "Dra. Ángela Martín",
    inicial: "Á",
    rol: "Directora clínica · Ortodoncia",
    frase: "Fundó la clínica con una idea sencilla: que cada paciente entienda su boca y su tratamiento.",
    intro:
      "Fundó Dental Martín en el barrio de Jesús con una idea: que cada paciente salga de la consulta entendiendo su boca. Dirige la clínica y lleva personalmente todos los tratamientos de ortodoncia y ortodoncia invisible con Invisalign.",
    bio: [], // texto sobre el doctor; si está vacío, la sección no se muestra
    colegiado: "46003357", // número de colegiado/a (ICOEV): sale en su perfil, el aviso legal e información sanitaria
    areas: [
      "Ortodoncia invisible con Invisalign para adultos y adolescentes.",
      "Ortodoncia con brackets e interceptiva infantil.",
      "Coordinación de tratamientos completos y casos multidisciplinares.",
    ],
    tratamientos: ["ortodoncia-invisible", "ortodoncia"],
    formacion: [
      ["[Grado en Odontología]", "[Universidad, año]"],
      ["[Máster en Ortodoncia]", "[Centro, año]"],
      ["[Certificación Invisalign]", "[Año]"],
    ],
    ld: {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${DOMINIO}/equipo/dra-angela-martin#persona`,
      name: "Ángela Martín Tarazona",
      honorificPrefix: "Dra.",
      jobTitle: "Directora clínica y ortodoncista",
      worksFor: { "@id": `${DOMINIO}/#clinica` },
      knowsAbout: ["Ortodoncia", "Ortodoncia invisible", "Invisalign"],
      identifier: { "@type": "PropertyValue", propertyID: "Número de colegiado (ICOEV)", value: "46003357" },
      url: `${DOMINIO}/equipo/dra-angela-martin`,
    },
  },
  {
    slug: "dr-alejandro-martinez",
    seo: { titulo: "Dr. Alejandro Martínez, cirugía oral e implantes en Valencia | Dental Martín", descripcion: "Dr. Alejandro Martínez, en Dental Martín (Jesús, Valencia). Cirugía oral, implantes dentales y prótesis. Formación y cita." },
    nombre: "Dr. Alejandro Martínez",
    corto: "Dr. Alejandro Martínez",
    inicial: "A",
    rol: "Cirugía y prótesis",
    frase: "Cirugía oral, implantes y la prótesis que va sobre ellos, con el mismo responsable de principio a fin.",
    intro:
      "Lleva la cirugía oral y los implantes de la clínica, y también la prótesis que va sobre ellos: así el mismo profesional te acompaña de principio a fin.",
    bio: [], // texto sobre el doctor; si está vacío, la sección no se muestra
    colegiado: "46005127", // número de colegiado/a (ICOEV): sale en su perfil, el aviso legal e información sanitaria
    areas: [
      "Cirugía oral: extracciones complejas y muelas del juicio.",
      "Implantes dentales.",
      "Prótesis sobre implantes.",
    ],
    tratamientos: ["cirugia-oral-implantes", "protesis-rehabilitacion-oral"],
    formacion: [
      ["[Grado en Odontología]", "[Universidad, año]"],
      ["[Máster o formación en cirugía e implantes]", "[Centro, año]"],
    ],
    ld: {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${DOMINIO}/equipo/dr-alejandro-martinez#persona`,
      name: "Alejandro Martínez",
      honorificPrefix: "Dr.",
      jobTitle: "Odontólogo · Cirugía oral, implantes y prótesis",
      worksFor: { "@id": `${DOMINIO}/#clinica` },
      knowsAbout: ["Cirugía oral", "Implantes dentales", "Prótesis dental"],
      identifier: { "@type": "PropertyValue", propertyID: "Número de colegiado (ICOEV)", value: "46005127" },
      url: `${DOMINIO}/equipo/dr-alejandro-martinez`,
    },
  },
  {
    slug: "dr-federico-mahiques",
    seo: { titulo: "Dr. Federico Mahiques, prótesis y estética dental en Valencia | Dental Martín", descripcion: "Dr. Federico Mahiques, en Dental Martín (Jesús, Valencia). Prótesis dentales, diseño de sonrisa y estética dental. Formación y cita." },
    nombre: "Dr. Federico Mahiques",
    corto: "Dr. Federico Mahiques",
    inicial: "F",
    rol: "Prótesis y estética",
    frase: "Más de 20 años dedicado a la rehabilitación y la estética de la sonrisa.",
    intro:
      "Más de 20 años dedicado a la rehabilitación y la estética de la sonrisa: prótesis, carillas y diseño de sonrisa.",
    bio: [], // texto sobre el doctor; si está vacío, la sección no se muestra
    colegiado: "46002883", // número de colegiado/a (ICOEV): sale en su perfil, el aviso legal e información sanitaria
    areas: [
      "Prótesis fijas y removibles sobre dientes e implantes.",
      "Rehabilitación oral completa.",
      "Diseño de sonrisa digital.",
      "Estética dental: blanqueamiento y carillas.",
    ],
    tratamientos: ["protesis-rehabilitacion-oral", "diseno-de-sonrisa", "estetica-dental"],
    formacion: [
      ["Licenciatura en Odontología", "Universidad Alfonso X El Sabio"],
      ["Planificación de implantes guiada por ordenador", "Nobel Biocare, 2006"],
      ["Sedación consciente en odontología", "Acreditación"],
      ["Implantes cigomáticos, elevación de seno y regeneración ósea", "Formación avanzada"],
    ],
    ld: {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${DOMINIO}/equipo/dr-federico-mahiques#persona`,
      name: "Federico Mahiques",
      honorificPrefix: "Dr.",
      jobTitle: "Odontólogo · Prótesis y estética dental",
      worksFor: { "@id": `${DOMINIO}/#clinica` },
      alumniOf: "Universidad Alfonso X El Sabio",
      knowsAbout: ["Prótesis dental", "Rehabilitación oral", "Diseño de sonrisa", "Estética dental"],
      identifier: { "@type": "PropertyValue", propertyID: "Número de colegiado (ICOEV)", value: "46002883" },
      url: `${DOMINIO}/equipo/dr-federico-mahiques`,
    },
  },
  {
    slug: "dra-mariana-gavila",
    seo: { titulo: "Dra. Mariana Gavilá, endodoncia y odontopediatría en Valencia | Dental Martín", descripcion: "Dra. Mariana Gavilá, en Dental Martín (Jesús, Valencia). Endodoncia y odontopediatría: dentista infantil para niños y niñas. Formación y cita." },
    nombre: "Dra. Mariana Gavilá",
    corto: "Dra. Mariana Gavilá",
    inicial: "M",
    rol: "Endodoncia y odontopediatría",
    frase: "Salvar el diente propio siempre que se pueda, y que los más pequeños vengan contentos al dentista.",
    intro:
      "Se ocupa de la endodoncia y de la odontopediatría: salvar el diente propio siempre que se pueda y que los más pequeños vengan tranquilos a su revisión.",
    bio: [], // texto sobre el doctor; si está vacío, la sección no se muestra
    colegiado: "46004085", // número de colegiado/a (ICOEV): sale en su perfil, el aviso legal e información sanitaria
    areas: [
      "Endodoncia: tratamiento de conductos.",
      "Odontopediatría: revisiones, prevención y tratamientos para niños y niñas.",
    ],
    tratamientos: ["endodoncia", "odontopediatria"],
    formacion: [
      ["[Grado en Odontología]", "[Universidad, año]"],
      ["[Máster o formación en endodoncia / odontopediatría]", "[Centro, año]"],
    ],
    ld: {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${DOMINIO}/equipo/dra-mariana-gavila#persona`,
      name: "Mariana Gavilá",
      honorificPrefix: "Dra.",
      jobTitle: "Odontóloga · Endodoncia y odontopediatría",
      worksFor: { "@id": `${DOMINIO}/#clinica` },
      knowsAbout: ["Endodoncia", "Odontopediatría"],
      identifier: { "@type": "PropertyValue", propertyID: "Número de colegiado (ICOEV)", value: "46004085" },
      url: `${DOMINIO}/equipo/dra-mariana-gavila`,
    },
  },
];

// Resto del equipo. Formato: { nombre: "…", rol: "…", foto: "/img/equipo/archivo.jpg" } (foto cuadrada: cara y hombros).
export const RESTO_EQUIPO = [{ nombre: "Tania", rol: "Recepción", foto: "/img/equipo/tania.jpg" }];

// Sin prototipo: una dirección como /…/constructor o /…/__proto__ no encuentra nada.
export const doctorPorSlug = Object.assign(Object.create(null), Object.fromEntries(DOCTORES.map((d) => [d.slug, d])));
