// Datos comunes de la clínica. Deben coincidir con la ficha de Google (nombre, dirección y teléfono).

export const DOMINIO = "https://www.dentalmartin.es";
export const INDEXAR = true; // false = oculta a Google (noindex y robots.txt cerrado)
export const CORREO = "dentalmartinvalencia@gmail.com"; // correo de contacto de la clínica (aviso legal, privacidad y datos para Google)

export const TEL = "+34681913331";
export const TEL_VISIBLE = "681 91 33 31";
export const WA = "https://wa.me/34681913331?text=Hola%2C%20quiero%20pedir%20cita%20en%20Dental%20Mart%C3%ADn";
export const IG = "https://www.instagram.com/dentalmartinvalencia";
export const IG_USUARIO = "@dentalmartinvalencia";
export const DIRECCION = "C/ de Callosa d'En Sarrià, 9";
export const CP_CIUDAD = "46007 València";
export const MAPS = "https://www.google.com/maps/search/?api=1&query=DENTAL+MART%C3%8DN+Callosa+d%27En+Sarri%C3%A0+9+Valencia";
export const MAPS_EMBED = "https://www.google.com/maps?q=DENTAL+MART%C3%8DN+Callosa+d%27En+Sarri%C3%A0+9+Valencia&output=embed";
export const VALORACION = "4,9";
export const RESENAS = 18; // actualizar con la ficha de Google

export const HORARIO = [
  { dias: "Lunes a jueves", horas: "9:30–14:00 y 15:00–19:00" },
  { dias: "Viernes", horas: "9:30–14:00" },
  { dias: "Sábado y domingo", horas: "Cerrado" },
];

export const CLINICA_LD = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${DOMINIO}/#clinica`,
  name: "Dental Martín",
  url: `${DOMINIO}/`,
  logo: `${DOMINIO}/img/logo-dental-martin-blanco.png`,
  image: `${DOMINIO}/img/fachada-dental-martin-jesus-valencia.jpg`,
  telephone: TEL,
  email: CORREO,
  priceRange: "€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: DIRECCION,
    addressLocality: "València",
    addressRegion: "Valencia",
    postalCode: "46007",
    addressCountry: "ES",
  },
  geo: { "@type": "GeoCoordinates", latitude: 39.46119, longitude: -0.38694 },
  areaServed: ["Jesús", "Patraix", "Valencia"],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:30", closes: "14:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "15:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "09:30", closes: "14:00" },
  ],
  paymentAccepted: "Tarjeta de crédito, tarjeta de débito, pago con móvil, pago aplazado con tarjeta",
  knowsLanguage: ["es", "en", "ca"],
  isAccessibleForFree: false,
  sameAs: [IG],
  founder: { "@id": `${DOMINIO}/equipo/dra-angela-martin#persona` },
  employee: [
    { "@id": `${DOMINIO}/equipo/dra-angela-martin#persona` },
    { "@id": `${DOMINIO}/equipo/dr-alejandro-martinez#persona` },
    { "@id": `${DOMINIO}/equipo/dr-federico-mahiques#persona` },
    { "@id": `${DOMINIO}/equipo/dra-mariana-gavila#persona` },
  ],
};

// Cómo llegar. Fuente: OpenStreetMap (5-nov-2026) y webs de los aparcamientos. Minutos a pie aproximados.
// Las líneas de bus y metro pueden cambiar: revisar con EMT y Metrovalencia antes de publicar.
export const COMO_LLEGAR = [
  {
    tipo: "Metro",
    icono: "M",
    items: [
      { nombre: "Jesús", detalle: "Líneas 1, 2 y 7", min: 4 },
      { nombre: "Patraix", detalle: "Líneas 1, 2 y 7", min: 9 },
    ],
  },
  {
    tipo: "Autobús EMT",
    icono: "B",
    items: [
      { nombre: "Hospital Verge del Consol", detalle: "Líneas 9 y 11", min: 1 },
      { nombre: "Carcaixent – Giorgeta", detalle: "Línea 10", min: 2 },
      { nombre: "Giorgeta – Carcaixent", detalle: "Líneas C3 y 27", min: 2 },
      { nombre: "Mercat de Jesús", detalle: "Línea 11", min: 3 },
    ],
  },
  {
    tipo: "Tren",
    icono: "T",
    items: [{ nombre: "Estación Joaquín Sorolla", detalle: "AVE y Cercanías", min: 8 }],
  },
  {
    tipo: "Aparcamiento",
    icono: "P",
    items: [
      { nombre: "APK2 Joaquín Sorolla – Jerónimo Muñoz", detalle: "C/ Carcaixent, 14", min: 3 },
      { nombre: "Parking Jesús 81", detalle: "C/ Jesús, 81 · 24 h", min: 4 },
      { nombre: "Parking Jaguar", detalle: "C/ Albacete, 13", min: 7 },
      { nombre: "Zona azul", detalle: "En todas las calles de alrededor", min: 0 },
    ],
  },
];

// Un dato «pendiente» va entre corchetes: no se muestra en la web hasta que la clínica lo confirme.
export const pendiente = (v) => typeof v === "string" && v.trim().startsWith("[");

// Datos del titular de la web (aviso legal y pie). Lo que va entre corchetes lo confirma la clínica.
export const TITULAR = {
  razonSocial: "Dental Martín S.L.P.",
  cif: "B-26734525",
  email: CORREO,
  registroMercantil: "[Registro Mercantil de Valencia: tomo, folio, hoja e inscripción]",
  registroSanitario: "Registro sanitario nº 46166",
};
