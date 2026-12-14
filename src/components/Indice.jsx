import { useEffect, useState } from "react";
import { irA } from "../lib/scroll.js";

/** Barra fina arriba que muestra cuánto se ha leído. */
export function BarraLectura() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const alScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setP(total > 0 ? window.scrollY / total : 0);
    };
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);
  return <div className="barra-lectura" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

/**
 * Índice de la página. En escritorio, columna lateral fija; en móvil, fila deslizable bajo la cabecera.
 * Marca la sección que se está leyendo.
 */
export function Indice({ secciones, titulo = "En esta página" }) {
  const [activa, setActiva] = useState(secciones[0]?.[0]);
  // La sección activa es la última cuyo título ya ha pasado del tercio superior de la pantalla
  useEffect(() => {
    const alScroll = () => {
      const limite = window.innerHeight * 0.35;
      let actual = secciones[0][0];
      for (const [id] of secciones) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < limite) actual = id;
      }
      setActiva(actual);
    };
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secciones.map((s) => s[0]).join()]);

  const ir = (e, id) => {
    e.preventDefault();
    irA(id);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <aside className="indice">
      <p className="indice-titulo">{titulo}</p>
      <ol>
        {secciones.map(([id, nombre]) => (
          <li key={id}>
            <a href={`#${id}`} className={activa === id ? "activo" : ""} onClick={(e) => ir(e, id)}>{nombre}</a>
          </li>
        ))}
      </ol>
    </aside>
  );
}
