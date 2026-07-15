# ADR 0004 — Estratégia de documentação viva

Status: Accepted
Date: 2026-07-14

## Context

Projetos pessoais de longo prazo morrem de duas formas: código que ninguém (nem o autor, meses depois) entende, e documentação desatualizada que mente. O AION será desenvolvido de forma incremental por anos, com pausas — o custo de re-onboarding precisa ser baixo.

## Decision

Tratar documentação como **parte do produto**, com uma regra obrigatória:

> Toda alteração significativa de comportamento, arquitetura, contrato, fluxo de usuário ou regra de negócio deve atualizar a documentação correspondente **no mesmo Pull Request ou commit lógico**.

Estrutura: `docs/` com documentos por preocupação (PRODUCT, ARCHITECTURE, DESIGN_SYSTEM, INTERNATIONALIZATION, TESTING, …), documentação por feature (`docs/features/`), ADRs (`docs/decisions/`), CHANGELOG (Keep a Changelog) e checklist de documentação embutido no template de PR.

## Alternatives considered

- **Documentar depois** — nunca acontece; a doc nasce morta.
- **Só código autodocumentado + commits** — cobre "como", não cobre "por quê" nem visão de produto/decisões.
- **Wiki externa** — separa doc do fluxo de mudança; a regra do "mesmo PR" ficaria impraticável.

## Consequences

### Positive

- Onboarding futuro barato (inclusive do próprio autor pós-pausa).
- Decisões têm rastro (ADRs); documentação confiável porque muda junto com o código.
- O checklist do PR transforma a regra em hábito mecânico.

### Negative

- Cada mudança significativa custa mais alguns minutos.
- Requer disciplina em commits diretos (sem PR) — mitigado pelo checklist em DEVELOPMENT.md.

## Related decisions

- Todos os demais ADRs existem por causa desta decisão.
