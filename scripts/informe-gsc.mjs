// Informe de los lunes: Search Console (solo España) → Notion.
//   node scripts/informe-gsc.mjs [--semana AAAA-MM-DD] [--simular]
//
// - Cada artículo «Publicado» del tablero: impresiones, clics, CTR y posición de los 7 días cerrados,
//   impresiones y clics de 28 días, la consulta principal y la fecha de medición.
// - Una fila en «Semanas · Blog Dental Martín» (si ya existe la de esa semana, la actualiza).
//
// Claves, solo como secretos de GitHub (nunca en archivos ni en chats):
//   GSC_SERVICE_ACCOUNT_JSON → la clave JSON de la cuenta de servicio, con acceso de lectura en Search Console
//   NOTION_TOKEN             → integración interna de Notion compartida con la página «Blog Dental Martín»
//   GSC_SITE (opcional)      → la propiedad de Search Console. Por defecto sc-domain:dentalmartin.es

import { createSign } from "node:crypto";
import { DB_ARTICULOS, DB_SEMANAS, consultar, actualizar, crear, prop, P, ahoraMadrid } from "./notion.mjs";

const SITIO = process.env.GSC_SITE || "sc-domain:dentalmartin.es";
const ES = { dimension: "country", operator: "equals", expression: "esp" };
const BLOG = { dimension: "page", operator: "contains", expression: "/blog/" };

// ---------- Google: token de la cuenta de servicio (JWT firmado con su clave) ----------

async function tokenGoogle() {
  const json = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!json) throw new Error("Falta GSC_SERVICE_ACCOUNT_JSON (secreto de GitHub).");
  const { client_email, private_key } = JSON.parse(json);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const ahora = Math.floor(Date.now() / 1000);
  const sinFirma = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({ iss: client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly", aud: "https://oauth2.googleapis.com/token", iat: ahora, exp: ahora + 3600 })}`;
  const firma = createSign("RSA-SHA256").update(sinFirma).sign(private_key, "base64url");
  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${sinFirma}.${firma}` }),
  });
  const d = await r.json();
  if (!r.ok) throw new Error(`Google no dio acceso: ${d.error || r.status} ${d.error_description || ""}`);
  return d.access_token;
}

let token;
async function gsc(desde, hasta, { dimensiones = [], filtros = [], filas = 1000 } = {}) {
  token ||= await tokenGoogle();
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITIO)}/searchAnalytics/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ startDate: desde, endDate: hasta, dimensions: dimensiones, dimensionFilterGroups: [{ filters: [ES, ...filtros] }], rowLimit: filas, dataState: "all" }),
  });
  const d = await r.json();
  if (!r.ok) throw new Error(`Search Console: ${r.status} ${d.error?.message || ""}`);
  return d.rows || [];
}
const total = (filas) => filas[0] || { clicks: 0, impressions: 0, ctr: 0, position: null };

// ---------- Fechas ----------

const sumar = (dia, n) => {
  const d = new Date(dia + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
function semanaCerrada(arg) {
  if (arg) return arg;
  const hoy = ahoraMadrid().dia;
  const dow = (new Date(hoy + "T12:00:00Z").getUTCDay() + 6) % 7; // lunes = 0
  return sumar(hoy, -dow - 7); // lunes de la semana pasada
}
const nombreSemana = (lunes) =>
  "Semana del " + new Date(lunes + "T12:00:00Z").toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const ruta = (url) => {
  try { return new URL(url).pathname.replace(/\/$/, ""); } catch { return null; }
};
const redondear = (n, d = 1) => (n == null ? null : Math.round(n * 10 ** d) / 10 ** d);

// ---------- Informe ----------

async function main() {
  const simular = process.argv.includes("--simular");
  const i = process.argv.indexOf("--semana");
  const lunes = semanaCerrada(i > 0 ? process.argv[i + 1] : null);
  const domingo = sumar(lunes, 6);
  const desde28 = sumar(domingo, -27);
  const desde90 = sumar(domingo, -89);
  console.log(`Semana ${lunes} → ${domingo} (${SITIO}, España)`);

  // 1. Por artículo
  const [pag7, pag28, pagConsulta28] = await Promise.all([
    gsc(lunes, domingo, { dimensiones: ["page"], filtros: [BLOG] }),
    gsc(desde28, domingo, { dimensiones: ["page"], filtros: [BLOG] }),
    gsc(desde28, domingo, { dimensiones: ["page", "query"], filtros: [BLOG], filas: 5000 }),
  ]);
  const porRuta = (filas) => Object.fromEntries(filas.map((f) => [ruta(f.keys[0]), f]));
  const s7 = porRuta(pag7);
  const s28 = porRuta(pag28);
  const consultaTop = {};
  for (const f of pagConsulta28) {
    const r = ruta(f.keys[0]);
    if (!consultaTop[r] || f.impressions > consultaTop[r].impressions) consultaTop[r] = { q: f.keys[1], impressions: f.impressions };
  }

  const articulos = await consultar(DB_ARTICULOS, { filter: { property: "Estado", status: { equals: "Publicado" } } });
  for (const a of articulos) {
    const r = ruta(prop(a, "URL")?.url || "");
    if (!r) continue;
    const m7 = s7[r] || { clicks: 0, impressions: 0, ctr: 0, position: null };
    const m28 = s28[r] || { clicks: 0, impressions: 0 };
    const props = {
      "Impresiones ES 7d": P.num(m7.impressions),
      "Clics ES 7d": P.num(m7.clicks),
      "CTR ES 7d": P.num(redondear(m7.ctr, 4)),
      "Posición media 7d": P.num(redondear(m7.position)),
      "Impresiones ES 28d": P.num(m28.impressions),
      "Clics ES 28d": P.num(m28.clicks),
      "Consulta principal": P.txt(consultaTop[r]?.q || ""),
      "Última medición": P.fecha(ahoraMadrid().dia),
    };
    console.log(`${r}: ${m7.impressions} impr. · ${m7.clicks} clics (7d)`);
    if (!simular) await actualizar(a.id, props);
  }

  // 2. Resumen de la semana
  const [blog, web, mahiques, angela, consultas90] = await Promise.all([
    gsc(lunes, domingo, { filtros: [BLOG] }),
    gsc(lunes, domingo),
    gsc(lunes, domingo, { filtros: [{ dimension: "query", operator: "includingRegex", expression: "(?i)mahiques" }] }),
    gsc(lunes, domingo, { filtros: [{ dimension: "query", operator: "includingRegex", expression: "(?i)(á|a)ngela\\s+mart(í|i)n" }] }),
    gsc(desde90, domingo, { dimensiones: ["query", "page"], filas: 10000 }),
  ]);
  const b = total(blog);
  const w = total(web);

  const anterior = (await consultar(DB_SEMANAS, { filter: { property: "Inicio semana", date: { before: lunes } }, sorts: [{ property: "Inicio semana", direction: "descending" }] }))[0];
  const clicsAntes = anterior?.properties["Clics ES"]?.number;
  const delta = clicsAntes ? (b.clicks - clicsAntes) / clicsAntes : null;
  let tendencia = "Estable";
  if (b.clicks >= 5 && delta != null) tendencia = delta > 0.1 ? "Mejoramos" : delta < -0.1 ? "Empeoramos" : "Estable";

  const top = pag7.filter((f) => f.clicks > 0).sort((x, y) => y.clicks - x.clicks).slice(0, 3).map((f) => `${ruta(f.keys[0])} (${f.clicks})`).join(" · ");

  // Temas nuevos: consultas con 50+ impresiones en 90 días que no llevan a ningún artículo del blog
  const agrupadas = {};
  for (const f of consultas90) {
    const [q, pagina] = f.keys;
    agrupadas[q] ||= { impresiones: 0, blog: false };
    agrupadas[q].impresiones += f.impressions;
    if (pagina.includes("/blog/")) agrupadas[q].blog = true;
  }
  const temas = Object.entries(agrupadas).filter(([, v]) => v.impresiones >= 50 && !v.blog).sort((x, y) => y[1].impresiones - x[1].impresiones).slice(0, 8).map(([q, v]) => `${q} (${v.impresiones})`).join(" · ");

  const fila = {
    Semana: P.titulo(nombreSemana(lunes)),
    "Inicio semana": P.fecha(lunes),
    "Clics ES": P.num(b.clicks),
    "Impresiones ES": P.num(b.impressions),
    "CTR ES": P.num(redondear(b.ctr, 4)),
    "Posición media": P.num(redondear(b.position)),
    "Δ clics": P.num(delta == null ? null : redondear(delta, 3)),
    "Páginas con clics": P.num(pag7.filter((f) => f.clicks > 0).length),
    "Impresiones nombre Mahiques": P.num(total(mahiques).impressions),
    "Clics nombre Mahiques": P.num(total(mahiques).clicks),
    "Impresiones nombre Ángela Martín": P.num(total(angela).impressions),
    "Clics nombre Ángela Martín": P.num(total(angela).clicks),
    "Impresiones web total ES": P.num(w.impressions),
    "Clics web total ES": P.num(w.clicks),
    "Top páginas": P.txt(top || "Sin clics esta semana"),
    "Temas nuevos": P.txt(temas),
    Tendencia: P.select(tendencia),
  };
  console.log(`Blog: ${b.impressions} impresiones · ${b.clicks} clics · ${tendencia}`);
  if (simular) return console.log("Simulación: no se escribe en Notion.");

  const existente = (await consultar(DB_SEMANAS, { filter: { property: "Inicio semana", date: { equals: lunes } } }))[0];
  if (existente) await actualizar(existente.id, fila);
  else await crear(DB_SEMANAS, fila);
  console.log("Notion actualizado.");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
