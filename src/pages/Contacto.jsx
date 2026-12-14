import { Reveal } from "../components/anim.jsx";
import { PasosScroll } from "../components/efectos.jsx";
import { CabeceraPagina, ComoLlegar, DatosClinica, Mapa } from "../components/ui.jsx";
import { PRIMERA_VISITA } from "../data/contenido.js";
import { WA, TEL, TEL_VISIBLE, IG, IG_USUARIO } from "../data/sitio.js";

export default function Contacto() {
  return (
    <>
      <CabeceraPagina
        migas={[{ nombre: "Contacto" }]}
        eyebrow="Pedir cita"
        partes={[["Hablemos."], ["Sin compromiso.", true]]}
        lead="La forma más rápida es WhatsApp. Te respondemos en horario de clínica."
      >
        <div className="canales">
          <a className="canal" href={WA} target="_blank" rel="noopener">
            <span className="canal-tipo">WhatsApp</span>
            <span className="canal-valor">Escríbenos</span>
            <span className="canal-nota">Respuesta en horario de clínica</span>
          </a>
          <a className="canal" href={`tel:${TEL}`}>
            <span className="canal-tipo">Teléfono</span>
            <span className="canal-valor">{TEL_VISIBLE}</span>
            <span className="canal-nota">Lunes a viernes</span>
          </a>
          <a className="canal" href={IG} target="_blank" rel="noopener">
            <span className="canal-tipo">Instagram</span>
            <span className="canal-valor">{IG_USUARIO}</span>
            <span className="canal-nota">Mensajes y novedades</span>
          </a>
        </div>
      </CabeceraPagina>

      <section className="seccion seccion-pegada">
        <div className="contenedor visita">
          <div>
            <span className="eyebrow">Datos</span>
            <DatosClinica extra={[["Primera valoración", "Sin coste"], ["Urgencias", "Sin cita, en horario de clínica"], ["Formas de pago", "Todas las tarjetas y pago con móvil. Pago aplazado con tarjeta, sin papeleo"], ["Idiomas", "Español, inglés y valenciano"]]} />
          </div>
          <Reveal><Mapa /></Reveal>
        </div>
        <div className="contenedor"><ComoLlegar /></div>
      </section>

      <section className="seccion fondo-negro">
        <div className="contenedor primera-visita">
          <div className="pv-fijo">
            <span className="eyebrow">Primera visita</span>
            <h2>Qué pasa cuando vienes <em>por primera vez.</em></h2>
            <p className="lead">La primera valoración es sin coste: sales con el diagnóstico, las opciones y el presupuesto por escrito.</p>
          </div>
          <PasosScroll pasos={PRIMERA_VISITA} />
        </div>
      </section>
    </>
  );
}
