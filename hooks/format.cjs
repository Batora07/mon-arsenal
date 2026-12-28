const fs = require("node:fs");
const path = require("node:path");
const root = fs.realpathSync(process.cwd());
const prettier = require(require.resolve("prettier", { paths: [root] }));

async function format(file) {
  const absolute = path.resolve(file);
  const relative = path.relative(root, absolute).split(path.sep).join("/");
  if (
    path.isAbsolute(relative) ||
    relative.startsWith("../") ||
    /(^|\/)([^/]*\.env(?:\..*)?|secrets|node_modules|\.git)(\/|$)/i.test(
      relative,
    ) ||
    !fs.existsSync(absolute) ||
    fs.realpathSync(absolute) !== absolute ||
    !fs.statSync(absolute).isFile()
  ) {
    return;
  }
  const info = await prettier.getFileInfo(absolute, {
    ignorePath: [".gitignore", ".prettierignore"],
  });
  if (info.ignored || !info.inferredParser) return;
  const original = fs.readFileSync(absolute, "utf8");
  const formatted = await prettier.format(original, {
    ...(await prettier.resolveConfig(absolute)),
    filepath: absolute,
  });
  if (formatted !== original) fs.writeFileSync(absolute, formatted);
}

async function main() {
  const files = new Set(process.argv.slice(2));
  if (!files.size) {
    const { tool_input: input, cwd = root } = JSON.parse(
      fs.readFileSync(0, "utf8"),
    );
    if (input.file_path) files.add(path.resolve(cwd, input.file_path));
    for (const line of (input.command || "").split(/\r?\n/)) {
      const match = /^\*\*\* (?:Add File|Update File|Move to): (.+)$/.exec(
        line,
      );
      if (match) files.add(path.resolve(cwd, match[1]));
    }
  }
  for (const file of files) await format(file);
}

main().catch(() => {
  console.error("Échec du formatage Prettier.");
  process.exitCode = 1;
});
