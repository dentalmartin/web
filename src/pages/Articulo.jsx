import { Fragment } from "react";
import { Link, useParams } from "react-router";
import { Reveal, Titular } from "../components/anim.jsx";
import { CtaBlog, Check, Faq, Flecha, Foto, Migas, Retrato, TarjetaPost } from "../components/ui.jsx";
import { FOTO_POST, FOTO_DOCTOR } from "../data/fotos.js";
import { BarraLectura, Indice } from "../components/Indice.jsx";
import { POSTS, postPorSlug } from "../data/blog.js";
import { doctorPorSlug } from "../data/equipo.js";
import { tratamientoPorSlug } from "../data/tratamientos.js";
import NoEncontrada from "./NoEncontrada.jsx";

const fechaLarga = (f) => new Date(f + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

// Un texto es una cadena o una lista de trozos { t, b?, i?, href? } (los artículos que llegan de Notion).
function Texto({ v }) {
  if (!Array.isArray(v)) return v;
  return v.map((s, i) => {
    let el = s.t;
    if (s.href?.startsWith("/")) el = <Link to={s.href}>{el}</Link>;
    else if (s.href?.startsWith("https://")) el = <a href={s.href} target="_blank" rel="noopener">{el}</a>;
    if (s.b) el = <strong>{el}</strong>;
    if (s.i) el = <em>{el}</em>;
    return <Fragment key={i}>{el}</Fragment>;
  });
}

function Bloque({ b }) {
  if (b.p) return <p><Texto v={b.p} /></p>;
  if (b.h3) return <h3>{b.h3}</h3>;
  if (b.ul) return <ul className="lista-check">{b.ul.map((x, i) => <li key={i}><Check /><span><Texto v={x} /></span></li>)}</ul>;
  if (b.ol) return <ol className="lista-pasos">{b.ol.map((x, i) => <li key={i}><Texto v={x} /></li>)}</ol>;
  if (b.aviso) return <div className="aviso" role="note">{b.aviso.map((x, i) => <p key={i}><Texto v={x} /></p>)}</div>;
  if (b.tabla)
    return (
      <div className="tabla-scroll">
        <table>
          <thead><tr>{b.tabla.columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{b.tabla.filas.map((f, n) => <tr key={n}>{f.map((c, i) => <td key={i}><Texto v={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  if (b.consulta)
    return (
      <div className="consulta">
        <span className="eyebrow">Esto nos preguntan en consulta</span>
        <p className="pregunta">{b.consulta.pregunta}</p>
        <p>{b.consulta.respuesta}</p>
      </div>
    );
  return null;
}

export default function Articulo() {
  const { slug } = useParams();
  const p = postPorSlug[slug];
  if (!p) return <NoEncontrada />;
  const autor = p.autor ? doctorPorSlug[p.autor] : null;
  const trat = tratamientoPorSlug[p.tratamiento];
  const secciones = [...p.secciones.map((s) => [s.id, s.titulo]), ["preguntas", "Preguntas frecuentes"]];

  return (
    <>
      <BarraLectura />
      <article>
        <section className="cabecera-pagina">
          <div className="contenedor estrecho">
            <Migas elementos={[{ nombre: "Blog", ruta: "/blog" }, { nombre: p.titulo }]} />
            <span className="eyebrow">{p.catNombre}</span>
            <Titular as="h1" alCargar partes={[[p.titulo]]} />
            <Reveal as="p" className="lead" retraso={0.25}>{p.resumen}</Reveal>
            <Reveal className="firma" retraso={0.35}>
              <span className="avatar avatar-foto">{autor && FOTO_DOCTOR[autor.slug]?.src ? <img src={FOTO_DOCTOR[autor.slug].src} alt="" /> : "M"}</span>
              <span>
                <strong>{autor ? autor.nombre : "Equipo Dental Martín"}</strong>
                <br />
                Actualizado el <time dateTime={p.fecha}>{fechaLarga(p.fecha)}</time> · {p.minutos} min de lectura
              </span>
            </Reveal>
            {FOTO_POST[p.slug] && <Reveal retraso={0.3}><Foto src={FOTO_POST[p.slug]} alt="" className="foto-articulo" prioridad real /></Reveal>}
          </div>
        </section>

        <section className="seccion-lectura">
          <div className="contenedor dos-col">
            <Indice secciones={secciones} titulo="Contenido" />
            <div className="prosa">
              <div className="respuesta">
                <strong>Respuesta corta</strong>
                <p>{p.respuesta}</p>
              </div>
              {p.secciones.map((s, i) => (
                <div key={s.id}>
                  <h2 id={s.id}>{s.titulo}</h2>
                  {s.bloques.map((b, j) => <Bloque key={j} b={b} />)}
                  {i === 1 && <CtaBlog tema={trat.nombre.split(" · ")[0].toLowerCase()} />}
                </div>
              ))}
              <p>Si quieres saber más, lee la página de <Link to={`/tratamientos/${trat.slug}`}>{trat.nombre.toLowerCase()} en Valencia</Link>.</p>

              <CtaBlog tema={trat.nombre.split(" · ")[0].toLowerCase()} titulo="Pide cita o pregúntanos" texto="Escríbenos por WhatsApp y te respondemos en horario de clínica. La primera valoración es sin coste." />

              <h2 id="preguntas">Preguntas frecuentes</h2>
              <Faq faqs={p.faqs} />

              {autor && (
                <Link className="bio" to={`/equipo/${autor.slug}`}>
                  <Retrato inicial={autor.inicial} nota="" />
                  <div>
                    <p className="rol">Sobre {p.autor.startsWith("dra") ? "la autora" : "el autor"}</p>
                    <h3>{autor.nombre}</h3>
                    <p>{autor.frase}</p>
                    <span className="enlace-flecha">Ver perfil <Flecha /></span>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </section>
      </article>

      <section className="seccion fondo-hueso">
        <div className="contenedor">
          <div className="cabeza-seccion"><div><span className="eyebrow">Sigue leyendo</span><h2>Otros artículos</h2></div></div>
          <div className="posts">{POSTS.filter((x) => x.slug !== p.slug).map((x) => <TarjetaPost key={x.slug} p={x} />)}</div>
        </div>
      </section>
    </>
  );
}
