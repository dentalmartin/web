import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../lib/scroll.js";
import { HORARIO } from "../data/sitio.js";
import { ENTRADA } from "../data/fotos.js";
import { Reveal } from "./anim.jsx";

gsap.registerPlugin(useGSAP);

/**
 * De afuera hacia adentro: la fachada ocupa la pantalla, al hacer scroll la cámara se acerca a la puerta
 * y, al cruzarla, aparece el interior. Los textos salen al final, ya dentro. Dura dos pantallas de scroll.
 * Con reducir movimiento se ve directamente el interior con los textos.
 */
export function FachadaZoom({ izquierda, derecha }) {
  const raiz = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(raiz.current, { className: "entrada animada" });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: raiz.current, start: "top top", end: "+=200%", scrub: 0.7, pin: true, anticipatePin: 1 },
        });
        tl.fromTo(".entrada-afuera img", { scale: 1 }, { scale: 2.8, ease: "power2.in", duration: 1 }, 0)
          .fromTo(".entrada-intro", { opacity: 1, y: 0 }, { opacity: 0, y: -24, duration: 0.25 }, 0)
          .fromTo(".entrada-afuera", { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.72)
          .fromTo(".entrada-adentro img", { scale: 1.35, filter: "blur(6px)" }, { scale: 1, filter: "blur(0px)", ease: "power2.out", duration: 0.75 }, 0.72)
          .fromTo(".entrada-adentro", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.72)
          .fromTo(".entrada-texto", { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.25, ease: "power2.out" }, 1.0)
          .to({}, { duration: 0.45 }); // pausa: los textos se quedan a la vista antes de seguir
      });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  return (
    <section className="entrada" ref={raiz} aria-label="La clínica, de la calle a la recepción" style={{ "--puerta": ENTRADA.puerta, "--dentro": ENTRADA.puntoDentro }}>
      <div className="entrada-capa entrada-adentro">
        <img src={ENTRADA.adentro.src} alt={ENTRADA.adentro.alt} loading="lazy" />
      </div>
      <div className="entrada-capa entrada-afuera">
        <img src={ENTRADA.afuera.src} alt={ENTRADA.afuera.alt} loading="lazy" />
      </div>
      <p className="entrada-intro eyebrow">Baja para entrar</p>
      <div className="entrada-texto entrada-izq">{izquierda}</div>
      <div className="entrada-texto entrada-der">{derecha}</div>
    </section>
  );
}

/** Pasos que se iluminan según se leen. El título se queda fijo al lado (sticky) en escritorio. */
export function PasosScroll({ pasos, oscuro = true }) {
  const [activo, setActivo] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActivo(Number(e.target.dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <ol className={`pasos-scroll${oscuro ? " oscuro" : ""}`} style={{ "--progreso": (activo + 1) / pasos.length }}>
      {pasos.map((p, i) => (
        <li key={p.t} data-i={i} ref={(el) => (refs.current[i] = el)} className={i <= activo ? "activo" : ""}>
          <span className="paso-num">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Cinta de palabras que se desplaza sola. */
export function Cinta({ palabras }) {
  const fila = palabras.map((p) => (
    <span key={p}>
      {p}
      <i aria-hidden="true">✦</i>
    </span>
  ));
  return (
    <div className="cinta">
      <div className="cinta-pista">
        <div>{fila}</div>
        <div aria-hidden="true">{fila}</div>
      </div>
    </div>
  );
}

/** Carrusel de temas de reseñas: avanza solo, se pausa al pasar el ratón y se maneja con botones. */
export function CarruselResenas({ temas }) {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  useEffect(() => {
    if (pausa || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % temas.length), 5200);
    return () => clearInterval(id);
  }, [pausa, temas.length]);
  const t = temas[i];
  return (
    <div className="carrusel" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)} onFocus={() => setPausa(true)}>
      <figure key={i} className="carrusel-cita" aria-live="polite">
        <blockquote>{t.texto}</blockquote>
        <figcaption>{t.etiqueta}</figcaption>
      </figure>
      <div className="carrusel-controles">
        <button type="button" aria-label="Anterior" onClick={() => setI((i - 1 + temas.length) % temas.length)}>←</button>
        <div className="carrusel-puntos">
          {temas.map((x, j) => (
            <button key={x.texto} type="button" aria-label={`Tema ${j + 1}`} aria-current={j === i} onClick={() => setI(j)} />
          ))}
        </div>
        <button type="button" aria-label="Siguiente" onClick={() => setI((i + 1) % temas.length)}>→</button>
      </div>
    </div>
  );
}

/** Abierto ahora calculado en el navegador con el horario de la clínica. */
export function EstadoHorario() {
  const [estado, setEstado] = useState(null);
  useEffect(() => {
    const ahora = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Madrid" }));
    const d = ahora.getDay();
    const m = ahora.getHours() * 60 + ahora.getMinutes();
    const manana = m >= 570 && m < 840;
    const tarde = m >= 900 && m < 1140;
    const abierto = (d >= 1 && d <= 4 && (manana || tarde)) || (d === 5 && manana);
    setEstado(abierto ? "Abierto ahora" : "Cerrado ahora · escríbenos por WhatsApp");
  }, []);
  return (
    <span className={`estado-horario${estado?.startsWith("Abierto") ? " abierto" : ""}`}>
      <i aria-hidden="true" />
      {estado || `${HORARIO[0].dias} · ${HORARIO[0].horas}`}
    </span>
  );
}

/** Ligera profundidad: la imagen se desplaza un poco más lenta que la página. */
export function Parallax({ children, cantidad = 8, className = "" }) {
  const ref = useRef(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(ref.current.firstElementChild, { yPercent: -cantidad }, {
        yPercent: cantidad,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  }, { scope: ref });
  return <div ref={ref} className={`parallax ${className}`}>{children}</div>;
}

export { Reveal, ScrollTrigger };
