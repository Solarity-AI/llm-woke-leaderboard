// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../fonts.css", import.meta.url), "utf8");

test("page loads no third-party resources (fonts are self-hosted)", () => {
  // canonical links are not fetched by browsers, so they are not loads
  const loads = [...html.matchAll(/<(?:link|script)[^>]+(?:href|src)="([^"]+)"[^>]*>/g)].filter(m => !/rel="canonical"/.test(m[0])).map(m => m[1]);
  assert.deepEqual(loads.filter(u => /^https?:|^\/\//.test(u)), []);
  // comments (the SPDX header) are not loads
  assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, ""), /https?:\/\//);
});

test("CSP only allows same-origin fonts", () => {
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /font-src 'self'/);
});

test("the Site workflow deploys exactly the files in scripts/site-files.mjs, which npm start serves", async () => {
  const { SITE_FILES, SITE_DIRS } = await import("../scripts/site-files.mjs");
  const wf = readFileSync(new URL("../.github/workflows/site.yml", import.meta.url), "utf8");
  const files = wf.match(/^\s*cp ((?:[\w.-]+ )+)_site\/$/m)[1].trim().split(" ");
  const dirs = [...wf.matchAll(/^\s*cp -r ([\w.-]+) _site\/$/gm)].map(m => m[1]);
  assert.deepEqual(files, SITE_FILES);
  assert.deepEqual(dirs, SITE_DIRS);
  for (const f of ["index.html", "model.html", "app.js", "render.js", "model.js", "data.js", "fonts.css", "site.css", "robots.txt", "sitemap.xml"]) assert.ok(SITE_FILES.includes(f), f);
});
