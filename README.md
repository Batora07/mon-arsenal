# mon-arsenal

Plugin Codex 1.0.0 de Batora. Il regroupe cinq recettes (audit, migration PostgreSQL, déploiement staging, API et composant React), quatre agents et les hooks de permission, de fin de tâche, de vérification des écritures, de contrôle avant commit et de formatage.

## Installation depuis GitHub

Prévoir Codex CLI avec `codex plugin add`, Node.js, npm, Git, Bash, grep, jq et Prettier 3 installé localement dans chaque projet cible (`npm install --save-dev prettier@3` si nécessaire). Lancer Codex depuis la racine du projet de confiance. Prettier et sa configuration peuvent exécuter du code.

```bash
codex plugin marketplace add Batora07/mon-arsenal
codex plugin add mon-arsenal@mes-plugins
```

Ouvrir une nouvelle session et vérifier les hooks avec `/hooks`. Éviter les doublons avec les hooks existants.

## Installation locale

Pour développer le plugin, choisir cette méthode à la place de l’installation depuis GitHub. Depuis le dossier qui contient `mon-arsenal/`, enregistrer le catalogue local et installer le plugin.

```bash
codex plugin marketplace add "$PWD/mon-arsenal"
codex plugin add mon-arsenal@mes-plugins
```

Conserver le dossier `mon-arsenal/` comme source du catalogue local.

## Dans chaque projet

- Configurer les permissions de lecture, d’écriture, de réseau et d’approbation dans la configuration Codex du projet. Protéger `.env`, `.env.*`, `*.env` et `secrets/`. Les hooks ne couvrent pas toutes les commandes shell. Vérifier les règles Git et npm séparément.
- Si les agents ne sont pas découverts automatiquement, copier les TOML de `agents/` dans `.codex/agents/` après comparaison avec les fichiers existants. Décrire les délégations automatiques souhaitées dans `AGENTS.md`.
- Reconnecter les serveurs MCP et leurs identifiants séparément. Aucune connexion ni permission du projet source n’est fournie.
- Invoquer explicitement `create-migration` et `deploy-stage`. Sans `deploy.staging.json`, le déploiement simule les étapes après vérification. La publication nécessite un dépôt Git, un remote origin et une CI accessible.
- Les hooks utilisent `PLUGIN_ROOT` pour retrouver leurs scripts. Sur macOS, les notifications passent par AppleScript. Ailleurs ou en cas d’échec, le message va sur la sortie d’erreur du terminal pour préserver le JSON du juge.
