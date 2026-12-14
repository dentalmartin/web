// Textos legales y sanitarios de la web. Redactados por El Atelier como base (nov 2026):
// los revisa y aprueba la asesoría de la clínica antes de publicar. Lo que va entre corchetes lo completa la clínica
// (se toma de TITULAR en sitio.js). Cada sección: { h: título, p: [párrafos], li: [lista] }.

import { TITULAR, DIRECCION, CP_CIUDAD, TEL_VISIBLE, DOMINIO, pendiente } from "./sitio.js";

const RESPONSABLE = `${TITULAR.razonSocial}, con CIF ${TITULAR.cif} y domicilio en ${DIRECCION}, ${CP_CIUDAD}`;
const CONTACTO = `${pendiente(TITULAR.email) ? "" : `por correo electrónico a ${TITULAR.email}, `}por escrito a ${DIRECCION}, ${CP_CIUDAD}, o en la propia clínica`;
const WEB = DOMINIO.replace("https://", "");

export const LEGAL = {
  "aviso-legal": {
    nombre: "Aviso legal",
    titulo: [["Aviso legal"]],
    identificacion: true,
    secciones: [
      {
        h: "Objeto",
        p: [
          `Este aviso regula el acceso y el uso de la web ${WEB}, de la que es titular ${TITULAR.razonSocial}. Cumple con el artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI).`,
          "Navegar por la web supone aceptar este aviso, las condiciones de uso y las políticas de privacidad y de cookies.",
        ],
      },
      {
        h: "Propiedad intelectual",
        p: [
          "Los textos, el diseño, el logotipo, la marca y las fotografías de la clínica pertenecen a Dental Martín o se usan con permiso de sus autores. Algunas imágenes de los tratamientos son ilustraciones creadas para la clínica y no muestran casos reales.",
          "No se pueden copiar, distribuir ni modificar sin autorización por escrito, salvo para uso personal y privado.",
        ],
      },
      {
        h: "Responsabilidad",
        p: [
          "Cuidamos que la información sea correcta y esté al día, pero es general y no sustituye una valoración en consulta. No respondemos de las decisiones que se tomen solo a partir de ella.",
          "No nos hacemos responsables de los fallos técnicos ajenos a la clínica ni del contenido de las webs externas a las que enlazamos.",
        ],
      },
      {
        h: "Ley aplicable",
        p: ["Este aviso se rige por la legislación española. Cualquier conflicto se resolverá ante los juzgados y tribunales que correspondan según la normativa vigente."],
      },
    ],
  },

  privacidad: {
    nombre: "Privacidad",
    titulo: [["Política de"], ["privacidad", true]],
    secciones: [
      {
        h: "Quién es el responsable",
        p: [`El responsable del tratamiento de tus datos es ${RESPONSABLE}. Puedes escribirnos ${CONTACTO}.`],
      },
      {
        h: "Qué datos tratamos",
        li: [
          "Los que nos das al pedir cita o hacer una consulta por teléfono, WhatsApp o en la clínica: nombre, teléfono y el motivo de la consulta.",
          "Los datos de salud necesarios para atenderte, que forman parte de tu historia clínica.",
          "Los datos de navegación, solo si aceptas las cookies de medición (ver la política de cookies).",
        ],
        p: ["Esta web no tiene formularios ni zona privada: no recoge datos personales mientras navegas, salvo lo indicado sobre las cookies."],
      },
      {
        h: "Para qué los usamos y con qué base legal",
        li: [
          "Gestionar tus citas y responder tus consultas: por tu consentimiento y para aplicar, a petición tuya, medidas previas a la atención.",
          "Prestarte la asistencia sanitaria y llevar tu historia clínica: por la relación asistencial y por obligación legal (artículo 9.2.h del Reglamento General de Protección de Datos).",
          "Cumplir obligaciones contables, fiscales y sanitarias: por obligación legal.",
          "Medir las visitas a la web: solo con tu consentimiento, que puedes retirar en cualquier momento.",
        ],
      },
      {
        h: "Cuánto tiempo los guardamos",
        p: [
          "Los datos de citas y consultas, mientras dure la relación y después durante los plazos legales.",
          "La historia clínica, como mínimo el tiempo que fija la Ley 41/2002, de autonomía del paciente (cinco años desde el alta de cada proceso asistencial), o el que establezca la normativa de la Comunitat Valenciana si es mayor.",
        ],
      },
      {
        h: "A quién se comunican",
        p: [
          "No vendemos ni cedemos tus datos. Solo se comunican cuando lo exige la ley (por ejemplo, a la Administración sanitaria o tributaria) o a tu aseguradora si nos lo pides.",
          "Trabajan con nosotros proveedores que tratan datos por encargo y con contrato: programa de gestión de la clínica, laboratorio dental y alojamiento de la web.",
          "Si nos escribes por WhatsApp, el servicio lo presta Meta Platforms Ireland Limited, que puede transferir datos a Estados Unidos con las garantías del Marco de Privacidad de Datos UE-EE. UU. Te recomendamos no enviar por WhatsApp información de salud más allá de lo necesario para pedir cita.",
        ],
      },
      {
        h: "Menores",
        p: ["Los datos de menores de 14 años los facilita y autoriza su madre, padre o tutor legal, que es quien acompaña al menor en la consulta."],
      },
      {
        h: "Tus derechos",
        p: [
          `Puedes pedir el acceso, la rectificación, la supresión, la oposición, la limitación del tratamiento y la portabilidad de tus datos, y retirar tu consentimiento en cualquier momento. Para hacerlo, escríbenos ${CONTACTO}, indicando qué derecho ejerces y con una copia de tu documento de identidad.`,
          "Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
        ],
      },
    ],
  },

  cookies: {
    nombre: "Cookies",
    titulo: [["Política de"], ["cookies", true]],
    cookies: true,
    secciones: [
      {
        h: "Qué son",
        p: [
          "Las cookies son pequeños archivos que la web guarda en tu dispositivo para recordar tus preferencias o medir cómo se usa. Cumplimos con el artículo 22.2 de la LSSI y con la guía de cookies de la Agencia Española de Protección de Datos.",
          "Solo usamos cookies de medición y publicidad si las aceptas. Las técnicas, imprescindibles para que la web funcione, no necesitan tu consentimiento.",
        ],
      },
      {
        h: "Cómo cambiar tu decisión",
        p: [
          "Puedes cambiar tu elección en cualquier momento con el enlace Configurar cookies del pie de la web. También puedes borrar las cookies desde la configuración de tu navegador.",
        ],
      },
    ],
    tabla: [
      ["dm-cookies", "Propia (almacenamiento local)", "Técnica: recuerda si aceptaste o rechazaste las cookies", "Hasta que la borres"],
      ["_ga, _ga_*", "Google Ireland Ltd. (Google Analytics, vía Google Tag Manager)", "Medición: cuenta visitas y páginas vistas de forma agregada", "Hasta 2 años"],
      ["_fbp", "Meta Platforms Ireland Ltd. (píxel de Meta)", "Publicidad: medir anuncios y mostrar recordatorios", "Hasta 3 meses"],
      ["Cookies de Google Maps", "Google Ireland Ltd.", "Mostrar el mapa interactivo. Solo se cargan si aceptas o si pulsas Ver mapa", "Según Google"],
    ],
  },

  "condiciones-de-uso": {
    nombre: "Condiciones de uso",
    titulo: [["Condiciones"], ["de uso", true]],
    secciones: [
      {
        h: "Uso de la web",
        p: [
          "Te comprometes a usar la web de forma lícita, sin dañar su funcionamiento ni intentar acceder a partes no públicas, y sin usar sus contenidos con fines comerciales sin permiso.",
        ],
      },
      {
        h: "Información sanitaria de la web",
        p: [
          "Los textos sobre tratamientos, plazos y precios son orientativos y generales. Cada caso se valora en consulta y el plan y el presupuesto se dan por escrito antes de empezar.",
          "La web no es un canal de urgencias. Si tienes una urgencia, llámanos en horario de clínica. Ante una urgencia vital, llama al 112.",
        ],
      },
      {
        h: "Citas",
        p: [
          `Puedes pedir cita por teléfono o WhatsApp en el ${TEL_VISIBLE}. La cita queda confirmada cuando te respondemos. Si no puedes venir, avísanos con antelación para poder atender a otra persona.`,
        ],
      },
      {
        h: "Enlaces a otras webs",
        p: ["Los enlaces a Google, Instagram, WhatsApp u otras webs se ofrecen para tu comodidad. Esas webs tienen sus propias condiciones y políticas."],
      },
      {
        h: "Cambios",
        p: ["Podemos actualizar estas condiciones. La versión vigente es siempre la publicada en esta página."],
      },
    ],
  },

  "informacion-sanitaria": {
    nombre: "Información sanitaria",
    titulo: [["Información"], ["sanitaria", true]],
    sanitaria: true,
    secciones: [
      {
        h: "Tus derechos como paciente",
        li: [
          "Recibir información clara y comprensible sobre tu diagnóstico, las opciones de tratamiento, sus riesgos y alternativas.",
          "Dar tu consentimiento informado antes de cualquier tratamiento. En intervenciones y procedimientos con riesgo, por escrito.",
          "Acceder a tu historia clínica y pedir una copia.",
          "Recibir el presupuesto por escrito antes de empezar el tratamiento.",
          "La confidencialidad de tus datos de salud.",
        ],
        p: ["Estos derechos están recogidos, entre otras, en la Ley 41/2002, de autonomía del paciente, y en la Ley 10/2014, de Salud de la Comunitat Valenciana."],
      },
      {
        h: "Hojas de reclamaciones",
        p: ["Tienes a tu disposición hojas de reclamaciones oficiales en la recepción de la clínica. También puedes hacernos llegar cualquier sugerencia por teléfono, WhatsApp o en persona."],
      },
      {
        h: "Sobre la información y las imágenes de esta web",
        p: [
          "La información es general y divulgativa: no sustituye la valoración de un profesional. Los plazos, duraciones y precios son orientativos.",
          "Las imágenes de los tratamientos son ilustraciones creadas para la clínica: no muestran pacientes ni resultados reales. Las fotos de la clínica y del equipo sí son reales.",
          "No prometemos resultados: cada boca es distinta y el resultado depende de cada caso.",
        ],
      },
      {
        h: "Urgencias",
        p: ["Atendemos urgencias dentales sin cita en horario de clínica. Fuera de ese horario, o ante una urgencia vital, llama al 112."],
      },
    ],
  },
};
