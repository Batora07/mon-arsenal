#!/bin/bash
# Vérifie que les fichiers d'environnement ne risquent pas de fuiter.
echo "== check-env : hygiène des fichiers d'environnement =="
if [ -f .env ]; then
    echo "[INFO] Un fichier .env est présent à la racine."
    if git ls-files --error-unmatch -- .env >/dev/null 2>&1; then
        echo "[ALERTE] .env est déjà suivi par Git."
    elif git check-ignore -q -- .env; then
        echo "[OK] .env est ignoré par Git."
    else
        echo "[ALERTE] Protection de .env par Git non confirmée."
    fi
else
    echo "[OK] Pas de fichier .env à la racine."
fi
