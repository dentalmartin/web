# Dental Martín · cómo publicar la web

**Guía completa paso a paso** (Hostinger, GitHub, Cloudflare, Search Console y el día a día): `CLIENTES/DENTAL DRA MARTIN/Web/Paso a paso publicar la web.md`. Es la única versión: si cambia algo del proceso, se cambia allí.

## Resumen técnico

- **Hostinger:** solo el dominio. Sus nameservers apuntan a Cloudflare.
- **GitHub (cuenta de la clínica, repositorio público `dentalmartin-web`):** `.github/workflows/publicar.yml` compila y publica en GitHub Pages con cada cambio en `main`. Acciones fijadas por su huella, permisos mínimos, `npm ci --ignore-scripts` y `npm audit`. Si se cuela un mapa de código o falta la CSP en alguna página, no publica. Dependabot revisa las dependencias cada semana. Ruleset: no se puede borrar `main` ni reescribir su historial.
- **Cloudflare (plan gratuito, delante de GitHub Pages):** registros de GitHub en modo «Proxied», SSL **Full (strict)**, siempre HTTPS, TLS 1.2 como mínimo, HSTS de 12 meses con `nosniff`, Email Address Obfuscation desactivado (si no, reescribe el HTML y mete un script que la CSP bloquea) y una regla de cabeceras (`frame-ancestors 'none'`, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`, `Referrer-Policy` y `Permissions-Policy`).
- **Dentro de cada página:** CSP en `<meta>`, Trusted Types y script anti-marcos. Ver «Seguridad» en el `README.md`.

## Comprobaciones

- Antes de publicar un cambio grande: `npm run build && seguridad/probar.sh` (batería de 178 ataques en local).
- Con la web ya publicada: `seguridad/comprobar-dominio.sh www.dentalmartin.es` (candado, redirecciones, cabeceras, TLS, certificado de GitHub y archivos privados).
