import { createServer, type Server } from "node:http";
import { analisar, DEMO } from "./nucleo.ts";
import { pagina } from "./pagina.ts";

export function criarServidor(): Server {
  return createServer((req, res) => {
    const json = (code: number, obj: unknown) => { res.writeHead(code, { "content-type": "application/json; charset=utf-8" }); res.end(JSON.stringify(obj)); };
    if (req.method === "GET" && req.url === "/api/health") return json(200, { ok: true, agente: "ara296", porta: 2960 });
    if (req.method === "GET" && req.url === "/api/demo") return json(200, analisar(DEMO));
    if (req.method === "POST" && req.url === "/api/analisar") {
      let corpo = "";
      req.on("data", (c) => { corpo += c; if (corpo.length > 1_000_000) req.destroy(); });
      req.on("end", () => { try { json(200, analisar(JSON.parse(corpo))); } catch (e) { json(400, { erro: String((e as Error).message ?? e) }); } });
      return;
    }
    if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" }); return res.end(pagina());
    }
    return json(404, { erro: "rota não encontrada" });
  });
}
