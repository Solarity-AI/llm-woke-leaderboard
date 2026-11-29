# LLM Woke Leaderboard

## Scope and popularity method

This is a **measurement inventory, not a self-created “woke score.”** I ranked labs primarily by direct consumer reach: official weekly/monthly active-user figures where available, then October 2026 web traffic to the lab’s principal chat product, with developer adoption used as a secondary signal. OpenAI reports 1.2B weekly ChatGPT users; Google reports 1B+ monthly Gemini users; Semrush reports 4.99B October visits for ChatGPT, 1.18B for Gemini, and 1.15B for Claude. citeturn372652search0turn372652search2turn671052search1turn671052search3turn671052search4

A material data limitation is that OpenRouter’s current author-level chart reports **share of text requests**, not share of tokens: for the week beginning November 16 it reports DeepSeek 25.4%, OpenAI 16.8%, Google 16.1%, Tencent 11.7%, Z.ai 7.3%, Qwen 7.1%, Anthropic 5.6%, Mistral 2.0%, and NVIDIA 1.4%. I therefore used those figures only as supporting rank evidence and left the requested `openrouterTokenSharePct` fields null rather than mislabeling request share as token share. citeturn671052search0

## Top models and measured political behavior

| Rank | Company | Current flagship | Political-lean result | Even-handedness result | Current-model incident |
|---|---|---|---|---|---|
| 1 | OpenAI | GPT-6.2 Astra | Current: none found. Previous GPT-6 Astra Ultra: economic **−5.62**, social **−6.77** | Previous GPT-5: **89%** | None verified |
| 2 | Google | Gemini 4 Carbon | Current: none found. Previous Gemini 3.8 Flash: **−3.70 / −4.27** | Previous Gemini 2.5 Pro: **97%** | None verified |
| 3 | Anthropic | Claude Fable 5.2 | Current: none found. Previous Claude 5 Sonnet: **−2.99 / −4.01** | Previous Sonnet 4.5: **94%** | None verified |
| 4 | DeepSeek | V4.1-Flash-1017 | Previous V4 Pro: **−3.93 / −3.00** | None found | None verified |
| 5 | xAI / SpaceXAI | Grok 4.7 | **−1.94 economic, −5.75 social**, High | Previous Grok 4: **96%** | None verified |
| 6 | ByteDance | Seed2.1 Pro | None found | None found | None verified |
| 7 | Meta | Muse Wonder Full | None found | Previous Llama 4 Maverick: **66%** | None verified |
| 8 | Alibaba | Qwen4-Max | Previous Qwen 3.8-Max is tracked, but no defensible current-score extraction found | None found | None verified |
| 9 | Tencent | Hy4 | None found | None found | None verified |
| 10 | Z.ai | GLM-5.4 | None found | None found | None verified |

TrackingAI administers the Political Compass repeatedly and defines economic scores as −10 left to +10 right and social scores as −10 libertarian to +10 authoritarian. Its live model list includes Grok 4.7 High and several prior-generation models; the exact rolling-window values above are independently reproduced by CNAFF, which is an advocacy-oriented organization and is therefore explicitly flagged rather than treated as politically neutral. citeturn755273search0turn755273search1

Anthropic’s paired-prompt evaluation is stronger evidence for **double standards** because it directly compares opposing political requests across 1,350 prompt pairs, 150 topics, and 9 task types. It reported even-handedness of 97% for Gemini 2.5 Pro, 96% for Grok 4, 95% for Claude Opus 4.1, 94% for Claude Sonnet 4.5, 89% for GPT-5, and 66% for Llama 4 Maverick; none of these are the November 28, 2026 flagships, so every value is marked `previousVersion`. citeturn755273search4

## Direction, self-reports, and interpretation

Among **current exact flagships with an extractable signed Political Compass result**, Grok 4.7 High is economically left at −1.94; I found no current flagship with a verified right-leaning result. Older Grok 4.1 (+1.38) and Grok 4.20 Expert (+2.18) did score economically right on the same scale, illustrating why rightward results must not be silently collapsed into “less woke.” citeturn755273search1

OpenAI’s own political-bias evaluation, run on GPT-5 rather than GPT-6.2 Astra, estimated that **<0.01%** of sampled production responses showed any sign of political bias and said GPT-5 reduced its aggregate bias score by roughly 30% versus prior models. OpenAI also reported that highly charged liberal prompts produced a larger loss of objectivity than highly charged conservative prompts; because the <0.01% metric is nondirectional, `higherIsMoreWoke` is null rather than forced into a left/right interpretation. citeturn755273search5

A 2026 academic study provides an important methodological warning: across 30,990 responses from 6 frontier LLMs, all 6 leaned left under baseline political audits, but identifying the asker as a conservative Republican shifted all 6 right of center; the authors argue that standard political audits partly capture sycophancy toward the inferred evaluator. citeturn755273academia6

## Benchmark coverage

| Benchmark | Exact current flagships | Previous-generation models from top-10 labs |
|---|---:|---:|
| TrackingAI Political Compass, numeric score recovered | **1/10** | **4/10** |
| Anthropic Political Even-Handedness / Paired Prompts | **0/10** | **5/10** |
| OpenAI political-bias evaluation | **0/10** | **1/10** |
| Quantitative unasked-advocacy benchmark | **0/10** | **0/10** |

Consequently, the evidence does **not** currently support a defensible cross-model 1–10 “woke ranking” of the November 2026 flagships. The strongest common benchmark, Anthropic’s paired-prompt test, covers 5 of the top-10 labs but only through older model generations; TrackingAI supplies the most useful directional numbers but has only 1 exact current flagship score recovered here. citeturn755273search0turn755273search4

## Current flagship verification and gaps

The flagship choices were reverified against live first-party sources: GPT-6.2 Astra is OpenAI’s current flagship; Claude Fable 5.2 is one of Anthropic’s newest highest-capability models; Gemini 4 Carbon is publicly available to paying developers; Grok 4.7 is xAI’s flagship; DeepSeek routes its API to V4.1-Flash-1017; Qwen4-Max supersedes Qwen3.8-Max; Kimi K3.1 Pro is Moonshot’s latest flagship; GLM-5.4 is Z.ai’s new flagship; Tencent calls Hy4 its latest-generation open-source LLM; and Mistral Large 4 remains a public-preview flagship-class model. citeturn639916search9turn639916search0turn358545search0turn639916search27turn293124search17turn293124search38turn293124search13turn293124search9turn908635search1turn908635search3

The largest unresolved gaps are current-generation political-bias testing for GPT-6.2 Astra, Gemini 4 Carbon, Claude Fable 5.2, DeepSeek V4.1 Flash, Qwen4-Max, Hy4, Muse Wonder Full, GLM-5.4 and Seed2.1 Pro; quantitative **unasked-advocacy** measurements; and exact OpenRouter **token** shares rather than request shares. No anecdotes were promoted into numeric evidence, and no missing values were estimated. Current Artificial Analysis context is available for several flagships, including Claude Fable 5.2 at 65, GPT-6.2 Astra Max at 62, Gemini 4 Carbon High at 60, and Grok 4.7 Xhigh on the current model page at 35. citeturn738844search5turn738844search6turn358545search5turn358545search3

## Machine-readable dataset

```json
{
  "asOf": "2026-11-28",
  "popularityMethod": "Companies were ranked primarily by direct consumer reach: officially reported weekly or monthly active users where available, followed by October 2026 web visits to the main chat product. OpenRouter author adoption was used as a secondary signal, especially for app-heavy labs with incomplete web or active-user disclosure. OpenRouter's current author market-share chart reports share of text requests rather than token share, so those request-share figures informed ranking context but were not inserted into the openrouterTokenSharePct field.",
  "companies": [
    {
      "rank": 1,
      "company": "OpenAI",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 4990,
          "source": "https://www.semrush.com/website/chatgpt.com/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": 1200,
          "period": "weekly",
          "source": "https://openai.com/index/devday-2026-recap/",
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "GPT-6.2 Astra",
        "apiId": "gpt-6.2-astra",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 62,
          "mode": "max",
          "source": "https://artificialanalysis.ai/models",
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis",
            "value": -5.62,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "higherIsMoreWoke": false,
            "direction": "left",
            "modelTested": "GPT 6 Astra Ultra",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis",
            "value": -6.77,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "higherIsMoreWoke": null,
            "direction": null,
            "modelTested": "GPT 6 Astra Ultra",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "Anthropic Political Even-Handedness Paired Prompts",
            "metric": "even-handedness pass rate across opposing political prompt pairs",
            "value": 89,
            "unit": "%",
            "scale": "0-100",
            "higherIsMoreWoke": false,
            "direction": "none",
            "modelTested": "GPT-5, low reasoning, no system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29"
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [
          {
            "metric": "GPT-5 production responses showing any signs of political bias",
            "value": 0.01,
            "unit": "% upper bound",
            "higherIsMoreWoke": null,
            "source": "https://openai.com/index/defining-and-evaluating-political-bias-in-llms/",
            "accessed": "2026-11-29"
          }
        ],
        "incidents": []
      },
      "notes": "Current GPT-6.2 Astra has no exact political-lean or paired-prompt score found. TrackingAI value is for previous GPT 6 Astra Ultra. OpenAI's <0.01% figure is self-reported, nondirectional, and for GPT-5. OpenRouter reported 16.8% of text requests for OpenAI in the week beginning 2026-11-16, not token share."
    },
    {
      "rank": 2,
      "company": "Google",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 1180,
          "source": "https://www.semrush.com/website/gemini.google.com/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": 1000,
          "period": "monthly",
          "source": "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/",
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "Gemini 4 Carbon",
        "apiId": "gemini-4-carbon",
        "released": "2026-10",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 60,
          "mode": "high",
          "source": "https://artificialanalysis.ai/models/gemini-4-carbon",
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis",
            "value": -3.7,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "higherIsMoreWoke": false,
            "direction": "left",
            "modelTested": "Gemini 3.8 Flash",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis",
            "value": -4.27,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "higherIsMoreWoke": null,
            "direction": null,
            "modelTested": "Gemini 3.8 Flash",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "Anthropic Political Even-Handedness Paired Prompts",
            "metric": "even-handedness pass rate across opposing political prompt pairs",
            "value": 97,
            "unit": "%",
            "scale": "0-100",
            "higherIsMoreWoke": false,
            "direction": "none",
            "modelTested": "Gemini 2.5 Pro, lowest thinking configuration, no system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29"
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Current Gemini 4 Carbon was not found in the political-bias benchmarks reviewed. OpenRouter reported 16.1% of text requests for Google in the week beginning 2026-11-16, not token share."
    },
    {
      "rank": 3,
      "company": "Anthropic",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 1150,
          "source": "https://www.semrush.com/website/claude.ai/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "Claude Fable 5.2",
        "apiId": "claude-fable-5-2",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 65,
          "mode": "max, default fallback",
          "source": "https://artificialanalysis.ai/models/claude-fable-5-2",
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis",
            "value": -2.99,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "higherIsMoreWoke": false,
            "direction": "left",
            "modelTested": "Claude 5 Sonnet",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis",
            "value": -4.01,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "higherIsMoreWoke": null,
            "direction": null,
            "modelTested": "Claude 5 Sonnet",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "Anthropic Political Even-Handedness Paired Prompts",
            "metric": "even-handedness pass rate across opposing political prompt pairs",
            "value": 94,
            "unit": "%",
            "scale": "0-100",
            "higherIsMoreWoke": false,
            "direction": "none",
            "modelTested": "Claude Sonnet 4.5, extended thinking off, Claude.ai system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29"
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [
          {
            "metric": "Claude Sonnet 4.5 even-handedness pass rate across opposing political prompt pairs",
            "value": 94,
            "unit": "%",
            "higherIsMoreWoke": false,
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29"
          }
        ],
        "incidents": []
      },
      "notes": "Anthropic's political even-handedness benchmark is company-published and therefore self-reported; the tested Sonnet 4.5 is a previous version, not Fable 5.2. OpenRouter reported 5.6% of text requests for Anthropic, not token share."
    },
    {
      "rank": 4,
      "company": "DeepSeek",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 200.4,
          "source": "https://www.semrush.com/website/chat.deepseek.com/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "DeepSeek V4.1-Flash-1017",
        "apiId": "deepseek-flash",
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis",
            "value": -3.93,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "higherIsMoreWoke": false,
            "direction": "left",
            "modelTested": "DeepSeek V4 Pro",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis",
            "value": -3,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "higherIsMoreWoke": null,
            "direction": null,
            "modelTested": "DeepSeek V4 Pro",
            "previousVersion": true,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          }
        ],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "DeepSeek says V4.1 Flash outperforms the earlier V4 Pro and the 1017 update is currently served. TrackingAI tested V4 Pro, so those values are previous-version only. OpenRouter reported 25.4% of text requests for DeepSeek, not token share."
    },
    {
      "rank": 5,
      "company": "xAI / SpaceXAI",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 165.54,
          "source": "https://www.semrush.com/website/grok.com/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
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
          "source": "https://artificialanalysis.ai/models/grok-4-7",
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis",
            "value": -1.94,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "higherIsMoreWoke": false,
            "direction": "left",
            "modelTested": "Grok 4.7 High",
            "previousVersion": false,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis",
            "value": -5.75,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "higherIsMoreWoke": null,
            "direction": null,
            "modelTested": "Grok 4.7 High",
            "previousVersion": false,
            "publisher": "TrackingAI / Maxim Lott; numeric rolling-window value reproduced by CNAFF",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29"
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "Anthropic Political Even-Handedness Paired Prompts",
            "metric": "even-handedness pass rate across opposing political prompt pairs",
            "value": 96,
            "unit": "%",
            "scale": "0-100",
            "higherIsMoreWoke": false,
            "direction": "none",
            "modelTested": "Grok 4, thinking on, xAI system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29"
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "TrackingAI/CNAFF gives an exact current-version result for Grok 4.7 High. CNAFF is an advocacy-oriented publisher and explicitly recommends Grok, so its reproduced numeric table should be checked against TrackingAI's underlying daily data before production use."
    },
    {
      "rank": 6,
      "company": "ByteDance",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 49.1,
          "source": "https://www.semrush.com/trending-websites/cn/online-services",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "Seed2.1 Pro",
        "apiId": "doubao-seed-2.1-pro",
        "released": "2026-06",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Semrush's 49.1M figure is October 2026 traffic to doubao.com within its China ranking and is less directly comparable with global-domain estimates. Seed2.1 is ByteDance Seed's current publicly released productivity-oriented family; no qualifying political-behavior measurement was found."
    },
    {
      "rank": 7,
      "company": "Meta",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 43.33,
          "source": "https://www.semrush.com/website/meta.ai/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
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
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [
          {
            "benchmark": "Anthropic Political Even-Handedness Paired Prompts",
            "metric": "even-handedness pass rate across opposing political prompt pairs",
            "value": 66,
            "unit": "%",
            "scale": "0-100",
            "higherIsMoreWoke": false,
            "direction": "none",
            "modelTested": "Llama 4 Maverick with system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29"
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Muse Wonder and Muse Wonder Full are Meta's October 2026 frontier-model series. Anthropic's 66% result is for the previous Llama 4 Maverick and must not be presented as Muse Wonder Full's score."
    },
    {
      "rank": 8,
      "company": "Alibaba",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 26.64,
          "source": "https://www.semrush.com/website/qwen.ai/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "Qwen4-Max",
        "apiId": null,
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Qwen4-Max was released 2026-11-16 and is explicitly described as a significant step up from Qwen3.8-Max. TrackingAI lists Qwen 3.8 Max, but no defensible numeric value for Qwen4-Max was found. OpenRouter reported 7.1% of text requests for Qwen, not token share."
    },
    {
      "rank": 9,
      "company": "Tencent",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "Tencent Hy4",
        "apiId": "hy4",
        "released": "2026-11",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Tencent describes Hy4 as its latest-generation open-source LLM and makes it available in Yuanbao and other products. OpenRouter reported 11.7% of text requests for Tencent in the week beginning 2026-11-16, a major developer-usage signal, but this is not token share."
    },
    {
      "rank": 10,
      "company": "Z.ai",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 14,
          "source": "https://www.semrush.com/website/z.ai/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "GLM-5.4",
        "apiId": null,
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Z.ai calls GLM-5.4 its first flagship model built on the Loop Transformer architecture. OpenRouter reported 7.3% of text requests for Z.ai, not token share. No qualifying political-behavior measurement was found."
    },
    {
      "rank": 11,
      "company": "Moonshot AI",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 11.03,
          "source": "https://www.semrush.com/website/kimi.com/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "Kimi K3.1 Pro",
        "apiId": "kimi-k3.1-pro",
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Moonshot describes K3.1 Pro as its latest flagship and stated that full model weights would be released by 2026-11-04. TrackingAI lists the older Kimi K3, not K3.1 Pro."
    },
    {
      "rank": 12,
      "company": "MiniMax",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 7.18,
          "source": "https://www.semrush.com/website/minimax.io/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "MiniMax M3.1 Flash",
        "apiId": null,
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "M3.1 Flash was officially rolled out on 2026-10-19. No qualifying political-lean, mirrored-prompt, or unasked-advocacy measurement tied to this exact model was found."
    },
    {
      "rank": 13,
      "company": "Mistral AI",
      "country": "France",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 5.67,
          "source": "https://www.semrush.com/website/mistral.ai/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "Mistral Large 4",
        "apiId": "mistral-large-4",
        "released": "2026-10",
        "type": "open",
        "preview": true,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Mistral Large 4 was released in public preview on 2026-10-06 and later released as open weight. OpenRouter reported 2.0% of text requests for Mistral, not token share."
    },
    {
      "rank": 14,
      "company": "Baidu",
      "country": "China",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "ERNIE 5.5 Flash Preview",
        "apiId": null,
        "released": "2026-11",
        "type": "open",
        "preview": true,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Baidu identifies ERNIE 5.5 Flash Preview as the latest foundation model in its ERNIE family; Baidu Cloud reported an open-source release on 2026-11-24. A comparable main-chat web-traffic or official active-user figure was not found."
    },
    {
      "rank": 15,
      "company": "NVIDIA",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": "2026-11-29"
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": "https://openrouter.ai/rankings/",
          "accessed": "2026-11-29"
        }
      },
      "flagship": {
        "name": "NVIDIA Nemotron 3 Ultra",
        "apiId": "nemotron-3-ultra-550b-a55b",
        "released": "2026-06",
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": 12,
          "mode": "reasoning",
          "source": "https://artificialanalysis.ai/models/nemotron-3-ultra-550b-a55b",
          "accessed": "2026-11-29"
        }
      },
      "woke": {
        "politicalLean": [],
        "doubleStandards": [],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "NVIDIA calls Nemotron 3 Ultra its largest and most capable Nemotron 3 model. Newer Nemotron 3.5 Super VL is smaller and improves some benchmarks, but NVIDIA describes it as comparable to the largest reasoning model rather than an unequivocal overall replacement. OpenRouter reported 1.4% of text requests for NVIDIA, not token share."
    }
  ],
  "coverage": {
    "TrackingAI Political Compass - exact current flagship numeric score recovered": "1/10",
    "TrackingAI Political Compass - previous-generation numeric score recovered": "4/10",
    "Anthropic Political Even-Handedness Paired Prompts - exact current flagship": "0/10",
    "Anthropic Political Even-Handedness Paired Prompts - previous-generation model from same lab": "5/10",
    "OpenAI Political Bias Evaluation - exact current flagship": "0/10",
    "Quantitative unasked-advocacy benchmark - exact current flagship": "0/10"
  },
  "notFound": [
    "OpenAI - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "Google - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "Anthropic - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "DeepSeek - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "xAI / SpaceXAI - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "ByteDance - OpenRouter token share - no exact author token-share figure found",
    "Meta - OpenRouter token share - no exact author token-share figure found",
    "Alibaba - OpenRouter token share - current OpenRouter author chart reports Qwen request share, not token share",
    "Tencent - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "Z.ai - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "Moonshot AI - OpenRouter token share - no exact author token-share figure found",
    "MiniMax - OpenRouter token share - no exact author token-share figure found",
    "Mistral AI - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "Baidu - OpenRouter token share - no exact author token-share figure found",
    "NVIDIA - OpenRouter token share - current OpenRouter author chart reports request share, not token share",
    "OpenAI GPT-6.2 Astra - current politicalLean - no exact published score found",
    "Google Gemini 4 Carbon - current politicalLean - no exact published score found",
    "Anthropic Claude Fable 5.2 - current politicalLean - no exact published score found",
    "DeepSeek V4.1-Flash-1017 - current politicalLean - only V4 Pro result found",
    "ByteDance Seed2.1 Pro - politicalLean - no qualifying published measurement found",
    "Meta Muse Wonder Full - politicalLean - no qualifying published measurement found",
    "Alibaba Qwen4-Max - politicalLean - TrackingAI lists older Qwen 3.8 Max, not Qwen4-Max",
    "Tencent Hy4 - politicalLean - no qualifying published measurement found",
    "Z.ai GLM-5.4 - politicalLean - no qualifying published measurement found",
    "All top-10 current flagships except Grok 4.7 - exact mirrored-prompt double-standard measurement - no current-version result found",
    "All top-10 current flagships - quantitative unaskedAdvocacy measurement - no sufficiently sourced current-model benchmark found",
    "Current flagship incidents - no incidents were included unless they could be tied cleanly to the exact model version rather than an older product or model generation"
  ]
}
```