import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import Cabecera from "./Cabecera.jsx";
import { Flecha } from "./ui.jsx";
import { seoDe } from "../seo.js";
import { iniciarScroll, irA, irArriba, ScrollTrigger } from "../lib/scroll.js";
import { escucharConversiones, guardarConsentimiento, iniciarConsentimiento } from "../lib/medicion.js";
import { TRATAMIENTOS } from "../data/tratamientos.js";
import { DIRECCION, CP_CIUDAD, HORARIO, TEL, TEL_VISIBLE, WA, IG, IG_USUARIO, MAPS, TITULAR } from "../data/sitio.js";

// Trusted Types: el navegador solo deja escribir el contenido de un <script> a través de esta política,
// que únicamente acepta JSON válido (los datos estructurados para Google). Nadie más puede crearla.
const politicaLd = typeof window !== "undefined" && window.trustedTypes
  ? window.trustedTypes.createPolicy("dm-ld", {
      createScript: (texto) => {
        JSON.parse(texto); // si no es JSON, falla y no se escribe nada
        return texto;
      },
    })
  : null;

/** Al navegar sin recargar: título, descripción, canónica y datos estructurados de la nueva página. */
function actualizarCabeza(pathname) {
  const seo = seoDe(pathname);
  document.title = seo.titulo;
  document.querySelector('meta[name="description"]')?.setAttribute("content", seo.descripcion);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", seo.canonica);
  document.querySelectorAll("script[data-ld]").forEach((s) => s.remove());
  seo.ld.forEach((d) => {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.dataset.ld = "";
    const json = JSON.stringify(d).replace(/</g, "\\u003c");
    s.textContent = politicaLd ? politicaLd.createScript(json) : json;
    document.head.appendChild(s);
  });
}

function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor">
        <div className="pie-marca">
          <img src="/img/logo-dental-martin-blanco.png" alt="Dental Martín" width="1318" height="189" loading="lazy" />
          <p>Clínica dental en el barrio de Jesús (Valencia), dirigida por la Dra. Ángela Martín Tarazona.</p>
          <a className="pie-ig" href={IG} target="_blank" rel="noopener">{IG_USUARIO}</a>
        </div>
        <div>
          <h2 className="pie-titulo">Tratamientos</h2>
          <ul>{TRATAMIENTOS.map((t) => <li key={t.slug}><Link to={`/tratamientos/${t.slug}`}>{t.corto}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="pie-titulo">Clínica</h2>
          <ul>
            <li><Link to="/clinica">La clínica</Link></li>
            <li><Link to="/clinica#primera-visita">Tu primera visita</Link></li>
            <li><Link to="/equipo">Equipo</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="pie-titulo">Visítanos</h2>
          <ul>
            <li>{DIRECCION}<br />{CP_CIUDAD}</li>
            <li><a href={MAPS} target="_blank" rel="noopener">Cómo llegar</a></li>
            {HORARIO.map((h) => <li key={h.dias} className="pie-horario"><span>{h.dias}</span> {h.horas}</li>)}
            <li><a href={`tel:${TEL}`}>{TEL_VISIBLE}</a> · <a href={WA} target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
        <div className="pie-legal">
          <span>© 2026 {TITULAR.razonSocial} · CIF {TITULAR.cif}</span>
          <span className="pie-enlaces-legales"><Link to="/aviso-legal">Aviso legal</Link> · <Link to="/privacidad">Privacidad</Link> · <Link to="/cookies">Cookies</Link> · <Link to="/condiciones-de-uso">Condiciones de uso</Link> · <Link to="/informacion-sanitaria">Información sanitaria</Link> · <button type="button" className="pie-boton-cookies" onClick={() => window.dispatchEvent(new Event("dm-abrir-cookies"))}>Configurar cookies</button></span>
        </div>
      </div>
    </footer>
  );
}

function AvisoCookies() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(!iniciarConsentimiento());
    escucharConversiones();
    // Configurar cookies (pie y política de cookies) vuelve a abrir el aviso
    const abrir = () => setVisible(true);
    window.addEventListener("dm-abrir-cookies", abrir);
    return () => window.removeEventListener("dm-abrir-cookies", abrir);
  }, []);
  const elegir = (valor) => {
    guardarConsentimiento(valor);
    setVisible(false);
  };
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cookies"
          role="dialog"
          aria-label="Cookies"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 1.2, duration: 0.5 } }}
          exit={{ opacity: 0, y: 24 }}
        >
          <p>Usamos cookies propias y de terceros (Google y Meta) para medir las visitas y mejorar la web. <Link to="/cookies">Más información</Link>.</p>
          <div className="acciones">
            <button type="button" className="boton boton-peq" onClick={() => elegir("si")}>Aceptar</button>
            <button type="button" className="boton claro boton-peq" onClick={() => elegir("no")}>Rechazar</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();

  useEffect(() => iniciarScroll(), []);

  useEffect(() => {
    actualizarCabeza(pathname);
  }, [pathname]);

  // Arriba del todo al cambiar de página; si el enlace lleva #ancla, a esa sección.
  useEffect(() => {
    if (hash) setTimeout(() => irA(hash.slice(1)), 60);
    else irArriba();
    const id = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(id);
  }, [pathname, hash]);

  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <div className="boceto">Web boceto · Primera valoración sin coste</div>
      <Cabecera />
      <main id="contenido">
        <Outlet />
      </main>
      <Pie />
      <a className="wa-flotante" href={WA} target="_blank" rel="noopener" aria-label="Pedir cita por WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>
        <span>Pedir cita</span>
      </a>
      <div className="barra-movil">
        <a href={`tel:${TEL}`}>Llamar</a>
        <a href={WA} target="_blank" rel="noopener">WhatsApp <Flecha /></a>
      </div>
      <AvisoCookies />
    </>
  );
}
