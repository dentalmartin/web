// Mete dentro del HTML las imágenes de public/img (que la web pide como /img/...) para que funcione sin servidor.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { extname } from "node:path";

const html = "dist-archivo/archivo.html";
const destino = process.argv[2] || "dist-archivo/dental-martin-web-boceto.html";
const tipos = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".webp": "image/webp" };
const cache = new Map();
let texto = readFileSync(html, "utf8");
// Portada ya pintada (de la web compilada): así se ve aunque el móvil abra el archivo sin JavaScript
// (vista previa de Archivos, correo o WhatsApp en iPhone). Con JavaScript, React la sustituye al arrancar.
const portada = readFileSync("dist/index.html", "utf8").match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/);
if (portada) texto = texto.replace('<div id="root"></div>', () => `<div id="root">${portada[1]}</div>`);
texto = texto.replace(/\.?\/img\/[A-Za-z0-9_./-]+\.(?:jpe?g|png|svg|webp)/g, (encontrada) => {
  const ruta = encontrada.replace(/^\./, "");
  if (!cache.has(ruta)) {
    const archivo = `public${ruta}`;
    if (!existsSync(archivo)) return encontrada;
    cache.set(ruta, `data:${tipos[extname(ruta)]};base64,${readFileSync(archivo).toString("base64")}`);
  }
  return cache.get(ruta);
});
writeFileSync(destino, texto);
console.log(`${destino}: ${(texto.length / 1024 / 1024).toFixed(1)} MB, ${cache.size} imágenes dentro`);
