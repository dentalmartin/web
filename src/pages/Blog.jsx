import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CabeceraPagina, TarjetaPost } from "../components/ui.jsx";
import { CATEGORIAS_BLOG, POSTS } from "../data/blog.js";

export default function Blog() {
  const [filtro, setFiltro] = useState("todos");
  const lista = POSTS.filter((p) => filtro === "todos" || p.cat === filtro);
  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Blog" }]}
        eyebrow="Blog"
        partes={[["Lo que nos preguntan"], ["en consulta.", true]]}
        lead="Respuestas claras, firmadas por quien hace cada tratamiento."
      />
      <section className="seccion seccion-pegada">
        <div className="contenedor">
          <div className="pestanas" role="tablist" aria-label="Filtrar artículos">
            {CATEGORIAS_BLOG.map((c) => (
              <button key={c.id} type="button" role="tab" className="pestana" aria-selected={filtro === c.id} onClick={() => setFiltro(c.id)}>
                {c.nombre}
                {filtro === c.id && <motion.span layoutId="pestana-blog" className="pestana-fondo" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
              </button>
            ))}
          </div>
          <motion.div layout className="posts">
            <AnimatePresence mode="popLayout" initial={false}>
              {lista.map((p) => (
                <motion.div key={p.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <TarjetaPost p={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
