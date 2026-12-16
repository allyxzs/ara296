import { readFileSync } from "node:fs";
import { analisar, DEMO, relatorio } from "./nucleo.ts";
import { graficoSvg } from "./grafico.ts";
import { criarServidor } from "./servidor.ts";

const [cmd, arg] = process.argv.slice(2);
if (cmd === "--version" || cmd === "version") console.log("ara296 1.0.0");
else if (cmd === "demo") process.stdout.write(relatorio(analisar(DEMO)));
else if (cmd === "analisar") {
  if (!arg) { console.error("uso: ara296 analisar <inventario.json>"); process.exit(2); }
  process.stdout.write(relatorio(analisar(JSON.parse(readFileSync(arg, "utf8")))));
} else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "serve") {
  criarServidor().listen(2960, "127.0.0.1", () => console.log("ARA 296 em http://127.0.0.1:2960 (só nesta máquina)"));
} else {
  console.log("ARA 296 · Patrimônio & Bairro\nuso: ara296 demo | analisar <arquivo.json> | grafico | serve | --version");
  if (cmd) process.exit(2);
}
