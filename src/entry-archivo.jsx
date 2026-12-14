// Versión en un solo archivo para enseñar el boceto sin servidor (se abre con doble clic o desde el móvil).
// Navega con direcciones tipo #/clinica porque un archivo suelto no tiene rutas reales.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
