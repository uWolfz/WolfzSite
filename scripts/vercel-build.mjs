import { execSync } from "node:child_process";
import { existsSync, rmSync, mkdirSync, cpSync } from "node:fs";

// Build with the Vercel nitro preset (VERCEL is set by Vercel during builds)
process.env.VERCEL = "1";
console.log("[vercel-build] Running vite build...");
execSync("npx vite build", { stdio: "inherit", env: process.env });

const dist = "dist";
const out = ".vercel/output";

if (!existsSync(`${dist}/config.json`)) {
  throw new Error("[vercel-build] dist/config.json not found after build");
}

console.log("[vercel-build] Arranging Build Output API at .vercel/output ...");
rmSync(out, { recursive: true, force: true });
mkdirSync(`${out}/functions/__server.func`, { recursive: true });

// 1. Build Output API config
cpSync(`${dist}/config.json`, `${out}/config.json`);

// 2. Static assets (client)
cpSync(`${dist}/client`, `${out}/static`, { recursive: true });

// 3. Server function (already contains .vc-config.json)
cpSync(`${dist}/server`, `${out}/functions/__server.func`, { recursive: true });

console.log("[vercel-build] Done. .vercel/output is ready.");
