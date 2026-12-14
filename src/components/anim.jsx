// Piezas de animación reutilizables. Todas pintan el contenido visible en el HTML inicial (para Google y sin JS);
// la animación la activa la clase .js del <html> y la clase .in cuando el elemento entra en pantalla.

import { useEffect, useRef, useState } from "react";

function useEnPantalla(opciones = { rootMargin: "0px 0px -12% 0px" }) {
  const ref = useRef(null);
  const [visto, setVisto] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setVisto(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVisto(true);
        io.disconnect();
      }
    }, opciones);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, visto];
}

/** Aparece suave al entrar en pantalla. `retraso` en segundos para escalonar. */
export function Reveal({ as: Tag = "div", retraso = 0, className = "", style, children, ...resto }) {
  const [ref, visto] = useEnPantalla();
  return (
    <Tag
      ref={ref}
      className={`reveal${visto ? " in" : ""}${className ? " " + className : ""}`}
      style={{ ...style, "--retraso": `${retraso}s` }}
      {...resto}
    >
      {children}
    </Tag>
  );
}

/**
 * Titular que se revela palabra a palabra. `partes` es una lista de [texto, cursiva?].
 * Ej.: <Titular partes={[["Tu dentista en Jesús."], ["Te explicamos cada paso.", true]]} />
 */
export function Titular({ as: Tag = "h2", partes, className = "", alCargar = false }) {
  const [ref, visto] = useEnPantalla();
  const [cargado, setCargado] = useState(false);
  useEffect(() => {
    if (!alCargar) return;
    const id = setTimeout(() => setCargado(true), 40);
    return () => clearTimeout(id);
  }, [alCargar]);
  let n = 0;
  return (
    <Tag ref={ref} className={`titular${(alCargar ? cargado : visto) ? " in" : ""} ${className}`}>
      {partes.map(([texto, cursiva], i) => {
        // El espacio va fuera de cada palabra: dentro de un inline-block se perdería
        const palabras = texto.split(" ").map((p, j) => (
          <span key={j}>
            <span className="w"><span style={{ "--i": n++ }}>{p}</span></span>{" "}
          </span>
        ));
        return cursiva ? <em key={i}>{palabras}</em> : <span key={i}>{palabras}</span>;
      })}
    </Tag>
  );
}

/** Número que cuenta hasta su valor al aparecer. Admite decimales con coma (4,9). */
export function Contador({ valor, sufijo = "" }) {
  const [ref, visto] = useEnPantalla();
  const objetivo = parseFloat(String(valor).replace(",", "."));
  const decimales = (String(valor).split(/[.,]/)[1] || "").length;
  const [actual, setActual] = useState(objetivo);
  useEffect(() => {
    if (!visto || !document.documentElement.classList.contains("js")) return;
    let raf;
    const inicio = performance.now();
    const paso = (t) => {
      const p = Math.min(1, (t - inicio) / 1400);
      setActual(objetivo * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [visto, objetivo]);
  return (
    <span ref={ref} className="contador">
      {actual.toFixed(decimales).replace(".", ",")}
      {sufijo}
    </span>
  );
}
