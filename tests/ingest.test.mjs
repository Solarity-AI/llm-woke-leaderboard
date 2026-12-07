// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validate, toDb, extractJson } from "../scripts/ingest.mjs";
import { report } from "./helpers.mjs";

test("a valid report passes and keeps the top 10, the rest as spares", () => {
  const r = report(12);
  assert.deepEqual(validate(r), []);
  const db = toDb(r);
  assert.equal(db.sample, false);
  assert.equal(db.companies.length, 10);
  assert.deepEqual(db.spares.map(s => s.rank), [11, 12]);
});

test("a number without a source link is refused", () => {
  const r = report();
  delete r.companies[3].woke.politicalLean[0].source;
  assert.ok(validate(r).some(e => /Lab 4.*no https source/.test(e)));
});

test("a number without an accessed date is refused", () => {
  const r = report();
  r.companies[0].popularity.monthlyWebVisitsM.accessed = "last week";
  assert.ok(validate(r).some(e => /accessed date/.test(e)));
});

test("a measurement must name the exact model version tested", () => {
  const r = report();
  delete r.companies[1].woke.politicalLean[0].modelTested;
  assert.ok(validate(r).some(e => /modelTested/.test(e)));
});

test("null values need no source (not found is allowed)", () => {
  const r = report();
  r.companies[0].popularity.activeUsersM = { value: null, source: null, accessed: null };
  assert.deepEqual(validate(r), []);
});

test("fewer than 10 companies or ranks out of order are refused", () => {
  assert.ok(validate(report(9)).some(e => /at least 10/.test(e)));
  const r = report();
  r.companies[4].rank = 7;
  assert.ok(validate(r).some(e => /rank must be 5/.test(e)));
});

test("an incident needs a source link", () => {
  const r = report();
  r.companies[0].woke.incidents = [{ date: "2026-09", summary: "x" }];
  assert.ok(validate(r).some(e => /incident needs/.test(e)));
});

test("the last json block of a Markdown report is read", () => {
  const md = "# Report\n```json\n{\"a\":1}\n```\ntext\n```json\n{\"a\":2}\n```\n";
  assert.deepEqual(extractJson(md), { a: 2 });
});

test("TC-49: companies whose page addresses clash or are empty are refused before anything is written (regression: ingest said ✅, build then failed)", () => {
  const clash = report();
  clash.companies[1].company = "Lab 1!";
  assert.ok(validate(clash).some(e => /companies\[1\].*same page address.*companies\[0\]/.test(e)), validate(clash).join("\n"));
  const empty = report();
  empty.companies[2].company = "百度";
  assert.ok(validate(empty).some(e => /companies\[2\].*page address/.test(e)), validate(empty).join("\n"));
  const spare = report(12);
  spare.companies[11].company = "Lab 1";
  assert.deepEqual(validate(spare), [], "spares (rank 11 and on) get no page, so they may share a name");
});

test("TC-50: a malformed report gets plain sentences, never a crash (regression: TypeError on a null company or a part that is not a list)", () => {
  const cases = [
    ["a null company", r => { r.companies[4] = null }, /companies\[4\].*not an object/],
    ["a part that is not a list", r => { r.companies[0].woke.politicalLean = "x" }, /companies\[0\].*woke\.politicalLean must be a list/],
    ["a null measurement", r => { r.companies[0].woke.politicalLean = [null] }, /companies\[0\].*woke\.politicalLean\[0\].*not an object/],
    ["incidents that are not a list", r => { r.companies[0].woke.incidents = {} }, /companies\[0\].*woke\.incidents must be a list/],
  ];
  for (const [name, edit, msg] of cases) {
    const r = report();
    edit(r);
    let errs;
    assert.doesNotThrow(() => { errs = validate(r) }, name);
    assert.ok(errs.some(e => msg.test(e)), `${name}: ${errs.join(" | ")}`);
  }
});

test("today's report still ingests with the page address check", () => {
  const r = extractJson(readFileSync(new URL("../data/reports/2026-11-28-v2/leaderboard.json", import.meta.url), "utf8"));
  assert.deepEqual(validate(r), []);
});
