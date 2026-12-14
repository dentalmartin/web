// Servidor del atacante: sirve sus páginas y apunta cada petición que recibe (si llega algo, la web ha filtrado datos).
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const raiz = path.resolve(process.argv[2]); const registro = process.argv[3];
http.createServer((req, res) => {
  try {
    fs.appendFileSync(registro, `${req.method} ${req.url}\n`);
    const f = path.join(raiz, path.normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)));
    if (f.startsWith(raiz) && fs.existsSync(f) && fs.statSync(f).isFile()) {
      res.writeHead(200, { "content-type": f.endsWith(".html") ? "text/html" : f.endsWith(".js") ? "text/javascript" : "text/plain" });
      return res.end(fs.readFileSync(f));
    }
    res.writeHead(404); res.end();
  } catch { res.writeHead(500); res.end(); }
}).listen(8090, "127.0.0.1");
