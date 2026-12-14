import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CabeceraPagina, TarjetaTratamiento, CtaFinal } from "../components/ui.jsx";
import { FILTROS, TRATAMIENTOS } from "../data/tratamientos.js";

export default function Tratamientos() {
  const [filtro, setFiltro] = useState("todos");
  const lista = TRATAMIENTOS.filter((t) => filtro === "todos" || t.cats.includes(filtro));

  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Tratamientos" }]}
        eyebrow="Tratamientos"
        partes={[["Tratamientos dentales"], ["en Valencia.", true]]}
        lead="Cada área tiene su responsable. Elige lo que buscas y te contamos qué es, para quién es, cómo es el proceso y las dudas más habituales."
      />
      <section className="seccion seccion-pegada">
        <div className="contenedor">
          <div className="pestanas" role="tablist" aria-label="Filtrar tratamientos">
            {FILTROS.map((f) => (
              <button key={f.id} type="button" role="tab" className="pestana" aria-selected={filtro === f.id} onClick={() => setFiltro(f.id)}>
                {f.nombre}
                {filtro === f.id && <motion.span layoutId="pestana-activa" className="pestana-fondo" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
              </button>
            ))}
          </div>
          <motion.div layout className="rejilla-trat">
            <AnimatePresence mode="popLayout" initial={false}>
              {lista.map((t) => (
                <motion.div
                  key={t.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3 }}
                >
                  <TarjetaTratamiento t={t} i={TRATAMIENTOS.indexOf(t)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <CtaFinal titulo={["¿No sabes qué necesitas?", "Empezamos por escucharte."]} />
    </>
  );
}
