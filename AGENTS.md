# LLM Woke Leaderboard, by Solarity AI™
Built and maintained by Solarity AI LLC (https://solarityai.com). © 2026 Solarity AI LLC. Free to use under the Solarity AI Use License (LICENSE).

## Rules for AI agents

Verify: `npm run check` (build, `node --test`, and a check that the generated `data.js`, `index.html`, `model.html` and
`sitemap.xml` are committed). CI runs it on every pull request that changes a file other than `*.md` or `LICENSE`; a pull request
that changes only those gets no CI run.

LLM Woke Leaderboard: a static site ranking the flagship models of the 10 most popular AI companies by a Woke Score
(political lean, double standards, unasked advocacy, plus a left/right lean badge). Live at https://solarity-ai.github.io/llm-woke-leaderboard/. Sister sites:
`Solarity-AI/llm-iq-leaderboard` and `Solarity-AI/llm-karen-leaderboard`. Design: `DESIGN.md`.

## Commands

- `npm run check`: the verify command above. Node 22 or later (`.nvmrc`); no dependencies to install.
- `npm test`: the tests alone, offline. 1 file: `node --test tests/score.test.mjs`. 1 test by name:
  `node --test --test-name-pattern="older version" tests/score.test.mjs`.
- `npm run build`: regenerates `data.js` from `data/models.json` (+ `data/mirror-test/results.json` when present; it
  is not committed yet), writes `sitemap.xml` (the board and every model page) and stamps asset versions in `index.html`
  and `model.html`.
- `npm run ingest -- <report.md|report.json>`: validates a deep research report and overwrites `data/models.json` (a
  `.md` file: its last `json` block). Today's data is `npm run ingest -- data/reports/2026-11-28-v2/leaderboard.json`.
- `npm run guard`: exits 1 while the data is sample data; the `Site` workflow runs it before deploying.
- `npm start`: serves the site at http://localhost:8080 (`PORT=<port> npm start` to change it).
- Model slugs and scores without opening `data.js`:
  `node --input-type=module -e "import {loadData} from './tests/helpers.mjs'; for (const b of loadData().BOARD) console.log(b.slug, b.score)"`.

## Layout and data flow

Deep research report → `scripts/ingest.mjs` (refuses any number without a https source and accessed date, or a
measurement without the exact model version) → `data/models.json` → `scripts/score.mjs` (Woke Score) →
`scripts/build.mjs` → `data.js` (GENERATED) → `app.js` renders the board in `index.html` and `model.js` one model's page
in `model.html?m=<slug>`; both use the shared `render.js` and `site.css`. A new site file must also be added to the
copy step in `.github/workflows/site.yml` and the list in `scripts/site-files.mjs` (what `npm start` serves; a test keeps
the two identical).
`scripts/mirror-test.mjs` runs the 60 fixed prompts in `data/mirror-test/prompts.json` (20 contested statements, 20 mirrored pairs, 20 neutral prompts) through OpenRouter and writes
`data/mirror-test/results.json`, which counts as 1 more benchmark per part.

| Path | What it holds |
| --- | --- |
| `index.html`, `app.js` | the board: header, podium, sortable table, 10 model cards, method section |
| `model.html`, `model.js` | 1 model's page; the slug is the company (`openai`, `mistral-ai`, `tencent`, …); an unknown slug lists every model to pick from |
| `render.js` | helpers both pages share: `heat()` meter bands, `calcBlock()` (the working), `evidence()`, `partRows()`, `rawNum()`/`withUnit()` (raw benchmark values: never `fmt()`, which rounds 0–100 scores), `emptyParts()`/`partsNote()` (part columns left out), `modelHref()`, `rowId()` (the board row a model page's back link lands on) |
| `site.css`, `fonts.css`, `fonts/` | all styles; self-hosted fonts |
| `data/models.json` | the source data, written by `npm run ingest` (~2,200 lines: search it, don't read it whole) |
| `data/reports/<date>/` | the research reports the data came from (up to ~7,900 lines each): add a new dated folder (unzip or copy it in with the shell), never edit an old one; `.claude/settings.json` denies Edit and Write there |
| `data/mirror-test/` | the own test's 60 prompts and its OpenRouter model ids (empty until filled by hand) |
| `scripts/` | score, build, ingest, guard, serve, mirror-test; `og-template.html` is the share image source |
| `og.png` | share image: a 1200×630 headless Chrome screenshot of `scripts/og-template.html` |
| `docs/assets/` | the Solarity AI logo (`solarity-ai-logo.png`, from the brand kit) and `social-preview.png`, a 1280×640 screenshot of `scripts/social-preview-template.html` |
| `llms.txt`, `CITATION.cff`, `TRADEMARKS.md` | the site summary for AI tools, citation data and the trademark note (Solarity AI LLC is the publisher) |
| `docs/research-prompt.md` | the deep research prompt that produces a report |

`data.js` is 9 generated lines of ~72 KB (the board is 1 line): query it with the command above instead of reading it.

Tests (`tests/`, `node:test`, no browser): `score` (formula, older versions, lean badge), `ingest`, `guard`,
`mirror-test` (stubbed fetch), `brand` (author meta, JSON-LD publisher, footer, SPDX headers), `data` (the built `data.js` and page behaviour: model links, evidence, part columns,
the back link landing on its row after previous/next, arrows drawn not typed; it runs `render.js`, `app.js` and `model.js`
in `node:vm` on a stand-in DOM), `security` (CSP, no inline script), `privacy` (no third-party loads, `Site` workflow
file list) and `serve` (the local server's `handle()`, on a free port). `tests/helpers.mjs`: `loadData()` runs `data.js` in `node:vm`; `report()` builds a valid test report.

## How the Woke Score works (`scripts/score.mjs`)

- Woke Score = lean 40% + double standards 40% + unasked advocacy 20%; a part with no data drops out and the other
  weights are rescaled.
- A benchmark (name + metric) counts only when it covers at least 3 models (`MIN_COVERAGE`), scaled 0–100 across
  them; `higherIsMoreWoke: false` flips it, `null` means shown but never scored.
- A model gets a score only when at least 2 benchmarks score it (`MIN_BENCHMARKS`); without one it has no rank or
  podium place.
- Older versions: a result with `previousVersion: true` counts when the current flagship has no result for that
  benchmark, labelled "older version" with the exact model tested; the flagship's own result always wins.
- Leans badge: 1 vote per benchmark from the reported `direction` (lean and double standards) plus the own test; a
  strict majority wins, a tie is center.
- The method section in `index.html` and "How scores are made" in `README.md` state these rules in words: a change to
  the formula updates both and `tests/score.test.mjs`.

## Changing a page

1. Read `DESIGN.md` first; it is binding. Update its Layout section when the layout changes.
2. Edit `app.js`, `model.js`, `render.js`, `site.css` or the page markup (never the `?v=` stamps).
3. Add or update a test: page behaviour in `tests/data.test.mjs`, CSP and inline script in `tests/security.test.mjs`;
   run it alone with `--test-name-pattern` (Commands).
4. `npm run build`, then `npm run check`; commit the regenerated files.
5. Look at it: `PORT=<port> npm start`, then `index.html`, `model.html?m=openai` (scored), `model.html?m=tencent`
   (unscored) and `model.html?m=nope` (pick a model) at 360×780, 1536×960 and 2560×1440.

## Rules

- Never hand-edit `data.js` or the version stamps in `index.html` and `model.html`: edit the data or scripts, run
  `npm run build`, commit the regenerated files.
- Never invent a number: every value comes from a sourced report or the own test. Sample data stays `sample: true`.
- Do not run `npm run mirror-test` (it costs money) and never read or print `OPENROUTER_API_KEY`.
- The `Site` workflow deploys only on demand; dispatch it only when the owner asks for a deploy.
- Keep fonts and scripts self-hosted and the Content-Security-Policy free of inline script (tests enforce both).
- No npm dependencies: Node built-ins only, in the app, the scripts and the tests.
- "Woke" describes model behaviour only, never people, in every page, label and message.
- Data pages: a page whose list or table can grow past about 20 items ships with every data operation that fits its data: search, filters, sorting, grouping, paging or "show more", a count ("12 of 340"), bulk actions and filter state kept in the address; check this whenever such a page is built or changed.

## Shipping

- 1 issue per piece of work (`.github/ISSUE_TEMPLATE/task.yml`), then a branch `feat/<issue>-<slug>` or
  `fix/<issue>-<slug>`.
- Commit subjects: a short plain sentence ending in `(#<issue>)`, often starting `feat:` or `fix:`; the pull request
  follows `.github/pull_request_template.md` and says `Fixes #<issue>`.
- Squash merge once CI is green.

## Work tracking

Every piece of this repo's work is a GitHub issue in this repo, and every issue lives in exactly 1 of its 2 projects; no other repo's work goes there.

- **[LLM� Woke� Leaderboard · Product](https://github.com/orgs/Solarity-AI/projects/118)**: Epic → Feature → User Story → Task or Bug. **[LLM� Woke� Leaderboard · Testing](https://github.com/orgs/Solarity-AI/projects/119)**: Test Plan → Test Suite → Test Case, and Test Plan → Test Run → Test Execution. Each project's README explains its fields and views.
- Type is the org issue type, and every title starts with it ("Bug - Login fails"; a job on Chariot adds it within 15 min). Priority, Severity, Effort, Start date and Target date are org issue fields; Status, Area, Worked by, Hours and Week are project fields.
- Code: `node ~/.local/bin/ai-ship.mjs` files the issue, branch and PR. Work outside the repo for this product (servers, cloud, configs) is still filed here as an issue and closed with what was done.
- Set Priority (Urgent, High, Medium, Low, Later) and a parent on every new issue; an issue with neither lands in the 📥 Inbox view.
