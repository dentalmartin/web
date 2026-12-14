import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./styles.css";

// Direcciones con barras repetidas o invertidas (//otro-sitio.com o /\otro-sitio.com): se limpian antes de arrancar.
// replaceState nunca puede cambiar de dominio, así que no sirve para redirigir a otra web.
if (/\/\/|\\/.test(location.pathname)) {
  history.replaceState(null, "", location.pathname.replace(/[/\\]+/g, "/") + location.search + location.hash);
}

const raiz = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// En producción cada página llega ya pintada (prerender): React solo la despierta.
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
