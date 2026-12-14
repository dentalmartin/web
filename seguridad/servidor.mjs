// Imita GitHub Pages: sin cabeceras de seguridad. Modo "carpeta": /equipo -> 301 /equipo/ si existe la carpeta.
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const [,, raiz, puerto, modo] = process.argv;
const tipos = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain", ".woff2": "font/woff2", ".webp": "image/webp" };
const enviar = (res, f, cod = 200) => { res.writeHead(cod, { "content-type": tipos[path.extname(f)] || "application/octet-stream", "access-control-allow-origin": "*" }); fs.createReadStream(f).pipe(res); };
http.createServer((req, res) => {
  let p; try { p = decodeURIComponent(req.url.split(/[?#]/)[0]); } catch { res.writeHead(400); return res.end(); }
  const f = path.join(raiz, path.normalize(p));
  if (!f.startsWith(path.resolve(raiz))) { res.writeHead(403); return res.end(); }
  const es = (x) => fs.existsSync(x) && fs.statSync(x).isFile();
  const dir = fs.existsSync(f) && fs.statSync(f).isDirectory();
  if (modo === "carpeta" && dir && !p.endsWith("/")) { res.writeHead(301, { location: p + "/" }); return res.end(); }
  if (es(f)) return enviar(res, f);
  if (dir && es(path.join(f, "index.html"))) return enviar(res, path.join(f, "index.html"));
  if (es(f.replace(/\/$/, "") + ".html")) return enviar(res, f.replace(/\/$/, "") + ".html");
  return enviar(res, path.join(raiz, "404.html"), 404);
}).listen(+puerto, "127.0.0.1");
