// Reseñas de Google que se muestran en la web, elegidas por la clínica.
// REGLAS: nombre de pila + inicial del apellido, tal como figura en Google (excepción a la regla 1 de El Atelier
// aprobada por dirección el 5-nov-2026, solo para reseñas públicas de Google). Nunca apellidos completos ni otros datos. Antes de publicar la web, confirmar con la asesoría o el
// Colegio de Dentistas que se pueden mostrar opiniones de pacientes.
// Si la lista está vacía, la web muestra el carrusel de temas que más se repiten.
//
// Formato: { nombre: "Laura M.", texto: "…", fecha: "octubre de 2026", enlace: "enlace directo a la reseña (opcional)" }

const FICHA = "https://share.google/1iduPNv53r6iSkgMR";

export const RESENAS_GOOGLE = [
  {
    nombre: "Michael A.",
    texto:
      "Excelente clínica dental, ¡100% recomendada! Las instalaciones están impecables y todo el personal es sumamente amable y acogedor. Como extranjero, aprecié muchísimo lo comprensivos y pacientes que fueron conmigo; se tomaron el tiempo para traducirme todo paso a paso […] Sin duda, volveré.",
    fecha: "octubre de 2026",
    enlace: FICHA,
  },
  {
    nombre: "Josué",
    texto:
      "Fui por una urgencia con un dolor bastante fuerte y desde el primer momento me trataron con muchísimo cariño y profesionalidad. Te explican todo con calma para que te tranquilices. Da gusto encontrar un sitio así. 100% recomendable.",
    fecha: "octubre de 2026",
    enlace: FICHA,
  },
  {
    nombre: "Helena L.",
    texto: "Ángela es una gran profesional. Tuve claro que quería que llevara la ortodoncia de mi hijo y sin duda repetiré con el pequeño.",
    fecha: "octubre de 2026",
    enlace: FICHA,
  },
];
