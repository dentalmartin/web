# Dental Martín · web

Web de Dental Martín hecha con React (Vite). Al compilar, cada página sale como un HTML completo, con su título, descripción y datos estructurados, para que Google la lea igual que una web estática.

## Trabajar en VS Code

1. Abrir esta carpeta (`dentalmartin-app`) en VS Code.
2. Terminal → Nuevo terminal:

```
npm install
npm run dev
```

3. Abrir la dirección que aparece (normalmente http://localhost:5173). Los cambios se ven al guardar.

Para ver la versión final, tal y como la leerá Google:

```
npm run build
npm run preview
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Teléfono, WhatsApp, dirección, horario, dominio, número de reseñas | `src/data/sitio.js` |
| Fotos (hoy de muestra, de Pexels, en `public/img/muestra/`) | `src/data/fotos.js` (`MUESTRA = false` quita la etiqueta «Foto de muestra») |
| Textos de cada tratamiento (resumen, pasos, dudas, preguntas frecuentes, Invisalign) | `src/data/tratamientos.js` |
| Doctores y resto del equipo | `src/data/equipo.js` |
| Artículos del blog | `src/data/blog.js` |
| Valores, primera visita, temas de reseñas, cinta de especialidades | `src/data/contenido.js` |
| Títulos y descripciones para Google | `src/seo.js` (y `seo` dentro de cada tratamiento o artículo) |
| Colores, tipografías y diseño | `src/styles.css` (variables al principio) |
| Menú y desplegables | `src/components/Cabecera.jsx` |
| Medición (Tag Manager y píxel de Meta) | `src/lib/medicion.js` |

Para añadir un tratamiento o un artículo basta con añadirlo a su archivo de datos: la página, el menú, el pie, el sitemap y los datos para Google se generan solos.

## Animaciones

- **Portada**: titular que se revela palabra a palabra, foto que aparece de abajo arriba con un poco de profundidad, contador del 4,9 y «Abierto ahora».
- **Fachada que se abre** (inicio y La clínica): la foto crece al hacer scroll durante una pantalla (GSAP ScrollTrigger).
- **Primera visita**: los pasos se iluminan según se leen y el título se queda fijo al lado.
- **Cinta** de especialidades, **carrusel** de reseñas, filtros con transición y aparición suave al hacer scroll.
- **Zonas de lectura tranquilas**: en las fichas de tratamiento y el blog no hay efectos que distraigan. Hay índice lateral (en móvil, una fila deslizable) y barra de lectura.
- Scroll suave solo en escritorio. Quien tenga activado «reducir movimiento» no ve animaciones.

## Publicar

Se publica en **GitHub Pages** desde el GitHub de la clínica, con **Cloudflare** delante para las cabeceras de seguridad. Cada cambio que se sube a `main` lo compila y publica solo `.github/workflows/publicar.yml`. El paso a paso (GitHub, dominio de Hostinger y Search Console) está en `PUBLICAR.md`.

`npm run build` genera la carpeta `dist/`. Las páginas salen como `tratamientos/ortodoncia.html`, que GitHub Pages sirve como `/tratamientos/ortodoncia`. `/equipo`, `/tratamientos` y `/blog` salen también como `equipo/index.html`, etc., por si GitHub redirige a la versión con barra final.

## Antes de publicar

- [ ] Dominio definitivo en `src/data/sitio.js` (`DOMINIO`).
- [ ] `INDEXAR = true` en `src/data/sitio.js` (quita el `noindex` y abre `robots.txt`).
- [ ] Quitar la barra «Boceto» (`src/components/Layout.jsx`).
- [ ] Validar con la clínica todos los textos médicos, plazos (los marcados con *) y lo que está entre corchetes.
- [ ] Confirmar que la clínica es proveedora certificada de Invisalign y qué escáner usa antes de nombrar ClinCheck, SmartTrack, iTero, etc. Revisar las comparativas con la normativa de publicidad sanitaria (nada de «el mejor»).
- [ ] Fotos reales: equipo, recepción, gabinetes. Fachada en mayor resolución (la actual es de 675×1200 y se ve algo blanda a pantalla completa).
- [ ] Vídeo (POV de Ángela, obra) en MP4 H.264 si se quiere en portada o en la fachada.
- [ ] IDs reales de Tag Manager y del píxel en `src/lib/medicion.js`.
- [ ] Textos legales (aviso legal, privacidad, cookies).
- [ ] Ficha de Google con la web y `?utm_source=google&utm_medium=organic&utm_campaign=gbp`. Alta en Search Console y envío del sitemap.

## Seguridad

La web es estática: no tiene servidor, base de datos, formularios ni zona de pacientes, así que no guarda datos personales que se puedan robar. Lo único que se guarda en el navegador es la elección de cookies.

GitHub Pages no deja poner cabeceras de seguridad, así que todo va dentro de cada página (lo genera `scripts/prerender.mjs` al compilar):

- **Política de seguridad de contenido (CSP) en `<meta>`:** todo cerrado por defecto (`default-src 'none'`). Solo se ejecutan los scripts de la web y el script en línea de `index.html` (por su huella, que se calcula sola). Sin `eval`, sin atributos `onclick`, sin plugins, sin `<base>` ajena, sin formularios hacia fuera y sin conexiones a servidores ajenos. Google Tag Manager y Meta solo entran en la lista cuando sus IDs están puestos en `src/lib/medicion.js`. Si se añade otro servicio externo (un widget, un chat…), hay que añadir su dominio a la CSP.
- **Trusted Types:** mientras no haya Tag Manager, el navegador rechaza cualquier escritura de HTML o código como texto. La única excepción es la política `dm-ld` de `Layout.jsx`, que solo acepta JSON (datos para Google).
- **Anti-marcos (clickjacking):** el script en línea de `index.html` impide que otra web meta esta en un marco: se abre sola fuera o se oculta.
- **Direcciones raras:** `/equipo/constructor`, `/blog/__proto__`, `//otro-sitio.com`… no rompen nada ni redirigen fuera.
- **Publicación (`.github/workflows/publicar.yml`):** acciones fijadas por su huella, permisos mínimos, `npm ci --ignore-scripts`, y no se publica si `npm audit` encuentra algo alto o crítico, si aparece un mapa de código o si falta la CSP en alguna página. Dependabot avisa cada semana de actualizaciones.
- **Cabeceras (las pone Cloudflare, delante de GitHub Pages):** HSTS, `nosniff`, `frame-ancestors 'none'`, `X-Frame-Options`, `Cross-Origin-Opener-Policy`, `Referrer-Policy` y `Permissions-Policy`. Con ellas quedan cerrados también los 3 casos «INFO» de la batería. Configuración en `PUBLICAR.md`; comprobación con `seguridad/comprobar-dominio.sh`.

**Batería de ataques:** `npm run build && seguridad/probar.sh`. Sirve la web como GitHub Pages y lanza 178 pruebas: XSS por la dirección, código inyectado en la página (35 vías), robo de datos hacia otro servidor (12 vías), clickjacking, archivos privados, las 28 páginas sin errores y que todo siga funcionando. **Resultado (14-12-2026): todo superado.** Los 3 avisos «INFO» no se pueden bloquear con ninguna política, pero solo serían posibles si alguien lograra meter HTML en la web, y la web no tiene ningún punto por donde hacerlo: abrir una ventana, una redirección con `meta refresh` y un marco con el JavaScript desactivado, que muestra la web pero no deja hacer nada.

**Mantenimiento:** revisar los avisos de Dependabot, pasar la batería tras cambios grandes y nunca poner claves o contraseñas en el código.
