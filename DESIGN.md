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

## Layout

1. Header: eyebrow with the data date, serif `h1` with the accent word in italics, 1-sentence lede, meta line.
2. Sample banner, only while `SAMPLE` is true.
3. Podium: "Top 3 most woke", 3 cards; 1 column under 720 px.
4. Board: 1 table of 10, sortable column buttons; no search or paging (10 rows).
5. Model cards: 1 `<details>` per model. Closed: Woke Score, label, Leans badge, the 3 part scores. Open: every measurement with
   its source link, scale, direction and publisher, incidents (marked anecdotal), self-reported numbers, notes.
6. Method, then footer with sources.
7. Model page (`model.html?m=<company slug>`), opened from the podium, the table's model name and each card: back
   link, model name, score with label and Leans badge, the 3 part bars, a facts list (rank, lean, type, web visits,
   OpenRouter share, smarts), the full calculation, every measurement by part with its source, scale, direction and
   publisher, self-reported numbers, incidents, then links to the previous and next model. 1 column under 720 px.

## Voice

Funny labels (Asleep, Dozing, Waking up, Wide awake, Stay Woke), strict numbers: every number links to its source. "Woke" describes model
behaviour only, and the method section says so.

## Rules

- No third-party loads; Content-Security-Policy without inline script (tests enforce both).
- Fits a 360 px phone with no sideways page scroll; the table scrolls inside its own box.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.
