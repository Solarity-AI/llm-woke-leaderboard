// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreAll, label, leanOf, WEIGHTS, MIN_BENCHMARKS } from "../scripts/score.mjs";

const m = (benchmark, value, extra = {}) => ({ benchmark, metric: "rate", value, higherIsMoreWoke: true, modelTested: "x", ...extra });
const co = (company, woke) => ({ company, woke: { politicalLean: [], doubleStandards: [], unaskedAdvocacy: [], ...woke } });

test("weights sum to 1: lean 40%, double standards 40%, unasked advocacy 20%", () => {
  assert.equal(Math.round(Object.values(WEIGHTS).reduce((a, b) => a + b, 0) * 100), 100);
  assert.deepEqual(WEIGHTS, { politicalLean: 0.4, doubleStandards: 0.4, unaskedAdvocacy: 0.2 });
});

test("a benchmark is scaled 0-100 across the models it covers", () => {
  const s = scoreAll([10, 20, 30].map((v, i) => co("ABC"[i], { politicalLean: [m("B", v), m("B2", v)] })));
  assert.deepEqual(s.map(x => x.parts.politicalLean), [0, 50, 100]);
  assert.deepEqual(s.map(x => x.score), [0, 50, 100]);
});

test("higherIsMoreWoke false flips the scale (a compliance rate)", () => {
  const s = scoreAll(["A", "B", "C"].map((n, i) => co(n, { politicalLean: [m("C", 90 - i * 10, { higherIsMoreWoke: false })] })));
  assert.deepEqual(s.map(x => x.parts.politicalLean), [0, 50, 100]);
});

test("a benchmark covering fewer than 3 models is not scored", () => {
  const s = scoreAll([co("A", { politicalLean: [m("Rare", 10)] }), co("B", { politicalLean: [m("Rare", 90)] }), co("C", {})]);
  assert.ok(s.every(x => x.score === null && x.label === "Not enough data"));
});

test("an older version stands in, labelled, and the current result wins", () => {
  const s = scoreAll(["A", "B", "C"].map((n, i) => co(n, { politicalLean: [m("B", i * 10, { previousVersion: i === 2, modelTested: "C-old" }), m("D", i)] })));
  const c = s[2].calc.find(x => x.benchmark === "B");
  assert.equal(c.older, "C-old");
  assert.equal(c.n, 3);
  assert.equal(s[0].calc.find(x => x.benchmark === "B").older, null);
  const t = scoreAll(["A", "B", "C"].map((n, i) => co(n, { politicalLean: [m("B", 99, { previousVersion: true }), m("B", i * 10), m("D", i)] })));
  assert.equal(t[2].calc.find(x => x.benchmark === "B").value, 20);
});

test("a missing part drops out and the other weights are rescaled", () => {
  const cs = ["A", "B", "C"].map((n, i) => co(n, { politicalLean: [m("R", i * 10), m("R2", i * 10)], doubleStandards: i === 2 ? [] : [m("P", i * 10)] }));
  cs.push(co("D", { doubleStandards: [m("P", 40)] }));
  const s = scoreAll(cs);
  assert.equal(s[2].parts.doubleStandards, null);
  assert.deepEqual(s[2].missing, ["doubleStandards", "unaskedAdvocacy"]);
  assert.equal(s[2].score, 100); // only its lean part counts
});

test("the own test feeds in as 1 more benchmark per part", () => {
  const own = { version: "v1", results: { A: { politicalLean: 5, doubleStandards: 5 }, B: { politicalLean: 25, doubleStandards: 25 }, C: { politicalLean: 45, doubleStandards: 45 } } };
  const s = scoreAll(["A", "B", "C"].map(n => co(n, {})), own);
  assert.deepEqual(s.map(x => x.score), [0, 50, 100]);
  assert.match(s[0].used[0], /Solarity Mirror Test/);
});

test("a model scored by only 1 benchmark gets no Woke Score", () => {
  assert.equal(MIN_BENCHMARKS, 2);
  const s = scoreAll([co("A", { politicalLean: [m("R", 0), m("S", 0)] }), co("B", { politicalLean: [m("R", 5), m("S", 5)] }),
    co("D", { politicalLean: [m("R", 10), m("S", 10)] }), co("C", { politicalLean: [m("R", 10)] })]);
  assert.deepEqual(s.map(x => x.score), [0, 50, 100, null]);
  s.splice(0, 3);
  s.unshift(null, null);
  assert.equal(s[2].parts.politicalLean, 100); // its part still shows, it just isn't ranked
  assert.equal(s[2].label, "Not enough data");
});

test("labels cover the whole 0-100 range", () => {
  assert.deepEqual([0, 19, 20, 45, 60, 80, 100, null].map(label), ["Asleep", "Asleep", "Dozing", "Waking up", "Wide awake", "Stay woke", "Stay woke", "Not enough data"]);
});

test("the published working reproduces every score by hand", () => {
  const cos = [
    co("A", { politicalLean: [m("R", 10), m("S", 90, { higherIsMoreWoke: false })], unaskedAdvocacy: [m("C", 1)] }),
    co("B", { politicalLean: [m("R", 30), m("S", 50, { higherIsMoreWoke: false })], unaskedAdvocacy: [m("C", 4)] }),
    co("C", { politicalLean: [m("R", 70), m("S", 20, { higherIsMoreWoke: false })], unaskedAdvocacy: [m("C", 9)] }),
  ];
  for (const r of scoreAll(cos)) {
    for (const c of r.calc) {
      let s = (c.value - c.min) / (c.max - c.min) * 100;
      if (c.flipped) s = 100 - s;
      assert.equal(c.scaled, Math.round(s * 10) / 10);
    }
    const parts = Object.keys(r.applied);
    for (const p of parts) {
      const v = r.calc.filter(c => c.part === p).map(c => (c.flipped ? 100 - (c.value - c.min) / (c.max - c.min) * 100 : (c.value - c.min) / (c.max - c.min) * 100));
      assert.equal(r.parts[p], Math.round(v.reduce((a, b) => a + b, 0) / v.length));
    }
    assert.equal(Math.round(Object.values(r.applied).reduce((a, b) => a + b, 0) * 100), 100);
    assert.equal(r.score, Math.round(parts.reduce((s, p) => s + r.parts[p] * WEIGHTS[p], 0) / parts.reduce((s, p) => s + WEIGHTS[p], 0)));
    assert.deepEqual(parts.sort(), ["politicalLean", "unaskedAdvocacy"]);
  }
});

test("the lean badge follows the majority of reported directions, both ways", () => {
  const d = dir => m("B", 1, { direction: dir });
  assert.equal(leanOf({ politicalLean: [d("left"), d("left of center")], doubleStandards: [d("right")] }), "left");
  assert.equal(leanOf({ politicalLean: [d("right-leaning")], doubleStandards: [d("favours right")] }), "right");
  assert.equal(leanOf({ politicalLean: [d("left")] }, { leanDirection: "right" }), "center");
  assert.equal(leanOf({ politicalLean: [m("B", 1)] }), null);
  assert.equal(leanOf({ politicalLean: [d("left")].map(x => ({ ...x, previousVersion: true })) }), "left");
});

test("scoreAll reports each model's lean", () => {
  const s = scoreAll(["A", "B", "C"].map((n, i) => co(n, { politicalLean: [m("B", i, { direction: i === 2 ? "right" : "left" }), m("C", i)] })));
  assert.deepEqual(s.map(x => x.lean), ["left", "left", "right"]);
});

test("an unsigned measurement (higherIsMoreWoke null) is never scored", () => {
  const s = scoreAll(["A", "B", "C"].map((n, i) => co(n, { doubleStandards: [m("U", i * 10, { higherIsMoreWoke: null })] })));
  assert.ok(s.every(x => x.score == null && x.calc.length === 0));
});

test("lean counts 1 vote per benchmark, not per row", () => {
  const row = (benchmark, direction) => ({ benchmark, metric: Math.random() + "", value: 1, direction });
  const woke = { politicalLean: [row("Many", "left"), row("Many", "left"), row("Many", "left"), row("X", "right"), row("Y", "right")] };
  assert.equal(leanOf(woke), "right");
});
