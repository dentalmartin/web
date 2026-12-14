// Panel de correcciones: solo va en el archivo para revisar (npm run archivo), nunca en la web publicada.
// La clínica escribe notas por página y completa los datos que faltan; al final lo copia todo y nos lo envía.
// Se guarda en el propio navegador para no perder nada si cierra el archivo.
import { useEffect, useState } from "react";
import { useLocation } from "react-router";

const CLAVE = "dm-revision";

const DATOS = [
  ["correo", "Correo electrónico de contacto de la clínica"],
  ["registroMercantil", "Registro Mercantil (tomo, folio, hoja e inscripción)"],
  ["registroSanitario", "Número de registro sanitario del centro"],
  ["colegiadaAngela", "Número de colegiada de la Dra. Ángela Martín"],
  ["colegiadoFederico", "Número de colegiado del Dr. Federico Mahiques"],
  ["colegiadoAlejandro", "Número de colegiado del Dr. Alejandro Martínez"],
  ["colegiadaMariana", "Número de colegiada de la Dra. Mariana Gavilá"],
  ["fotosNuevas", "Foto de Alejandro y foto de Mariana en buena calidad (de frente, cara y hombros)"],
  ["invisalign", "¿Sois proveedores Invisalign? ¿Qué nivel?"],
  ["brackets", "Ortodoncia con brackets: ¿revisiones cada 4 semanas o cada 4-6?"],
  ["monica", "Foto de Mónica y su puesto"],
  ["dominio", "Dominio de la web (por ejemplo, dentalmartin.es)"],
  ["otros", "Algo más que queráis añadir o cambiar"],
];

function leer() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || { notas: {}, datos: {} };
  } catch {
    return { notas: {}, datos: {} };
  }
}

export default function PanelRevision() {
  const { pathname } = useLocation();
  const [abierto, setAbierto] = useState(false);
  const [pestana, setPestana] = useState("pagina");
  const [estado, setEstado] = useState(leer);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch {
      // Sin almacenamiento: las notas se pierden al cerrar, pero se pueden copiar antes
    }
  }, [estado]);

  const pagina = pathname || "/";
  const titulo = typeof document !== "undefined" ? document.title.split("|")[0].trim() : pagina;
  const nota = estado.notas[pagina]?.texto || "";
  const total = Object.values(estado.notas).filter((n) => n.texto.trim()).length;

  const ponerNota = (texto) => setEstado((e) => ({ ...e, notas: { ...e.notas, [pagina]: { titulo, texto } } }));
  const ponerDato = (k, v) => setEstado((e) => ({ ...e, datos: { ...e.datos, [k]: v } }));

  const resumen = () => {
    const lineas = ["CORRECCIONES DE LA WEB · DENTAL MARTÍN", ""];
    const notas = Object.entries(estado.notas).filter(([, n]) => n.texto.trim());
    lineas.push("— Notas por página");
    if (!notas.length) lineas.push("(sin notas)");
    notas.forEach(([ruta, n]) => lineas.push("", `${n.titulo} (${ruta})`, n.texto.trim()));
    lineas.push("", "— Datos");
    DATOS.forEach(([k, etiqueta]) => estado.datos[k]?.trim() && lineas.push(`${etiqueta}: ${estado.datos[k].trim()}`));
    return lineas.join("\n");
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(resumen());
    } catch {
      const t = document.createElement("textarea");
      t.value = resumen();
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  return (
    <>
      <button type="button" className="rev-boton" onClick={() => setAbierto((a) => !a)} aria-expanded={abierto}>
        ✎ Correcciones{total ? ` (${total})` : ""}
      </button>
      {abierto && (
        <aside className="rev-panel" aria-label="Panel de correcciones">
          <div className="rev-cabeza">
            <strong>Revisión de la web</strong>
            <button type="button" onClick={() => setAbierto(false)} aria-label="Cerrar">✕</button>
          </div>
          <div className="rev-pestanas">
            <button type="button" aria-pressed={pestana === "pagina"} onClick={() => setPestana("pagina")}>Esta página</button>
            <button type="button" aria-pressed={pestana === "datos"} onClick={() => setPestana("datos")}>Datos que faltan</button>
            <button type="button" aria-pressed={pestana === "todo"} onClick={() => setPestana("todo")}>Enviar</button>
          </div>

          {pestana === "pagina" && (
            <div className="rev-cuerpo">
              <p className="rev-ayuda">Navega por la web y escribe aquí lo que quieras cambiar de <b>{titulo}</b>: textos, fotos, datos… Se guarda solo.</p>
              <textarea value={nota} onChange={(e) => ponerNota(e.target.value)} rows={9} placeholder="Ej.: en el segundo párrafo, cambiar tal frase por esta otra" />
              <p className="rev-ayuda">Notas en {total} página{total === 1 ? "" : "s"}.</p>
            </div>
          )}

          {pestana === "datos" && (
            <div className="rev-cuerpo">
              <p className="rev-ayuda">Estos datos son obligatorios u os los tenemos que confirmar. Rellena los que sepas.</p>
              {DATOS.map(([k, etiqueta]) => (
                <label key={k} className="rev-campo">
                  <span>{etiqueta}</span>
                  <input value={estado.datos[k] || ""} onChange={(e) => ponerDato(k, e.target.value)} />
                </label>
              ))}
            </div>
          )}

          {pestana === "todo" && (
            <div className="rev-cuerpo">
              <p className="rev-ayuda">Pulsa el botón y pega el texto en WhatsApp o en un correo para El Atelier.</p>
              <pre className="rev-resumen">{resumen()}</pre>
              <button type="button" className="rev-copiar" onClick={copiar}>{copiado ? "¡Copiado!" : "Copiar todas las correcciones"}</button>
            </div>
          )}
        </aside>
      )}
    </>
  );
}
