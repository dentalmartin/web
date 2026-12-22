// Publica en el blog un artículo de Notion (tablero «Artículos blog Dental Martín»).
//
//   node scripts/publicar-desde-notion.mjs preparar [--forzar] [--sin-espera]
//     Martes y jueves, entre las 12:00 y las 14:00 de Madrid: elige UN artículo con Estado «Verificado» y
//     «Validado por la clínica» marcado (el más antiguo por Fecha prevista), lo convierte y lo añade a
//     src/data/blog-notion.json. No toca Notion. Deja el id de la tarjeta en GITHUB_OUTPUT.
//   node scripts/publicar-desde-notion.mjs confirmar <id>
//     Cuando la web ya está subida: pasa la tarjeta a «Publicado» con la fecha de hoy.
//
// Reglas (CLAUDE.md, regla 3: nada se publica sin aprobación de la clínica):
// - Solo «Verificado» + «Validado por la clínica».
// - Si la tarjeta aún tiene ✍️, ⚠️ o tareas sin marcar, no se publica: se explica en Notas y se pasa a la siguiente.
// - Uno por ejecución y uno por día como máximo.

import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { DB_ARTICULOS, consultar, hijos, actualizar, texto, prop, P, ahoraMadrid } from "./notion.mjs";

const ARCHIVO = new URL("../src/data/blog-notion.json", import.meta.url);
const DOMINIO = /^https:\/\/(www\.)?dentalmartin\.es/;

const AUTORES = {
  "Dra. Ángela Martín": "dra-angela-martin",
  "Dr. Federico Mahiques": "dr-federico-mahiques",
  "Dr. Alejandro Martínez": "dr-alejandro-martinez",
  "Dra. Mariana Gavilá": "dra-mariana-gavila",
};
const TEMAS = {
  Ortodoncia: ["ortodoncia", "ortodoncia"],
  Peques: ["peques", "odontopediatria"],
  "Estética": ["estetica", "estetica-dental"],
  Implantes: ["implantes", "cirugia-oral-implantes"],
  "Prótesis": ["protesis", "protesis-rehabilitacion-oral"],
  "Salud dental": ["salud", "limpieza-revision"],
};
const TRATAMIENTOS = new Set([
  "ortodoncia-invisible", "ortodoncia", "diseno-de-sonrisa", "cirugia-oral-implantes", "protesis-rehabilitacion-oral",
  "odontopediatria", "estetica-dental", "endodoncia", "periodoncia", "limpieza-revision", "pacientes-diversidad-funcional",
]);

// ---------- Conversión de bloques de Notion al formato del blog ----------

const plano = (rt = []) => rt.map((t) => t.plain_text).join("");
const limpiar = (s) => s.replace(/\\\|/g, "|").replace(/\s+/g, " ").trim();

function enlace(href) {
  if (!href) return null;
  if (DOMINIO.test(href)) return href.replace(DOMINIO, "") || "/";
  if (/^https:\/\//.test(href)) return href;
  return null; // menciones internas de Notion, javascript:, etc.
}

// Texto enriquecido → cadena (si no hay formato) o lista de trozos { t, b?, i?, href? }
function segmentos(rt = []) {
  const trozos = [];
  for (const t of rt) {
    const s = { t: t.plain_text };
    if (t.annotations?.bold) s.b = true;
    if (t.annotations?.italic) s.i = true;
    const href = enlace(t.href);
    if (href) s.href = href;
    const previo = trozos.at(-1);
    if (previo && previo.b === s.b && previo.i === s.i && previo.href === s.href) previo.t += s.t;
    else trozos.push(s);
  }
  if (trozos.length && trozos.every((s) => !s.b && !s.i && !s.href)) return limpiar(trozos.map((s) => s.t).join(""));
  return trozos;
}

const idDe = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

async function conHijos(bloques) {
  for (const b of bloques) if (b.has_children && b.type !== "child_page" && b.type !== "child_database") b.hijos = await conHijos(await hijos(b.id));
  return bloques;
}

function textoBloque(b) {
  const d = b[b.type] || {};
  return plano(d.rich_text || d.cells?.flat() || []) + (b.hijos || []).map(textoBloque).join(" ");
}

export function convertir(pagina, bloques) {
  const avisos = [];
  const titulo = texto(prop(pagina, "Título"));
  const url = prop(pagina, "URL")?.url || "";
  const slug = (url.match(/\/blog\/([a-z0-9-]+)\/?$/) || [])[1];
  if (!slug) avisos.push("La propiedad URL debe ser https://www.dentalmartin.es/blog/<slug> (minúsculas, números y guiones).");

  // Revisión de lo pendiente en toda la tarjeta
  const todo = (bs) => bs.flatMap((b) => [b, ...todo(b.hijos || [])]);
  const todos = todo(bloques);
  if (todos.some((b) => /✍️|⚠️/.test(textoBloque(b)))) avisos.push("Quedan marcas ✍️ o ⚠️ en el texto.");
  if (todos.some((b) => b.type === "to_do" && !b.to_do.checked)) avisos.push("Quedan tareas sin marcar en «Pendiente de validar».");

  let fase = "cabecera";
  let resumen = "";
  const respuesta = [];
  const secciones = [];
  const faqs = [];
  let lista = null;

  const bloquesActuales = () => secciones.at(-1)?.bloques;
  const cerrarLista = () => { lista = null; };

  for (const b of bloques) {
    const d = b[b.type] || {};
    if (fase === "fin") break;
    if (b.type === "divider") {
      cerrarLista();
      fase = fase === "cabecera" ? "titulo" : "fin";
      continue;
    }
    if (fase === "cabecera") continue;

    if (b.type === "heading_1") continue;
    if (b.type === "heading_2") {
      cerrarLista();
      const h = limpiar(plano(d.rich_text));
      if (/^respuesta corta$/i.test(h)) fase = "respuesta";
      else if (/^preguntas frecuentes$/i.test(h)) fase = "faqs";
      else if (/^sobre (el|la) autor/i.test(h)) fase = "fin";
      else {
        fase = "seccion";
        secciones.push({ id: idDe(h), titulo: h, bloques: [] });
      }
      continue;
    }

    if (fase === "titulo") {
      if (b.type === "paragraph" && plano(d.rich_text).trim() && !resumen) resumen = limpiar(plano(d.rich_text));
      continue;
    }
    if (fase === "respuesta") {
      if (b.type === "paragraph" && plano(d.rich_text).trim()) respuesta.push(limpiar(plano(d.rich_text)));
      continue;
    }
    if (fase === "faqs") {
      if (b.type !== "paragraph") continue;
      const rt = d.rich_text || [];
      const q = limpiar(plano(rt.filter((t) => t.annotations?.bold)));
      const a = limpiar(plano(rt.filter((t) => !t.annotations?.bold)));
      if (q && a) faqs.push({ q, a });
      continue;
    }

    // fase === "seccion"
    const destino = bloquesActuales();
    if (!destino) continue;
    if (b.type === "bulleted_list_item" || b.type === "numbered_list_item") {
      const tipo = b.type === "bulleted_list_item" ? "ul" : "ol";
      if (!lista || !lista[tipo]) {
        lista = { [tipo]: [] };
        destino.push(lista);
      }
      lista[tipo].push(segmentos(d.rich_text));
      continue;
    }
    cerrarLista();
    if (b.type === "paragraph") {
      if (plano(d.rich_text).trim()) destino.push({ p: segmentos(d.rich_text) });
    } else if (b.type === "heading_3") {
      destino.push({ h3: limpiar(plano(d.rich_text)) });
    } else if (b.type === "quote") {
      destino.push({ p: segmentos(d.rich_text) });
    } else if (b.type === "table") {
      const filas = (b.hijos || []).filter((f) => f.type === "table_row").map((f) => f.table_row.cells.map((c) => segmentos(c)));
      if (filas.length > 1) destino.push({ tabla: { columnas: filas[0].map((c) => (typeof c === "string" ? c : c.map((s) => s.t).join(""))), filas: filas.slice(1) } });
    } else if (b.type === "callout") {
      const icono = d.icon?.emoji || "";
      if (icono === "📲" || icono === "📝") continue; // llamadas a la acción (las pone la plantilla) y nota editorial
      const parrafos = [d.rich_text, ...(b.hijos || []).filter((h) => h.type === "paragraph").map((h) => h.paragraph.rich_text)].filter((rt) => rt && plano(rt).trim());
      if (icono === "💬") {
        const pregunta = limpiar(plano(parrafos[0] || [])).replace(/^esto nos preguntan en consulta:?\s*/i, "").replace(/^«|»$/g, "");
        const respuestaConsulta = parrafos.slice(1).map((rt) => limpiar(plano(rt))).join(" ");
        if (pregunta && respuestaConsulta) destino.push({ consulta: { pregunta, respuesta: respuestaConsulta } });
      } else {
        destino.push({ aviso: parrafos.map((rt) => segmentos(rt)) });
      }
    }
  }

  const palabras = JSON.stringify({ resumen, respuesta, secciones, faqs }).replace(/"[a-z]+":/g, " ").split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;
  if (!respuesta.length) avisos.push("Falta la sección «Respuesta corta».");
  if (secciones.length < 2) avisos.push("Hacen falta al menos dos secciones (##).");
  if (!faqs.length) avisos.push("Falta «Preguntas frecuentes» con preguntas en negrita.");

  const firma = prop(pagina, "Firma")?.select?.name;
  const tema = prop(pagina, "Tema")?.select?.name;
  if (!TEMAS[tema]) avisos.push("Falta el Tema.");
  const [cat, tratTema] = TEMAS[tema] || [];
  const enlazaA = (prop(pagina, "Enlaza a")?.url || "").match(/\/tratamientos\/([a-z0-9-]+)/)?.[1];
  const tituloSeo = limpiar(texto(prop(pagina, "Título SEO")));
  const descripcion = limpiar(texto(prop(pagina, "Meta descripción")));
  if (!tituloSeo || !descripcion) avisos.push("Faltan Título SEO o Meta descripción.");

  return {
    avisos,
    post: {
      slug,
      titulo,
      cat,
      catNombre: tema === "Salud dental" ? "Salud dental" : tema,
      autor: AUTORES[firma] || null,
      fecha: null,
      minutos: Math.max(3, Math.round(palabras / 200)),
      resumen: resumen || descripcion,
      seo: { titulo: tituloSeo, descripcion },
      respuesta: respuesta.join(" "),
      tratamiento: TRATAMIENTOS.has(enlazaA) ? enlazaA : tratTema,
      secciones,
      faqs,
      notion: pagina.id,
    },
  };
}

// ---------- Ejecución ----------

const leerPublicados = () => JSON.parse(readFileSync(ARCHIVO, "utf8"));

async function preparar({ forzar, sinEspera }) {
  const ahora = ahoraMadrid();
  if (!forzar) {
    if (!["Tue", "Thu"].includes(ahora.semana)) return console.log(`Hoy (${ahora.semana}) no toca publicar.`);
    if (ahora.hora < 12 || ahora.hora >= 14) return console.log(`Son las ${ahora.hora}:${String(ahora.minuto).padStart(2, "0")} en Madrid: fuera de la franja de 12 a 14.`);
  }

  // Uno al día como máximo, aunque el programador se ejecute dos veces
  const yaHoy = await consultar(DB_ARTICULOS, {
    filter: { and: [{ property: "Estado", status: { equals: "Publicado" } }, { property: "Fecha publicación", date: { equals: ahora.dia } }] },
  });
  if (yaHoy.length && !forzar) return console.log("Hoy ya se publicó un artículo.");

  const candidatos = await consultar(DB_ARTICULOS, {
    filter: { and: [{ property: "Estado", status: { equals: "Verificado" } }, { property: "Validado por la clínica", checkbox: { equals: true } }] },
    sorts: [{ property: "Fecha prevista", direction: "ascending" }, { timestamp: "created_time", direction: "ascending" }],
  });
  if (!candidatos.length) return console.log("No hay artículos «Verificado» y validados por la clínica. Hoy no se publica.");

  const publicados = leerPublicados();
  const { POSTS } = await import("../src/data/blog.js");
  const slugsOcupados = new Set(POSTS.map((p) => p.slug));

  for (const pagina of candidatos) {
    const { avisos, post } = convertir(pagina, await conHijos(await hijos(pagina.id)));
    if (post.slug && slugsOcupados.has(post.slug)) avisos.push(`Ya existe un artículo con la dirección /blog/${post.slug}.`);
    if (avisos.length) {
      console.log(`No se publica «${post.titulo}»: ${avisos.join(" ")}`);
      await actualizar(pagina.id, { Notas: P.txt(`No se publicó automáticamente (${ahora.dia}): ${avisos.join(" ")}`) });
      continue;
    }

    if (!forzar && !sinEspera) {
      // Hora variable dentro de la franja, sin pasar de las 13:50
      const margen = Math.max(0, (13 * 60 + 50 - (ahora.hora * 60 + ahora.minuto)) * 60_000);
      const espera = Math.floor(Math.random() * Math.min(margen, 60 * 60_000));
      console.log(`Espero ${Math.round(espera / 60_000)} min para publicar.`);
      await new Promise((ok) => setTimeout(ok, espera));
    }

    post.fecha = ahoraMadrid().dia;
    publicados.push(post);
    writeFileSync(ARCHIVO, JSON.stringify(publicados, null, 2) + "\n");
    console.log(`Preparado: «${post.titulo}» → /blog/${post.slug}`);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `pagina=${pagina.id}\nslug=${post.slug}\ntitulo=${post.titulo.replace(/\n/g, " ")}\n`);
    return;
  }
  console.log("Ningún artículo listo para publicar hoy.");
}

async function confirmar(id) {
  if (!/^[0-9a-f-]{32,36}$/.test(id || "")) throw new Error("Id de tarjeta no válido.");
  const dia = ahoraMadrid().dia;
  await actualizar(id, { Estado: P.estado("Publicado"), "Fecha publicación": P.fecha(dia), Notas: P.txt(`Publicado automáticamente el ${dia}.`) });
  console.log(`Tarjeta ${id} marcada como Publicado (${dia}).`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [orden, ...resto] = process.argv.slice(2);
  const opciones = { forzar: resto.includes("--forzar"), sinEspera: resto.includes("--sin-espera") };
  const tarea = orden === "preparar" ? preparar(opciones) : orden === "confirmar" ? confirmar(resto[0]) : Promise.reject(new Error("Uso: preparar | confirmar <id>"));
  tarea.catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
