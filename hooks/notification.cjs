const { spawnSync } = require("node:child_process");

function notifier(fin = false) {
  const message = fin
    ? "Codex a terminé son travail"
    : "Codex attend ton feu vert";
  if (process.platform === "darwin") {
    const resultat = spawnSync(
      "/usr/bin/osascript",
      ["-e", `display notification "${message}" with title "Codex"`],
      { stdio: "ignore" },
    );
    if (resultat.status === 0) return;
  }
  console.error(message);
}

if (require.main === module) notifier();
module.exports = notifier;
