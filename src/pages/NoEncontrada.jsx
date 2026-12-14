import { Link } from "react-router";
import { CabeceraPagina } from "../components/ui.jsx";

export default function NoEncontrada() {
  return (
    <CabeceraPagina migas={[{ nombre: "Página no encontrada" }]} eyebrow="Error 404" partes={[["Esta página"], ["no existe.", true]]} lead="Puede que el enlace haya cambiado.">
      <div className="acciones">
        <Link className="boton" to="/">Ir al inicio</Link>
        <Link className="boton claro" to="/tratamientos">Ver tratamientos</Link>
      </div>
    </CabeceraPagina>
  );
}
