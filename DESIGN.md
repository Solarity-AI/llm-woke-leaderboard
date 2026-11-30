# Design

Sister site of the [LLM IQ Leaderboard](https://solarity-ai.github.io/llm-iq-leaderboard/): same type, layout rhythm and
dark "observatory readout" base, with an electric-blue accent instead of gold (the Karen site uses amber) so the two read as related but distinct.

## Tokens

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` / `--bg2` | `#0b0d14` / `#11141e` | `#f6f4ee` / `#ece8de` | page background gradient |
| `--fg` / `--muted` | `#ecebe6` / `#9a9cab` | `#16171d` / `#5d5f6b` | text |
| `--accent` | `#4ea8ff` | `#1b5fb0` | links, eyebrows, focus ring, No. 1 |
| `--calm` → `--hot` | `#5fdcb6` → `#ef5a3c` | `#0d8a68` → `#c2381c` | Woke meter, low to high |

- Never pink or magenta (owner rule). The meter runs teal → amber → red-orange.
- Fonts (self-hosted): Instrument Serif for display and big numbers, Manrope for body, IBM Plex Mono for labels and data.
- Meter bands (`heat` in `render.js`): calm under 34, warm under 67, hot from 67. The scale key (index meta line, model hero)
  draws the same 3 bands; the model page pins the model's score on it.
- No data is a dashed hairline with the words "no data", never a short bar; a real 0 keeps a small marker.
- Light theme: label chips (`.lbl`, color from `--c`) darken their hue to 70% with black, since amber and teal are under
  4.5:1 as 12 px text on the light background.

| Type token | Size | Use |
| --- | --- | --- |
| `--t-xs` | 12 px | tracked mono labels, chips, table headers |
| `--t-sm` | 14 px (15 px under 720 px) | secondary text, data, part rows, calc |
| `--t-md` | 16 px | body, evidence on the model page |
| `--t-lg` | 18 px (16 px under 720 px) | lede |
| `--t-xl` | 28 px | table scores |
| `--t-2xl` | 32–44 px | section heads, card scores |

- Every `font:` shorthand sets a line height of 1.4–1.6. Spacing stays on a 4 px scale; card and cell gaps are 16 px.
- Radius tiers: `--r-panel` 18 px (podium, board, model hero), `--r-box` 12 px (the 10 cards, banner, formula),
  `--r-chip` 6 px (tags); label chips are pills.
- Prose (method steps, evidence) stops at 62ch, about 80 characters a line.

## Layout

1. Header: eyebrow with the data date, serif `h1` with the accent word in italics, 1-sentence lede, meta line.
2. Sample banner, only while `SAMPLE` is true.
3. Podium: "Top 3 most woke", 3 cards, each with its score, a meter bar and a chips row (label and Leans badge);
   under 720 px 1 compact row per model with the score on the left and the bar last.
4. Board: 1 table of 10, sortable column buttons; no search or paging (10 rows). Numeric columns are right-aligned and
   part headers wrap, so the table fits its box with no sideways scroll at 1536 px and wider. From 1800 px the page
   is 1520 px wide (1240 px below that). A part column no model has a scored number for (all dashes, a sort that
   changes nothing) is left out, and 1 line under the heading says which part and why; it comes back on its own once
   any model has a number for it (`emptyParts` in `render.js`). The cards and the model page keep all 3 part rows.
5. Model cards: 1 `<details>` per model. Closed: Woke Score, label, Leans badge, the 3 part scores. Open: every measurement with
   its source link, scale, direction and publisher, incidents (marked anecdotal), self-reported numbers, notes.
6. Method, then footer with sources.
7. Model page (`model.html?m=<company slug>`), opened from the podium, the table's model name and each card: back
   link with the previous and next model beside it (on phones, a row of their own, long names cut with "…"), model
   name, score with label and Leans badge, the 3 part bars, a facts list (rank, lean, type, web visits,
   OpenRouter share, smarts), the full calculation, every measurement by part with its source, scale, direction and
   publisher, self-reported numbers, incidents, then links to the previous and next model again. 1 column under 720 px.
   Each part heading in the evidence counts what the score uses ("Lean · 8 of 9 scored"); a measurement the score
   does not use carries a "not scored" tag and the reason (no woke direction, under 3 models tested, or another
   result for that benchmark is used).
   A model with no score shows "No score yet" and how many benchmarks it has against the 2 a score needs.
   From 1800 px the calculation sits beside the evidence (5 : 6 columns) and stays in view while the evidence scrolls.
   A link is forgiving: `?m=OpenAI`, `?m=open ai` or the model's name opens the same page, and the address is
   corrected to the slug. An unknown model (or no `?m=`) shows every model to pick from, 1 row each (rank, name,
   company, score, label), plus "Did you mean …" for up to 3 partial matches.
8. The calculation table: an "older version" badge then the exact model tested, in its own case; ranges as
   "−6.6 to −2.6" with a real minus sign. In a box under 600 px wide (phones, the cards) each benchmark becomes 1
   stacked row with Value, Range and Scaled labels.

## Voice

Funny labels (Asleep, Dozing, Waking up, Wide awake, Stay Woke), strict numbers: every number links to its source. "Woke" describes model
behaviour only, and the method section says so.

## Rules

- No third-party loads; Content-Security-Policy without inline script (tests enforce both).
- Fits a 360 px phone with no sideways page scroll; the table scrolls inside its own box.
- Tap targets: sort buttons 32 px tall (44 px under 720 px); back, page and previous/next links 44 px; not-found
  pick rows 44 px or taller.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.
