// SPDX-FileCopyrightText: 2026 Solarity AI LLC <https://solarityai.com>
// SPDX-License-Identifier: LicenseRef-Solarity-AI-Use
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer, request } from "node:http";
import { handle } from "../scripts/serve.mjs";

const get = (port, path) => new Promise((ok, fail) => {
  request({ host: "127.0.0.1", port, path }, res => { res.resume(); res.on("end", () => ok(res.statusCode)); }).on("error", fail).end();
});

test("the local server answers a malformed address with 400 and keeps serving (regression: URIError crashed npm start)", async () => {
  const server = createServer(handle).listen(0, "127.0.0.1");
  await new Promise(r => server.once("listening", r));
  const { port } = server.address();
  try {
    assert.equal(await get(port, "/%E0%A4%A"), 400);
    assert.equal(await get(port, "/"), 200);
    assert.equal(await get(port, "/model.html"), 200);
    assert.equal(await get(port, "/no-such-file.html"), 404);
    assert.equal(await get(port, "/..%2f..%2fpackage.json"), 403);
  } finally {
    server.close();
  }
});
