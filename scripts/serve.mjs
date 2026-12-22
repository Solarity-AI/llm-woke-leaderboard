// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
// Serves the site locally with exactly the files GitHub Pages serves (scripts/site-files.mjs), on this computer only.
// Run: npm start, or npm start -- --check to load it once and stop
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_FILES, SITE_DIRS } from "./site-files.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".png": "image/png", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml" };
const port = Number(process.env.PORT) || 8080;

/** Whether a path (relative to the repo, "/" separators) is part of the deployed site. */
const deployed = rel => SITE_FILES.includes(rel) || SITE_DIRS.some(d => rel.startsWith(d + "/") && !rel.slice(d.length + 1).includes("/"));

/** Answers 1 request; a malformed address (e.g. "/%E0%A4%A") gets a 400 instead of crashing the server. */
export async function handle(req, res) {
  let file;
  try {
    const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    file = resolve(root, "." + (path === "/" ? "/index.html" : path));
  } catch {
    res.writeHead(400, { "content-type": "text/plain" }).end("Bad request");
    return;
  }
  if (!file.startsWith(resolve(root) + sep)) { res.writeHead(403).end(); return; }
  // Anything the live site does not deploy is a 404 here too, so a page that needs a missing file breaks in preview.
  if (!deployed(relative(root, file).split(sep).join("/"))) { res.writeHead(404, { "content-type": "text/plain" }).end("Not found"); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream", "cache-control": "no-store" }).end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" }).end("Not found");
  }
}

// Listen only when run (npm start), not when a test imports handle().
const self = fileURLToPath(import.meta.url).toLowerCase();
if (process.argv[1] && resolve(process.argv[1]).toLowerCase() === self) {
  if (process.argv.includes("--check")) await (await import("./start-check.mjs")).checkSite(createServer(handle));
  else createServer(handle).listen(port, "127.0.0.1", () => console.log(`LLM Woke Leaderboard running at http://localhost:${port}`));
}
