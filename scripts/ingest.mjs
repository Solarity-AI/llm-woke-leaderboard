// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
// Loads a deep research report into data/models.json, refusing any number without a source.
// Run: npm run ingest -- <report.md | report.json>   (a .md file: its last ```json block is used)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { slugOf } from "./slug.mjs";

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const URL_RE = /^https:\/\/[^\s]+$/;

/** The last fenced json block of a Markdown report, or the text itself when it is plain JSON. */
export function extractJson(text) {
  const blocks = [...text.matchAll(/```json\s*\n([\s\S]*?)\n```/g)];
  return JSON.parse(blocks.length ? blocks.at(-1)[1] : text);
}

/** Every problem that keeps the report off the site, as plain sentences; an empty list means it is valid. */
export function validate(r) {
  const errs = [];
  if (!r || typeof r !== "object") return ["The report is not a JSON object."];
  if (!DATE.test(r.asOf || "")) errs.push("asOf must be a date like 2026-11-28.");
  const cs = r.companies;
  if (!Array.isArray(cs) || cs.length < 10) return [...errs, "companies must list at least 10 companies."];
  const slugs = new Map();
  cs.forEach((c, i) => {
    if (!c || typeof c !== "object" || Array.isArray(c)) return errs.push(`companies[${i}] is not an object with a company, rank and flagship.`);
    const at = `companies[${i}] (${c.company || "no name"})`;
    if (c.rank !== i + 1) errs.push(`${at}: rank must be ${i + 1} (companies in rank order, no gaps).`);
    if (!c.company) errs.push(`${at}: company name missing.`);
    else if (i < 10) {
      // The top 10 each get a page at model.html?m=<slug>: the address must exist and be theirs alone.
      const slug = slugOf(c.company);
      if (!slug) errs.push(`${at}: the company name gives no page address (it needs at least 1 Latin letter or digit; add the Latin name).`);
      else if (slugs.has(slug)) errs.push(`${at}: same page address "${slug}" as companies[${slugs.get(slug)}]; give each company a distinct name.`);
      else slugs.set(slug, i);
    }
    if (!c.flagship?.name) errs.push(`${at}: flagship.name missing.`);
    for (const part of ["politicalLean", "doubleStandards", "unaskedAdvocacy", "incidents"]) {
      if (c.woke?.[part] != null && !Array.isArray(c.woke[part])) errs.push(`${at}: woke.${part} must be a list.`);
    }
    const list = part => (Array.isArray(c.woke?.[part]) ? c.woke[part] : []);
    for (const part of ["politicalLean", "doubleStandards", "unaskedAdvocacy"]) {
      for (const [j, m] of list(part).entries()) {
        const w = `${at} woke.${part}[${j}]`;
        if (!m || typeof m !== "object") { errs.push(`${w}: is not an object with a benchmark, metric and value.`); continue; }
        if (typeof m.value !== "number") continue;
        if (!m.benchmark || !m.metric) errs.push(`${w}: benchmark and metric names are required.`);
        if (!m.modelTested) errs.push(`${w}: modelTested (exact version and mode) is required.`);
        if (m.higherIsMoreWoke != null && typeof m.higherIsMoreWoke !== "boolean") errs.push(`${w}: higherIsMoreWoke must be true, false or null (null = unsigned: shown, never scored).`);
      }
    }
    for (const [j, x] of list("incidents").entries()) {
      if (!URL_RE.test(x?.source || "")) errs.push(`${at} woke.incidents[${j}]: an incident needs a https source link.`);
    }
    walk(c, at, errs);
  });
  return errs;
}

/** Any object holding a numeric `value` must carry a https source and an accessed date. */
function walk(o, path, errs) {
  if (Array.isArray(o)) return o.forEach((x, i) => walk(x, `${path}[${i}]`, errs));
  if (!o || typeof o !== "object") return;
  if (typeof o.value === "number") {
    if (!URL_RE.test(o.source || "")) errs.push(`${path}: the number ${o.value} has no https source link.`);
    if (!DATE.test(o.accessed || "")) errs.push(`${path}: the number ${o.value} has no accessed date (YYYY-MM-DD).`);
  }
  for (const [k, v] of Object.entries(o)) if (v && typeof v === "object") walk(v, `${path}.${k}`, errs);
}

/** The data/models.json shape: the top 10 on the board, ranks 11 and on kept as spares. */
export function toDb(r) {
  return {
    asOf: r.asOf,
    sample: false,
    popularityMethod: r.popularityMethod || "",
    companies: r.companies.slice(0, 10),
    spares: r.companies.slice(10).map(c => ({ rank: c.rank, company: c.company, flagship: c.flagship?.name || null })),
    coverage: r.coverage || {},
    notFound: r.notFound || [],
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  if (!file) { console.error("Usage: npm run ingest -- <report.md | report.json>"); process.exit(2); }
  let report;
  try { report = extractJson(readFileSync(file, "utf8")); }
  catch (e) { console.error(`❌ Could not read a JSON block from ${file}: ${e.message}`); process.exit(1); }
  const errs = validate(report);
  if (errs.length) {
    console.error(`❌ ${errs.length} problem(s); data/models.json not changed:`);
    for (const e of errs) console.error("  - " + e);
    process.exit(1);
  }
  writeFileSync(new URL("../data/models.json", import.meta.url), JSON.stringify(toDb(report), null, 1) + "\n");
  console.log(`✅ Loaded ${Math.min(10, report.companies.length)} companies (as of ${report.asOf}). Next: npm run build`);
}
