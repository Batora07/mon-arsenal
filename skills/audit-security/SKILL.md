---
name: audit-security
description: Audit de sécurité du projet courant - secrets en dur dans les    sources et hygiène des fichiers d'environnement. A utiliser quand on demande un audit, un scan ou une vérification de sécurité.
metadata:
  context: fork
  background: false
---

Réalise un audit de sécurité du projet courant, depuis sa racine :

1. Depuis la racine du projet, lance `bash "<dossier du skill>/scripts/check-secrets.sh"` avec le chemin absolu du skill.
2. Depuis la racine du projet, lance `bash "<dossier du skill>/scripts/check-env.sh"` avec le chemin absolu du skill.
3. Qualifie les [A_VERIFIER] : nom de champ, donnée factice ou secret suspect.
   Ne recopie pas de valeur sensible. Rapporte les [ALERTE] confirmées,
   leur gravité, la correction recommandée, les faux positifs écartés et
   le périmètre inspecté. Un résultat sans motif n'est pas une certification.

Rapport uniquement : n'applique aucune correction toi-même.
