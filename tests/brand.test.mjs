// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
// Solarity AI attribution (#20): pages, README, agent files and SPDX headers stay branded.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

const read = f => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const pages = ["index.html", "model.html"];

test("both pages name Solarity AI as author and JSON-LD publisher", () => {
  for (const f of pages) {
    const html = read(f);
    assert.match(html, /<meta name="author" content="Solarity AI">/, f);
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(ld, f + ": JSON-LD missing");
    const pub = JSON.parse(ld[1]).publisher;
    assert.equal(pub["@type"], "Organization", f);
    assert.equal(pub.url, "https://solarityai.com", f);
  }
});

test("both footers carry the maker line and the copyright line", () => {
  for (const f of pages) {
    const footer = read(f).match(/<footer>([\s\S]*?)<\/footer>/)[1];
    assert.match(footer, /Made by <a href="https:\/\/solarityai.com">Solarity(&nbsp;| )AI<\/a>™ ·(&nbsp;| )Always(&nbsp;| )Better\./, f);
    assert.match(footer, /© 2026 Solarity(&nbsp;| )AI(&nbsp;| )LLC\./, f);
  }
});

test("README opens with the logo block and ends with Solarity AI LLC", () => {
  const lines = read("README.md").trimEnd().split("\n");
  assert.match(lines.slice(0, 10).join("\n"), /docs\/assets\/solarity-ai-logo\.png/);
  assert.match(lines.slice(-10).join("\n"), /Solarity AI LLC/);
});

test("agent and citation files name the maker", () => {
  assert.match(read("AGENTS.md").split("\n")[0], /by Solarity AI/);
  assert.match(read("CITATION.cff"), /name: "Solarity AI LLC"/);
  assert.match(read("llms.txt"), /^Publisher: Solarity AI LLC \(https:\/\/solarityai\.com\)$/m);
  const pkg = JSON.parse(read("package.json"));
  assert.match(pkg.author, /Solarity AI LLC/);
  assert.ok(pkg.homepage);
});

test("every owned source file has an SPDX header", () => {
  const dir = d => readdirSync(new URL("../" + d, import.meta.url)).map(f => d + f);
  const owned = ["app.js", "model.js", "render.js", "site.css", "fonts.css", "index.html", "model.html",
    ...dir("scripts/"), ...dir("tests/")].filter(f => /\.(m?js|css|html)$/.test(f));
  for (const f of owned) assert.match(read(f).split("\n").slice(0, 3).join("\n"), /SPDX-FileCopyrightText: 2026 Solarity AI LLC/, f);
});

test("no file uses the registered-mark sign for Solarity AI", () => {
  const files = execFileSync("git", ["ls-files"], { cwd: new URL("..", import.meta.url), encoding: "utf8" }).split("\n")
    .filter(f => /\.(md|html|js|mjs|css|txt|cff|json)$/.test(f) && !f.startsWith("data/"));
  for (const f of files) assert.doesNotMatch(read(f), /Solarity AI\u00AE/, f); // escaped so this file does not match itself
});
