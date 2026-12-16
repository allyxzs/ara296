import { analisar, DEMO } from "./nucleo.ts";

export function pagina(): string {
  const a = analisar(DEMO);
  const cards = a.prioridades.map((p) => `<article class="card"><span class="pill">${p.tipo} · ${p.ano}</span><h3>${p.nome}</h3><div class="risco">${p.risco}</div><p>${p.idade} anos · estado ${p.estado}/5</p><p class="acao">${p.acao}</p></article>`).join("");
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 296 · Patrimônio &amp; Bairro</title><style>
*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:radial-gradient(900px 500px at 85% -10%,#5a3418,transparent),#120c08;color:#f3e2c7}
main{max-width:1120px;margin:auto;padding:36px 22px}h1{font-size:clamp(34px,6vw,62px);margin:8px 0;color:#f7c873}
.sub{color:#cbb59a;font-family:sans-serif}.nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin:24px 0}
.num,.card{background:rgba(58,38,22,.55);border:1px solid rgba(247,200,115,.28);border-radius:22px;padding:18px;backdrop-filter:blur(8px)}
.num b{display:block;font-size:46px;color:#f7c873}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.pill{display:inline-block;padding:4px 12px;border-radius:999px;background:#3a2616;color:#f2a541;font-family:sans-serif;font-size:12px}
.risco{font-size:44px;color:#f2a541}.acao{color:#e8d3ae;font-family:sans-serif;font-size:14px}
textarea{width:100%;min-height:130px;border-radius:16px;background:#1d130c;color:#f3e2c7;border:1px solid #6b4a2a;padding:12px}
button{background:#f2a541;border:0;border-radius:999px;padding:12px 22px;font-weight:700;cursor:pointer}pre{white-space:pre-wrap;color:#f7c873}
</style></head><body><main>
<span class="pill">ARA 296 · local e privado · 127.0.0.1:2960</span>
<h1>Patrimônio &amp; Bairro</h1><p class="sub">Preservação da história local: inventário de lugares, histórias e prioridades do ${a.bairro} (dados fictícios).</p>
<section class="nums"><div class="num"><b>${a.total}</b>lugares</div><div class="num"><b>${a.historiasRegistradas}</b>histórias</div><div class="num"><b>${a.criticos}</b>críticos</div><div class="num"><b>${a.idadeMedia}</b>idade média (anos)</div></section>
<section class="grid">${cards}</section>
<h2>Analisar seu inventário</h2><p class="sub">Cole um JSON no formato do exemplo. Nada sai desta máquina; segredos nas observações são mascarados.</p>
<textarea id="entrada">${JSON.stringify(DEMO, null, 2)}</textarea><p><button id="btn">Analisar</button></p><pre id="saida"></pre>
<script>document.getElementById('btn').onclick=async()=>{const r=await fetch('/api/analisar',{method:'POST',headers:{'content-type':'application/json'},body:document.getElementById('entrada').value});document.getElementById('saida').textContent=JSON.stringify(await r.json(),null,2)};</script>
</main></body></html>`;
}
