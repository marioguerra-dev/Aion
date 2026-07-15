# ADR 0002 — Arquitetura feature-first

Status: Accepted
Date: 2026-07-14

## Context

O AION crescerá por anos, dominío a domínio (Today, Tasks, Workouts, Projects, Rewards, …). Uma organização por tipo técnico (`components/`, `screens/`, `services/` globais) espalha cada feature por toda a árvore, aumenta acoplamento e torna doloroso adicionar/remover domínios.

## Decision

Organizar o código por **domínio** em `src/features/<feature>/`, cada feature com seus `components`, `hooks`, `repositories`, `mocks`, `types` e uma API pública via `index.ts`. Capacidades transversais (theme, i18n, logger, format, ui) vivem fora das features. Features **não importam de outras features**; código compartilhado é promovido para `components/shared` ou `shared` apenas quando a segunda consumidora aparece. Camadas: UI → hooks → repositories → data source, com repositório implementado onde há benefício real (hoje: Home).

## Alternatives considered

- **Organização por tipo técnico** — simples no início, degrada rápido; rejeitada.
- **Clean Architecture completa (use cases, entities, DI container)** — separação máxima, mas overengineering para app pessoal; camadas viram cerimônia sem valor no tamanho atual.
- **Monólito de telas** (lógica dentro das screens) — velocidade inicial, dívida imediata; rejeitada.

## Consequences

### Positive

- Alta coesão: tudo de uma feature em um lugar; features novas nascem sem tocar nas existentes.
- Substituição de mocks por Supabase fica local ao repositório da feature.
- Testabilidade natural por camada.

### Negative

- Alguma duplicação tolerada até a regra de promoção agir.
- Disciplina necessária para não criar dependências entre features (não há enforcement automático ainda).

## Related decisions

- ADR 0004 (documentação viva acompanha a estrutura).
