// Fotos de la web. HOY SON DE MUESTRA (Pexels, licencia libre) para ver cómo quedará la web:
// no son de la clínica ni de su equipo. Al tener las fotos reales, se guardan en public/img/
// con el mismo nombre y se cambia la ruta aquí. Con MUESTRA = false desaparece la etiqueta Foto de muestra.

export const MUESTRA = true;

const m = (nombre) => `/img/muestra/${nombre}.jpg`;

// Efecto de afuera hacia adentro: la fachada se acerca a la puerta y al cruzarla aparece el interior.
// PUERTA es el punto de la foto de afuera hacia el que se acerca la cámara (horizontal y vertical, en %).
// Fotos REALES de la clínica. La cámara se acerca a la M que se ve a través del escaparate (puerta)
// y aparece dentro, delante de la misma M (puntoDentro). Si se cambian las fotos, se ajustan los dos puntos.
export const ENTRADA = {
  afuera: { src: "/img/clinica-afuera.jpg", alt: "Fachada de Dental Martín en la calle Callosa d'En Sarrià, barrio de Jesús, Valencia" },
  adentro: { src: "/img/clinica-adentro.jpg", alt: "Recepción de Dental Martín con la M del logo en la pared" },
  puerta: "40% 52%",
  puntoDentro: "50% 38%",
};

// Portada (fotos REALES). En ordenador, el equipo delante de la M de recepción; en móvil, la recepción sin personas,
// para que el texto no tape a nadie.
export const FOTO_PORTADA = {
  src: "/img/portada-equipo-recorte.jpg", // recortada por la derecha (acaba en la última persona); a la izquierda deja pared para el fundido
  movil: "/img/portada-recepcion-movil.jpg",
  alt: "Equipo de Dental Martín delante de la M de la recepción, en el barrio de Jesús, Valencia",
  real: true,
};

// Equipo: fotos REALES recortadas en cuadrado (cara y un poco por debajo de los hombros) para mostrarlas en círculo.
export const FOTO_DOCTOR = {
  "dra-angela-martin": { src: "/img/equipo/dra-angela-martin.jpg", alt: "Dra. Ángela Martín Tarazona, directora de Dental Martín" },
  "dr-federico-mahiques": { src: "/img/equipo/dr-federico-mahiques.jpg", alt: "Dr. Federico Mahiques, prótesis y estética dental en Dental Martín" },
  // Sin foto todavía: se ve la M de la clínica hasta tenerla (guardarla como /img/equipo/<slug>.jpg, cuadrada y con fondo blanco).
  "dr-alejandro-martinez": { src: null, alt: "Dr. Alejandro Martínez, cirugía oral, implantes y prótesis en Dental Martín" },
  "dra-mariana-gavila": { src: "/img/equipo/dra-mariana-gavila.jpg", alt: "Dra. Mariana Gavilá, endodoncia y odontopediatría en Dental Martín" },
};

export const FOTO_RESTO_EQUIPO = [m("equipo-odontologa"), m("equipo-odontopediatra"), m("equipo-recepcion")];

// Tratamientos: imágenes de la clínica (generadas para Dental Martín, nov 2026) en public/img/tratamientos/<slug>.jpg.
// Los que aún no tienen la suya usan la de muestra.
export const TRATAMIENTO_REAL = new Set([
  "ortodoncia-invisible", "ortodoncia", "diseno-de-sonrisa", "cirugia-oral-implantes", "protesis-rehabilitacion-oral",
  "odontopediatria", "estetica-dental", "endodoncia", "periodoncia", "limpieza-revision", // limpieza: foto real del gabinete
  "pacientes-diversidad-funcional", // de momento, foto real del gabinete (recortada)
]);
export const FOTO_TRATAMIENTO = (slug) => (TRATAMIENTO_REAL.has(slug) ? `/img/tratamientos/${slug}.jpg` : m(`trat-${slug}`));

export const FOTO_POST = {
  "cuanto-dura-ortodoncia-invisible": "/img/tratamientos/ortodoncia-invisible.jpg",
  "primera-visita-dentista-ninos": "/img/tratamientos/odontopediatria.jpg",
  "que-es-diseno-de-sonrisa": "/img/tratamientos/diseno-de-sonrisa.jpg",
  "carillas-dentales-composite-o-porcelana": "/img/tratamientos/estetica-dental.jpg",
};

// Galería de La clínica: fotos REALES.
export const GALERIA_CLINICA = [
  { src: "/img/portada-recepcion-movil.jpg", alt: "Entrada y recepción de Dental Martín con la M del logo", pie: "Recepción", real: true },
  { src: "/img/clinica/gabinete-1.jpg", alt: "Gabinete dental de Dental Martín", pie: "Gabinete", real: true },
  { src: "/img/clinica/tac-radiografia.jpg", alt: "Equipo de TAC 3D y radiografía panorámica de Dental Martín", pie: "TAC 3D y radiografía", real: true },
  { src: "/img/clinica-adentro.jpg", alt: "Recepción de Dental Martín con parte del equipo", pie: "Te recibimos", real: true },
];

// Primera visita (inicio): quienes te reciben.
export const FOTO_RECIBEN = { src: "/img/clinica/tania-y-angela.jpg", alt: "Tania, de recepción, y la Dra. Ángela Martín en Dental Martín", pie: "Tania y la Dra. Ángela Martín te reciben en tu primera visita" };
