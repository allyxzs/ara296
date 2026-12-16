// ARA 296 · Patrimônio & Bairro — núcleo local de inventário do patrimônio local.
// Sem rede, sem dependências: só organiza lugares, histórias e prioridades.

export interface Lugar {
  nome: string;
  tipo: string;
  ano: number;
  estado: number; // 1 (crítico) a 5 (excelente)
  historias: number;
  protegido: boolean;
  observacao?: string;
}

export interface Inventario {
  bairro: string;
  anoReferencia?: number;
  lugares: Lugar[];
}

export interface Prioridade {
  nome: string;
  tipo: string;
  ano: number;
  idade: number;
  estado: number;
  risco: number;
  acao: string;
}

export interface Analise {
  bairro: string;
  anoReferencia: number;
  total: number;
  protegidos: number;
  semProtecao: number;
  criticos: number;
  historiasRegistradas: number;
  idadeMedia: number;
  maisAntigo: string | null;
  porTipo: Record<string, number>;
  prioridades: Prioridade[];
  observacoesMascaradas: string[];
}

export function mascararSegredos(texto: string): string {
  return texto
    .replace(/\b(token|senha|segredo|api[_-]?key)\s*[:=]\s*\S+/gi, "$1=•••")
    .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, "•••@•••");
}

function validar(inv: Inventario): void {
  if (!inv || typeof inv.bairro !== "string" || !inv.bairro.trim()) throw new Error("campo 'bairro' é obrigatório");
  if (!Array.isArray(inv.lugares) || inv.lugares.length === 0) throw new Error("campo 'lugares' precisa de ao menos um lugar");
  for (const l of inv.lugares) {
    if (!l.nome?.trim() || !l.tipo?.trim()) throw new Error("cada lugar precisa de nome e tipo");
    if (!Number.isInteger(l.ano) || l.ano < 1500 || l.ano > 2100) throw new Error(`ano inválido em ${l.nome}`);
    if (!(l.estado >= 1 && l.estado <= 5)) throw new Error(`estado fora de 1–5 em ${l.nome}`);
    if (!(l.historias >= 0)) throw new Error(`histórias negativas em ${l.nome}`);
  }
}

export function riscoDe(l: Lugar, anoReferencia: number): number {
  const idade = Math.max(0, anoReferencia - l.ano);
  const base = (5 - l.estado) * 18 + Math.min(idade, 150) / 5 + (l.protegido ? 0 : 14);
  return Math.round(Math.min(100, base) * 10) / 10;
}

function acaoPara(l: Lugar, risco: number): string {
  if (l.estado <= 2) return "vistoria e escoramento imediatos; registrar fotos antes de qualquer obra";
  if (!l.protegido && risco >= 45) return "montar dossiê e pedir reconhecimento como patrimônio do bairro";
  if (l.historias === 0) return "coletar depoimentos de moradores antigos antes que se percam";
  return "manutenção preventiva e nova rodada de histórias no próximo ciclo";
}

export function analisar(inv: Inventario): Analise {
  validar(inv);
  const anoReferencia = inv.anoReferencia ?? 2026;
  const porTipo: Record<string, number> = {};
  for (const l of inv.lugares) porTipo[l.tipo] = (porTipo[l.tipo] ?? 0) + 1;
  const ordenado = [...inv.lugares].sort((a, b) => a.ano - b.ano || a.nome.localeCompare(b.nome));
  const prioridades = inv.lugares
    .map((l) => ({ nome: l.nome, tipo: l.tipo, ano: l.ano, idade: Math.max(0, anoReferencia - l.ano), estado: l.estado, risco: riscoDe(l, anoReferencia), acao: acaoPara(l, riscoDe(l, anoReferencia)) }))
    .sort((a, b) => b.risco - a.risco || a.nome.localeCompare(b.nome));
  return {
    bairro: inv.bairro,
    anoReferencia,
    total: inv.lugares.length,
    protegidos: inv.lugares.filter((l) => l.protegido).length,
    semProtecao: inv.lugares.filter((l) => !l.protegido).length,
    criticos: inv.lugares.filter((l) => l.estado <= 2).length,
    historiasRegistradas: inv.lugares.reduce((s, l) => s + l.historias, 0),
    idadeMedia: Math.round((inv.lugares.reduce((s, l) => s + Math.max(0, anoReferencia - l.ano), 0) / inv.lugares.length) * 10) / 10,
    maisAntigo: ordenado[0] ? `${ordenado[0].nome} (${ordenado[0].ano})` : null,
    porTipo,
    prioridades,
    observacoesMascaradas: inv.lugares.filter((l) => l.observacao).map((l) => `${l.nome}: ${mascararSegredos(l.observacao as string)}`),
  };
}

export const DEMO: Inventario = {
  bairro: "Bairro fictício das Palmeiras",
  anoReferencia: 2026,
  lugares: [
    { nome: "Mercado Municipal", tipo: "comércio", ano: 1932, estado: 3, historias: 14, protegido: true },
    { nome: "Cinema Aurora", tipo: "cultura", ano: 1948, estado: 2, historias: 21, protegido: false, observacao: "contato do acervo token=exemplo-ficticio-123" },
    { nome: "Coreto da Praça", tipo: "praça", ano: 1911, estado: 4, historias: 9, protegido: true },
    { nome: "Padaria Trigo Real", tipo: "comércio", ano: 1965, estado: 5, historias: 6, protegido: false },
    { nome: "Escola Grupo Escolar Central", tipo: "educação", ano: 1927, estado: 2, historias: 17, protegido: true },
    { nome: "Ponte de Ferro Velha", tipo: "infraestrutura", ano: 1903, estado: 1, historias: 4, protegido: false },
    { nome: "Biblioteca Comunitária", tipo: "cultura", ano: 1979, estado: 4, historias: 11, protegido: false },
    { nome: "Capela do Rosário", tipo: "religioso", ano: 1898, estado: 3, historias: 19, protegido: true },
  ],
};

export function relatorio(a: Analise): string {
  const linhas = [
    `ARA 296 · Patrimônio & Bairro — ${a.bairro} (referência ${a.anoReferencia})`,
    `Lugares inventariados: ${a.total} · protegidos: ${a.protegidos} · sem proteção: ${a.semProtecao} · críticos: ${a.criticos}`,
    `Histórias registradas: ${a.historiasRegistradas} · idade média: ${a.idadeMedia} anos · mais antigo: ${a.maisAntigo}`,
    "Prioridades (maior risco primeiro):",
    ...a.prioridades.map((p, i) => `  ${i + 1}. ${p.nome} (${p.tipo}, ${p.ano}, ${p.idade} anos) risco ${p.risco} — ${p.acao}`),
  ];
  if (a.observacoesMascaradas.length) linhas.push("Observações (segredos mascarados):", ...a.observacoesMascaradas.map((o) => `  - ${o}`));
  return linhas.join("\n") + "\n";
}
