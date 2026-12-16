<p align="center"><img src="assets/demo.gif" alt="ARA 296 em ação" width="860"></p>
<p align="center"><img src="assets/logo.svg" alt="Logo ARA 296" width="120"></p>

# ARA 296 · Patrimônio & Bairro

**A história do bairro, inventariada antes que ela caia.**

Agente local e privado da família ARA 2xx (Comunicação & Comunidades) para preservação da história local: inventaria lugares e histórias de um bairro, calcula um índice de risco por lugar (estado de conservação, idade e proteção formal) e ordena as prioridades de preservação com a próxima ação sugerida. Tudo roda só na sua máquina, sem rede externa, sem CDN e sem telemetria. Os dados da demonstração são fictícios (Bairro fictício das Palmeiras).

<p align="center"><img src="assets/print.png" alt="Print da interface marrom/preto âmbar do ARA 296" width="860"></p>

## O que faz

- Inventário de lugares com tipo, ano, estado (1–5), histórias registradas e proteção formal.
- Índice de risco 0–100 determinístico e fila de prioridades com ação sugerida (vistoria, dossiê de reconhecimento, coleta de depoimentos, manutenção preventiva).
- Observações livres com segredos e e-mails mascarados na saída — nunca ecoados por inteiro.
- Interface web escura marrom/preto com âmbar, cartões de vidro e números grandes, só em `127.0.0.1:2960`.

## Demonstração (saída real)

```text
$ ./bin/ara296 demo
ARA 296 · Patrimônio & Bairro — Bairro fictício das Palmeiras (referência 2026)
Lugares inventariados: 8 · protegidos: 4 · sem proteção: 4 · críticos: 3
Histórias registradas: 101 · idade média: 93.1 anos · mais antigo: Capela do Rosário (1898)
Prioridades (maior risco primeiro):
  1. Ponte de Ferro Velha (infraestrutura, 1903, 123 anos) risco 100 — vistoria e escoramento imediatos; registrar fotos antes de qualquer obra
  2. Cinema Aurora (cultura, 1948, 78 anos) risco 83.6 — vistoria e escoramento imediatos; registrar fotos antes de qualquer obra
  3. Escola Grupo Escolar Central (educação, 1927, 99 anos) risco 73.8 — vistoria e escoramento imediatos; registrar fotos antes de qualquer obra
  4. Capela do Rosário (religioso, 1898, 128 anos) risco 61.6 — manutenção preventiva e nova rodada de histórias no próximo ciclo
  5. Mercado Municipal (comércio, 1932, 94 anos) risco 54.8 — manutenção preventiva e nova rodada de histórias no próximo ciclo
  6. Biblioteca Comunitária (cultura, 1979, 47 anos) risco 41.4 — manutenção preventiva e nova rodada de histórias no próximo ciclo
  7. Coreto da Praça (praça, 1911, 115 anos) risco 41 — manutenção preventiva e nova rodada de histórias no próximo ciclo
  8. Padaria Trigo Real (comércio, 1965, 61 anos) risco 26.2 — manutenção preventiva e nova rodada de histórias no próximo ciclo
Observações (segredos mascarados):
  - Cinema Aurora: contato do acervo token=•••
```

<p align="center"><img src="assets/grafico.svg" alt="Gráfico de risco por lugar" width="860"></p>

## Como rodar

Requer Node 22+ (type stripping nativo), zero dependências.

```sh
./bin/ara296 demo
./bin/ara296 analisar exemplo/inventario.json
./bin/ara296 grafico > assets/grafico.svg
./bin/ara296 serve   # http://127.0.0.1:2960
make check
```

## API JSON

- `GET /api/health` → `{"ok":true,"agente":"ara296","porta":2960}`
- `GET /api/demo` → análise do bairro fictício
- `POST /api/analisar` → corpo no formato de `exemplo/inventario.json`

## Testes

`node --test tests/*.test.ts` cobre núcleo, risco, mascaramento, gráfico determinístico e servidor (health/demo/POST/página).

## Privacidade e ressalva

Nada sai da máquina; comunicação externa não é feita. O índice de risco é uma ajuda de organização comunitária, não um laudo técnico: decisões de obra e tombamento pedem profissionais e órgãos competentes.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
