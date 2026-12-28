const fs = require("node:fs");
const path = require("node:path");

function bloquer(message) {
  console.error(message);
  process.exit(2);
}

try {
  const { tool_input: input } = JSON.parse(fs.readFileSync(0, "utf8"));
  const fichiers = [input.file_path, input.path].filter(Boolean);

  // Codex associe aussi les alias Write et Edit à apply_patch.
  for (const ligne of (input.command || "").split(/\r?\n/)) {
    const match =
      /^\*\*\* (?:Add File|Update File|Delete File|Move to): (.+)$/.exec(ligne);
    if (match) fichiers.push(match[1].trim());
  }

  if (!fichiers.length) bloquer("Chemin introuvable, écriture bloquée.");
  for (const fichier of fichiers) {
    const nom = path.basename(path.resolve(fichier)).toLowerCase();
    if (nom.endsWith(".env") || nom.startsWith(".env.")) {
      bloquer("Écriture dans un fichier d’environnement bloquée.");
    }
  }
} catch {
  bloquer("Impossible de vérifier le chemin, écriture bloquée.");
}
