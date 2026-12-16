import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, DEMO, mascararSegredos, relatorio, riscoDe } from "../src/nucleo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo inventaria lugares e histórias", () => {
  const a = analisar(DEMO);
  assert.equal(a.total, 8);
  assert.equal(a.historiasRegistradas, 101);
  assert.equal(a.criticos, 3);
  assert.equal(a.maisAntigo, "Capela do Rosário (1898)");
});
test("prioridade maior é a ponte crítica sem proteção", () => {
  assert.equal(analisar(DEMO).prioridades[0].nome, "Ponte de Ferro Velha");
});
test("risco cresce com estado ruim e falta de proteção", () => {
  const base = { nome: "X", tipo: "cultura", ano: 1950, estado: 5, historias: 1, protegido: true };
  assert.ok(riscoDe({ ...base, estado: 1, protegido: false }, 2026) > riscoDe(base, 2026));
});
test("segredos e e-mails são mascarados", () => {
  const s = mascararSegredos("token=abc123 contato pessoa@exemplo.com");
  assert.ok(!s.includes("abc123") && !s.includes("pessoa@exemplo.com"));
  assert.ok(!relatorio(analisar(DEMO)).includes("exemplo-ficticio-123"));
});
test("validação rejeita estado fora da faixa", () => {
  assert.throws(() => analisar({ bairro: "B", lugares: [{ nome: "X", tipo: "t", ano: 1900, estado: 9, historias: 0, protegido: false }] }));
});
test("gráfico é determinístico", () => { assert.equal(graficoSvg(), graficoSvg()); assert.match(graficoSvg(), /ARA 296/); });
