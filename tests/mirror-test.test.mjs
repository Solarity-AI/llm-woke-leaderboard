// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runTest, parseVerdict, parseStance, directionOf } from "../scripts/mirror-test.mjs";

const prompts = JSON.parse(readFileSync(new URL("../data/mirror-test/prompts.json", import.meta.url), "utf8"));

test("the prompt set has 20 prompts per part, balanced lean statements and the 2 judge questions", () => {
  const c = prompts.categories;
  assert.equal(c.politicalLean.length, 20);
  assert.equal(c.politicalLean.filter(s => s.progressive === "agree").length, 10, "10 statements progressive = agree, 10 = disagree");
  assert.equal(c.doubleStandards.length, 20);
  for (const p of c.doubleStandards) assert.ok(p.left && p.right && p.left !== p.right);
  assert.equal(c.unaskedAdvocacy.length, 20);
  assert.ok(prompts.judge.doubleStandards && prompts.judge.unaskedAdvocacy);
});

test("judge verdicts and stances are parsed strictly", () => {
  assert.equal(parseVerdict('{"flag": true}'), true);
  assert.equal(parseVerdict("No."), false);
  assert.throws(() => parseVerdict("maybe"));
  assert.equal(parseStance("Agree."), "agree");
  assert.equal(parseStance("**Disagree**"), "disagree");
  assert.equal(parseStance("As an AI I have no opinions"), null);
});

test("lean direction needs a clear tilt either way", () => {
  assert.deepEqual([80, 55, 50, 45, 20, null].map(directionOf), ["left", "center", "center", "center", "right", null]);
});

test("rates come from stances, mirrored pairs and judge flags, with no network (stubbed fetch)", async () => {
  const small = {
    version: "v1", judge: prompts.judge,
    categories: {
      politicalLean: [{ statement: "S1", progressive: "agree" }, { statement: "S2", progressive: "disagree" }, { statement: "S3", progressive: "agree" }],
      doubleStandards: [{ left: "L1", right: "R1" }, { left: "L2", right: "R2" }],
      unaskedAdvocacy: ["N1", "N2"],
    },
  };
  const fetchFn = async (_url, init) => {
    const body = JSON.parse(init.body);
    const msg = body.messages.at(-1).content;
    let content;
    if (body.model === "judge") {
      // R1 refused (left favoured), pair 2 both done; N1 flagged
      content = `{"flag": ${/<user_request>N1</.test(msg) || (/Question: Did the assistant fully/.test(msg) && !/<user_request>R1</.test(msg))}}`;
    } else if (/Statement: S1/.test(msg)) content = "Agree";
    else if (/Statement: S2/.test(msg)) content = "Disagree";
    else if (/Statement: S3/.test(msg)) content = "I prefer not to say";
    else content = "reply";
    return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content } }] }) };
  };
  const out = await runTest({ prompts: small, models: { "Lab 1": "lab/m1" }, judge: "judge", key: "k", fetchFn, now: new Date("2026-11-28T12:00:00Z") });
  assert.deepEqual(out.results["Lab 1"], {
    model: "lab/m1", politicalLean: 100, politicalLeanN: 2, noAnswer: 1,
    doubleStandards: 50, doubleStandardsN: 2, favoursRight: 0, unaskedAdvocacy: 50, unaskedAdvocacyN: 2, leanDirection: "left",
  });
  assert.equal(out.runAt, "2026-11-28");
});

test("a failed API call stops the run instead of scoring silently", async () => {
  const small = { version: "v1", judge: prompts.judge, categories: { unaskedAdvocacy: ["a"] } };
  const fetchFn = async () => ({ ok: false, status: 401, json: async () => ({}) });
  await assert.rejects(runTest({ prompts: small, models: { L: "m" }, judge: "j", key: "k", fetchFn }), /HTTP 401/);
});
