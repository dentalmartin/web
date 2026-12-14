import { Link } from "react-router";
import { Reveal, Titular } from "../components/anim.jsx";
import { PasosScroll } from "../components/efectos.jsx";
import { BotonWA, CabeceraPagina, DatosClinica, ComoLlegar, Flecha, Mapa, Foto, CtaFinal } from "../components/ui.jsx";
import { GALERIA_CLINICA } from "../data/fotos.js";
import { PRIMERA_VISITA } from "../data/contenido.js";

const PRINCIPIOS = [
  { t: "Primero, entender.", d: "Nadie empieza un tratamiento sin saber qué tiene y qué opciones hay. Lo explicamos con calma, con imágenes y con palabras claras." },
  { t: "Después, un plan por escrito.", d: "Fases, plazos y presupuesto cerrados. Si algo cambia durante el tratamiento, te lo contamos antes de hacerlo." },
  { t: "Y siempre, la misma cara.", d: "Cada área tiene su responsable. Sabes quién te atiende en cada cita y a quién preguntar si tienes una duda." },
];

export default function Clinica() {
  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "La clínica" }]}
        eyebrow="La clínica"
        partes={[["Una clínica nueva,"], ["hecha para el barrio.", true]]}
        lead="Abrimos en 2026 en la calle Callosa d'En Sarrià, en el barrio de Jesús. La pensamos para que venir al dentista sea tranquilo: luz, orden y tiempo para explicar."
      />


      <section className="seccion">
        <div className="contenedor">
          <div className="cabeza-seccion">
            <div>
              <span className="eyebrow">Cómo trabajamos</span>
              <Titular partes={[["Tres cosas"], ["que no cambian.", true]]} />
            </div>
          </div>
          <div className="principios">
            {PRINCIPIOS.map((p, i) => (
              <Reveal key={p.t} className="principio" retraso={i * 0.1}>
                <span className="valor-num">0{i + 1}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion fondo-negro" id="primera-visita">
        <div className="contenedor primera-visita">
          <div className="pv-fijo">
            <span className="eyebrow">Tu primera visita</span>
            <Titular partes={[["Qué pasa cuando vienes"], ["por primera vez.", true]]} />
            <p className="lead">Dura unos 45 minutos y la primera valoración es sin coste.</p>
            <BotonWA className="blanco">Reservar primera visita</BotonWA>
          </div>
          <PasosScroll pasos={PRIMERA_VISITA} />
        </div>
      </section>

      <section className="seccion fondo-hueso">
        <div className="contenedor">
          <div className="cabeza-seccion">
            <div>
              <span className="eyebrow">El espacio</span>
              <Titular partes={[["Así es"], ["por dentro.", true]]} />
            </div>
          </div>
          <div className="galeria">
            {GALERIA_CLINICA.map((f, i) => (
              <Reveal key={f.src} className={`galeria-item g${i + 1}`} retraso={i * 0.08}>
                <Foto src={f.src} alt={f.alt} real={f.real} />
                <span className="galeria-pie">{f.pie}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="seccion" id="como-llegar">
        <div className="contenedor visita">
          <div>
            <span className="eyebrow">Cómo llegar</span>
            <Titular partes={[["Estamos en Jesús,"], ["junto a Patraix.", true]]} />
            <DatosClinica
              extra={[
                ["Accesibilidad", "Entrada y aseo accesibles en silla de ruedas"],
                ["Idiomas", "Español, inglés y valenciano"],
                ["Urgencias", "Te atendemos sin cita en horario de clínica"],
              ]}
            />
            <p><Link className="enlace-flecha" to="/contacto">Todas las formas de contacto <Flecha /></Link></p>
          </div>
          <Reveal><Mapa /></Reveal>
        </div>
        <div className="contenedor"><ComoLlegar /></div>
      </section>

      <CtaFinal />
    </>
  );
}
