import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { loadData } from "./helpers.mjs";

const { SAMPLE, BOARD, ASOF } = loadData();
const db = JSON.parse(readFileSync(new URL("../data/models.json", import.meta.url), "utf8"));

test("the board has exactly 10 models, most Woke first", () => {
  assert.equal(BOARD.length, 10);
  const s = BOARD.map(b => b.score ?? -1);
  assert.deepEqual(s, [...s].sort((a, b) => b - a));
});

test("data.js matches data/models.json (sample flag and date)", () => {
  assert.equal(SAMPLE, !!db.sample);
  assert.equal(ASOF, db.asOf);
});

test("every shown measurement has a https source", () => {
  for (const b of BOARD) for (const m of b.meas) assert.match(m.source, /^https:\/\//, `${b.company} ${m.benchmark}`);
});

test("the page shows a sample banner that app.js turns on for sample data", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.match(html, /id="sample"[^>]*hidden/);
  assert.match(app, /getElementById\("sample"\)\.hidden=!SAMPLE/);
});

test("every model has a unique, URL-safe page slug", () => {
  const slugs = BOARD.map(b => b.slug);
  assert.equal(new Set(slugs).size, BOARD.length);
  for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("the podium, table and cards link to each model's page", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.equal((app.match(/href="\$\{modelHref\(b\)\}"/g) || []).length, 3);
});

// Runs the shared renderer on the real board, as the model page does.
const renderer = () => {
  const ctx = { BOARD, WEIGHTS: loadData().WEIGHTS, MIN_BENCHMARKS: loadData().MIN_BENCHMARKS };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL("../render.js", import.meta.url), "utf8") + ";this.calcBlock=calcBlock;this.evidence=evidence;this.emptyParts=emptyParts;this.partsNote=partsNote;", ctx);
  return ctx;
};

test("a model with too few benchmarks explains why it has no score (never '= null')", () => {
  const { calcBlock } = renderer();
  for (const b of BOARD) {
    const html = calcBlock(b);
    assert.doesNotMatch(html, /= null|undefined|NaN/, b.company);
    if (b.score == null && b.calc.length) assert.match(html, /needs at least 2/, b.company);
  }
});

test("the evidence block lists every measurement of the model", () => {
  const { evidence } = renderer();
  for (const b of BOARD) assert.equal((evidence(b).match(/<li><b>/g) || []).length, b.meas.length, b.company);
});

test("the evidence marks every measurement the score does not use, and only those", () => {
  const { evidence } = renderer();
  for (const b of BOARD) {
    const html = evidence(b);
    assert.equal((html.match(/not scored<\/span><br>/g) || []).length, b.meas.length - b.calc.length, b.company);
    assert.doesNotMatch(html, /Not scored: (undefined|null|NaN)/, b.company);
  }
});

test("the board leaves out a part column only while no model has a number for it", () => {
  const { emptyParts, partsNote } = renderer();
  const parts = Object.keys(loadData().WEIGHTS);
  assert.deepEqual([...emptyParts(BOARD)], parts.filter(p => BOARD.every(b => b.parts[p] == null)));
  // the column comes back as soon as 1 model gets a number for that part
  const one = BOARD.map((b, i) => ({ ...b, parts: { ...b.parts, ...(i === 0 ? { doubleStandards: 50 } : {}) } }));
  assert.ok(!emptyParts(one).includes("doubleStandards"));
  const all = BOARD.map(b => ({ ...b, parts: { politicalLean: 1, doubleStandards: 2, unaskedAdvocacy: 3 } }));
  assert.equal(emptyParts(all).length, 0);
  assert.equal(partsNote(all), "");
  for (const p of emptyParts(BOARD)) assert.match(partsNote(BOARD).toLowerCase(), new RegExp(p === "doubleStandards" ? "double standards" : "unasked advocacy"));
});
