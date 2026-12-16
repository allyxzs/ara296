import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";
import { DEMO } from "../src/nucleo.ts";

const srv = criarServidor();
let base = "";
before(async () => { await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r)); base = `http://127.0.0.1:${(srv.address() as AddressInfo).port}`; });
after(() => srv.close());

test("health", async () => { assert.deepEqual(await (await fetch(base + "/api/health")).json(), { ok: true, agente: "ara296", porta: 2960 }); });
test("demo e página", async () => {
  assert.equal((await (await fetch(base + "/api/demo")).json()).total, 8);
  assert.match(await (await fetch(base + "/")).text(), /Patrimônio/);
});
test("POST analisar", async () => {
  const r = await fetch(base + "/api/analisar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(DEMO) });
  assert.equal((await r.json()).criticos, 3);
});
test("POST inválido retorna 400", async () => {
  const r = await fetch(base + "/api/analisar", { method: "POST", body: "{}" });
  assert.equal(r.status, 400);
});
