// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
// The page address of a company (model.html?m=<slug>): 1 rule shared by ingest (which refuses clashes) and build.
// model.js applies the same rule in the browser to forgive links like ?m=Open%20AI.

/** "Mistral AI" → "mistral-ai"; a name of only non-Latin letters gives "" (no usable address). */
export const slugOf = s => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
