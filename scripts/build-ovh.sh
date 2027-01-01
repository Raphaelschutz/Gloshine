#!/usr/bin/env bash
# Prépare le dossier à envoyer par FileZilla dans le dossier www de l'hébergement OVH.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
mv app/api "$tmp/api"            # pas de serveur Node chez OVH : le formulaire passe par devis.php
trap 'mv "$tmp/api" app/api' EXIT
rm -rf out a-envoyer-ovh
OVH=1 npx next build
cp ovh/devis.php out/devis.php
cp ovh/.htaccess out/.htaccess
mv out a-envoyer-ovh
echo "Prêt : dossier a-envoyer-ovh/ (à mettre dans www sur OVH)"
