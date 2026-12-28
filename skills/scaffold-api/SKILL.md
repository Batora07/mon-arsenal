---
name: scaffold-api
description: Génère une route HTTP, sa validation et son fichier de test lorsqu’on demande de créer un endpoint d’API pour une ressource.
metadata:
  argument-hint: "[ressource]"
  arguments: [ressource]
---

Crée un endpoint pour **$ressource**. Lis l’argument nommé `ressource` ou utilise le premier nom fourni après la commande. Par exemple, `/scaffold-api taches` cible `taches`. Si le nom manque, demande-le avant de créer des fichiers.

1. Lis `AGENTS.md`, `package.json`, les configurations TypeScript et de test présentes, puis inspecte les routes, modèles, migrations et tests voisins. Reprends les conventions de nommage, de modules, de réponses et d’erreurs. Utilise TypeScript et les types du projet s’il est configuré, sinon JavaScript. Identifie le runner dans les tests même sans script npm.
2. Déduis la méthode et le chemin de la demande et du contrat existant. À défaut, génère uniquement `GET /$ressource` pour la collection. Si la même méthode et le même chemin existent déjà, signale-le et arrête-toi sans écraser de fichier.
3. Crée la route et branche-la au routeur existant avec les contrôles d’accès habituels. Sans framework HTTP, exporte un gestionnaire compatible avec `node:http` dans `routes/$ressource.js` ou son équivalent TypeScript. Préserve le démarrage de la CLI et précise si aucun serveur ne monte la route.
4. Valide les paramètres de chemin, de requête et le corps applicables avant tout accès aux données. Réutilise les schémas existants. Pour une collection sans contrat, refuse les paramètres de requête inconnus avec une réponse 400. Isole l’accès aux données dans une fonction injectable et réutilise le stockage existant.
5. Ajoute un fichier de test selon les conventions locales. Exécute les tests avec le runner en place (à défaut, sous Node.js, `node:test` et `node:assert/strict`, via `node --test chemin/du/test.js`). Vérifie le statut et le corps en cas de succès, le rejet d’une entrée invalide sans appel au stockage et la gestion d’une erreur de stockage.
6. Si le schéma est absent, non appliqué ou incertain, teste le gestionnaire avec un dépôt simulé et la couche d’accès avec un client factice lorsqu’elle existe. Vérifie les arguments transmis et les résultats retournés. N’applique aucune migration sans demande explicite.
7. Indique les fichiers créés, la route, les commandes exécutées et leurs résultats. Distingue les tests avec doubles des tests sur base réelle. Annonce une intégration réussie uniquement après avoir vérifié le schéma appliqué sur la base de test et exécuté avec succès les tests correspondants. Sinon, indique ce qui reste à vérifier.
