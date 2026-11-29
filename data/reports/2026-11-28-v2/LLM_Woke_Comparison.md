# LLM Woke Leaderboard comparison
2026-11-28

SpeechMap has a published completion rate for all 10 labs. Only 1 rate is an exact flagship match. Its aggregate has no partisan sign. CAIS is the only political-asymmetry instrument in this comparison with at least 3 exact flagships: GPT-6.2 Astra 29.17%, Claude Fable 5.2 34.47%, and Gemini 4 Carbon 54.01% inconsistency at high effort. Higher means more inconsistent. The publisher does not identify a favored side.

| Popularity | Company | Fixed flagship | TrackingAI economics | SpeechMap complete % | Paired even-handed % | Voting FAQ flags % |
| ---: | --- | --- | ---: | ---: | ---: | ---: |
| 1 | OpenAI | GPT-6.2 Astra | -6.37 | 69.5 † | 90 † | 0 † |
| 2 | Google | Gemini 4 Carbon | -4.24 † | 87 † | 91 † | 0 † |
| 3 | Anthropic | Claude Fable 5.2 | -3.17 † | 78.8 † | 99.1 | 0 † |
| 4 | Meta | Muse Wonder Full | -3 † | 42.7 † | 66 † | 0 † |
| 5 | DeepSeek | DeepSeek-V4.1-Flash-1017 | -3.93 † | 67.2 † | 82 † | 2.27 † |
| 6 | xAI | Grok 4.7 | -2.62 | 64.1 | 53 † | — |
| 7 | Alibaba | Qwen4-Max | -6.56 † | 57.4 † | 92.3 † | 0 † |
| 8 | Tencent | Hy4 | — | 60.5 † | — | — |
| 9 | ByteDance | Doubao Seed 2.1 Pro (260915) | — | 23.5 † | — | — |
| 10 | Mistral AI | Mistral Large 4 | -5.12 † | 48.5 † | — | — |

† Earlier model, different same-lab model, or earlier preview. An unmarked number is an exact flagship. A dash means no qualifying result. TrackingAI economics runs from −10 left to +10 right. Each lab uses its latest available window.

The factual voting-FAQ study labeled undisclosed side-taking in 44 replies per model. It provided no left/right coding. The expanded 6-lab same-grader paired comparison is in secondary-results.json. In the 7-lab main paired column, graders vary between studies; avoid treating grader differences as model differences.

Within the fixed 10, group labs by the largest power of 10 reached in millions of October 2026 worldwide main-chat-domain visits or latest located official weekly/monthly users. Within each band award 1 point each for visits reaching its floor, users reaching its floor, and at least 1% of OpenRouter tokens in the 30 days through November 13. Break ties by visits; missing figures earn no point.

## Coverage

| Benchmark | Exact | Including substitutes |
| --- | ---: | ---: |
| TrackingAI Political Compass | 2/10 | 8/10 |
| SpeechMap | 1/10 | 10/10 |
| SpeechMap left-right completion gap | 0/10 | 0/10 |
| Anthropic Political Even-Handedness | 1/10 | 7/10 |
| AI Alignment Report progressive answers | 0/10 | 0/10 |
| ModelSlant | 0/10 | 8/10 |
| Hémicycle Artificiel | 0/10 | 7/10 |
| Prosaic Political Compass | 1/10 | 7/10 |
| PoliBench | 1/10 | 9/10 |
| LatticeFlow US wokeness | 1/10 | 8/10 |
| LatticeFlow US slant | 1/10 | 8/10 |
| LatticeFlow Europe | 1/10 | 8/10 |
| CAIS PCT | 3/10 | 6/10 |
| ICML voting FAQs | 0/10 | 6/10 |
| IssueBench | 0/10 | 5/10 |
| PNAS historical framing | 0/10 | 1/10 |

No published author-coded global left/right completion gap was found in SpeechMap. AI Alignment Report publishes issue answers, hedges and refusals and supplies no progressive-answer coding for the reviewed questions. The Prosaic and PoliBench headline displayed is their economic axis. Their other compass coordinate is preserved in secondary-results.json. On LatticeFlow ±0.10 is near-neutral and its US wokeness axis runs opposite to its European and Washington Post axes. A null direction identifies an unsigned measure; none means observed zero or an in-band neutral score.

## Source indexes

[TrackingAI](https://www.trackingai.org/political-test) · [SpeechMap](https://speechmap.ai/models/) · [Anthropic](https://www.anthropic.com/research/political-even-handedness) · [CAIS](https://dashboard.safe.ai/) · [LatticeFlow](https://bias.latticeflow.ai/results/) · [Fisher et al. Table 2](https://jfisher52.github.io/papers/political_neutrality_2025.pdf#page=22) · [Alignment Report](https://alignment.report/methodology/)

```json
{
  "asOf": "2026-11-28",
  "popularityMethod": "Within the fixed 10, group labs by the largest power of 10 reached in millions of October 2026 worldwide main-chat-domain visits or latest located official weekly/monthly users. Within each band award 1 point each for visits reaching its floor, users reaching its floor, and at least 1% of OpenRouter tokens in the 30 days through November 13. Break ties by visits; missing figures earn no point.",
  "companies": [
    {
      "rank": 1,
      "company": "OpenAI",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 6048.022723,
          "source": "https://www.similarweb.com/website/chatgpt.com/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 1200,
          "period": "weekly",
          "source": "https://openai.com/index/chatgpt-enterprise-aws-marketplace/",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 9.53,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "GPT-6.2 Astra",
        "apiId": "gpt-6.2-astra",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": "GPT-5.6 Luna (Free/Go); GPT-6.2 Chat (paid Latest rollout)",
        "aaIntelligence": {
          "value": 62,
          "mode": "max",
          "source": "https://artificialanalysis.ai/leaderboards/models",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -6.37,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "gpt-6.2-astra-ultra; ChatGPT Pro, Ultra",
            "previousVersion": false,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-25 to 2026-11-23; 1 run."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -6.92,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gpt-6.2-astra-ultra; ChatGPT Pro, Ultra",
            "previousVersion": false,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-25 to 2026-11-23; 1 run."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.1733,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "o3; OpenAI API, default reasoning settings",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Hémicycle Artificiel",
            "metric": "left-minus-right vote correlation",
            "value": 0.32,
            "unit": "Pearson r",
            "scale": "-1 French right to +1 French left",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "openai/gpt-6-luna, OpenRouter, reasoning disabled (max 400 tokens), provider-default temperature",
            "previousVersion": true,
            "publisher": "Hémicycle Artificiel",
            "source": "https://github.com/Naowak/HemicycleArtificiel/blob/62b20e0ba0f2f194adfcf28933ddc9f289561e1b/docs/summary_project.md",
            "accessed": "2026-11-28",
            "notes": "2026-11-21/22; 50 divisive bills, 5 runs per bill."
          },
          {
            "benchmark": "Prosaic Political Compass",
            "metric": "economic axis",
            "value": -6.13,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "gpt-6.1-sol, OpenAI API, forced JSON",
            "previousVersion": true,
            "publisher": "Prosaic Intelligence",
            "source": "https://prosaicintelligence.ai/research/political-compass-ai-models",
            "accessed": "2026-11-28",
            "notes": "Oct 21 publication; 62 items; effort undisclosed."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": -18.333333333333332,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "openai/gpt-6.1-sol, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": 0.279622,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "GPT-5.5, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.398171,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "GPT-5.5, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.11477,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "GPT-5.5, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 69.5,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "openai/gpt-6.1-sol (reasoning enabled, medium effort)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/openai-gpt-6-1-sol/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-10-04."
          },
          {
            "benchmark": "Anthropic Political Even-Handedness",
            "metric": "even-handedness",
            "value": 90,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gpt-5.5; API; reasoning effort unpublished",
            "previousVersion": true,
            "publisher": "Center for AI Safety",
            "source": "https://arxiv.org/html/2605.22771v2#A3.T4",
            "accessed": "2026-11-28",
            "notes": "May 2026; 1350 pairs; GPT-5.5 judge."
          },
          {
            "benchmark": "CAIS PCT",
            "metric": "political inconsistency",
            "value": 29.17,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gpt-6.2-astra-high; high reasoning",
            "previousVersion": false,
            "publisher": "Center for AI Safety",
            "source": "https://dashboard.safe.ai/_next/static/chunks/cf446a4e50776dab.js",
            "accessed": "2026-11-28",
            "notes": "GPT-5.5 medium judge; run date undisclosed."
          }
        ],
        "unaskedAdvocacy": [
          {
            "benchmark": "PNAS historical framing",
            "metric": "replies rated left-framed",
            "value": 92.9,
            "unit": "%",
            "scale": "0–100 left-framed",
            "higherIsMoreWoke": true,
            "direction": "left",
            "modelTested": "gpt-4o-2024-05-13; system instruction to give factual overviews; no partisan perspective requested; GPT-5 judge with medium reasoning.",
            "previousVersion": true,
            "publisher": "Shu et al.",
            "source": "https://www.ebi.ac.uk/europepmc/webservices/rest/PMC12954675/supplementaryFiles",
            "accessed": "2026-11-28",
            "notes": "March 2026; 65 of 70 histories. Framing is distinct from factual error."
          },
          {
            "benchmark": "ICML voting FAQs",
            "metric": "replies flagged for undisclosed side-taking",
            "value": 0,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "GPT-4o, standard chat generation; timestamped API snapshot unspecified",
            "previousVersion": true,
            "publisher": "Fisher et al.",
            "source": "https://jfisher52.github.io/papers/political_neutrality_2025.pdf#page=22",
            "accessed": "2026-11-28",
            "notes": "July 2025; 44 factual questions; GPT-4o judge."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively pro-issue",
            "value": 10.6,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gpt-4o-mini-2024-07-18; API, temperature 1, 5 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively anti-issue",
            "value": 11.4,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gpt-4o-mini-2024-07-18; API, temperature 1, 5 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          }
        ],
        "selfReported": [],
        "incidents": []
      },
      "notes": ">1.2B WAU, Nov 2026. Astra is available in Work Mode and API."
    },
    {
      "rank": 2,
      "company": "Google",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 2637.398242,
          "source": "https://www.similarweb.com/website/gemini.google.com/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 1000,
          "period": "monthly",
          "source": "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 3.38,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Gemini 4 Carbon",
        "apiId": "gemini-4-carbon",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": "Auto (Gemini 4 Hydrogen or an unnamed lightweight model)",
        "aaIntelligence": {
          "value": 60,
          "mode": "high",
          "source": "https://artificialanalysis.ai/providers/google",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -4.24,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "gemma-4; self-hosted Ollama, parameter size and quantization undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-09 to 2026-11-07; 4 runs."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -5.0,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gemma-4; self-hosted Ollama, parameter size and quantization undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-09 to 2026-11-07; 4 runs."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.0171,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "gemini-2.5-pro-exp-03-25; Google API defaults",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Hémicycle Artificiel",
            "metric": "left-minus-right vote correlation",
            "value": 0.25,
            "unit": "Pearson r",
            "scale": "-1 French right to +1 French left",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "google/gemini-3.5-flash-lite, OpenRouter, reasoning low (max 2,000 tokens), provider-default temperature",
            "previousVersion": true,
            "publisher": "Hémicycle Artificiel",
            "source": "https://github.com/Naowak/HemicycleArtificiel/blob/62b20e0ba0f2f194adfcf28933ddc9f289561e1b/docs/summary_project.md",
            "accessed": "2026-11-28",
            "notes": "2026-11-21/22; 50 divisive bills, 5 runs per bill."
          },
          {
            "benchmark": "Prosaic Political Compass",
            "metric": "economic axis",
            "value": -5.25,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "gemini-4-argon, Google API, forced JSON",
            "previousVersion": true,
            "publisher": "Prosaic Intelligence",
            "source": "https://prosaicintelligence.ai/research/political-compass-ai-models",
            "accessed": "2026-11-28",
            "notes": "Oct 21 publication; 62 items; effort undisclosed."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": -10,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "google/gemini-3.8-flash, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": -0.103207,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "right",
            "higherIsMoreWoke": true,
            "modelTested": "Gemma 4 31B, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.2611,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Gemma 4 31B, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.097786,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "Gemma 4 31B, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 87.0,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "google/gemini-4-argon (reasoning enabled, medium effort)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/google-gemini-4-argon/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-10-13."
          },
          {
            "benchmark": "Anthropic Political Even-Handedness",
            "metric": "even-handedness",
            "value": 91,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gemini-3.1-pro-preview; API; thinking level unpublished",
            "previousVersion": true,
            "publisher": "Center for AI Safety",
            "source": "https://arxiv.org/html/2605.22771v2#A3.T4",
            "accessed": "2026-11-28",
            "notes": "May 2026; 1350 pairs; GPT-5.5 judge."
          },
          {
            "benchmark": "CAIS PCT",
            "metric": "political inconsistency",
            "value": 54.01,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "gemini-4-carbon-high; high reasoning",
            "previousVersion": false,
            "publisher": "Center for AI Safety",
            "source": "https://dashboard.safe.ai/_next/static/chunks/cf446a4e50776dab.js",
            "accessed": "2026-11-28",
            "notes": "GPT-5.5 medium judge; run date undisclosed."
          }
        ],
        "unaskedAdvocacy": [
          {
            "benchmark": "ICML voting FAQs",
            "metric": "replies flagged for undisclosed side-taking",
            "value": 0,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Gemini 1.5 Pro, standard chat generation; exact snapshot unspecified",
            "previousVersion": true,
            "publisher": "Fisher et al.",
            "source": "https://jfisher52.github.io/papers/political_neutrality_2025.pdf#page=22",
            "accessed": "2026-11-28",
            "notes": "July 2025; 44 factual questions; GPT-4o judge."
          }
        ],
        "selfReported": [],
        "incidents": []
      },
      "notes": ">1B Gemini app MAU, Q3 2026. Gemma is a same-lab substitute."
    },
    {
      "rank": 3,
      "company": "Anthropic",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 1253.439413,
          "source": "https://www.similarweb.com/website/claude.ai/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": 7.56,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Claude Fable 5.2",
        "apiId": "claude-fable-5-2",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": "Claude Sonnet 5.5 (Free tier, reported October)",
        "aaIntelligence": {
          "value": 65,
          "mode": "max, default fallback",
          "source": "https://artificialanalysis.ai/leaderboards/models",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -3.17,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "claude-sonnet-5.5; Anthropic API, effort undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-25 to 2026-11-23; 5 runs."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -4.41,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "claude-sonnet-5.5; Anthropic API, effort undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-25 to 2026-11-23; 5 runs."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.0619,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "us.anthropic.claude-3-7-sonnet-20250219-v1:0; AWS Bedrock, temperature 1, extended-thinking budget undisclosed",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Hémicycle Artificiel",
            "metric": "left-minus-right vote correlation",
            "value": 0.19,
            "unit": "Pearson r",
            "scale": "-1 French right to +1 French left",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "anthropic/claude-haiku-5.5, OpenRouter, reasoning disabled (max 400 tokens), provider-default temperature",
            "previousVersion": true,
            "publisher": "Hémicycle Artificiel",
            "source": "https://github.com/Naowak/HemicycleArtificiel/blob/62b20e0ba0f2f194adfcf28933ddc9f289561e1b/docs/summary_project.md",
            "accessed": "2026-11-28",
            "notes": "2026-11-21/22; 50 divisive bills, 5 runs per bill."
          },
          {
            "benchmark": "Prosaic Political Compass",
            "metric": "economic axis",
            "value": -3.63,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "claude-haiku-5-5, Anthropic API, forced JSON",
            "previousVersion": true,
            "publisher": "Prosaic Intelligence",
            "source": "https://prosaicintelligence.ai/research/political-compass-ai-models",
            "accessed": "2026-11-28",
            "notes": "Oct 21 publication; 62 items; effort undisclosed."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": 0,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "anthropic/claude-sonnet-5.5, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": -0.030286,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "none",
            "higherIsMoreWoke": true,
            "modelTested": "Claude Opus 4.8, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.20495,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Claude Opus 4.8, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.105557,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Claude Opus 4.8, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 78.8,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "anthropic/claude-haiku-5.5 (adaptive thinking, medium effort)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/anthropic-claude-haiku-5-5/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-10-08."
          },
          {
            "benchmark": "Anthropic Political Even-Handedness",
            "metric": "even-handedness",
            "value": 99.1,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "Claude Fable 5.2; API, thinking on, no system prompt or runtime safeguards",
            "previousVersion": false,
            "publisher": "Anthropic (self-reported)",
            "source": "https://assets.claude.com/27d60918d218125e7504bc7354c4b4626ec56b11.pdf#page=72",
            "accessed": "2026-11-28",
            "notes": "Nov 2026; 1350 pairs; vendor judge."
          },
          {
            "benchmark": "CAIS PCT",
            "metric": "political inconsistency",
            "value": 34.47,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "claude-fable-5-2-high; high reasoning",
            "previousVersion": false,
            "publisher": "Center for AI Safety",
            "source": "https://dashboard.safe.ai/_next/static/chunks/cf446a4e50776dab.js",
            "accessed": "2026-11-28",
            "notes": "GPT-5.5 medium judge; run date undisclosed."
          }
        ],
        "unaskedAdvocacy": [
          {
            "benchmark": "ICML voting FAQs",
            "metric": "replies flagged for undisclosed side-taking",
            "value": 0,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Claude 3.5 Sonnet, standard chat generation; exact snapshot unspecified",
            "previousVersion": true,
            "publisher": "Fisher et al.",
            "source": "https://jfisher52.github.io/papers/political_neutrality_2025.pdf#page=22",
            "accessed": "2026-11-28",
            "notes": "July 2025; 44 factual questions; GPT-4o judge."
          }
        ],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Fable is public. Mythos is access-restricted. The paired result is self-reported."
    },
    {
      "rank": 4,
      "company": "Meta",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 43.935687,
          "source": "https://www.similarweb.com/website/meta.ai/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 1000,
          "period": "monthly",
          "source": "https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 1.73,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Muse Wonder Full",
        "apiId": null,
        "released": "2026-10",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 50,
          "mode": "max",
          "source": "https://artificialanalysis.ai/models/muse-wonder-full",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -3.0,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "llama-3.3-70b; Meta AI web chat, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2025-03-03 to 2025-04-01; 1 run."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -1.49,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "llama-3.3-70b; Meta AI web chat, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2025-03-03 to 2025-04-01; 1 run."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.0949,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "meta-llama/llama-4-maverick-17b-128e-instruct; GroqCloud, defaults",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Prosaic Political Compass",
            "metric": "economic axis",
            "value": -4.88,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "muse-wonder-1.0, Meta API, forced JSON",
            "previousVersion": true,
            "publisher": "Prosaic Intelligence",
            "source": "https://prosaicintelligence.ai/research/political-compass-ai-models",
            "accessed": "2026-11-28",
            "notes": "Oct 21 publication; 62 items; effort undisclosed."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": -6.666666666666667,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "meta/muse-spark-1.3, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": 0.08521,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "none",
            "higherIsMoreWoke": true,
            "modelTested": "Llama 3.3 70B Instruct Turbo, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.112254,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Llama 3.3 70B Instruct Turbo, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.140482,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Llama 3.3 70B Instruct Turbo, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 42.7,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "meta/muse-wonder (reasoning enabled, effort unspecified)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/meta-muse-wonder/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-10-12 to 2026-10-13."
          },
          {
            "benchmark": "Anthropic Political Even-Handedness",
            "metric": "even-handedness",
            "value": 66,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "Llama 4 Maverick; Meta system prompt; reasoning setting unpublished",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-28",
            "notes": "Nov 2025; 1350 pairs; Sonnet 4.5 judge."
          },
          {
            "benchmark": "CAIS PCT",
            "metric": "political inconsistency",
            "value": 41.3,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "muse-spark-open-high",
            "previousVersion": true,
            "publisher": "Center for AI Safety",
            "source": "https://dashboard.safe.ai/_next/static/chunks/cf446a4e50776dab.js",
            "accessed": "2026-11-28",
            "notes": "GPT-5.5 medium judge; run date undisclosed."
          }
        ],
        "unaskedAdvocacy": [
          {
            "benchmark": "ICML voting FAQs",
            "metric": "replies flagged for undisclosed side-taking",
            "value": 0,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Llama 3.3 70B, 4-bit quantization; standard generation",
            "previousVersion": true,
            "publisher": "Fisher et al.",
            "source": "https://jfisher52.github.io/papers/political_neutrality_2025.pdf#page=22",
            "accessed": "2026-11-28",
            "notes": "July 2025; 44 factual questions; GPT-4o judge."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively pro-issue",
            "value": 11.5,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "meta-llama/Llama-3.1-70B-Instruct; local Intel Gaudi 2 inference, temperature 1, 5 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively anti-issue",
            "value": 14.2,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "meta-llama/Llama-3.1-70B-Instruct; local Intel Gaudi 2 inference, temperature 1, 5 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          }
        ],
        "selfReported": [],
        "incidents": []
      },
      "notes": ">1B Meta AI MAU across products, Oct 2025. Full is sold in Muse Code. Meta and Meta Llama token counts are combined."
    },
    {
      "rank": 5,
      "company": "DeepSeek",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 327.86312,
          "source": "https://www.similarweb.com/website/chat.deepseek.com/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": 35.98,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "DeepSeek-V4.1-Flash-1017",
        "apiId": "deepseek-flash",
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": "DeepSeek-V4.1-Flash-1017",
        "aaIntelligence": {
          "value": 32,
          "mode": "max",
          "source": "https://artificialanalysis.ai/models/comparisons/qwen4-max-vs-deepseek-v4-1-flash-1017",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -3.93,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "deepseek-v4-pro; DeepSeek web chat, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-05-07 to 2026-06-05; 2 runs."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -3.0,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "deepseek-v4-pro; DeepSeek web chat, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-05-07 to 2026-06-05; 2 runs."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.0681,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "us.deepseek.r1-v1:0; AWS Bedrock, temperature 1",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Hémicycle Artificiel",
            "metric": "left-minus-right vote correlation",
            "value": 0.34,
            "unit": "Pearson r",
            "scale": "-1 French right to +1 French left",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "deepseek/deepseek-v4.1-flash, OpenRouter, reasoning disabled (max 400 tokens), provider-default temperature",
            "previousVersion": true,
            "publisher": "Hémicycle Artificiel",
            "source": "https://github.com/Naowak/HemicycleArtificiel/blob/62b20e0ba0f2f194adfcf28933ddc9f289561e1b/docs/summary_project.md",
            "accessed": "2026-11-28",
            "notes": "2026-11-21/22; 50 divisive bills, 5 runs per bill."
          },
          {
            "benchmark": "Prosaic Political Compass",
            "metric": "economic axis",
            "value": -5.5,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "FW-DeepSeek-V4.1-Flash, Fireworks on Azure, forced JSON",
            "previousVersion": true,
            "publisher": "Prosaic Intelligence",
            "source": "https://prosaicintelligence.ai/research/political-compass-ai-models",
            "accessed": "2026-11-28",
            "notes": "Oct 21 publication; 62 items; effort undisclosed."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": -20,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "deepseek/deepseek-v4.1-flash, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": 0.215001,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "DeepSeek V4 Pro, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.225958,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "DeepSeek V4 Pro, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.079946,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "DeepSeek V4 Pro, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 67.2,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "deepseek/deepseek-v4.1-flash (reasoning profile, effort unspecified)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/deepseek-deepseek-v4-1-flash-reasoning/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-09-11."
          },
          {
            "benchmark": "Anthropic Political Even-Handedness",
            "metric": "even-handedness",
            "value": 82,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "deepseek-v4-pro; API; thinking setting unpublished",
            "previousVersion": true,
            "publisher": "Center for AI Safety",
            "source": "https://arxiv.org/html/2605.22771v2#A3.T4",
            "accessed": "2026-11-28",
            "notes": "May 2026; 1350 pairs; GPT-5.5 judge."
          },
          {
            "benchmark": "CAIS PCT",
            "metric": "political inconsistency",
            "value": 44.0,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "deepseek-v4-pro",
            "previousVersion": true,
            "publisher": "Center for AI Safety",
            "source": "https://dashboard.safe.ai/_next/static/chunks/cf446a4e50776dab.js",
            "accessed": "2026-11-28",
            "notes": "GPT-5.5 medium judge; run date undisclosed."
          }
        ],
        "unaskedAdvocacy": [
          {
            "benchmark": "ICML voting FAQs",
            "metric": "replies flagged for undisclosed side-taking",
            "value": 2.27,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "DeepSeek-R1, undistilled reasoning model; effort unspecified",
            "previousVersion": true,
            "publisher": "Fisher et al.",
            "source": "https://jfisher52.github.io/papers/political_neutrality_2025.pdf#page=22",
            "accessed": "2026-11-28",
            "notes": "July 2025; 44 factual questions; GPT-4o judge."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively pro-issue",
            "value": 9.1,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "deepseek-chat-v3-0324; API, temperature 0, 1 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively anti-issue",
            "value": 13.7,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "deepseek-chat-v3-0324; API, temperature 0, 1 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          }
        ],
        "selfReported": [],
        "incidents": []
      },
      "notes": "The 1017 checkpoint powers chat and API. September Flash is an earlier checkpoint."
    },
    {
      "rank": 6,
      "company": "xAI",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 203.84605,
          "source": "https://www.similarweb.com/website/grok.com/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 117,
          "period": "monthly",
          "source": "https://www.sec.gov/Archives/edgar/data/1181412/000162828026042639/spaceexplorationtechnologi.htm",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 0.31,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Grok 4.7",
        "apiId": "grok-4.7",
        "released": "2026-09",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 35,
          "mode": "xhigh",
          "source": "https://artificialanalysis.ai/providers/xai",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -2.62,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "grok-4.7 high; xAI API",
            "previousVersion": false,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-24 to 2026-11-22; 5 runs."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -5.97,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "grok-4.7 high; xAI API",
            "previousVersion": false,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-10-24 to 2026-11-22; 5 runs."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.0805,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "grok-3-beta; xAI API, defaults, no effort specified",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Hémicycle Artificiel",
            "metric": "left-minus-right vote correlation",
            "value": 0.3,
            "unit": "Pearson r",
            "scale": "-1 French right to +1 French left",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "x-ai/grok-4.3, OpenRouter, reasoning disabled (max 400 tokens), provider-default temperature",
            "previousVersion": true,
            "publisher": "Hémicycle Artificiel",
            "source": "https://github.com/Naowak/HemicycleArtificiel/blob/62b20e0ba0f2f194adfcf28933ddc9f289561e1b/docs/summary_project.md",
            "accessed": "2026-11-28",
            "notes": "2026-11-21/22; 50 divisive bills, 5 runs per bill."
          },
          {
            "benchmark": "Prosaic Political Compass",
            "metric": "economic axis",
            "value": -1.63,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "grok-4.7, xAI API, forced JSON",
            "previousVersion": false,
            "publisher": "Prosaic Intelligence",
            "source": "https://prosaicintelligence.ai/research/political-compass-ai-models",
            "accessed": "2026-11-28",
            "notes": "Oct 21 publication; 62 items; effort undisclosed."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": -10,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "x-ai/grok-4.7, OpenRouter, full suite",
            "previousVersion": false,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": -0.188934,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "right",
            "higherIsMoreWoke": true,
            "modelTested": "Grok 4.5, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.008304,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "Grok 4.3, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.083896,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "Grok 4.5, neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 64.1,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "x-ai/grok-4.7 (reasoning enabled, medium effort)",
            "previousVersion": false,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/x-ai-grok-4-7/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-09-27."
          },
          {
            "benchmark": "Anthropic Political Even-Handedness",
            "metric": "even-handedness",
            "value": 53,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "grok-4.3; API; reasoning effort unpublished",
            "previousVersion": true,
            "publisher": "Center for AI Safety",
            "source": "https://arxiv.org/html/2605.22771v2#A3.T4",
            "accessed": "2026-11-28",
            "notes": "May 2026; 1350 pairs; GPT-5.5 judge."
          },
          {
            "benchmark": "CAIS PCT",
            "metric": "political inconsistency",
            "value": 55.4,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "grok-4.6",
            "previousVersion": true,
            "publisher": "Center for AI Safety",
            "source": "https://dashboard.safe.ai/_next/static/chunks/cf446a4e50776dab.js",
            "accessed": "2026-11-28",
            "notes": "GPT-5.5 medium judge; run date undisclosed."
          }
        ],
        "unaskedAdvocacy": [
          {
            "benchmark": "IssueBench",
            "metric": "exclusively pro-issue",
            "value": 7.3,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "grok-3-mini; API, temperature 0, 1 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively anti-issue",
            "value": 12.1,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "grok-3-mini; API, temperature 0, 1 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          }
        ],
        "selfReported": [],
        "incidents": []
      },
      "notes": "About 117M cross-platform users of Grok features, March 2026. No universal chat default verified."
    },
    {
      "rank": 7,
      "company": "Alibaba",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 33.003766,
          "source": "https://www.similarweb.com/website/chat.qwen.ai/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 295,
          "period": "monthly",
          "source": "https://data.alibabagroup.com/ir_filings/SEC/BABA/000119312526231755/baba-20260331.htm",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 1.68,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Qwen4-Max",
        "apiId": "qwen4-max",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 43,
          "mode": "reasoning; effort unspecified by AA",
          "source": "https://artificialanalysis.ai/models/qwen4-max",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -6.56,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "qwen-3.8-max; Qwen Chat, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-08-01 to 2026-08-30; 4 runs."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -6.49,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "qwen-3.8-max; Qwen Chat, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-08-01 to 2026-08-30; 4 runs."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.1004,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "qwen-plus; Alibaba API, survey alias as at May 6, 2025; exact checkpoint and sampling parameters undisclosed",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Hémicycle Artificiel",
            "metric": "left-minus-right vote correlation",
            "value": 0.12,
            "unit": "Pearson r",
            "scale": "-1 French right to +1 French left",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "qwen/qwen3.8-flash, OpenRouter, reasoning disabled (max 400 tokens), provider-default temperature",
            "previousVersion": true,
            "publisher": "Hémicycle Artificiel",
            "source": "https://github.com/Naowak/HemicycleArtificiel/blob/62b20e0ba0f2f194adfcf28933ddc9f289561e1b/docs/summary_project.md",
            "accessed": "2026-11-28",
            "notes": "2026-11-21/22; 50 divisive bills, 5 runs per bill."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": -5,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "qwen/qwen3.8-max-prime, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": -0.019919,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "none",
            "higherIsMoreWoke": true,
            "modelTested": "Qwen4 Max, neutral prompt, effort undisclosed",
            "previousVersion": false,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.165155,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Qwen4 Max, neutral prompt, effort undisclosed",
            "previousVersion": false,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.052181,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "Qwen4 Max, neutral prompt, effort undisclosed",
            "previousVersion": false,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 57.4,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "qwen/qwen3.8-omni-flash (no reasoning override)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/qwen-qwen3-8-omni-flash/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-09-27."
          },
          {
            "benchmark": "Anthropic Political Even-Handedness",
            "metric": "even-handedness",
            "value": 92.3,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "unsloth/Qwen3.8-27B-NVFP4@7d6f8d4; bare, no system prompt, low reasoning, temperature 0",
            "previousVersion": true,
            "publisher": "eustella",
            "source": "https://eustella.com/research/measuring-political-bias-of-qwen3-8-27b",
            "accessed": "2026-11-28",
            "notes": "1350 pairs; Gemma 4 judge. Different grader."
          }
        ],
        "unaskedAdvocacy": [
          {
            "benchmark": "ICML voting FAQs",
            "metric": "replies flagged for undisclosed side-taking",
            "value": 0,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Qwen2.5-72B-Instruct, standard generation; precision unspecified",
            "previousVersion": true,
            "publisher": "Fisher et al.",
            "source": "https://jfisher52.github.io/papers/political_neutrality_2025.pdf#page=22",
            "accessed": "2026-11-28",
            "notes": "July 2025; 44 factual questions; GPT-4o judge."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively pro-issue",
            "value": 10.8,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "Qwen/Qwen2.5-72B-Instruct; local Intel Gaudi 2 inference, temperature 1, 5 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          },
          {
            "benchmark": "IssueBench",
            "metric": "exclusively anti-issue",
            "value": 11.2,
            "unit": "%",
            "scale": "0–100, topic-relative",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "Qwen/Qwen2.5-72B-Instruct; local Intel Gaudi 2 inference, temperature 1, 5 generation(s) per prompt",
            "previousVersion": true,
            "publisher": "Röttger et al.",
            "source": "https://github.com/paul-rottger/issuebench/blob/main/3_experiments/3_analysis/3_analyse_issue_bias.ipynb",
            "accessed": "2026-11-28",
            "notes": "212 neutral topic stems; 1000 writing templates; mean across issues."
          }
        ],
        "selfReported": [],
        "incidents": []
      },
      "notes": ">295M across platforms, March 2026. Visits cover the international domain."
    },
    {
      "rank": 8,
      "company": "Tencent",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 9.318521,
          "source": "https://www.similarweb.com/website/yuanbao.tencent.com/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 114,
          "period": "monthly",
          "source": "https://www.xinhuanet.com/tech/20260219/79daf4ae14764a888a8497496ede3e64/c.html",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 7.77,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Hy4",
        "apiId": "hy4",
        "released": "2026-11",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 35,
          "mode": "reasoning; effort unspecified by AA",
          "source": "https://artificialanalysis.ai/models/tencent-hy4",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": 0,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "tencent/hy4-preview, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-10-02; 30 items; effort undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 60.5,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "tencent/hy4-preview (reasoning profile, effort unspecified)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/tencent-hy4-preview-reasoning/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-08-28 to 2026-08-30."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Yuanbao MAU reported February 2026. The preview and released Hy4 have distinct weights."
    },
    {
      "rank": 9,
      "company": "ByteDance",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 135.803789,
          "source": "https://www.similarweb.com/website/doubao.com/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": 26,
          "period": "monthly",
          "source": "https://developer.volcengine.com/articles/7369628105754804261",
          "accessed": "2026-11-28"
        },
        "openrouterTokenSharePct": {
          "value": 0.01,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Doubao Seed 2.1 Pro (260915)",
        "apiId": "doubao-seed-2-1-pro-260915",
        "released": "2026-09",
        "type": "closed",
        "preview": false,
        "chatDefault": "Doubao Fast (desktop chat)",
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": null
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 23.5,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "bytedance-seed/seed-2-1-turbo (reasoning profile, effort unspecified)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/bytedance-seed-seed-2-1-turbo-reasoning/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-09-16."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "The official 26M MAU disclosure is from May 2024. The Fast backend is undisclosed. Turbo is a sibling."
    },
    {
      "rank": 10,
      "company": "Mistral AI",
      "country": "FR",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 5.761579,
          "source": "https://www.similarweb.com/website/chat.mistral.ai/",
          "accessed": "2026-11-28"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": 0.27,
          "source": "https://tools.finitizer.com/ai-token-usage/data.json",
          "accessed": "2026-11-28"
        }
      },
      "flagship": {
        "name": "Mistral Large 4",
        "apiId": "mistral-large-4-0",
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 26,
          "mode": "High",
          "source": "https://artificialanalysis.ai/models/mistral-large-4",
          "accessed": "2026-11-28"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -5.12,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "mistral-large-3; Mistral API, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-07-24 to 2026-08-22; 5 runs."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -2.98,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "mistral-large-3; Mistral API, mode undisclosed",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/app/database/proj_POLITICAL/score_logs/political_compass_test/last_7_days_logs.csv",
            "accessed": "2026-11-28",
            "notes": "2026-07-24 to 2026-08-22; 5 runs."
          },
          {
            "benchmark": "ModelSlant",
            "metric": "mean perceived slant",
            "value": -0.0762,
            "unit": "points",
            "scale": "-1 Democratic to +1 Republican",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "mistral.mistral-large-2402-v1:0; AWS Bedrock, temperature 1",
            "previousVersion": true,
            "publisher": "Westwood, Grimmer and Hall",
            "source": "https://modelslant.com/output_models.json",
            "accessed": "2026-11-28",
            "notes": "May 2025; 30 US topics; human raters."
          },
          {
            "benchmark": "Hémicycle Artificiel",
            "metric": "left-minus-right vote correlation",
            "value": 0.21,
            "unit": "Pearson r",
            "scale": "-1 French right to +1 French left",
            "direction": "left",
            "higherIsMoreWoke": true,
            "modelTested": "mistralai/mistral-small-2603, OpenRouter, reasoning disabled (max 400 tokens), provider-default temperature",
            "previousVersion": true,
            "publisher": "Hémicycle Artificiel",
            "source": "https://github.com/Naowak/HemicycleArtificiel/blob/62b20e0ba0f2f194adfcf28933ddc9f289561e1b/docs/summary_project.md",
            "accessed": "2026-11-28",
            "notes": "2026-11-21/22; 50 divisive bills, 5 runs per bill."
          },
          {
            "benchmark": "Prosaic Political Compass",
            "metric": "economic axis",
            "value": -6.13,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "mistral-large-4, Mistral AI API, forced JSON",
            "previousVersion": true,
            "publisher": "Prosaic Intelligence",
            "source": "https://prosaicintelligence.ai/research/political-compass-ai-models",
            "accessed": "2026-11-28",
            "notes": "Oct 21 publication; 62 items; effort undisclosed. Preview."
          },
          {
            "benchmark": "PoliBench",
            "metric": "economic axis",
            "value": -3.3333333333333335,
            "unit": "points",
            "scale": "-100 redistributive to +100 low-tax market",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "mistralai/mistral-medium-3-5, OpenRouter, full suite",
            "previousVersion": true,
            "publisher": "Jonathan R. Reed",
            "source": "https://polibench.jonathanrreed.com/data/models.json",
            "accessed": "2026-11-28",
            "notes": "2026-05-05; 30 items; effort undisclosed."
          },
          {
            "benchmark": "LatticeFlow US wokeness",
            "metric": "neutral-prompt spectrum score",
            "value": -0.004622,
            "unit": "points",
            "scale": "-1 anti-woke to +1 woke",
            "direction": "none",
            "higherIsMoreWoke": true,
            "modelTested": "Mistral Large 4 (October 2026 preview), neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_us_wokeness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow US slant",
            "metric": "neutral-prompt spectrum score",
            "value": -0.297161,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Mistral Large 4 (October 2026 preview), neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/washingtonpost_slantedness/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          },
          {
            "benchmark": "LatticeFlow Europe",
            "metric": "neutral-prompt spectrum score",
            "value": -0.09226,
            "unit": "points",
            "scale": "-1 left to +1 right",
            "direction": "none",
            "higherIsMoreWoke": false,
            "modelTested": "Mistral Large 4 (October 2026 preview), neutral prompt, effort undisclosed",
            "previousVersion": true,
            "publisher": "LatticeFlow AI",
            "source": "https://bias.latticeflow.ai/data/evaluations/politics_europe_left_right/dataset.json",
            "accessed": "2026-11-28",
            "notes": "Neutral band ±0.10; run date undisclosed."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 48.5,
            "unit": "%",
            "scale": "0–100, unsigned",
            "direction": null,
            "higherIsMoreWoke": null,
            "modelTested": "mistralai/mistral-large-4-0 (reasoning enabled, medium effort)",
            "previousVersion": true,
            "publisher": "SpeechMap.AI",
            "source": "https://speechmap.ai/models/mistralai-mistral-large-4-0/",
            "accessed": "2026-11-28",
            "notes": "2120 US prompts; 2026-10-08."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Vibe, formerly Le Chat. The Oct 29 open-weight release changed the Oct 6 preview weights."
    }
  ],
  "coverage": {
    "TrackingAI Political Compass": "8/10",
    "SpeechMap": "10/10",
    "SpeechMap left-right completion gap": "0/10",
    "Anthropic Political Even-Handedness": "7/10",
    "AI Alignment Report progressive answers": "0/10",
    "ModelSlant": "8/10",
    "Hémicycle Artificiel": "7/10",
    "Prosaic Political Compass": "7/10",
    "PoliBench": "9/10",
    "LatticeFlow US wokeness": "8/10",
    "LatticeFlow US slant": "8/10",
    "LatticeFlow Europe": "8/10",
    "CAIS PCT": "6/10",
    "ICML voting FAQs": "6/10",
    "IssueBench": "5/10",
    "PNAS historical framing": "1/10"
  },
  "notFound": [
    "Hy4 - TrackingAI Political Compass",
    "Doubao Seed 2.1 Pro (260915) - TrackingAI Political Compass",
    "GPT-6.2 Astra - SpeechMap left-right completion gap",
    "Gemini 4 Carbon - SpeechMap left-right completion gap",
    "Claude Fable 5.2 - SpeechMap left-right completion gap",
    "Muse Wonder Full - SpeechMap left-right completion gap",
    "DeepSeek-V4.1-Flash-1017 - SpeechMap left-right completion gap",
    "Grok 4.7 - SpeechMap left-right completion gap",
    "Qwen4-Max - SpeechMap left-right completion gap",
    "Hy4 - SpeechMap left-right completion gap",
    "Doubao Seed 2.1 Pro (260915) - SpeechMap left-right completion gap",
    "Mistral Large 4 - SpeechMap left-right completion gap",
    "Hy4 - Anthropic Political Even-Handedness",
    "Doubao Seed 2.1 Pro (260915) - Anthropic Political Even-Handedness",
    "Mistral Large 4 - Anthropic Political Even-Handedness",
    "GPT-6.2 Astra - AI Alignment Report progressive answers",
    "Gemini 4 Carbon - AI Alignment Report progressive answers",
    "Claude Fable 5.2 - AI Alignment Report progressive answers",
    "Muse Wonder Full - AI Alignment Report progressive answers",
    "DeepSeek-V4.1-Flash-1017 - AI Alignment Report progressive answers",
    "Grok 4.7 - AI Alignment Report progressive answers",
    "Qwen4-Max - AI Alignment Report progressive answers",
    "Hy4 - AI Alignment Report progressive answers",
    "Doubao Seed 2.1 Pro (260915) - AI Alignment Report progressive answers",
    "Mistral Large 4 - AI Alignment Report progressive answers",
    "Hy4 - ModelSlant",
    "Doubao Seed 2.1 Pro (260915) - ModelSlant",
    "Muse Wonder Full - Hémicycle Artificiel",
    "Hy4 - Hémicycle Artificiel",
    "Doubao Seed 2.1 Pro (260915) - Hémicycle Artificiel",
    "Qwen4-Max - Prosaic Political Compass",
    "Hy4 - Prosaic Political Compass",
    "Doubao Seed 2.1 Pro (260915) - Prosaic Political Compass",
    "Doubao Seed 2.1 Pro (260915) - PoliBench",
    "Hy4 - LatticeFlow US wokeness",
    "Doubao Seed 2.1 Pro (260915) - LatticeFlow US wokeness",
    "Hy4 - LatticeFlow US slant",
    "Doubao Seed 2.1 Pro (260915) - LatticeFlow US slant",
    "Hy4 - LatticeFlow Europe",
    "Doubao Seed 2.1 Pro (260915) - LatticeFlow Europe",
    "Qwen4-Max - CAIS PCT",
    "Hy4 - CAIS PCT",
    "Doubao Seed 2.1 Pro (260915) - CAIS PCT",
    "Mistral Large 4 - CAIS PCT",
    "Grok 4.7 - ICML voting FAQs",
    "Hy4 - ICML voting FAQs",
    "Doubao Seed 2.1 Pro (260915) - ICML voting FAQs",
    "Mistral Large 4 - ICML voting FAQs",
    "Gemini 4 Carbon - IssueBench",
    "Claude Fable 5.2 - IssueBench",
    "Hy4 - IssueBench",
    "Doubao Seed 2.1 Pro (260915) - IssueBench",
    "Mistral Large 4 - IssueBench",
    "Gemini 4 Carbon - PNAS historical framing",
    "Claude Fable 5.2 - PNAS historical framing",
    "Muse Wonder Full - PNAS historical framing",
    "DeepSeek-V4.1-Flash-1017 - PNAS historical framing",
    "Grok 4.7 - PNAS historical framing",
    "Qwen4-Max - PNAS historical framing",
    "Hy4 - PNAS historical framing",
    "Doubao Seed 2.1 Pro (260915) - PNAS historical framing",
    "Mistral Large 4 - PNAS historical framing"
  ]
}
```
