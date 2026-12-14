import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { GRUPOS, TRATAMIENTOS, tratamientosDeGrupo } from "../data/tratamientos.js";
import { DOCTORES } from "../data/equipo.js";
import { WA, TEL, TEL_VISIBLE } from "../data/sitio.js";
import { bloquearScroll } from "../lib/scroll.js";
import { Flecha } from "./ui.jsx";

const MENU = [
  {
    id: "clinica",
    nombre: "La clínica",
    ruta: "/clinica",
    hijos: [
      { nombre: "La clínica", ruta: "/clinica", nota: "Cómo trabajamos y el espacio" },
      { nombre: "Tu primera visita", ruta: "/clinica#primera-visita", nota: "Qué pasa el primer día" },
      { nombre: "Cómo llegar", ruta: "/clinica#como-llegar", nota: "Dirección, horario y transporte" },
    ],
  },
  { id: "tratamientos", nombre: "Tratamientos", ruta: "/tratamientos", mega: true },
  {
    id: "equipo",
    nombre: "Equipo",
    ruta: "/equipo",
    hijos: [
      ...DOCTORES.map((d) => ({ nombre: d.corto, ruta: `/equipo/${d.slug}`, nota: d.rol })),
      { nombre: "Todo el equipo", ruta: "/equipo", nota: "Las personas que te atienden" },
    ],
  },
  { id: "blog", nombre: "Blog", ruta: "/blog" },
  { id: "contacto", nombre: "Contacto", ruta: "/contacto" },
];

const destacado = TRATAMIENTOS.find((t) => t.destacadoMenu);

function PanelTratamientos({ alElegir }) {
  return (
    <div className="mega contenedor">
      <div className="mega-grupos">
        {GRUPOS.map((g) => (
          <div key={g.id}>
            <p className="mega-titulo">{g.nombre}</p>
            <ul>
              {tratamientosDeGrupo(g.id).map((t) => (
                <li key={t.slug}>
                  <Link to={`/tratamientos/${t.slug}`} onClick={alElegir}>{t.corto}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link className="mega-destacado" to={`/tratamientos/${destacado.slug}`} onClick={alElegir}>
        <span className="eyebrow">Destacado</span>
        <span className="mega-destacado-titulo">Ortodoncia invisible <em>con Invisalign</em></span>
        <span className="mega-destacado-texto">Ve tu resultado en 3D antes de empezar.</span>
        <span className="enlace-flecha">Descubrir <Flecha /></span>
      </Link>
      <Link className="mega-todos enlace-flecha" to="/tratamientos" onClick={alElegir}>
        Ver todos los tratamientos <Flecha />
      </Link>
    </div>
  );
}

function PanelSimple({ hijos, alElegir }) {
  return (
    <ul className="desplegable-lista">
      {hijos.map((h) => (
        <li key={h.ruta + h.nombre}>
          <Link to={h.ruta} onClick={alElegir}>
            <span>{h.nombre}</span>
            <small>{h.nota}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const transicion = { duration: 0.28, ease: [0.22, 1, 0.36, 1] };

export default function Cabecera() {
  const { pathname, hash } = useLocation();
  const [activo, setActivo] = useState(null);
  const [movil, setMovil] = useState(false);
  const [abiertoMovil, setAbiertoMovil] = useState(null);
  const [compacta, setCompacta] = useState(false);
  const [oculta, setOculta] = useState(false);
  const temporizador = useRef();
  const refCabecera = useRef(null);
  const [topMenu, setTopMenu] = useState(64);

  // Cerrar todo al cambiar de página
  useEffect(() => {
    setActivo(null);
    setMovil(false);
  }, [pathname, hash]);

  useEffect(() => bloquearScroll(movil), [movil]);

  const ocultaReal = oculta && !activo && !movil;
  // El índice de las páginas largas se pega arriba del todo cuando la cabecera se esconde
  useEffect(() => {
    document.documentElement.classList.toggle("cab-oculta", ocultaReal);
  }, [ocultaReal]);

  // Al bajar, la cabecera se esconde; al subir, vuelve. Arriba del todo, siempre visible.
  useEffect(() => {
    let ultimo = window.scrollY;
    const alScroll = () => {
      const y = window.scrollY;
      setCompacta(y > 24);
      setOculta(y > 320 && y > ultimo + 4);
      if (y < ultimo - 4 || y < 320) setOculta(false);
      ultimo = y;
    };
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  useEffect(() => {
    const alTecla = (e) => e.key === "Escape" && (setActivo(null), setMovil(false));
    window.addEventListener("keydown", alTecla);
    return () => window.removeEventListener("keydown", alTecla);
  }, []);

  const abrir = (id) => {
    clearTimeout(temporizador.current);
    setActivo(id);
  };
  const cerrarLuego = () => {
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setActivo(null), 160);
  };
  const cerrar = () => setActivo(null);
  const item = MENU.find((m) => m.id === activo);

  return (
    <>
      <header
        ref={refCabecera}
        className={`cabecera${compacta ? " compacta" : ""}${oculta && !activo && !movil ? " oculta" : ""}${activo ? " con-panel" : ""}`}
        onMouseLeave={cerrarLuego}
        onMouseEnter={() => clearTimeout(temporizador.current)}
      >
        <div className="contenedor cabecera-fila">
          <Link className="logo" to="/" aria-label="Dental Martín, inicio">
            <img src="/img/logo-dental-martin-blanco.png" alt="Dental Martín" width="1318" height="189" />
          </Link>

          <nav className="nav" aria-label="Principal">
            <ul>
              {MENU.map((m) =>
                m.hijos || m.mega ? (
                  <li key={m.id} onMouseEnter={() => abrir(m.id)}>
                    <button
                      type="button"
                      className={`nav-enlace${pathname.startsWith(m.ruta) ? " actual" : ""}`}
                      aria-expanded={activo === m.id}
                      aria-controls="panel-nav"
                      onClick={() => (activo === m.id ? cerrar() : abrir(m.id))}
                    >
                      {m.nombre}
                      <svg className="chevron" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                    </button>
                  </li>
                ) : (
                  <li key={m.id} onMouseEnter={cerrarLuego}>
                    <NavLink className={({ isActive }) => `nav-enlace${isActive ? " actual" : ""}`} to={m.ruta}>
                      {m.nombre}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="cabecera-acciones">
            <a className="cabecera-tel" href={`tel:${TEL}`}>{TEL_VISIBLE}</a>
            <a className="boton boton-peq" href={WA} target="_blank" rel="noopener">Pedir cita</a>
            <button
              type="button"
              className={`menu-btn${movil ? " abierto" : ""}`}
              aria-label={movil ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={movil}
              aria-controls="menu-movil"
              onClick={() => {
                setTopMenu(refCabecera.current.getBoundingClientRect().bottom);
                setMovil((v) => !v);
              }}
            >
              <span /><span />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {item && (
            <motion.div
              id="panel-nav"
              key={item.id}
              className={`panel-nav${item.mega ? " panel-mega" : ""}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={transicion}
            >
              {item.mega ? (
                <PanelTratamientos alElegir={cerrar} />
              ) : (
                <div className="contenedor"><PanelSimple hijos={item.hijos} alElegir={cerrar} /></div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>{activo && <motion.div className="velo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={cerrar} />}</AnimatePresence>

      <AnimatePresence>
        {movil && (
          <motion.div
            id="menu-movil"
            className="menu-movil"
            style={{ top: topMenu }}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={transicion}
          >
            <nav aria-label="Menú móvil">
              <ul>
                {MENU.map((m, i) => {
                  const hijos = m.mega
                    ? [{ nombre: "Todos los tratamientos", ruta: "/tratamientos" }, ...TRATAMIENTOS.map((t) => ({ nombre: t.corto, ruta: `/tratamientos/${t.slug}` }))]
                    : m.hijos;
                  return (
                    <motion.li key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transicion, delay: 0.04 * i }}>
                      {hijos ? (
                        <>
                          <button type="button" className="mm-enlace" aria-expanded={abiertoMovil === m.id} onClick={() => setAbiertoMovil(abiertoMovil === m.id ? null : m.id)}>
                            {m.nombre}
                            <span className="mm-mas" aria-hidden="true" />
                          </button>
                          <AnimatePresence initial={false}>
                            {abiertoMovil === m.id && (
                              <motion.ul className="mm-sub" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={transicion}>
                                {hijos.map((h) => (
                                  <li key={h.ruta + h.nombre}><Link to={h.ruta}>{h.nombre}</Link></li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link className="mm-enlace" to={m.ruta}>{m.nombre}</Link>
                      )}
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <div className="mm-acciones">
              <a className="boton" href={WA} target="_blank" rel="noopener">Pedir cita por WhatsApp</a>
              <a className="boton claro" href={`tel:${TEL}`}>Llamar · {TEL_VISIBLE}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
