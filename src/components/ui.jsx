import { useEffect, useRef, useState } from "react";
import { leerConsentimiento } from "../lib/medicion.js";
import { Link } from "react-router";
import { WA, TEL, TEL_VISIBLE, DIRECCION, CP_CIUDAD, HORARIO, MAPS, MAPS_EMBED, COMO_LLEGAR } from "../data/sitio.js";
import { doctorPorSlug } from "../data/equipo.js";
import { MUESTRA, FOTO_TRATAMIENTO, FOTO_POST, TRATAMIENTO_REAL } from "../data/fotos.js";
import { Reveal, Titular } from "./anim.jsx";

export const Flecha = () => (
  <svg className="flecha" width="14" height="10" viewBox="0 0 14 10" aria-hidden="true">
    <path d="M0 5h12M8 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const Check = () => (
  <svg className="check" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export function Migas({ elementos }) {
  return (
    <nav className="migas" aria-label="Migas de pan">
      <Link to="/">Inicio</Link>
      {elementos.map((e) => (
        <span key={e.nombre}>
          <span aria-hidden="true"> / </span>
          {e.ruta ? <Link to={e.ruta}>{e.nombre}</Link> : <span aria-current="page">{e.nombre}</span>}
        </span>
      ))}
    </nav>
  );
}

export const BotonWA = ({ children = "Pedir cita", className = "" }) => (
  <a className={`boton ${className}`} href={WA} target="_blank" rel="noopener">{children}</a>
);

const waTexto = (t) => `https://wa.me/${TEL.replace("+", "")}?text=${encodeURIComponent(t)}`;

/**
 * Llamada a la acción obligatoria de los artículos del blog: pedir cita, primera valoración
 * sin coste y consulta por WhatsApp. Cada botón lleva data-cta para medir cuál se pulsa.
 */
export function CtaBlog({ tema, titulo = "¿Quieres saberlo en tu caso?", texto = "Te lo explicamos en consulta, con el plan y el presupuesto por escrito. La primera valoración es sin coste." }) {
  return (
    <div className="cta-linea cta-blog">
      <div>
        <h3>{titulo}</h3>
        <p>{texto}</p>
      </div>
      <div className="cta-blog-botones">
        <a className="boton blanco" data-cta="cita" href={waTexto("Hola, quiero pedir cita en Dental Martín")} target="_blank" rel="noopener">Pedir cita</a>
        <a className="boton contorno-claro" data-cta="valoracion" href={waTexto("Hola, quiero pedir la primera valoración sin coste en Dental Martín")} target="_blank" rel="noopener">Valoración sin coste</a>
        <a className="boton contorno-claro" data-cta="consulta" href={waTexto(`Hola, tengo una consulta${tema ? ` sobre ${tema}` : ""}`)} target="_blank" rel="noopener">Consulta por WhatsApp</a>
      </div>
      <p className="cta-blog-tel">O llámanos al <a className="cta-tel" href={`tel:${TEL}`} data-cta="llamada">{TEL_VISIBLE}</a>.</p>
    </div>
  );
}

/** Cabecera de las páginas interiores: migas, antetítulo, titular revelado y entradilla. */
export function CabeceraPagina({ migas, eyebrow, partes, lead, children, className = "" }) {
  return (
    <section className={`cabecera-pagina ${className}`}>
      <div className="contenedor">
        <Migas elementos={migas} />
        <span className="eyebrow">{eyebrow}</span>
        <Titular as="h1" partes={partes} alCargar />
        {lead && <Reveal as="p" className="lead" retraso={0.25}>{lead}</Reveal>}
        {children && <Reveal retraso={0.35}>{children}</Reveal>}
      </div>
    </section>
  );
}

/** Persona en círculo: foto cuadrada recortada (cara y hombros), nombre y puesto. */
export function PersonaCirculo({ src, alt = "", nombre, rol, to, grande = false }) {
  const contenido = (
    <>
      <span className="pc-foto">{src ? <img src={src} alt={alt} loading="lazy" /> : <img className="pc-vacia" src="/img/monograma-m.png" alt="" />}</span>
      <span className="pc-nombre">{nombre}</span>
      <span className="pc-rol">{rol}</span>
    </>
  );
  const clase = `persona-circulo${grande ? " grande" : ""}`;
  return to ? <Link className={clase} to={to}>{contenido}</Link> : <div className={clase}>{contenido}</div>;
}

/** Etiqueta para las fotos que aún no son de la clínica. */
export const Muestra = () => (MUESTRA ? <span className="muestra">Foto de muestra</span> : null);

/** Foto con recorte: ocupa su caja sin deformarse. */
export function Foto({ src, alt = "", className = "", prioridad = false, real = false }) {
  return (
    <div className={`foto ${className}`}>
      <img src={src} alt={alt} loading={prioridad ? "eager" : "lazy"} fetchPriority={prioridad ? "high" : undefined} />
      {!real && <Muestra />}
    </div>
  );
}

export function TarjetaTratamiento({ t, i }) {
  const doctor = t.quien ? doctorPorSlug[t.quien].corto : "Equipo Dental Martín";
  return (
    <Link className="tarjeta-trat con-foto" to={`/tratamientos/${t.slug}`}>
      <Foto src={FOTO_TRATAMIENTO(t.slug)} className="tarjeta-foto" real={TRATAMIENTO_REAL.has(t.slug)} />
      <span className="num">{String(i + 1).padStart(2, "0")}</span>
      <h3>{t.nombre}</h3>
      <p>{t.descripcion}</p>
      <span className="tarjeta-pie">
        <span className="quien">{doctor}</span>
        <span className="tarjeta-flecha"><Flecha /></span>
      </span>
    </Link>
  );
}

export function TarjetaPost({ p }) {
  const autor = p.autor ? doctorPorSlug[p.autor].corto : "Equipo Dental Martín";
  return (
    <Link className="post" to={`/blog/${p.slug}`}>
      <div className="post-portada" aria-hidden="true">
        {FOTO_POST[p.slug] || TRATAMIENTO_REAL.has(p.tratamiento) ? <img className="post-foto" src={FOTO_POST[p.slug] || FOTO_TRATAMIENTO(p.tratamiento)} alt="" loading="lazy" /> : <img src="/img/monograma-m.png" alt="" width="189" height="189" loading="lazy" />}
        <span>{p.catNombre}</span>
      </div>
      <p className="meta">{p.catNombre} · {p.minutos} min · {autor}</p>
      <h3>{p.titulo}</h3>
      <p>{p.resumen}</p>
    </Link>
  );
}

export function Retrato({ nota = "Foto pendiente", inicial, src, alt = "" }) {
  if (src) {
    return (
      <div className="retrato con-foto">
        <img src={src} alt={alt} loading="lazy" />
        <Muestra />
      </div>
    );
  }
  return (
    <div className="retrato">
      {inicial ? <span className="retrato-inicial">{inicial}</span> : <img src="/img/monograma-m.png" alt="" width="189" height="189" loading="lazy" />}
      <span className="pendiente">{nota}</span>
    </div>
  );
}

/** Preguntas frecuentes con <details>: accesible, se lee sin JS y Google lo indexa. */
export function Faq({ faqs }) {
  return (
    <div className="faq">
      {faqs.map(({ q, a }) => (
        <details key={q}>
          <summary>
            <span>{q}</span>
            <span className="faq-icono" aria-hidden="true" />
          </summary>
          <div className="faq-respuesta"><p>{a}</p></div>
        </details>
      ))}
    </div>
  );
}

export function DatosClinica({ extra = [] }) {
  return (
    <dl className="datos">
      <div><dt>Dirección</dt><dd>{DIRECCION}<br />{CP_CIUDAD}</dd></div>
      <div>
        <dt>Horario</dt>
        <dd>{HORARIO.map((h) => <span key={h.dias} className="horario-fila"><span>{h.dias}</span><span>{h.horas}</span></span>)}</dd>
      </div>
      <div><dt>Teléfono y WhatsApp</dt><dd><a href={`tel:${TEL}`}>{TEL_VISIBLE}</a></dd></div>
      {extra.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

/**
 * Mapa real de Google (se puede ampliar y mover). Google instala cookies, así que se carga solo
 * si la persona aceptó las cookies o si pulsa Ver mapa.
 */
export function Mapa() {
  const [cargar, setCargar] = useState(false);
  useEffect(() => {
    if (leerConsentimiento() === "si") setCargar(true);
    const alCambiar = (e) => e.detail === "si" && setCargar(true);
    window.addEventListener("dm-cookies", alCambiar);
    return () => window.removeEventListener("dm-cookies", alCambiar);
  }, []);
  return (
    <div className={`mapa${cargar ? " mapa-real" : ""}`}>
      {cargar ? (
        <>
          <iframe title="Mapa de Dental Martín en Google Maps" src={MAPS_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a className="mapa-ampliar" href={MAPS} target="_blank" rel="noopener">Abrir en Google Maps <Flecha /></a>
        </>
      ) : (
        <div className="mapa-portada">
          <svg className="mapa-calles" viewBox="0 0 400 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M-20 80 L420 40" /><path d="M-20 190 L420 150" /><path d="M-20 260 L420 240" />
              <path d="M90 -20 L130 320" /><path d="M230 -20 L250 320" /><path d="M330 -20 L310 320" />
              <path d="M-20 300 L200 -20" strokeWidth="6" opacity=".25" />
            </g>
          </svg>
          <div className="mapa-pin" aria-hidden="true"><img src="/img/monograma-m.png" alt="" width="40" height="40" /></div>
          <div className="mapa-acciones">
            <p>{DIRECCION} · Jesús, València</p>
            <button type="button" className="boton claro boton-peq" onClick={() => setCargar(true)}>Ver mapa</button>
            <a className="enlace-flecha" href={MAPS} target="_blank" rel="noopener">Cómo llegar <Flecha /></a>
          </div>
        </div>
      )}
    </div>
  );
}

/** Banda final de llamada a la acción, antes del pie. */
export function CtaFinal({ titulo = ["¿Hablamos?", "Primera valoración sin coste."], texto }) {
  return (
    <section className="cta-final">
      <div className="contenedor">
        <Titular partes={[[titulo[0]], [titulo[1], true]]} />
        <Reveal as="p" className="lead" retraso={0.2}>
          {texto || "Sales de la primera visita sabiendo qué tienes, qué opciones hay, cuánto dura y cuánto cuesta. Por escrito."}
        </Reveal>
        <Reveal className="acciones" retraso={0.3}>
          <BotonWA className="blanco">Pedir cita por WhatsApp</BotonWA>
          <a className="boton contorno-claro" href={`tel:${TEL}`}>Llamar · {TEL_VISIBLE}</a>
        </Reveal>
      </div>
    </section>
  );
}

/** Tarjetas con reseñas reales de Google, sin nombre del paciente y con enlace para leerlas en Google. */
export function TarjetasResenas({ resenas }) {
  return (
    <div className="tarjetas-resenas">
      {resenas.map((r, i) => (
        <Reveal key={i} retraso={(i % 2) * 0.1}>
          <figure className="tarjeta-resena">
            <p className="estrellas" aria-label="5 estrellas">★★★★★</p>
            <blockquote>{r.texto}</blockquote>
            <figcaption>
              <span className="tr-g" aria-hidden="true">G</span>
              <span><strong>{r.nombre || "Paciente de Dental Martín"}</strong><br />Reseña de Google{r.fecha ? ` · ${r.fecha}` : ""}</span>
              <a className="enlace-flecha" href={r.enlace || MAPS} target="_blank" rel="noopener">Leer en Google <Flecha /></a>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

/** Metro, bus, tren y aparcamientos cercanos, con minutos a pie. */
export function ComoLlegar() {
  return (
    <div className="como-llegar">
      {COMO_LLEGAR.map((g) => (
        <div key={g.tipo} className="cl-grupo">
          <p className="cl-tipo"><span className="cl-icono" aria-hidden="true">{g.icono}</span>{g.tipo}</p>
          <ul>
            {g.items.map((it) => (
              <li key={it.nombre}>
                <span><strong>{it.nombre}</strong><br />{it.detalle}</span>
                <span className="cl-min">{it.min ? `${it.min} min` : "Aquí"}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="cl-nota">Minutos a pie aproximados desde la clínica.</p>
    </div>
  );
}

/** Logo G de Google (para atribuir las reseñas). */
export const GoogleG = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2c-2 1.5-4.5 2.4-7.2 2.4-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z" />
  </svg>
);

/**
 * Carrusel de reseñas: la activa en el centro y la anterior y la siguiente asomando difuminadas a los lados.
 * Es infinito: la lista se repite tres veces y, al llegar a un extremo, salta sin animación a la copia central.
 */
export function CarruselGoogle({ resenas }) {
  const n = resenas.length;
  const lista = [...resenas, ...resenas, ...resenas];
  const [i, setI] = useState(n);
  const [animar, setAnimar] = useState(true);
  const pista = useRef(null);
  const mover = (d) => { setAnimar(true); setI((v) => v + d); };
  const alTerminar = () => {
    if (i >= 2 * n || i < n) { setAnimar(false); setI((v) => ((v - n) % n + n) % n + n); }
  };
  useEffect(() => {
    if (!animar) { const id = requestAnimationFrame(() => setAnimar(true)); return () => cancelAnimationFrame(id); }
  }, [animar]);
  return (
    <div className="cg">
      <div className="cg-ventana">
        <div ref={pista} className="cg-pista" style={{ "--i": i, transition: animar ? undefined : "none" }} onTransitionEnd={alTerminar}>
          {lista.map((r, j) => (
            <figure key={j} className={`cg-tarjeta${j === i ? " activa" : ""}`} aria-hidden={j !== i}>
              <p className="cg-estrellas" aria-label="5 estrellas">★★★★★</p>
              <blockquote>{r.texto}</blockquote>
              <figcaption>
                <span><strong>{r.nombre || "Paciente de Dental Martín"}</strong><br />{r.fecha}</span>
                <a className="enlace-flecha" href={r.enlace || MAPS} target="_blank" rel="noopener" tabIndex={j === i ? 0 : -1}>Leer en Google <Flecha /></a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="cg-controles">
        <button type="button" aria-label="Reseña anterior" onClick={() => mover(-1)}>←</button>
        <span className="cg-contador">{((i - n) % n + n) % n + 1} / {n}</span>
        <button type="button" aria-label="Reseña siguiente" onClick={() => mover(1)}>→</button>
      </div>
    </div>
  );
}
