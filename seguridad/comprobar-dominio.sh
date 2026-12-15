#!/bin/bash
# Comprueba la web ya publicada (GitHub Pages + Cloudflare): candado, redirecciones, cabeceras de seguridad,
# versiones de TLS, certificado de GitHub y archivos privados. Uso: seguridad/comprobar-dominio.sh www.dentalmartin.es
WWW="${1:?Uso: comprobar-dominio.sh www.dominio.es}"
RAIZ="${WWW#www.}"
FALLOS=0
bien() { echo "  ✔ $1"; }
mal() { echo "  ✘ $1"; FALLOS=$((FALLOS + 1)); }

echo "1. Redirecciones (todo debe acabar en https://$WWW/)"
for u in "http://$RAIZ" "https://$RAIZ" "http://$WWW"; do
  final=$(curl -sIL -o /dev/null -w "%{url_effective}" --max-time 20 "$u")
  [ "${final%/}" = "https://$WWW" ] && bien "$u → $final" || mal "$u → $final"
done

echo "2. Cabeceras de seguridad"
CAB=$(curl -sI --max-time 20 "https://$WWW/" | tr -d '\r')
comprobar() { echo "$CAB" | grep -qi "^$1:.*$2" && bien "$1: $(echo "$CAB" | grep -i "^$1:" | head -1 | cut -d' ' -f2- | cut -c1-70)" || mal "falta $1 ($2)"; }
comprobar "strict-transport-security" "max-age=31536000"
comprobar "x-content-type-options" "nosniff"
comprobar "x-frame-options" "DENY"
comprobar "content-security-policy" "frame-ancestors 'none'"
comprobar "cross-origin-opener-policy" "same-origin"
comprobar "referrer-policy" "strict-origin-when-cross-origin"
comprobar "permissions-policy" "camera=()"
comprobar "server" "cloudflare"

echo "3. Protección dentro de cada página"
HTML=$(curl -s --max-time 20 "https://$WWW/")
echo "$HTML" | grep -q 'http-equiv="Content-Security-Policy"' && bien "CSP en la página" || mal "falta la CSP en la página"
echo "$HTML" | grep -q "require-trusted-types-for" && bien "Trusted Types activo" || echo "  · Trusted Types desactivado (normal si ya hay Tag Manager o píxel)"
echo "$HTML" | grep -q 'name="robots" content="noindex' && mal "la web sigue con noindex (INDEXAR = false)" || bien "Google puede leerla"
echo "$HTML" | grep -qi "boceto" && mal "sigue la barra «Boceto»" || bien "sin barra «Boceto»"
LEGAL=$(curl -s --max-time 20 "https://$WWW/aviso-legal")
echo "$LEGAL" | grep -q "cdn-cgi/" && mal "Cloudflare mete scripts propios (Email Address Obfuscation activado: desactivarlo)" || bien "Cloudflare no modifica el HTML"

echo "4. Versiones de TLS antiguas rechazadas"
for v in 1.0 1.1; do
  curl -s -o /dev/null --max-time 10 --tlsv$v --tls-max $v "https://$WWW/" 2>/dev/null && mal "acepta TLS $v" || bien "rechaza TLS $v"
done

echo "5. Certificado de GitHub detrás de Cloudflare (si caduca, la web da error 526)"
FIN=$(echo | openssl s_client -connect 185.199.108.153:443 -servername "$WWW" 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
if [ -n "$FIN" ]; then
  DIAS=$(( ( $(date -j -f "%b %e %T %Y %Z" "$FIN" +%s 2>/dev/null || date -d "$FIN" +%s) - $(date +%s) ) / 86400 ))
  [ "$DIAS" -gt 15 ] && bien "caduca en $DIAS días ($FIN); GitHub lo renueva solo" || mal "caduca en $DIAS días: revisar Settings → Pages"
else
  mal "no se pudo leer el certificado de GitHub"
fi

echo "6. Archivos privados"
for r in /.env /.git/config /package.json /src/data/sitio.js /scripts/prerender.mjs /seguridad/ataques.mjs; do
  c=$(curl -s -o /dev/null -w "%{http_code}" --max-time 15 "https://$WWW$r")
  [ "$c" != "200" ] && bien "$r → $c (no accesible)" || mal "$r → 200: ¡se puede leer!"
done

echo
[ $FALLOS -eq 0 ] && echo "TODO CORRECTO" || echo "$FALLOS COMPROBACIONES FALLIDAS"
exit $FALLOS
