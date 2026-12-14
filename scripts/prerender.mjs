// Genera un HTML completo por página (lo que lee Google) a partir de la compilación de React.
// Se ejecuta con `npm run build`, después de compilar el cliente y el servidor.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(raiz, "dist");
const { render, RUTAS, seoDe } = await import(pathToFileURL(path.join(raiz, "dist-server/entry-server.js")).href);
const { DOMINIO, INDEXAR } = await import(pathToFileURL(path.join(raiz, "src/data/sitio.js")).href);
const { GTM_ACTIVO, META_ACTIVO } = await import(pathToFileURL(path.join(raiz, "src/lib/medicion.js")).href);

const plantilla = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ldJson = (d) => JSON.stringify(d).replace(/</g, "\\u003c");

// ---------------------------------------------------------------- Seguridad
// La web se publica en GitHub Pages, que no deja poner cabeceras de seguridad. Por eso todo va dentro de cada página:
// - Política de seguridad de contenido (CSP) en una etiqueta <meta>: solo se ejecutan los scripts de la propia web
//   y el script en línea de index.html (por su huella, que se calcula sola). Bloquea la inyección de código (XSS),
//   eval, los plugins, los formularios hacia otros sitios y las conexiones a servidores ajenos.
// - Google Tag Manager y Meta solo entran en la lista si sus IDs están puestos en src/lib/medicion.js.
// - Trusted Types (mientras no haya Tag Manager): el navegador rechaza cualquier intento de escribir HTML como texto.
// - Anti-marcos (clickjacking): lo hace el script en línea de index.html, porque frame-ancestors no funciona en <meta>.
const huellas = [...plantilla.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)]
  .map((m) => `'sha256-${crypto.createHash("sha256").update(m[1]).digest("base64")}'`);
const GOOGLE = GTM_ACTIVO;
const META = META_ACTIVO;
const CSP = [
  "default-src 'none'",
  ["script-src 'self'", ...huellas, GOOGLE && "https://www.googletagmanager.com", META && "https://connect.facebook.net"].filter(Boolean).join(" "),
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'", // estilos en línea de React (variables de animación); no ejecutan código
  ["img-src 'self' data:", GOOGLE && "https://www.google-analytics.com https://www.googletagmanager.com", META && "https://www.facebook.com"].filter(Boolean).join(" "),
  "font-src 'self' data:", // tipografías incrustadas en la hoja de estilos
  ["connect-src 'self'", GOOGLE && "https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com", META && "https://www.facebook.com https://connect.facebook.net"].filter(Boolean).join(" "),
  ["frame-src https://www.google.com https://maps.google.com", GOOGLE && "https://www.googletagmanager.com"].filter(Boolean).join(" "),
  "media-src 'self'",
  "manifest-src 'self'",
  "worker-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "upgrade-insecure-requests",
  ...(GOOGLE || META ? [] : ["require-trusted-types-for 'script'", "trusted-types dm-ld"]),
].join("; ");

function cabeza(seo) {
  return [
    `<meta http-equiv="Content-Security-Policy" content="${CSP}" />`,
    `<meta name="referrer" content="strict-origin-when-cross-origin" />`,
    `<title>${esc(seo.titulo)}</title>`,
    `<meta name="description" content="${esc(seo.descripcion)}" />`,
    `<link rel="canonical" href="${seo.canonica}" />`,
    INDEXAR ? "" : `<meta name="robots" content="noindex, nofollow" />`,
    `<meta property="og:type" content="${seo.tipo}" />`,
    `<meta property="og:title" content="${esc(seo.titulo)}" />`,
    `<meta property="og:description" content="${esc(seo.descripcion)}" />`,
    `<meta property="og:url" content="${seo.canonica}" />`,
    `<meta property="og:image" content="${DOMINIO}/img/fachada-dental-martin-jesus-valencia.jpg" />`,
    `<meta property="og:locale" content="es_ES" />`,
    ...seo.ld.map((d) => `<script type="application/ld+json" data-ld>${ldJson(d)}</script>`),
  ].filter(Boolean).join("\n    ");
}

function escribir(ruta, url) {
  const html = plantilla.replace("<!--app-head-->", cabeza(seoDe(url))).replace("<!--app-html-->", render(url));
  const destino = path.join(dist, ruta);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, html);
}

// /tratamientos/ortodoncia → tratamientos/ortodoncia.html (GitHub Pages lo sirve sin la extensión)
for (const url of RUTAS) escribir(url === "/" ? "index.html" : `${url.slice(1)}.html`, url);
// /equipo, /tratamientos y /blog también son carpetas. Si GitHub Pages manda a /equipo/, ahí está equipo/index.html.
for (const url of RUTAS) {
  if (url !== "/" && fs.existsSync(path.join(dist, url.slice(1))) && fs.statSync(path.join(dist, url.slice(1))).isDirectory()) {
    escribir(`${url.slice(1)}/index.html`, url);
  }
}
escribir("404.html", "/404");

const hoy = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${RUTAS.map(
    (u) => `  <url><loc>${DOMINIO}${u === "/" ? "/" : u}</loc><lastmod>${hoy}</lastmod></url>`,
  ).join("\n")}\n</urlset>\n`,
);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  INDEXAR
    ? `User-agent: *\nAllow: /\n\nSitemap: ${DOMINIO}/sitemap.xml\n`
    : `# BOCETO: INDEXAR = false en src/data/sitio.js\nUser-agent: *\nDisallow: /\n\nSitemap: ${DOMINIO}/sitemap.xml\n`,
);
// Sin _headers: GitHub Pages no lo lee y quedaría publicado como un archivo más.
fs.rmSync(path.join(dist, "_headers"), { force: true });
fs.rmSync(path.join(raiz, "dist-server"), { recursive: true, force: true });

console.log(`Prerender: ${RUTAS.length + 1} páginas, sitemap.xml y robots.txt`);
