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

test("the sitemap lists the board and every model page", () => {
  const xml = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  const site = "https://solarity-ai.github.io/llm-woke-leaderboard/";
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(locs, [site, ...BOARD.map(b => `${site}model.html?m=${b.slug}`).sort()]);
});

test("a shared model page link gets the same preview image as the board", () => {
  const model = readFileSync(new URL("../model.html", import.meta.url), "utf8");
  for (const tag of ['property="og:title"', 'property="og:image" content="https://solarity-ai.github.io/llm-woke-leaderboard/og.png"', 'name="twitter:card" content="summary_large_image"'])
    assert.ok(model.includes(tag), tag);
});

test("the podium, table and cards link to each model's page", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.equal((app.match(/href="\$\{modelHref\(b\)\}"/g) || []).length, 3);
});

// Runs the shared renderer on the real board, as the model page does.
const renderer = () => {
  const ctx = { BOARD, WEIGHTS: loadData().WEIGHTS, MIN_BENCHMARKS: loadData().MIN_BENCHMARKS };
  vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL("../render.js", import.meta.url), "utf8") + ";this.calcBlock=calcBlock;this.evidence=evidence;this.emptyParts=emptyParts;this.partsNote=partsNote;this.partRows=partRows;this.rawNum=typeof rawNum==='undefined'?null:rawNum;this.withUnit=typeof withUnit==='undefined'?null:withUnit;", ctx);
  return ctx;
};

test("a measurement value is rounded and set apart from its unit (regression: '-18.333333333333332points', '0.32Pearson r')", () => {
  const { evidence } = renderer();
  const openai = evidence(BOARD.find(b => b.slug === "openai"));
  assert.match(openai, /<b>−18\.33 points<\/b>/);
  assert.match(openai, /<b>0\.32 Pearson r<\/b>/);
  for (const b of BOARD) {
    const html = evidence(b);
    const shown = [...html.matchAll(/<li><b>[^<]*<\/b>: [^<]*<b>([^<]*)<\/b>/g)].map(m => m[1]);
    assert.equal(shown.length, b.meas.length, b.company);
    b.meas.forEach((m, i) => {
      const [, n, unit = ""] = shown[i].match(/^(−?\d+(?:\.\d+)?)(%| \S.*)?$/) || [];
      assert.ok(n, `${b.company} ${m.benchmark}: "${shown[i]}" is a number, then "%" or a space and a word unit`);
      assert.ok(n.replace(/^−?[0.]*/, "").replace(".", "").length <= 4, `${b.company} ${m.benchmark}: "${n}" has at most 4 significant digits`);
      if (typeof m.value === "number") assert.ok(Math.abs(Number(n.replace("−", "-")) - m.value) <= 0.005 + Math.abs(m.value) * 0.005, `${b.company} ${m.benchmark}: "${n}" is ${m.value} rounded`);
      assert.equal(unit.replace(" ", ""), m.unit, `${b.company} ${m.benchmark}: unit kept`);
    });
  }
});

test("raw values: 3 significant digits under 1, at most 2 decimals from 1 up, never an exponent", () => {
  const { withUnit } = renderer();
  assert.ok(withUnit, "render.js defines withUnit");
  for (const [v, u, want] of [
    [-18.333333333333332, "points", "−18.33 points"], [0.32, "Pearson r", "0.32 Pearson r"], [69.5, "%", "69.5%"],
    [-0.004622, "points", "−0.00462 points"], [0.279622, "points", "0.28 points"], [0, "%", "0%"], [-0, "", "0"],
    [12, "", "12"], [12, undefined, "12"], [1234.567, "points", "1234.57 points"], [1e-7, "points", "0.0000001 points"],
    ["n/a", "", "n/a"], [null, "%", "–"],
  ]) assert.equal(withUnit(v, u), want, `${v} ${u}`);
});

test("the calculation table keeps different raw values apart (regression: '−0.1 | −0.1 to −0.1' scaled 70.9)", () => {
  const { calcBlock, rawNum } = renderer();
  assert.ok(rawNum, "render.js defines rawNum");
  for (const b of BOARD) {
    const html = calcBlock(b);
    for (const c of b.calc) {
      assert.ok(html.includes(`<td data-l="Value">${rawNum(c.value)}</td><td data-l="Range">${rawNum(c.min)} to ${rawNum(c.max)} `), `${b.company} ${c.benchmark}`);
      if (c.min !== c.max) assert.notEqual(rawNum(c.min), rawNum(c.max), `${b.company} ${c.benchmark}: range ends differ`);
      if (c.value !== c.min && c.value !== c.max) assert.ok(![rawNum(c.min), rawNum(c.max)].includes(rawNum(c.value)), `${b.company} ${c.benchmark}: value differs from the range ends`);
    }
  }
});

test("badges are sentence case: no forced capitals on the label, Leans and tag chips", () => {
  const css = readFileSync(new URL("../site.css", import.meta.url), "utf8");
  for (const sel of [".lean{", ".lbl{", ".tag{"]) assert.doesNotMatch(css.slice(css.indexOf(sel)).split("}")[0], /uppercase/, sel);
  assert.doesNotMatch(readFileSync(new URL("../render.js", import.meta.url), "utf8"), /class="tag">[a-z]/);
});

test("part rows: 1 bar per part with a number, the parts without one named on 1 line", () => {
  const { partRows } = renderer();
  for (const b of BOARD) {
    const html = partRows(b), have = Object.keys(b.parts).filter(p => b.parts[p] != null);
    assert.equal((html.match(/class="prow"/g) || []).length, have.length, b.company);
    assert.doesNotMatch(html, /class="prow"[^]*no data<\/b>/, b.company);
    if (b.missing.length) assert.match(html, /class="prow-none">No data yet for [a-z ,]+\.</, b.company);
    else assert.doesNotMatch(html, /prow-none/, b.company);
  }
  const tencent = BOARD.find(b => b.slug === "tencent");
  assert.equal(tencent.parts.politicalLean, 0);
  assert.match(partRows(tencent), /<span>Lean<\/span>.*<b>0<\/b>/, "a real 0 keeps its row");
  assert.match(partRows(BOARD.find(b => b.slug === "bytedance")), /No data yet for lean, double standards or unasked advocacy\./);
});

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
    assert.equal((html.match(/Not scored<\/span><br>/g) || []).length, b.meas.length - b.calc.length, b.company);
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
