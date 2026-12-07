// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
// The files the live site is made of: what the Site workflow copies to GitHub Pages and what npm start serves.
// A test keeps this list and the workflow's copy step identical, so the local preview never shows a file the
// live site lacks (or the other way round).

/** Single files at the repo root that the Site workflow deploys. */
export const SITE_FILES = ["index.html", "model.html", "app.js", "render.js", "model.js", "data.js", "fonts.css", "site.css", "og.png", "robots.txt", "sitemap.xml"];
/** Folders the Site workflow deploys whole. */
export const SITE_DIRS = ["fonts"];
