import { analisar, DEMO } from "./nucleo.ts";

function esc(s: string): string { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

export function graficoSvg(): string {
  const a = analisar(DEMO);
  const barras = a.prioridades.slice(0, 8);
  const linhas = barras.map((p, i) => {
    const y = 92 + i * 44;
    const w = Math.round(p.risco * 4.6);
    const cor = p.risco >= 70 ? "#e4572e" : p.risco >= 45 ? "#f2a541" : "#c98f4e";
    return `<text x="28" y="${y + 16}" fill="#f3e2c7" font-size="15" font-family="Georgia,serif">${esc(p.nome)}</text><rect x="300" y="${y}" width="${w}" height="22" rx="11" fill="${cor}"/><text x="${312 + w}" y="${y + 16}" fill="#f7c873" font-size="15" font-family="monospace">${p.risco}</text>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="470" viewBox="0 0 860 470">
<rect width="860" height="470" rx="28" fill="#17100b"/>
<text x="28" y="48" fill="#f7c873" font-size="28" font-family="Georgia,serif" font-weight="bold">ARA 296 · Risco do patrimônio do bairro</text>
<text x="28" y="74" fill="#cbb59a" font-size="15" font-family="sans-serif">${esc(a.bairro)} — dados fictícios, referência ${a.anoReferencia}</text>
${linhas}
</svg>
`;
}
