#!/bin/bash
# Lanza todos los ataques contra dist/ servida como GitHub Pages (sin cabeceras). Uso: npm run build && seguridad/probar.sh
set -e
cd "$(dirname "$0")"
DIST="$(cd .. && pwd)/dist"
[ -d node_modules ] || npm install --ignore-scripts --no-audit --no-fund >/dev/null
rm -rf copia && cp -R "$DIST" copia && cp prueba-eval.js copia/
sed -i '' 's|</body>|<script src="/prueba-eval.js"></script></body>|' copia/contacto.html
: > recibido.log
node servidor.mjs "$DIST" 8081 archivo & A=$!
node servidor.mjs "$DIST" 8082 carpeta & B=$!
node servidor.mjs "$PWD/copia" 8083 archivo & C=$!
node atacante.mjs "$PWD/atacante" "$PWD/recibido.log" & D=$!
trap 'kill $A $B $C $D 2>/dev/null; rm -rf copia recibido.log' EXIT
sleep 1
node ataques.mjs "$DIST"
