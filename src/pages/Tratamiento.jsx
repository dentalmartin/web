import { Fragment } from "react";
import { Link, useParams } from "react-router";
import { Reveal, Titular } from "../components/anim.jsx";
import { BotonWA, Check, Faq, Flecha, Foto, Migas, Retrato, TarjetaTratamiento, CtaFinal } from "../components/ui.jsx";
import { FOTO_TRATAMIENTO, TRATAMIENTO_REAL, FOTO_DOCTOR } from "../data/fotos.js";
import { BarraLectura, Indice } from "../components/Indice.jsx";
import { GRUPOS, TRATAMIENTOS, tratamientoPorSlug } from "../data/tratamientos.js";
import { doctorPorSlug } from "../data/equipo.js";
import { postPorSlug } from "../data/blog.js";
import NoEncontrada from "./NoEncontrada.jsx";

// Bloques de texto de una ficha: un texto es un párrafo; { fuerte } un párrafo en negrita;
// { lista: [...] } una lista con check (cada elemento, texto o { t, d } con el título en negrita).
function Bloques({ b }) {
  return b.map((x, i) => {
    if (typeof x === "string") return <p key={i}>{x}</p>;
    if (x.fuerte) return <p key={i}><strong>{x.fuerte}</strong></p>;
    if (x.lista) {
      return (
        <ul key={i} className="lista-check">
          {x.lista.map((it) => (
            <li key={typeof it === "string" ? it : it.t}>
              <Check />
              {typeof it === "string" ? it : <span><strong>{it.t}:</strong> {it.d}</span>}
            </li>
          ))}
        </ul>
      );
    }
    return null;
  });
}

export default function Tratamiento() {
  const { slug } = useParams();
  const t = tratamientoPorSlug[slug];
  if (!t) return <NoEncontrada />;

  const doctor = t.quien ? doctorPorSlug[t.quien] : null;
  const grupo = GRUPOS.find((g) => g.id === t.grupo);
  const post = t.post ? postPorSlug[t.post] : null;
  const secciones = [
    ["que-es", "Qué es"],
    ["para-quien", "Para quién es"],
    ...(t.destacado ? [["por-que", t.destacado.eyebrow]] : []),
    ...(t.apartados || []).map((a) => [a.id, a.indice]),
    ["paso-a-paso", t.pasosIndice || "Paso a paso"],
    ["dudas", "Lo que más preocupa"],
    ["despues", "Después del tratamiento"],
    ["quien", "Quién lo hace"],
    ["preguntas", "Preguntas frecuentes"],
  ];

  return (
    <>
      <BarraLectura />
      <section className="cabecera-pagina cabecera-trat">
        <div className="contenedor cabecera-con-foto">
          <div>
          <Migas elementos={[{ nombre: "Tratamientos", ruta: "/tratamientos" }, { nombre: t.nombre }]} />
          <span className="eyebrow">{grupo.nombre}</span>
          <Titular as="h1" alCargar partes={[[t.titulo[0]], [t.titulo[1], true]]} />
          <Reveal as="p" className="lead" retraso={0.25}>{t.descripcion}</Reveal>
          <Reveal className="acciones" retraso={0.35}>
            <BotonWA>Pedir valoración</BotonWA>
            {doctor && (
              <Link className="firma" to={`/equipo/${doctor.slug}`}>
                <span className="avatar avatar-foto">{FOTO_DOCTOR[doctor.slug].src ? <img src={FOTO_DOCTOR[doctor.slug].src} alt="" /> : doctor.inicial}</span>
                <span><strong>{doctor.corto}</strong><br />Responsable del tratamiento</span>
              </Link>
            )}
          </Reveal>
          <Reveal as="dl" className="datos-rapidos" retraso={0.45}>
            {t.datos.map((d) => (
              <div key={d.k}><dt>{d.k}</dt><dd>{d.v}</dd></div>
            ))}
          </Reveal>
          {t.datos.some((d) => d.v.includes("*")) && <p className="nota-asterisco">* Orientativo. Cada caso se valora en consulta.</p>}
          </div>
          <Reveal retraso={0.2}><Foto src={FOTO_TRATAMIENTO(t.slug)} alt={t.nombre} className="foto-cabecera" prioridad real={TRATAMIENTO_REAL.has(t.slug)} /></Reveal>
        </div>
      </section>

      <section className="seccion-lectura">
        <div className="contenedor dos-col">
          <Indice secciones={secciones} />
          <article className="prosa">
            <div className="respuesta">
              <strong>En resumen</strong>
              <p>{t.resumen}</p>
            </div>

            <h2 id="que-es">{t.queEsTitulo || "Qué es"}</h2>
            <Bloques b={t.queEs} />

            <h2 id="para-quien">{t.paraQuienTitulo || "Para quién es"}</h2>
            <Bloques b={t.paraQuienIntro || ["Está indicado, entre otros casos, para:"]} />
            <Bloques b={[{ lista: t.paraQuien }]} />
            {t.paraQuienNota && <Bloques b={t.paraQuienNota} />}

            {t.destacado && (
              <div className="bloque-destacado" id="por-que">
                <span className="eyebrow">{t.destacado.eyebrow}</span>
                <h2>{t.destacado.titulo}</h2>
                <p>{t.destacado.intro}</p>
                <div className="ventajas">
                  {t.destacado.puntos.map((p, i) => (
                    <Reveal key={p.t} className="ventaja" retraso={i * 0.08}>
                      <span className="ventaja-num">0{i + 1}</span>
                      <h3>{p.t}</h3>
                      <p>{p.d}</p>
                    </Reveal>
                  ))}
                </div>
                <h3 className="tabla-titulo">Invisalign, brackets y otros alineadores</h3>
                <div className="tabla-scroll">
                  <table className="comparativa">
                    <thead>
                      <tr>{t.destacado.tabla.columnas.map((c, i) => <th key={i} scope="col" className={i === 1 ? "resaltada" : ""}>{c}</th>)}</tr>
                    </thead>
                    <tbody>
                      {t.destacado.tabla.filas.map((f) => (
                        <tr key={f[0]}>
                          {f.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i} className={i === 1 ? "resaltada" : ""}>{c}</td>))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="nota">{t.destacado.tabla.nota}</p>
              </div>
            )}

            {(t.apartados || []).map((a) => (
              <Fragment key={a.id}>
                <h2 id={a.id}>{a.titulo}</h2>
                <Bloques b={a.bloques} />
              </Fragment>
            ))}

            <h2 id="paso-a-paso">{t.pasosTitulo || "Paso a paso"}</h2>
            {t.pasosIntro && <Bloques b={t.pasosIntro} />}
            <ol className="pasos-lista">
              {t.pasos.map((p, i) => (
                <Reveal as="li" key={p.t} retraso={0.04 * i}>
                  <span className="paso-num">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{p.t}</h3><p>{p.d}</p></div>
                </Reveal>
              ))}
            </ol>

            <div className="cta-linea">
              <div>
                <h3>¿Es tu caso?</h3>
                <p>Lo valoramos en una primera visita, con el plan y el presupuesto por escrito.</p>
              </div>
              <BotonWA className="blanco">Escríbenos</BotonWA>
            </div>

            <h2 id="dudas">{t.dudasTitulo || "Lo que más preocupa antes de empezar"}</h2>
            <Bloques b={t.dudasIntro || ["Son las dudas que más escuchamos en consulta. Es normal tenerlas, y preferimos hablarlas antes."]} />
            <div className="dudas">
              {t.dudas.map((d, i) => (
                <Reveal key={d.q} className="duda" retraso={(i % 2) * 0.08}>
                  <p className="duda-q">{d.q}</p>
                  <p>{d.a}</p>
                </Reveal>
              ))}
            </div>

            <h2 id="despues">{t.despuesTitulo || "Después del tratamiento"}</h2>
            <Bloques b={t.despues} />

            <h2 id="quien">{t.quienTitulo || "Quién lo hace"}</h2>
            {t.quienTexto && <Bloques b={t.quienTexto} />}
            {doctor ? (
              <Link className="bio" to={`/equipo/${doctor.slug}`}>
                <Retrato inicial={doctor.inicial} nota="" />
                <div>
                  <p className="rol">{doctor.rol}</p>
                  <h3>{doctor.nombre}</h3>
                  <p>{doctor.intro}</p>
                  <span className="enlace-flecha">Ver perfil <Flecha /></span>
                </div>
              </Link>
            ) : t.quienTexto ? (
              <p><Link to="/equipo">Conoce al equipo de Dental Martín</Link>.</p>
            ) : (
              <p>Lo realiza el equipo de Dental Martín, coordinado por la Dra. Ángela Martín. En la primera visita te presentamos a quien llevará tu tratamiento. <Link to="/equipo">Conoce al equipo</Link>.</p>
            )}

            <h2 id="preguntas">{t.preguntasTitulo || "Preguntas frecuentes"}</h2>
            <Faq faqs={t.faqs} />

            {t.cierre && (
              <div className="cta-linea cierre-trat">
                <div>
                  <h3>{t.cierre.titulo}</h3>
                  <Bloques b={t.cierre.bloques} />
                </div>
                <BotonWA className="blanco">Pedir cita</BotonWA>
              </div>
            )}

            {post && (
              <Link className="leer-mas" to={`/blog/${post.slug}`}>
                <span className="eyebrow">Te puede interesar</span>
                <span className="leer-mas-titulo">{post.titulo}</span>
                <Flecha />
              </Link>
            )}
          </article>
        </div>
      </section>

      <section className="seccion fondo-hueso">
        <div className="contenedor">
          <div className="cabeza-seccion">
            <div>
              <span className="eyebrow">También te puede interesar</span>
              <h2>Tratamientos relacionados</h2>
            </div>
            <Link className="enlace-flecha" to="/tratamientos">Ver todos <Flecha /></Link>
          </div>
          <div className="rejilla-trat">
            {t.relacionados.map((s) => (
              <Reveal key={s}><TarjetaTratamiento t={tratamientoPorSlug[s]} i={TRATAMIENTOS.indexOf(tratamientoPorSlug[s])} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaFinal titulo={["¿Tienes dudas?", "Te las resolvemos en consulta."]} />
    </>
  );
}
