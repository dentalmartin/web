import { Link } from "react-router";
import { Reveal } from "../components/anim.jsx";
import { CabeceraPagina, Flecha, PersonaCirculo, CtaFinal } from "../components/ui.jsx";
import { DOCTORES, RESTO_EQUIPO } from "../data/equipo.js";
import { tratamientoPorSlug } from "../data/tratamientos.js";
import { FOTO_DOCTOR } from "../data/fotos.js";

export default function Equipo() {
  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Equipo" }]}
        eyebrow="Equipo"
        partes={[["Quién te atiende,"], ["con nombre y apellido.", true]]}
        lead="Cada área tiene su responsable. Así sabes quién lleva tu tratamiento y a quién preguntar."
      />
      <section className="seccion seccion-pegada">
        <div className="contenedor equipo grande">
          {DOCTORES.map((d, i) => (
            <Reveal key={d.slug} retraso={i * 0.12}>
              <Link className="persona" to={`/equipo/${d.slug}`}>
                <span className="pc-foto pc-centrada">{FOTO_DOCTOR[d.slug].src ? <img src={FOTO_DOCTOR[d.slug].src} alt={FOTO_DOCTOR[d.slug].alt} loading="lazy" /> : <img className="pc-vacia" src="/img/monograma-m.png" alt="" />}</span>
                <p className="rol">{d.rol}</p>
                <h2 className="h3">{d.nombre}</h2>
                <p>{d.intro}</p>
                <p className="persona-trats">{d.tratamientos.map((s) => tratamientoPorSlug[s].corto).join(" · ")}</p>
                <span className="enlace-flecha">Ver perfil <Flecha /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      {RESTO_EQUIPO.length > 0 && (
      <section className="seccion fondo-hueso">
        <div className="contenedor">
          <div className="cabeza-seccion">
            <div><span className="eyebrow">El resto del equipo</span><h2>Las personas <em>que lo hacen posible.</em></h2></div>
          </div>
          <div className="equipo tres">
            {RESTO_EQUIPO.map((p, i) => (
              <Reveal key={p.rol} className="persona" retraso={i * 0.1}>
                <PersonaCirculo src={p.foto} nombre={p.nombre} rol={p.rol} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}
      <CtaFinal />
    </>
  );
}
