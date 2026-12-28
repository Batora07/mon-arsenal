---
name: create-migration
description: Génère sur invocation manuelle une migration PostgreSQL horodatée sans jamais l’appliquer.
metadata:
  argument-hint: "[changement]"
  arguments: [changement]
  disable-model-invocation: true
  context: fork
  background: false
---

Utilise **$changement** comme description du changement de schéma. Si cet argument manque, demande-le avant de continuer.

N’applique jamais la migration, même pour la tester ou dans une transaction annulée. N’exécute ni la section aller ni la section retour avec `execute_sql`, un client SQL ou un autre outil.

1. Inspecte d’abord le schéma réel via `search_objects` du serveur MCP `postgres`. Vérifie les tables, colonnes, types, valeurs par défaut, nullabilité, contraintes et index concernés. Si nécessaire, utilise `execute_sql` de ce même serveur uniquement pour des SELECT sans effet de bord sur les métadonnées de `information_schema` ou `pg_catalog`. Si le schéma ne peut pas être vérifié, explique le blocage et arrête-toi sans écrire.
2. Lis `AGENTS.md` s’il existe et examine les routes existantes, leurs validations et leurs requêtes pour identifier les champs attendus. Compare-les au schéma et au changement demandé. Si une ambiguïté empêche de déterminer le SQL, demande une précision avant toute écriture.
3. Depuis la racine, crée uniquement `migrations/YYYYMMDDHHMMSS_description.sql`. Crée le dossier si nécessaire. Utilise l’heure UTC actuelle et une description courte en snake_case ASCII dérivée du changement. N’écrase aucun fichier existant.
4. Écris uniquement du SQL PostgreSQL dans le fichier. Reproduis exactement ces deux marqueurs, chacun seul sur sa ligne, une seule fois et dans cet ordre. Remplace les commentaires intermédiaires par les instructions SQL terminées par un point-virgule.

```sql
--up
-- Appliquer le changement demandé.
-- down
-- Restaurer le schéma initial dans l’ordre inverse des dépendances.
```

Signale en commentaire SQL toute perte de données irréversible. Relis le fichier sans l’exécuter, vérifie les marqueurs et la cohérence du retour avec le schéma observé. Indique le chemin créé et confirme que la migration reste non appliquée.
