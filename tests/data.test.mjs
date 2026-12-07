// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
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

// The board (app.js) and a model page (model.js) on minimal stand-in DOMs, with the real data.js and render.js.
const SITE = "https://solarity-ai.github.io/llm-woke-leaderboard/";
const src = f => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const run = (page, document, extra = {}) => {
  const ctx = { document, ...extra };
  vm.createContext(ctx);
  vm.runInContext([src("data.js"), src("render.js"), src(page)].join("\n;"), ctx);
};
/** The board table's rows as app.js renders them. */
function boardRows() {
  const els = {};
  const el = id => (els[id] ||= { id, textContent: "", innerHTML: "", hidden: false, closest: () => ({}), insertAdjacentText() {} });
  run("app.js", { getElementById: el, querySelector: () => ({ remove() {}, insertAdjacentText() {} }), querySelectorAll: () => [] });
  return els.rows.innerHTML;
}
/** A model page at `address`: its back link, and its previous/next links as the browser resolves them. */
function modelPage(address) {
  const url = new URL(address, SITE);
  const els = {};
  const el = id => (els[id] ||= { id, textContent: "", innerHTML: "", insertAdjacentHTML(_, html) { this.innerHTML += html } });
  const back = { href: "./" };
  run("model.js", { getElementById: el, querySelector: s => (s === ".back" ? back : null), title: "" },
    { location: { search: url.search, href: url.href }, history: { replaceState() {} }, URLSearchParams });
  const navs = el("topbar").innerHTML + el("model").innerHTML;
  const links = [...new Set([...navs.matchAll(/<a href="([^"]+)" rel="(?:prev|next)"/g)].map(m => new URL(m[1].replaceAll("&amp;", "&"), url).href))];
  return { back: back.href, links, slug: url.searchParams.get("m") };
}

/** The board's row order (slugs) after `clicks` clicks on the sort button of column `key`. */
function sortedBoard(key, clicks) {
  const els = {};
  const el = id => (els[id] ||= { id, textContent: "", innerHTML: "", hidden: false, closest: () => ({}), insertAdjacentText() {} });
  const btns = ["score", "politicalLean", "doubleStandards", "unaskedAdvocacy", "pop", "aa"]
    .map(k => ({ parentElement: { dataset: { sort: k } }, textContent: k, addEventListener(_, f) { this.click = f } }));
  run("app.js", { getElementById: el, querySelector: () => ({ remove() {}, insertAdjacentText() {} }),
    querySelectorAll: s => (s === "th[data-sort] button" ? btns : []) });
  for (let i = 0; i < clicks; i++) btns.find(b => b.parentElement.dataset.sort === key).click();
  return [...els.rows.innerHTML.matchAll(/<tr id="row-([^"]+)"/g)].map(m => m[1]);
}

test("TC-40: a sorted column keeps models with no number last, highest and lowest first (regression: '–' rows topped the lowest-first sort)", () => {
  const value = { score: b => b.score, politicalLean: b => b.parts.politicalLean, doubleStandards: b => b.parts.doubleStandards,
    unaskedAdvocacy: b => b.parts.unaskedAdvocacy, pop: b => b.pop, aa: b => b.aa };
  const bySlug = new Map(BOARD.map(b => [b.slug, b]));
  for (const [key, f] of Object.entries(value)) for (const clicks of [1, 2]) {
    const vals = sortedBoard(key, clicks).map(s => f(bySlug.get(s)));
    assert.equal(vals.length, 10, `${key}: all 10 rows`);
    const firstNone = vals.findIndex(v => v == null);
    if (firstNone >= 0) assert.ok(vals.slice(firstNone).every(v => v == null), `${key} after ${clicks} click(s): no-number rows last, got ${vals.join(", ")}`);
    const nums = vals.filter(v => v != null);
    const up = [...nums].sort((a, b) => a - b), down = [...up].reverse();
    assert.ok([up, down].some(o => o.every((v, i) => v === nums[i])), `${key} after ${clicks} click(s): numbers in order, got ${nums.join(", ")}`);
  }
  assert.ok(BOARD.some(b => b.score == null) && BOARD.some(b => b.aa == null), "the data has models with no number to test against");
});

/** The heading levels of a model page, in document order: the page's own h1, then what model.js renders into <main>. */
function modelHeadings(slug) {
  const els = {};
  const el = id => (els[id] ||= { id, textContent: "", innerHTML: "", insertAdjacentHTML(_, html) { this.innerHTML += html } });
  run("model.js", { getElementById: el, querySelector: () => ({ href: "./" }), title: "" },
    { location: { search: `?m=${slug}`, href: `${SITE}model.html?m=${slug}` }, history: { replaceState() {} }, URLSearchParams });
  return [1, ...[...el("model").innerHTML.matchAll(/<h([1-6])\b/g)].map(m => +m[1])];
}

test("TC-42: every model page's headings go down 1 level at a time (regression: h1 then h3 on the calculation)", () => {
  for (const slug of [...BOARD.map(b => b.slug), "nope"]) {
    const levels = modelHeadings(slug);
    levels.forEach((l, i) => i && assert.ok(l <= levels[i - 1] + 1, `?m=${slug}: h${levels[i - 1]} then h${l} (${levels.join(" ")})`));
  }
});

test("TC-39: the board page has 1 main landmark holding the board, between the header and the footer", () => {
  const html = src("index.html");
  assert.equal(html.match(/<main\b/g)?.length, 1, "exactly 1 <main>");
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  for (const id of ["h-top", "h-board", "h-models", "h-method"]) assert.match(main, new RegExp(`aria-labelledby="${id}"`), `section ${id} inside <main>`);
  assert.ok(html.indexOf("</header>") < html.indexOf("<main") && html.indexOf("</main>") < html.indexOf("<footer"), "header, main, footer in order");
});

test("back from a model page lands on its own row in the board, also after previous and next (2 hops)", () => {
  const ids = [...boardRows().matchAll(/<tr id="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual([...ids].sort(), BOARD.map(b => `row-${b.slug}`).sort(), "every model, scored or not, has 1 row with its id");
  const landsOnOwnRow = page => {
    assert.equal(page.back, `./#row-${page.slug}`, `back link of ?m=${page.slug}`);
    assert.ok(ids.includes(page.back.slice(3)), `the board has the row ${page.back}`);
  };
  for (const b of BOARD) {
    const page = modelPage(`model.html?m=${b.slug}`);
    landsOnOwnRow(page);
    assert.ok(page.links.length >= 1, `?m=${b.slug} links to a previous or next model`);
    for (const href of page.links) {
      const hop = modelPage(href);
      assert.notEqual(hop.slug, b.slug, href);
      landsOnOwnRow(hop);
      for (const href2 of hop.links) landsOnOwnRow(modelPage(href2));
    }
  }
});

test("a forgiving address lands on the model's row; an unknown model keeps the plain board link", () => {
  // "open ai" is the documented example (DESIGN.md); it used to show "Model not found" (regression).
  for (const m of ["OpenAI", "open%20ai", "GPT-6.2%20Astra"]) assert.equal(modelPage(`model.html?m=${m}`).back, "./#row-openai", m);
  for (const m of ["mistralai", "Mistral%20AI"]) assert.equal(modelPage(`model.html?m=${m}`).back, "./#row-mistral-ai", m);
  assert.equal(modelPage("model.html?m=nope").back, "./");
  assert.equal(modelPage("model.html").back, "./");
});

test("the landed row sits a third of the way down with an accent mark and a tint that fades (still when motion is reduced)", () => {
  const css = src("site.css");
  assert.match(css, /#rows tr\{scroll-margin-top:35vh\}/);
  assert.match(css, /#rows tr:target td:first-child\{box-shadow:inset 3px 0 0 var\(--accent\)\}/);
  assert.match(css, /#rows tr:target td\{animation:landed /);
  assert.match(css, /prefers-reduced-motion:reduce\)\{#rows tr:target td\{animation:none;background:/);
});

test("arrows are drawn, not typed: the site's own text uses only characters the self-hosted fonts cover (regression: ← → fell back to Consolas)", () => {
  // Every font face's unicode-range; a character must be in all of them (all faces share 1 range today).
  const faces = [...src("fonts.css").matchAll(/unicode-range:([^;]+);/g)].map(m => m[1].split(",").map(r => {
    const [a, b = a] = r.trim().slice(2).split("-");
    return [parseInt(a, 16), parseInt(b, 16)];
  }));
  assert.ok(faces.length >= 5, "fonts.css declares every face's range");
  const covered = cp => faces.every(f => f.some(([a, b]) => cp >= a && cp <= b));
  for (const f of ["index.html", "model.html", "app.js", "model.js", "render.js", "site.css"]) {
    const text = src(f).replace(/\/\*[\s\S]*?\*\//g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/^\s*\/\/.*$/gm, "");
    const missing = [...new Set([...text].filter(ch => ch.codePointAt(0) > 0x7e && !covered(ch.codePointAt(0))))];
    assert.deepEqual(missing.map(ch => `${ch} U+${ch.codePointAt(0).toString(16).toUpperCase()}`), [], `${f} shows characters the fonts lack`);
  }
  const css = src("site.css");
  assert.match(css, /\.back::before,\.mnav a\[rel=prev\]::before,\.mnav a\[rel=next\]::after,\.pagelink::after\{content:"";flex:none;width:1em;height:1em;background:currentColor;/);
  assert.match(css, /--arrow:url\("data:image\/svg\+xml,/, "the arrow shape is inline, so the CSP's img-src 'self' data: allows it");
  assert.match(src("model.js"), /<span class="sr-only">Previous model: <\/span>[\s\S]*<span class="sr-only">Next model: <\/span>/, "screen readers still hear the direction");
});
