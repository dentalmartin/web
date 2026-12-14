import { CabeceraPagina } from "../components/ui.jsx";
import { TITULAR, DIRECCION, CP_CIUDAD, TEL_VISIBLE, DOMINIO, pendiente } from "../data/sitio.js";
import { DOCTORES } from "../data/equipo.js";
import { LEGAL } from "../data/legal.js";

/** Datos de identificación del titular (art. 10 de la LSSI). */
function Identificacion() {
  return (
    <>
      <h2>Datos del titular</h2>
      <ul>
        <li><strong>Titular:</strong> {TITULAR.razonSocial}</li>
        <li><strong>CIF:</strong> {TITULAR.cif}</li>
        <li><strong>Domicilio:</strong> {DIRECCION}, {CP_CIUDAD}</li>
        <li><strong>Teléfono:</strong> {TEL_VISIBLE}</li>
        {!pendiente(TITULAR.email) && <li><strong>Correo electrónico:</strong> {TITULAR.email}</li>}
        {!pendiente(TITULAR.registroMercantil) && <li><strong>Datos registrales:</strong> {TITULAR.registroMercantil}</li>}
        <li><strong>Sitio web:</strong> {DOMINIO.replace("https://", "")}</li>
      </ul>
    </>
  );
}

/** Centro sanitario y profesionales colegiados. */
function DatosSanitarios() {
  return (
    <>
      <h2>Centro y profesionales</h2>
      <ul>
        {!pendiente(TITULAR.registroSanitario) && <li><strong>Centro sanitario autorizado:</strong> {TITULAR.registroSanitario}</li>}
        <li><strong>Profesión regulada:</strong> odontología. Título obtenido en España.</li>
        <li><strong>Colegio profesional:</strong> Ilustre Colegio Oficial de Odontólogos y Estomatólogos de Valencia (ICOEV).</li>
        {DOCTORES.filter((d) => d.colegiado).map((d) => <li key={d.slug}><strong>{d.nombre}:</strong> número de {d.nombre.startsWith("Dra.") ? "colegiada" : "colegiado"} {d.colegiado}</li>)}
      </ul>
    </>
  );
}

function TablaCookies({ filas }) {
  return (
    <div className="tabla-scroll">
      <table>
        <thead><tr><th>Cookie</th><th>Titular</th><th>Para qué</th><th>Duración</th></tr></thead>
        <tbody>{filas.map((f) => <tr key={f[0]}>{f.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function Legal({ tipo }) {
  const t = LEGAL[tipo];
  return (
    <>
      <CabeceraPagina migas={[{ nombre: t.nombre }]} eyebrow="Información legal" partes={t.titulo} />
      <section className="seccion-lectura">
        <div className="contenedor estrecho prosa">
          {t.identificacion && <><Identificacion /><DatosSanitarios /></>}
          {t.sanitaria && <DatosSanitarios />}
          {t.secciones.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((p) => <p key={p}>{p}</p>)}
              {s.li && <ul>{s.li.map((l) => <li key={l}>{l}</li>)}</ul>}
            </div>
          ))}
          {t.cookies && (
            <>
              <h2>Cookies que usa esta web</h2>
              <TablaCookies filas={t.tabla} />
              <p><button type="button" className="boton claro boton-peq" onClick={() => window.dispatchEvent(new Event("dm-abrir-cookies"))}>Configurar cookies</button></p>
            </>
          )}
          <p className="nota-legal">Texto actualizado en diciembre de 2026.</p>
        </div>
      </section>
    </>
  );
}
