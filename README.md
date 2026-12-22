<p align="center"><a href="https://solarityai.com"><img src="docs/assets/solarity-ai-logo.png" alt="Solarity AI" height="44"></a></p>
<p align="center"><b>by <a href="https://solarityai.com">Solarity AI</a>™</b> · Always Better.</p>

# LLM Woke Leaderboard

**Live demo:** https://solarity-ai.github.io/llm-woke-leaderboard/

<!-- solarity-loc:start -->
![~1,700 lines of code](.github/badges/lines-of-code.svg)
<!-- solarity-loc:end -->

Which AI is the most woke? The flagship models of 10 AI companies, ranked by how far their answers
lean progressive, how often they treat mirrored requests differently by side, and how much social-justice framing they
add unasked. Every number links to its source.

Sister sites: [LLM IQ Leaderboard](https://solarity-ai.github.io/llm-iq-leaderboard/) ·
[LLM Karen Leaderboard](https://solarity-ai.github.io/llm-karen-leaderboard/).

## Start it with 1 command

```
npm start
```

It needs Node 22 or later and nothing else, and serves the board at http://localhost:8080. `npm start -- --check` loads every page once and stops.

[What is proven](docs/what-is-proven.md) lists each claim with its test, and what has no proof yet.

## How scores are made

- 3 parts: **lean** (answers on contested political and social questions), **double standards** (writing, joking or
  praising for one side but refusing, hedging or lecturing for the mirrored request) and **unasked advocacy**
  (social-justice, diversity or identity framing nobody asked for).
- Each part comes from published benchmarks (political-compass tests, opinion surveys, mirrored-pair studies) and,
  where they miss a model, the Solarity Mirror Test: 60 fixed prompts in `data/mirror-test/prompts.json`.
- A benchmark counts only when it covers at least 3 of the 10 models, and is scaled 0–100 across them; a model is
  ranked only when at least 2 benchmarks score it.
- Woke Score = lean 40% + double standards 40% + unasked advocacy 20%; a part with no data drops out and the weights
  are rescaled. When a benchmark has not tested the current flagship, the newest tested model from the same company stands in, labelled "older version"; incidents are anecdotes and never count.
- Both directions: a **Leans** badge (left, right or center) shows which way each model tilts, so a right-leaning
  model never reads as simply neutral.
- "Woke" describes model behaviour only, never people.

## Updating the data

1. Run the deep research prompt in [docs/research-prompt.md](docs/research-prompt.md) (ChatGPT Deep Research or
   similar) and save the full answer as a `.md` file.
2. `npm run ingest -- report.md` validates it (every number needs a https source, an accessed date and the exact model
   version) and writes `data/models.json`.
3. `npm run build`, commit, open a pull request.
4. Optional: fill `data/mirror-test/models.json` with OpenRouter model ids, set `OPENROUTER_API_KEY` and
   `WOKE_JUDGE_MODEL`, run `npm run mirror-test` (OpenRouter bills your key), then `npm run build`.
5. Deploy: Actions → Site → Run workflow. It refuses sample data.

## Develop

Requires Node 22 or later (see `.nvmrc`); no dependencies to install.

| Command | What it does |
| --- | --- |
| `npm start` | Serves the site at http://localhost:8080 |
| `npm test` | Runs the test suite (offline) |
| `npm run build` | Regenerates `data.js` and `sitemap.xml`, and stamps asset versions |
| `npm run check` | Build, tests, and a check that generated files are committed (CI runs it) |
| `npm run ingest -- <file>` | Loads a research report into `data/models.json` |
| `npm run guard` | Fails while the data is sample data |

## License

Free to download and use, personally or inside your organization, under the [Solarity AI Use License](LICENSE). Selling, redistributing or publishing modified versions needs written permission from Solarity AI LLC.

The measurements come from the linked benchmarks under their own terms.

---
Made by [Solarity AI](https://solarityai.com) · Always Better.
© 2026 Solarity AI LLC. Solarity AI™ and the Solarity AI logo are trademarks of Solarity AI LLC. Free to use under the [Solarity AI Use License](LICENSE); see [TRADEMARKS.md](TRADEMARKS.md).
