const { execFileSync } = require("child_process");
const fs = require("fs/promises");
const path = require("path");

async function main() {
  const projectDir = path.resolve(__dirname, "..");
  const manifestPath = path.join(projectDir, "build", "manifest.json");
  const commitCount = execFileSync("git", ["rev-list", "--count", "HEAD"], {
    cwd: projectDir,
    encoding: "utf8",
  }).trim();
  const commitHash = execFileSync("git", ["rev-parse", "--short", "HEAD"], {
    cwd: projectDir,
    encoding: "utf8",
  }).trim();

  const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));
  manifest.commit_count = Number(commitCount);
  manifest.git_commit = commitHash;

  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  console.log(`Stamped manifest for commit ${commitHash} (count ${commitCount}).`);
}

main().catch((error) => {
  console.error(`Could not stamp build manifest: ${error.message}`);
  process.exitCode = 1;
});
