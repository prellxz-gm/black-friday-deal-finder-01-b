// DealRank hand-in: copies the static site (app/) and its screenshots into the
// output directory and writes dossier.json there, using the kit's vendored
// dossier library. Node 22, standard library only, no network, no build step.
//
// Run locally as:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader the output directory is /output instead.
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer rebuilds
// the dossier with its own copy and the two must match byte for byte.

import { copyFile, cp, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

async function copyTree(source, target) {
  await cp(source, target, { recursive: true });
}

async function copyScreenshots() {
  const from = join(repoRoot, "screenshots");
  const to = join(outputDir, "screenshots");
  await mkdir(to, { recursive: true });
  const names = (await readdir(from)).filter((name) => !name.startsWith(".")).sort();
  for (const name of names) {
    const info = await stat(join(from, name));
    if (info.isFile()) await copyFile(join(from, name), join(to, name));
  }
  return names.filter((name) => name.endsWith(".jpg") || name.endsWith(".png"));
}

async function handIn() {
  await mkdir(outputDir, { recursive: true });
  await copyTree(join(repoRoot, "app"), join(outputDir, "app"));
  const shots = await copyScreenshots();
  const dossier = buildDossier(outputDir, DOSSIER_LIMITS);
  await writeFile(join(outputDir, "dossier.json"), dossier);
  console.log(`handed in app/ + ${shots.length} screenshot(s) + dossier.json to ${outputDir}`);
}

await handIn();
