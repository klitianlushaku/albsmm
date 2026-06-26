import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const source = join(root, "public", "logo.png");

if (!existsSync(source)) {
  console.warn("[sync-logo] public/logo.png not found — skipping");
  process.exit(0);
}

for (const dest of ["src/app/icon.png", "src/app/apple-icon.png"]) {
  copyFileSync(source, join(root, dest));
}

console.log("[sync-logo] Copied public/logo.png → app icon + apple-icon");
