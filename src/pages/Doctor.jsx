import { Link, useParams } from "react-router";
import { Reveal, Titular } from "../components/anim.jsx";
import { FOTO_DOCTOR } from "../data/fotos.js";
import { BotonWA, Check, Migas, Retrato, TarjetaPost, TarjetaTratamiento, CtaFinal } from "../components/ui.jsx";
import { doctorPorSlug, MOSTRAR_FORMACION } from "../data/equipo.js";
import { pendiente } from "../data/sitio.js";
import { TRATAMIENTOS, tratamientoPorSlug } from "../data/tratamientos.js";
import { POSTS } from "../data/blog.js";
import NoEncontrada from "./NoEncontrada.jsx";

export default function Doctor() {
  const { slug } = useParams();
  const d = doctorPorSlug[slug];
  if (!d) return <NoEncontrada />;
  const posts = POSTS.filter((p) => p.autor === d.slug);

  return (
    <>
      <section className="cabecera-pagina">
        <div className="contenedor perfil-cabecera">
          <div>
            <Migas elementos={[{ nombre: "Equipo", ruta: "/equipo" }, { nombre: d.nombre }]} />
            <span className="eyebrow">{d.rol}</span>
            <Titular as="h1" alCargar partes={[[d.nombre]]} />
            <Reveal as="p" className="lead" retraso={0.25}>{d.intro}</Reveal>
            {d.colegiado && <Reveal as="p" className="colegiado" retraso={0.3}>{d.nombre.startsWith("Dra.") ? "Colegiada" : "Colegiado"} nº {d.colegiado} · ICOEV</Reveal>}
            <Reveal className="acciones" retraso={0.35}><BotonWA>Pedir cita con {d.corto.split(" ")[0]} {d.corto.split(" ")[1]}</BotonWA></Reveal>
          </div>
          <Reveal retraso={0.2}><span className="pc-foto pc-perfil">{FOTO_DOCTOR[d.slug].src ? <img src={FOTO_DOCTOR[d.slug].src} alt={FOTO_DOCTOR[d.slug].alt} /> : <img className="pc-vacia" src="/img/monograma-m.png" alt="" />}</span></Reveal>
        </div>
      </section>

      <section className="seccion-lectura">
        <div className="contenedor estrecho prosa">
          {d.bio.some((p) => !pendiente(p)) && (
            <>
              <h2>Sobre {d.corto}</h2>
              {d.bio.filter((p) => !pendiente(p)).map((p) => <p key={p}>{p}</p>)}
            </>
          )}

          <h2>En qué te puede ayudar</h2>
          <ul className="lista-check">{d.areas.map((a) => <li key={a}><Check />{a}</li>)}</ul>

          {MOSTRAR_FORMACION && (
            <>
          <h2>Formación</h2>
          <div className="tabla-scroll">
            <table>
              <thead><tr><th scope="col">Título</th><th scope="col">Detalle</th></tr></thead>
              <tbody>{d.formacion.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
            </>
          )}

          {posts.length > 0 && (
            <>
              <h2>Artículos que firma</h2>
              <div className="posts una">{posts.map((p) => <TarjetaPost key={p.slug} p={p} />)}</div>
            </>
          )}
        </div>
      </section>

      <section className="seccion fondo-hueso">
        <div className="contenedor">
          <div className="cabeza-seccion"><div><span className="eyebrow">Tratamientos</span><h2>Lo que hace {d.corto}</h2></div></div>
          <div className="rejilla-trat">
            {d.tratamientos.map((s) => (
              <Reveal key={s}><TarjetaTratamiento t={tratamientoPorSlug[s]} i={TRATAMIENTOS.indexOf(tratamientoPorSlug[s])} /></Reveal>
            ))}
          </div>
          <p className="centrado"><Link className="enlace-flecha" to="/equipo">Volver al equipo</Link></p>
        </div>
      </section>
      <CtaFinal />
    </>
  );
}
