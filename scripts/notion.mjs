// Cliente mínimo de la API de Notion, sin dependencias. El token llega solo por la variable NOTION_TOKEN
// (secreto de GitHub). Nunca se escribe en archivos ni en registros.

export const DB_ARTICULOS = "43effcfa2ffe8188b7a4e772aad4111a";
export const DB_SEMANAS = "43effcfa2ffe81bc89b0d9afe3c67bf4";

const BASE = "https://api.notion.com/v1";

function cabeceras() {
  const token = process.env.NOTION_TOKEN;
  if (!token) throw new Error("Falta NOTION_TOKEN (secreto de GitHub).");
  return { Authorization: `Bearer ${token}`, "Notion-Version": "2022-06-28", "Content-Type": "application/json" };
}

export async function notion(metodo, ruta, cuerpo) {
  for (let intento = 0; intento < 4; intento++) {
    const r = await fetch(BASE + ruta, { method: metodo, headers: cabeceras(), body: cuerpo ? JSON.stringify(cuerpo) : undefined });
    if (r.status === 429 || r.status >= 500) {
      await new Promise((ok) => setTimeout(ok, 1500 * (intento + 1)));
      continue;
    }
    const datos = await r.json();
    if (!r.ok) throw new Error(`Notion ${metodo} ${ruta}: ${r.status} ${datos.code || ""} ${datos.message || ""}`);
    return datos;
  }
  throw new Error(`Notion ${metodo} ${ruta}: sin respuesta tras varios intentos`);
}

export async function consultar(db, cuerpo = {}) {
  const filas = [];
  let cursor;
  do {
    const r = await notion("POST", `/databases/${db}/query`, { ...cuerpo, page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) });
    filas.push(...r.results);
    cursor = r.has_more ? r.next_cursor : null;
  } while (cursor);
  return filas;
}

export async function hijos(id) {
  const bloques = [];
  let cursor;
  do {
    const r = await notion("GET", `/blocks/${id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`);
    bloques.push(...r.results);
    cursor = r.has_more ? r.next_cursor : null;
  } while (cursor);
  return bloques;
}

export const actualizar = (id, properties) => notion("PATCH", `/pages/${id}`, { properties });
export const crear = (db, properties) => notion("POST", "/pages", { parent: { database_id: db }, properties });

// Lectura de propiedades
export const texto = (prop) => (prop?.title || prop?.rich_text || []).map((t) => t.plain_text).join("").trim();
export const prop = (pagina, nombre) => pagina.properties[nombre];

// Escritura de propiedades
export const P = {
  num: (n) => ({ number: n == null || Number.isNaN(n) ? null : n }),
  txt: (s) => ({ rich_text: s ? [{ type: "text", text: { content: String(s).slice(0, 1900) } }] : [] }),
  titulo: (s) => ({ title: [{ type: "text", text: { content: s } }] }),
  fecha: (d) => ({ date: d ? { start: d } : null }),
  select: (s) => ({ select: s ? { name: s } : null }),
  estado: (s) => ({ status: { name: s } }),
};

// Fecha y hora en Madrid, sea cual sea el huso del servidor
export function ahoraMadrid(fecha = new Date()) {
  const partes = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" })
      .formatToParts(fecha)
      .map((p) => [p.type, p.value]),
  );
  return { dia: `${partes.year}-${partes.month}-${partes.day}`, hora: Number(partes.hour), minuto: Number(partes.minute), semana: partes.weekday };
}
