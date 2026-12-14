// Título, descripción, canónica y datos estructurados de cada ruta.
// Lo usan el prerender (HTML que lee Google) y el cliente (al navegar sin recargar).

import { DOMINIO, CLINICA_LD } from "./data/sitio.js";
import { TRATAMIENTOS, tratamientoPorSlug } from "./data/tratamientos.js";
import { DOCTORES, doctorPorSlug } from "./data/equipo.js";
import { POSTS, postPorSlug } from "./data/blog.js";

const migasLd = (elementos) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ nombre: "Inicio", ruta: "/" }, ...elementos].map((e, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: e.nombre,
    ...(e.ruta ? { item: DOMINIO + e.ruta } : {}),
  })),
});

const faqLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

const FIJAS = {
  "/": {
    titulo: "Dentista en Jesús, Valencia | Dental Martín",
    descripcion: "Clínica dental en Jesús (Valencia) dirigida por la Dra. Ángela Martín. Invisalign, implantes, estética y dentista infantil. Primera valoración sin coste.",
    migas: null,
  },
  "/clinica": {
    titulo: "La clínica: dentista en Jesús, Valencia | Dental Martín",
    descripcion: "Dental Martín abrió en 2026 en la calle Callosa d'En Sarrià, en Jesús (Valencia). Cómo trabajamos, la primera visita, el espacio y cómo llegar.",
    migas: [{ nombre: "La clínica" }],
  },
  "/tratamientos": {
    titulo: "Tratamientos dentales en Valencia | Dental Martín",
    descripcion: "Invisalign, ortodoncia, diseño de sonrisa, implantes, prótesis, odontopediatría, endodoncia, periodoncia, estética y limpieza dental en Jesús, Valencia.",
    migas: [{ nombre: "Tratamientos" }],
  },
  "/equipo": {
    titulo: "Equipo: dentistas en Jesús, Valencia | Dental Martín",
    descripcion: "Conoce al equipo de Dental Martín en Jesús (Valencia): la Dra. Ángela Martín, el Dr. Alejandro Martínez, el Dr. Federico Mahiques, la Dra. Mariana Gavilá y el resto del equipo.",
    migas: [{ nombre: "Equipo" }],
  },
  "/blog": {
    titulo: "Blog de salud dental | Dental Martín, Valencia",
    descripcion: "Respuestas claras a las dudas de consulta sobre ortodoncia, Invisalign, peques, estética, cirugía e implantes, firmadas por el equipo de Dental Martín.",
    migas: [{ nombre: "Blog" }],
  },
  "/contacto": {
    titulo: "Pedir cita | Dental Martín, dentista en Jesús (Valencia)",
    descripcion: "Pide cita por WhatsApp o en el 681 91 33 31. C/ Callosa d'En Sarrià 9, Jesús (Valencia). Primera valoración sin coste y urgencias sin cita.",
    migas: [{ nombre: "Contacto" }],
  },
  "/aviso-legal": { titulo: "Aviso legal | Dental Martín", descripcion: "Aviso legal de la web de Dental Martín S.L.P. (CIF B-26734525), clínica dental en Jesús, Valencia.", migas: [{ nombre: "Aviso legal" }] },
  "/privacidad": { titulo: "Política de privacidad | Dental Martín", descripcion: "Cómo trata Dental Martín S.L.P. tus datos personales y de salud, para qué, durante cuánto tiempo y cómo ejercer tus derechos.", migas: [{ nombre: "Privacidad" }] },
  "/cookies": { titulo: "Política de cookies | Dental Martín", descripcion: "Qué cookies usa la web de Dental Martín, para qué sirven, cuánto duran y cómo cambiar tu elección en cualquier momento.", migas: [{ nombre: "Cookies" }] },
  "/condiciones-de-uso": { titulo: "Condiciones de uso | Dental Martín", descripcion: "Condiciones de uso de la web de Dental Martín: uso de la web, información sanitaria orientativa, citas y enlaces externos.", migas: [{ nombre: "Condiciones de uso" }] },
  "/informacion-sanitaria": { titulo: "Información sanitaria | Dental Martín", descripcion: "Centro sanitario, profesionales colegiados, tus derechos como paciente, hojas de reclamaciones y urgencias en Dental Martín (Valencia).", migas: [{ nombre: "Información sanitaria" }] },
};

export const RUTAS = [
  ...Object.keys(FIJAS),
  ...TRATAMIENTOS.map((t) => `/tratamientos/${t.slug}`),
  ...DOCTORES.map((d) => `/equipo/${d.slug}`),
  ...POSTS.map((p) => `/blog/${p.slug}`),
];

export function seoDe(ruta) {
  const limpia = ruta.replace(/\/+$/, "") || "/";
  const base = { canonica: DOMINIO + (limpia === "/" ? "/" : limpia), tipo: "website", ld: [CLINICA_LD] };

  if (FIJAS[limpia]) {
    const f = FIJAS[limpia];
    return { ...base, titulo: f.titulo, descripcion: f.descripcion, ld: f.migas ? [...base.ld, migasLd(f.migas)] : base.ld };
  }

  const [, seccion, slug] = limpia.split("/");

  if (seccion === "tratamientos" && tratamientoPorSlug[slug]) {
    const t = tratamientoPorSlug[slug];
    const revisor = t.quien ? { reviewedBy: { "@id": `${DOMINIO}/equipo/${t.quien}#persona` } } : {};
    return {
      ...base,
      titulo: t.seo.titulo,
      descripcion: t.seo.descripcion,
      ld: [
        ...base.ld,
        migasLd([{ nombre: "Tratamientos", ruta: "/tratamientos" }, { nombre: t.nombre }]),
        {
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: t.titulo.join(" "),
          about: { "@type": "MedicalProcedure", name: t.nombre, description: t.resumen },
          lastReviewed: "2026-11-01",
          isPartOf: { "@id": `${DOMINIO}/#clinica` },
          ...revisor,
        },
        faqLd(t.faqs),
      ],
    };
  }

  if (seccion === "equipo" && doctorPorSlug[slug]) {
    const d = doctorPorSlug[slug];
    return {
      ...base,
      tipo: "profile",
      titulo: d.seo?.titulo ?? `${d.corto} | Dental Martín, Valencia`,
      descripcion: d.seo?.descripcion ?? `${d.nombre}, ${d.rol.toLowerCase()} en Dental Martín (barrio de Jesús, Valencia). Formación, tratamientos y cita.`,
      ld: [...base.ld, migasLd([{ nombre: "Equipo", ruta: "/equipo" }, { nombre: d.nombre }]), d.ld],
    };
  }

  if (seccion === "blog" && postPorSlug[slug]) {
    const p = postPorSlug[slug];
    return {
      ...base,
      tipo: "article",
      titulo: p.seo.titulo,
      descripcion: p.seo.descripcion,
      ld: [
        ...base.ld,
        migasLd([{ nombre: "Blog", ruta: "/blog" }, { nombre: p.titulo }]),
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.titulo,
          datePublished: p.fecha,
          dateModified: p.fecha,
          inLanguage: "es-ES",
          author: p.autor ? { "@id": `${DOMINIO}/equipo/${p.autor}#persona` } : { "@id": `${DOMINIO}/#clinica` },
          publisher: { "@id": `${DOMINIO}/#clinica` },
          mainEntityOfPage: `${DOMINIO}/blog/${p.slug}`,
        },
        faqLd(p.faqs),
      ],
    };
  }

  return { ...base, titulo: "Página no encontrada | Dental Martín", descripcion: "Esta página no existe.", ld: [] };
}
