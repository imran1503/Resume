const fs = require("fs/promises");
const path = require("path");

const projectDir = path.resolve(__dirname, "..");
const buildDir = path.join(projectDir, "build");
const cpanelHost = "sh-cp14.yyz2.servername.online";
const cpanelUsername = "latif750";
const remoteRoot = "imran.latif.ca";

function readLocalEnv(filePath) {
  return fs.readFile(filePath, "utf8").then((contents) => {
    const values = {};

    for (const line of contents.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      const separator = trimmed.indexOf("=");
      if (separator < 1) continue;

      const key = trimmed.slice(0, separator).trim();
      let value = trimmed.slice(separator + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      values[key] = value;
    }

    return values;
  });
}

async function listFiles(directory, relativeDirectory = "") {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    const relativePath = path.posix.join(relativeDirectory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await listFiles(absolutePath, relativePath)));
    } else if (entry.isFile()) {
      files.push({ absolutePath, relativePath });
    }
  }

  return files;
}

async function uploadFile(file, token) {
  const relativeDirectory = path.posix.dirname(file.relativePath);
  const remoteDirectory =
    relativeDirectory === "."
      ? remoteRoot
      : path.posix.join(remoteRoot, relativeDirectory);
  const form = new FormData();
  const contents = await fs.readFile(file.absolutePath);

  form.append("dir", remoteDirectory);
  // The first manual deployment already created these files. cPanel's UAPI
  // defaults to rejecting existing filenames unless overwrite=1 is supplied.
  form.append("overwrite", "1");
  form.append(
    "file-1",
    new Blob([contents]),
    path.posix.basename(file.relativePath),
  );

  const response = await fetch(
    `https://${cpanelHost}:2083/execute/Fileman/upload_files`,
    {
      method: "POST",
      headers: {
        Authorization: `cpanel ${cpanelUsername}:${token}`,
      },
      body: form,
    },
  );

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error(`cPanel returned non-JSON output for ${file.relativePath}`);
  }

  // UAPI wraps function status and errors under `result`; keep support for
  // top-level fields too in case the server returns a legacy response shape.
  const apiResult = result.result || result;
  const uploadResults = apiResult.data?.uploads || [];
  const failedUploads = uploadResults
    .filter((upload) => upload.status !== 1)
    .map((upload) => `${upload.file}: ${upload.reason || "upload failed"}`);

  if (!response.ok || apiResult.status !== 1 || failedUploads.length > 0) {
    const errors = apiResult.errors || result.errors || [];
    const detail =
      [...errors, ...failedUploads].filter(Boolean).join("; ") ||
      `HTTP ${response.status}`;
    throw new Error(`Upload failed for ${file.relativePath}: ${detail}`);
  }
}

async function main() {
  if (Number(process.versions.node.split(".")[0]) < 18) {
    throw new Error("The cPanel uploader requires Node.js 18 or newer.");
  }

  let localEnv = {};
  try {
    localEnv = await readLocalEnv(path.join(projectDir, ".env"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  const token =
    process.env.CPANEL_API_TOKEN ||
    process.env.ImranPortfolioUploader ||
    localEnv.CPANEL_API_TOKEN ||
    localEnv.ImranPortfolioUploader;

  if (!token) {
    throw new Error(
      "Add the cPanel token to web_resume/.env as ImranPortfolioUploader=...",
    );
  }

  const files = await listFiles(buildDir);
  if (files.length === 0) {
    throw new Error("The build folder is empty. Run the production build first.");
  }

  console.log(`Uploading ${files.length} files to ${remoteRoot} on cPanel...`);
  for (const [index, file] of files.entries()) {
    await uploadFile(file, token);
    if ((index + 1) % 10 === 0 || index === files.length - 1) {
      console.log(`Uploaded ${index + 1}/${files.length} files.`);
    }
  }

  console.log("cPanel upload completed.");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
