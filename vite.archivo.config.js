// Compila el boceto en un único HTML (npm run archivo). No afecta a la web real.
import { readdirSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// En fotos.js las rutas de muestra se montan con funciones (m("x"), trat-${slug}). Aquí se convierten en rutas
// fijas para que scripts/archivo.mjs pueda encontrarlas y meterlas dentro del HTML.
function rutasFijas() {
  return {
    name: "rutas-fijas",
    transform(codigo, id) {
      if (!id.endsWith("src/data/fotos.js")) return null;
      // Mapa fijo slug → foto: primero las de muestra y encima las reales de public/img/tratamientos.
      const mapa = {};
      readdirSync("public/img/muestra").filter((f) => f.startsWith("trat-")).forEach((f) => { mapa[f.slice(5, -4)] = `/img/muestra/${f}`; });
      readdirSync("public/img/tratamientos").filter((f) => f.endsWith(".jpg")).forEach((f) => { mapa[f.slice(0, -4)] = `/img/tratamientos/${f}`; });
      const salida = codigo
        .replace(/m\("([a-z0-9-]+)"\)/g, (_, n) => `"/img/muestra/${n}.jpg"`)
        .replace(/export const FOTO_TRATAMIENTO = \(slug\) => [^\n]*;/, `const MAPA_TRAT = ${JSON.stringify(mapa)};\nexport const FOTO_TRATAMIENTO = (slug) => MAPA_TRAT[slug];`);
      if (!salida.includes("MAPA_TRAT")) throw new Error("archivo: no se pudo fijar FOTO_TRATAMIENTO en fotos.js");
      return salida;
    },
  };
}

export default defineConfig({
  plugins: [rutasFijas(), react(), viteSingleFile()],
  build: { outDir: "dist-archivo", emptyOutDir: true, rollupOptions: { input: "archivo.html" } },
});
