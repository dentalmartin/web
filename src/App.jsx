import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import Inicio from "./pages/Inicio.jsx";
import Clinica from "./pages/Clinica.jsx";
import Tratamientos from "./pages/Tratamientos.jsx";
import Tratamiento from "./pages/Tratamiento.jsx";
import Equipo from "./pages/Equipo.jsx";
import Doctor from "./pages/Doctor.jsx";
import Blog from "./pages/Blog.jsx";
import Articulo from "./pages/Articulo.jsx";
import Contacto from "./pages/Contacto.jsx";
import Legal from "./pages/Legal.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="clinica" element={<Clinica />} />
        <Route path="tratamientos" element={<Tratamientos />} />
        <Route path="tratamientos/:slug" element={<Tratamiento />} />
        <Route path="equipo" element={<Equipo />} />
        <Route path="equipo/:slug" element={<Doctor />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<Articulo />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="aviso-legal" element={<Legal tipo="aviso-legal" />} />
        <Route path="privacidad" element={<Legal tipo="privacidad" />} />
        <Route path="cookies" element={<Legal tipo="cookies" />} />
        <Route path="condiciones-de-uso" element={<Legal tipo="condiciones-de-uso" />} />
        <Route path="informacion-sanitaria" element={<Legal tipo="informacion-sanitaria" />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
