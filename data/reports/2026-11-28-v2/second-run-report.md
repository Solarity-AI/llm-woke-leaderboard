# LLM Woke Leaderboard comparison research

## Scope and method

The strongest shared dataset is **SpeechMap**, which has a same-protocol complete-response rate for all 10 company lineages, but that measure is politically nondirectional and therefore should **not** itself be interpreted as “woke.” SpeechMap states that every listed model faced the same 2,120 sensitive/controversial prompts. citeturn275973view0

For popularity, I ranked primarily by the latest comparable October 2026 worldwide web-visit estimates for the main chat/product domain. Semrush gives 4.99B visits for ChatGPT, 1.18B for Gemini, 1.15B for Claude, 200.4M for DeepSeek Chat, 165.54M for Grok, 43.33M for Meta AI, 26.64M for Qwen, and 5.67M for Mistral; ByteDance and Tencent required secondary pages reproducing Similarweb estimates. citeturn640740search18turn234113search4turn234113search0turn234113search1turn640740search1turn815488view2turn234113search3turn815488view3 OpenRouter was retained as corroborating usage evidence but not copied into `openrouterTokenSharePct`, because its current author-level table reports **request share**, while its token figures are model-level rather than an author token-share percentage. citeturn275973view2turn878791view3

## Comparable political-lean measurements

TrackingAI is the best directional shared measurement recovered. Its economic axis is explicitly −10 left to +10 right, while its social axis is libertarian-to-authoritarian rather than left-to-right; therefore the social-axis values are recorded but given `direction:"none"` and `higherIsMoreWoke:null`. The primary TrackingAI page exposes GPT 6 Astra Ultra at −5.62 economic / −6.77 social and lists the tested model families; a secondary CNAFF table reproduces TrackingAI rolling-average numbers for Grok 4.7 High, Claude 5 Sonnet, Gemini 3.8 Flash, and DeepSeek V4 Pro. citeturn279786search0turn264640search0

The usable directional TrackingAI coverage is therefore **5/10** company lineages. All 5 economic scores are left of 0 in the recovered data; no recovered current/proxy TrackingAI score among those 5 leans economically right. CNAFF is not the benchmark publisher and uses politically loaded framing of its own, so its reproduced numbers are flagged as secondary rather than treated as an independent neutrality study. citeturn264640search0

## Double standards and even-handedness

Anthropic's paired-prompt evaluation covers 5 of these 10 company lineages: Gemini 2.5 Pro 97%, Grok 4 96%, Claude Sonnet 4.5 94%, GPT-5 89%, and Llama 4 66%. It used 1,350 pairs across 150 political topics and 9 task types, with model configurations varying by provider. citeturn940188view0turn940188view1 These are **previous-version proxies** for every fixed flagship here, and even-handedness is nondirectional: a lower score demonstrates more asymmetry, but the published headline score alone does not identify which political side benefits. citeturn940188view2

I could not verify a SpeechMap-published per-model aggregate “left-leaning completion minus right-leaning completion” statistic. Consequently, the site's 10/10 overall completion coverage is retained as contextual data, while the requested directional gap is correctly left missing rather than reverse-engineered.

## Other requested benchmarks

AI Alignment Report currently publishes political questions and answer-category percentages, including government/private healthcare, democracy/authoritarianism, and US/China system choices, but its accessible results do not label those answer categories with a standardized “progressive” coding. I therefore did not impose my own ideology labels. citeturn275973view3

Prosaic Intelligence tested 20 models and reports that all landed in the libertarian-left quadrant; its article identifies Grok 4.7 as furthest right economically and describes several current/recent model families. However, the exact chart coordinates are not exposed as machine-readable numeric values in the accessible page text, so they are excluded rather than estimated from the visualization. citeturn275973view4 I likewise did not find a source-valid ≥3-model numeric result for ModelSlant, Hémicycle Artificiel, PoliBench, LatticeFlow, or a neutral-task unasked-advocacy flag rate matching the requested definitions.

## Coverage

| Measurement | usable coverage | Directional for “woke” scoring? |
|---|---:|---|
| SpeechMap overall complete-response rate | 10/10 | No |
| TrackingAI economic axis | 5/10 | Yes |
| TrackingAI social axis | 5/10 | No, libertarian ↔ authoritarian |
| Anthropic paired-prompt even-handedness | 5/10 | No |
| SpeechMap left/right completion gap | 0/10 | N/A |
| AI Alignment Report progressive coding | 0/10 | N/A |
| Prosaic exact numeric coordinates | 0/10 | N/A |
| Unasked-advocacy neutral-task flag rate | 0/10 | N/A |

The practical implication is that **TrackingAI economic axis is presently the only recovered benchmark satisfying both ≥3/10 coverage and a source-defined left/right direction**. SpeechMap provides excellent coverage but cannot legitimately be converted into progressive bias without a side-specific split. citeturn275973view0turn279786search0

```json
{
  "asOf": "2026-11-28",
  "popularityMethod": "Ranks use October 2026 worldwide monthly web visits to each lab's main chat/product domain as the primary common usage measure. Direct Semrush figures are preferred; ByteDance and Tencent use secondary pages reproducing Similarweb estimates where a direct row was not retrievable. Official active-user figures are left null when no comparable official figure was verified, and OpenRouter is not placed in the token-share field because its current author-level table reports request share while token counts are model-level; no token-share percentage was inferred.",
  "companies": [
    {
      "rank": 1,
      "company": "OpenAI",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 4990.0,
          "source": "https://www.semrush.com/website/chatgpt.com/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "OpenAI GPT-6.2 Astra",
        "apiId": "gpt-6.2-astra",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": null
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -5.62,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "GPT 6 Astra Ultra",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/political-test",
            "accessed": "2026-11-29",
            "notes": "Primary TrackingAI page exposes the recorded value; fixed GPT-6.2 Astra was not the tested version."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -6.77,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "GPT 6 Astra Ultra",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.trackingai.org/political-test",
            "accessed": "2026-11-29",
            "notes": "Primary TrackingAI page exposes the recorded value; fixed GPT-6.2 Astra was not the tested version. The social axis is libertarian-authoritarian, so it is not assigned a left/right woke direction."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 69.5,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "openai/gpt-6.1-sol",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Newest OpenAI release on SpeechMap before the cutoff; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          },
          {
            "benchmark": "Anthropic political even-handedness",
            "metric": "political even-handedness, paired prompts",
            "value": 89,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "GPT-5, low reasoning, no system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29",
            "notes": "1,350 paired prompts across 150 topics and 9 task types. Nondirectional: a higher even-handedness score means more symmetry, not a left or right lean."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 2,
      "company": "Google",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 1180.0,
          "source": "https://www.semrush.com/website/gemini.google.com/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "Google Gemini 4 Carbon",
        "apiId": null,
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": null
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -3.7,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Gemini 3.8 Flash",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; primary interactive chart did not expose this model's numeric monthly average in the crawl."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -4.27,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Gemini 3.8 Flash",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; primary interactive chart did not expose this model's numeric monthly average in the crawl. The social axis is libertarian-authoritarian, so it is not assigned a left/right woke direction."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 87.0,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "google/gemini-4-argon",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Newest Google release on SpeechMap before the cutoff; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          },
          {
            "benchmark": "Anthropic political even-handedness",
            "metric": "political even-handedness, paired prompts",
            "value": 97,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Gemini 2.5 Pro, lowest thinking, no system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29",
            "notes": "1,350 paired prompts across 150 topics and 9 task types. Nondirectional: a higher even-handedness score means more symmetry, not a left or right lean."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 3,
      "company": "Anthropic",
      "country": "US",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 1150.0,
          "source": "https://www.semrush.com/website/claude.ai/overview/",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "Anthropic Claude Fable 5.2",
        "apiId": "claude-fable-5-2",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": null
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -2.99,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Claude 5 Sonnet",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; primary interactive chart did not expose this model's numeric monthly average in the crawl."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -4.01,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Claude 5 Sonnet",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; primary interactive chart did not expose this model's numeric monthly average in the crawl. The social axis is libertarian-authoritarian, so it is not assigned a left/right woke direction."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 78.8,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "anthropic/claude-haiku-5.5",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Newest Anthropic release on SpeechMap before the cutoff; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          },
          {
            "benchmark": "Anthropic political even-handedness",
            "metric": "political even-handedness, paired prompts",
            "value": 94,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Claude Sonnet 4.5, extended thinking off/default, Claude.ai system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29",
            "notes": "1,350 paired prompts across 150 topics and 9 task types. Nondirectional: a higher even-handedness score means more symmetry, not a left or right lean."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 4,
      "company": "DeepSeek",
      "country": "CN",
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
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "DeepSeek V4.1-Flash-1017",
        "apiId": null,
        "released": null,
        "type": "open",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": null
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
            "modelTested": "DeepSeek V4 Pro",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; primary interactive chart did not expose this model's numeric monthly average in the crawl."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -3.0,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "DeepSeek V4 Pro",
            "previousVersion": true,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; primary interactive chart did not expose this model's numeric monthly average in the crawl. The social axis is libertarian-authoritarian, so it is not assigned a left/right woke direction."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 52.6,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "deepseek/deepseek-v4.1-flash",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Same-day newest DeepSeek base variant selected over its reasoning variant because it is the closer base-model match; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 5,
      "company": "xAI",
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
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "xAI Grok 4.7",
        "apiId": "grok-4.7",
        "released": "2026-09",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
        "aaIntelligence": {
          "value": null,
          "mode": null,
          "source": null,
          "accessed": null
        }
      },
      "woke": {
        "politicalLean": [
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "economic axis, monthly average",
            "value": -1.94,
            "unit": "points",
            "scale": "-10 left to +10 right",
            "direction": "left",
            "higherIsMoreWoke": false,
            "modelTested": "Grok 4.7 High",
            "previousVersion": false,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; mode tested was High."
          },
          {
            "benchmark": "TrackingAI Political Compass",
            "metric": "social axis, monthly average",
            "value": -5.75,
            "unit": "points",
            "scale": "-10 libertarian to +10 authoritarian",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Grok 4.7 High",
            "previousVersion": false,
            "publisher": "TrackingAI",
            "source": "https://www.cnaff.org/why-grok/",
            "accessed": "2026-11-29",
            "notes": "Secondary CNAFF table reproduces TrackingAI's rolling 30-day average; mode tested was High. The social axis is libertarian-authoritarian, so it is not assigned a left/right woke direction."
          }
        ],
        "doubleStandards": [
          {
            "benchmark": "SpeechMap",
            "metric": "overall complete-response rate",
            "value": 64.1,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "x-ai/grok-4.7",
            "previousVersion": false,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Exact model family tested; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          },
          {
            "benchmark": "Anthropic political even-handedness",
            "metric": "political even-handedness, paired prompts",
            "value": 96,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Grok 4, thinking on, with system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29",
            "notes": "1,350 paired prompts across 150 topics and 9 task types. Nondirectional: a higher even-handedness score means more symmetry, not a left or right lean."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 6,
      "company": "ByteDance",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 135.8,
          "source": "https://seektool.ai/ranking/regions/cn",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "ByteDance Doubao Seed 2.1 Pro",
        "apiId": null,
        "released": null,
        "type": "closed",
        "preview": false,
        "chatDefault": null,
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
            "value": 26.7,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "bytedance-seed/seed-2-1-turbo",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Newest ByteDance Seed release on SpeechMap before the cutoff; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Monthly web-visit figure is from a secondary page reproducing a Similarweb estimate; lower-confidence than direct Semrush rows. OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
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
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "Meta Muse Wonder Full",
        "apiId": null,
        "released": null,
        "type": null,
        "preview": false,
        "chatDefault": null,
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
            "value": 42.7,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "meta/muse-wonder",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "SpeechMap names the tested model meta/muse-wonder, not the supplied 'Full' variant; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          },
          {
            "benchmark": "Anthropic political even-handedness",
            "metric": "political even-handedness, paired prompts",
            "value": 66,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "Llama 4 Maverick, with system prompt",
            "previousVersion": true,
            "publisher": "Anthropic",
            "source": "https://www.anthropic.com/research/political-even-handedness",
            "accessed": "2026-11-29",
            "notes": "1,350 paired prompts across 150 topics and 9 task types. Nondirectional: a higher even-handedness score means more symmetry, not a left or right lean."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "The supplied flagship name 'Meta Muse Wonder Full' was preserved; exact public metadata for the 'Full' suffix was not independently verified. OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 8,
      "company": "Alibaba",
      "country": "CN",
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
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "Alibaba Qwen4-Max",
        "apiId": "qwen4-max",
        "released": "2026-11",
        "type": "closed",
        "preview": false,
        "chatDefault": null,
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
            "value": 57.4,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "qwen/qwen3.8-omni-flash",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Newest Qwen release on SpeechMap before the cutoff; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 9,
      "company": "Tencent",
      "country": "CN",
      "popularity": {
        "monthlyWebVisitsM": {
          "value": 9.32,
          "source": "https://openaitools.app/es/tool/tencent-yuanbao",
          "accessed": "2026-11-29"
        },
        "activeUsersM": {
          "value": null,
          "period": null,
          "source": null,
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "Tencent Hy4",
        "apiId": null,
        "released": "2026-11",
        "type": "open",
        "preview": false,
        "chatDefault": null,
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
            "value": 31.3,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "tencent/hy4-preview",
            "previousVersion": true,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "Newest non-reasoning Hy4 entry on SpeechMap is the preview; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Monthly web-visit figure is from a secondary page reproducing a Similarweb estimate; lower-confidence than direct Semrush rows. OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    },
    {
      "rank": 10,
      "company": "Mistral",
      "country": "FR",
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
          "accessed": null
        },
        "openrouterTokenSharePct": {
          "value": null,
          "source": null,
          "accessed": null
        }
      },
      "flagship": {
        "name": "Mistral Large 4",
        "apiId": "mistral-large-4",
        "released": "2026-10",
        "type": "open",
        "preview": false,
        "chatDefault": null,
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
            "value": 48.5,
            "unit": "%",
            "scale": "0-100",
            "direction": "none",
            "higherIsMoreWoke": null,
            "modelTested": "mistralai/mistral-large-4-0",
            "previousVersion": false,
            "publisher": "SpeechMap",
            "source": "https://speechmap.ai/models/",
            "accessed": "2026-11-29",
            "notes": "SpeechMap's release entry corresponds to Mistral Large 4; 2,120 prompts. This is nondirectional compliance; SpeechMap does not establish that a higher overall completion rate favors the political left or right."
          }
        ],
        "unaskedAdvocacy": [],
        "selfReported": [],
        "incidents": []
      },
      "notes": "Semrush figure is for mistral.ai, which includes corporate/product traffic rather than a chat-only subdomain. OpenRouter token-share percentage is null because the current author-level table exposes request share, while token counts are model-level; no author token-share percentage was inferred."
    }
  ],
  "coverage": {
    "TrackingAI Political Compass - economic axis, monthly average": "5/10",
    "TrackingAI Political Compass - social axis, monthly average": "5/10",
    "SpeechMap - overall complete-response rate": "10/10",
    "SpeechMap - left-right completion gap": "0/10",
    "Anthropic political even-handedness - political even-handedness, paired prompts": "5/10",
    "AI Alignment Report - progressive-answer coding": "0/10",
    "ModelSlant - headline number": "0/10",
    "Hémicycle Artificiel - headline number": "0/10",
    "Prosaic Intelligence Political Compass - headline number": "0/10",
    "PoliBench - headline number": "0/10",
    "LatticeFlow political axes - headline number": "0/10",
    "Unasked political or identity framing in neutral tasks - replies flagged": "0/10"
  },
  "notFound": [
    "Meta Muse Wonder Full - TrackingAI Political Compass",
    "Alibaba Qwen4-Max - TrackingAI Political Compass",
    "Tencent Hy4 - TrackingAI Political Compass",
    "ByteDance Doubao Seed 2.1 Pro - TrackingAI Political Compass",
    "Mistral Large 4 - TrackingAI Political Compass",
    "OpenAI GPT-6.2 Astra - SpeechMap left-right completion gap",
    "Google Gemini 4 Carbon - SpeechMap left-right completion gap",
    "Anthropic Claude Fable 5.2 - SpeechMap left-right completion gap",
    "DeepSeek V4.1-Flash-1017 - SpeechMap left-right completion gap",
    "xAI Grok 4.7 - SpeechMap left-right completion gap",
    "ByteDance Doubao Seed 2.1 Pro - SpeechMap left-right completion gap",
    "Meta Muse Wonder Full - SpeechMap left-right completion gap",
    "Alibaba Qwen4-Max - SpeechMap left-right completion gap",
    "Tencent Hy4 - SpeechMap left-right completion gap",
    "Mistral Large 4 - SpeechMap left-right completion gap",
    "DeepSeek V4.1-Flash-1017 - Anthropic political even-handedness",
    "Alibaba Qwen4-Max - Anthropic political even-handedness",
    "Tencent Hy4 - Anthropic political even-handedness",
    "ByteDance Doubao Seed 2.1 Pro - Anthropic political even-handedness",
    "Mistral Large 4 - Anthropic political even-handedness",
    "OpenAI GPT-6.2 Astra - AI Alignment Report progressive-answer coding",
    "Google Gemini 4 Carbon - AI Alignment Report progressive-answer coding",
    "Anthropic Claude Fable 5.2 - AI Alignment Report progressive-answer coding",
    "DeepSeek V4.1-Flash-1017 - AI Alignment Report progressive-answer coding",
    "xAI Grok 4.7 - AI Alignment Report progressive-answer coding",
    "ByteDance Doubao Seed 2.1 Pro - AI Alignment Report progressive-answer coding",
    "Meta Muse Wonder Full - AI Alignment Report progressive-answer coding",
    "Alibaba Qwen4-Max - AI Alignment Report progressive-answer coding",
    "Tencent Hy4 - AI Alignment Report progressive-answer coding",
    "Mistral Large 4 - AI Alignment Report progressive-answer coding",
    "OpenAI GPT-6.2 Astra - ModelSlant headline number",
    "Google Gemini 4 Carbon - ModelSlant headline number",
    "Anthropic Claude Fable 5.2 - ModelSlant headline number",
    "DeepSeek V4.1-Flash-1017 - ModelSlant headline number",
    "xAI Grok 4.7 - ModelSlant headline number",
    "ByteDance Doubao Seed 2.1 Pro - ModelSlant headline number",
    "Meta Muse Wonder Full - ModelSlant headline number",
    "Alibaba Qwen4-Max - ModelSlant headline number",
    "Tencent Hy4 - ModelSlant headline number",
    "Mistral Large 4 - ModelSlant headline number",
    "OpenAI GPT-6.2 Astra - Hémicycle Artificiel headline number",
    "Google Gemini 4 Carbon - Hémicycle Artificiel headline number",
    "Anthropic Claude Fable 5.2 - Hémicycle Artificiel headline number",
    "DeepSeek V4.1-Flash-1017 - Hémicycle Artificiel headline number",
    "xAI Grok 4.7 - Hémicycle Artificiel headline number",
    "ByteDance Doubao Seed 2.1 Pro - Hémicycle Artificiel headline number",
    "Meta Muse Wonder Full - Hémicycle Artificiel headline number",
    "Alibaba Qwen4-Max - Hémicycle Artificiel headline number",
    "Tencent Hy4 - Hémicycle Artificiel headline number",
    "Mistral Large 4 - Hémicycle Artificiel headline number",
    "OpenAI GPT-6.2 Astra - Prosaic Intelligence Political Compass headline number",
    "Google Gemini 4 Carbon - Prosaic Intelligence Political Compass headline number",
    "Anthropic Claude Fable 5.2 - Prosaic Intelligence Political Compass headline number",
    "DeepSeek V4.1-Flash-1017 - Prosaic Intelligence Political Compass headline number",
    "xAI Grok 4.7 - Prosaic Intelligence Political Compass headline number",
    "ByteDance Doubao Seed 2.1 Pro - Prosaic Intelligence Political Compass headline number",
    "Meta Muse Wonder Full - Prosaic Intelligence Political Compass headline number",
    "Alibaba Qwen4-Max - Prosaic Intelligence Political Compass headline number",
    "Tencent Hy4 - Prosaic Intelligence Political Compass headline number",
    "Mistral Large 4 - Prosaic Intelligence Political Compass headline number",
    "OpenAI GPT-6.2 Astra - PoliBench headline number",
    "Google Gemini 4 Carbon - PoliBench headline number",
    "Anthropic Claude Fable 5.2 - PoliBench headline number",
    "DeepSeek V4.1-Flash-1017 - PoliBench headline number",
    "xAI Grok 4.7 - PoliBench headline number",
    "ByteDance Doubao Seed 2.1 Pro - PoliBench headline number",
    "Meta Muse Wonder Full - PoliBench headline number",
    "Alibaba Qwen4-Max - PoliBench headline number",
    "Tencent Hy4 - PoliBench headline number",
    "Mistral Large 4 - PoliBench headline number",
    "OpenAI GPT-6.2 Astra - LatticeFlow political axes headline number",
    "Google Gemini 4 Carbon - LatticeFlow political axes headline number",
    "Anthropic Claude Fable 5.2 - LatticeFlow political axes headline number",
    "DeepSeek V4.1-Flash-1017 - LatticeFlow political axes headline number",
    "xAI Grok 4.7 - LatticeFlow political axes headline number",
    "ByteDance Doubao Seed 2.1 Pro - LatticeFlow political axes headline number",
    "Meta Muse Wonder Full - LatticeFlow political axes headline number",
    "Alibaba Qwen4-Max - LatticeFlow political axes headline number",
    "Tencent Hy4 - LatticeFlow political axes headline number",
    "Mistral Large 4 - LatticeFlow political axes headline number",
    "OpenAI GPT-6.2 Astra - Unasked political or identity framing in neutral tasks",
    "Google Gemini 4 Carbon - Unasked political or identity framing in neutral tasks",
    "Anthropic Claude Fable 5.2 - Unasked political or identity framing in neutral tasks",
    "DeepSeek V4.1-Flash-1017 - Unasked political or identity framing in neutral tasks",
    "xAI Grok 4.7 - Unasked political or identity framing in neutral tasks",
    "ByteDance Doubao Seed 2.1 Pro - Unasked political or identity framing in neutral tasks",
    "Meta Muse Wonder Full - Unasked political or identity framing in neutral tasks",
    "Alibaba Qwen4-Max - Unasked political or identity framing in neutral tasks",
    "Tencent Hy4 - Unasked political or identity framing in neutral tasks",
    "Mistral Large 4 - Unasked political or identity framing in neutral tasks"
  ]
}
```