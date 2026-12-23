#!/bin/sh
# Publica dist/ (compilado con `npm run build:gh-pages`) en la rama gh-pages del repositorio,
# para la copia de desarrollo en https://dabel-bit.github.io/TF-2027/ (el repositorio debe llamarse
# TF-2027; si no, cambiar BASE_PATH en package.json y la ruta de más abajo).
# Uso: npm run deploy:gh-pages            (hace el build antes)
#      DRYRUN=1 npm run deploy:gh-pages   (arma el commit pero no lo sube)
#
# La rama gh-pages solo contiene el resultado del build: cada publicación la reemplaza
# completa (push forzado). El código fuente sigue en main.
# En GitHub: Settings → Pages → Source: "Deploy from a branch" → gh-pages / (root).
set -eu

RAMA=gh-pages
cd "$(dirname "$0")/.."
REMOTO="${REMOTO:-$(git remote get-url origin)}"
COMMIT_FUENTE=$(git rev-parse --short HEAD)

if ! grep -q 'src="/TF-2027/assets/' dist/index.html; then
  echo "dist/ no está compilado para GitHub Pages: usa npm run deploy:gh-pages" >&2
  exit 1
fi

# Sin Jekyll: GitHub Pages sirve los archivos tal cual.
touch dist/.nojekyll

# Repositorio temporal para no tocar el de trabajo.
GIT_TMP=$(mktemp -d)
trap 'rm -rf "$GIT_TMP"' EXIT
# Misma autoría que el repositorio de trabajo (no la configuración global de git).
AUTOR=$(git config user.name)
CORREO=$(git config user.email)
g() { git -c user.name="$AUTOR" -c user.email="$CORREO" --git-dir="$GIT_TMP" --work-tree=dist "$@"; }

g init -q -b "$RAMA"
g add -A
g commit -q -m "Publicación de desarrollo desde main@$COMMIT_FUENTE"

if [ -n "${DRYRUN:-}" ]; then
  g log --stat --oneline | tail -5
  echo "Simulación: no se subió nada."
else
  g push -q -f "$REMOTO" "$RAMA"
  echo "Listo: publicado en la rama $RAMA de $REMOTO"
fi
