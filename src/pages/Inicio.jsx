import { Link } from "react-router";
import { Reveal, Titular, Contador } from "../components/anim.jsx";
import { PasosScroll, CarruselResenas, EstadoHorario, Parallax } from "../components/efectos.jsx";
import { BotonWA, Flecha, Check, TarjetaTratamiento, CarruselGoogle, GoogleG, PersonaCirculo, Muestra, DatosClinica, ComoLlegar, Mapa, CtaFinal } from "../components/ui.jsx";
import { RESENAS_GOOGLE } from "../data/resenas.js";
import { FOTO_PORTADA, FOTO_DOCTOR, FOTO_TRATAMIENTO, TRATAMIENTO_REAL } from "../data/fotos.js";
import { TRATAMIENTOS, tratamientoPorSlug } from "../data/tratamientos.js";
import { DOCTORES, RESTO_EQUIPO, doctorPorSlug } from "../data/equipo.js";
import { VALORES, PRIMERA_VISITA, TEMAS_RESENAS } from "../data/contenido.js";
import { MAPS, VALORACION, RESENAS } from "../data/sitio.js";

const invisalign = tratamientoPorSlug["ortodoncia-invisible"];
const resto = TRATAMIENTOS.filter((t) => t.slug !== "ortodoncia-invisible");

export default function Inicio() {
  return (
    <>
      {/* B1 · Portada: la información clave se ve sin hacer scroll */}
      <section className="hero hero-foto-completa">
        <div className="hero-fondo" aria-hidden="true">
          <Parallax cantidad={6}>
            <picture>
              <source media="(max-width: 860px)" srcSet={FOTO_PORTADA.movil} />
              <img src={FOTO_PORTADA.src} alt={FOTO_PORTADA.alt} fetchPriority="high" />
            </picture>
          </Parallax>
          {!FOTO_PORTADA.real && <Muestra />}
        </div>
        <div className="contenedor hero-rejilla">
          <div className="hero-texto">
            {/* El título principal para Google es el de arriba; el titular grande es el mensaje */}
            <Reveal as="h1" className="eyebrow">Clínica dental en Jesús · Valencia</Reveal>
            <Titular as="p" className="titular-portada" alCargar partes={[["Cuidamos tu sonrisa."], ["Y te explicamos cada paso.", true]]} />
            <Reveal as="p" className="lead" retraso={0.35}>
              Clínica dental dirigida por la Dra. Ángela Martín. Pensamos que el mejor tratamiento empieza por un buen diagnóstico… y por
              una buena conexión humana. Trabajamos con nuestros pacientes de forma cercana, buscando la mejor solución para cada
              problema bucodental.
            </Reveal>
            <Reveal className="acciones" retraso={0.45}>
              <BotonWA className="blanco">Pedir cita por WhatsApp</BotonWA>
              <Link className="boton contorno-claro" to="/tratamientos">Ver tratamientos</Link>
            </Reveal>
            <Reveal className="hero-datos" retraso={0.55}>
              <a className="sello-google" href={MAPS} target="_blank" rel="noopener">
                <span className="sello-g" aria-hidden="true">G</span>
                <strong><Contador valor={VALORACION} /></strong>
                <span><span className="estrellas" aria-hidden="true">★★★★★</span><br />{RESENAS} reseñas en Google</span>
              </a>
              <EstadoHorario />
            </Reveal>
          </div>
        </div>
      </section>

      {/* B2 · Tres valores */}
      <section className="valores" aria-label="Cómo trabajamos">
        <div className="contenedor valores-rejilla">
          {VALORES.map((v, i) => (
            <Reveal key={v.t} className="valor" retraso={i * 0.1}>
              <span className="valor-num">0{i + 1}</span>
              <h2 className="h3">{v.t}</h2>
              <p>{v.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* B4 · Equipo */}
      <section className="seccion fondo-hueso">
        <div className="contenedor">
          <div className="cabeza-seccion">
            <div>
              <span className="eyebrow">Nuestro equipo</span>
              <Titular partes={[["Caras conocidas,"], ["en tu barrio.", true]]} />
            </div>
            <Link className="enlace-flecha" to="/equipo">Conoce al equipo <Flecha /></Link>
          </div>
          <div className="equipo-circulos">
            {DOCTORES.map((d, i) => (
              <Reveal key={d.slug} retraso={i * 0.12}>
                <PersonaCirculo grande src={FOTO_DOCTOR[d.slug].src} alt={FOTO_DOCTOR[d.slug].alt} nombre={d.corto} rol={d.rol} to={`/equipo/${d.slug}`} />
              </Reveal>
            ))}
          </div>
          {RESTO_EQUIPO.length > 0 && (
            <div className="equipo-circulos pequenos">
              {RESTO_EQUIPO.map((p, i) => (
                <Reveal key={p.nombre} retraso={i * 0.06}><PersonaCirculo src={p.foto} nombre={p.nombre} rol={p.rol} /></Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* B3 · Tratamientos: Invisalign destacado + lista clara del resto */}
      <section className="seccion">
        <div className="contenedor">
          <div className="cabeza-seccion">
            <div>
              <span className="eyebrow">Tratamientos</span>
              <Titular partes={[["Lo que hacemos,"], ["y quién lo hace.", true]]} />
            </div>
            <Link className="enlace-flecha" to="/tratamientos">Todos los tratamientos <Flecha /></Link>
          </div>

          <Reveal>
            <Link className="destacado-invisalign" to={`/tratamientos/${invisalign.slug}`}>
              <div className="di-texto">
                <span className="eyebrow">Especialidad destacada</span>
                <h3>Ortodoncia invisible <em>con Invisalign</em></h3>
                <p>{invisalign.descripcion}</p>
                <ul>
                  {invisalign.destacado.puntos.slice(0, 3).map((p) => <li key={p.t}><Check /> {p.t}</li>)}
                </ul>
                <span className="enlace-flecha">Cómo funciona <Flecha /></span>
              </div>
              <div className="di-visual con-foto" aria-hidden="true">
                <img src={FOTO_TRATAMIENTO(invisalign.slug)} alt="" loading="lazy" />
                <span className="di-firma">{doctorPorSlug[invisalign.quien].corto}</span>
                {!TRATAMIENTO_REAL.has(invisalign.slug) && <Muestra />}
              </div>
            </Link>
          </Reveal>

          <div className="rejilla-trat rejilla-inicio">
            {resto.slice(0, 8).map((t, i) => (
              <Reveal key={t.slug} retraso={(i % 4) * 0.06}>
                <TarjetaTratamiento t={t} i={i + 1} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* B5 · Primera visita */}
      <section className="seccion fondo-negro">
        <div className="contenedor primera-visita">
          <div className="pv-fijo">
            <span className="eyebrow">Primera visita</span>
            <Titular partes={[["Así es tu primera visita."], ["Sin sorpresas.", true]]} />
            <p className="lead">Primera valoración sin coste. En una sola cita sales sabiendo qué tienes, qué opciones hay, cuánto dura y cuánto cuesta.</p>
            <BotonWA className="blanco">Reservar primera visita</BotonWA>
          </div>
          <PasosScroll pasos={PRIMERA_VISITA} />
        </div>
      </section>

      {/* B6 · Reseñas: resumen de Google a la izquierda y carrusel a la derecha */}
      <section className="seccion">
        <div className="contenedor resenas-google">
          <div className="rg-resumen">
            <span className="eyebrow">Reseñas</span>
            <p className="rg-logo"><GoogleG size={30} /> Google</p>
            <p className="rg-nota"><strong><Contador valor={VALORACION} /></strong><span className="rg-estrellas" aria-label="5 estrellas">★★★★★</span></p>
            <p className="rg-total">{RESENAS} reseñas de pacientes</p>
            <a className="enlace-flecha" href={MAPS} target="_blank" rel="noopener">Ver todas en Google <Flecha /></a>
          </div>
          {RESENAS_GOOGLE.length ? <CarruselGoogle resenas={RESENAS_GOOGLE} /> : <CarruselResenas temas={TEMAS_RESENAS} />}
        </div>
      </section>




      {/* B8 · Visítanos */}
      <section className="seccion">
        <div className="contenedor visita">
          <div>
            <span className="eyebrow">Visítanos</span>
            <Titular partes={[["En el corazón"], ["de Jesús.", true]]} />
            <DatosClinica />
          </div>
          <Reveal><Mapa /></Reveal>
        </div>
        <div className="contenedor"><ComoLlegar /></div>
      </section>

      <CtaFinal />
    </>
  );
}
