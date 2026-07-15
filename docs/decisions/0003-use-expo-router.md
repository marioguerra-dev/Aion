# ADR 0003 — Expo Router para navegação

Status: Accepted
Date: 2026-07-14

## Context

O app precisa de navegação por tabs (Hoje, Agenda, Projetos, Evolução, Perfil) hoje e de stacks/modais no futuro (detalhe de tarefa, sessão de treino). Queríamos navegação tipada e com convenções claras.

## Decision

Usar **Expo Router** (file-based routing em `src/app/`) com typed routes habilitado. Rotas são finas: apenas importam a screen pública da feature.

## Alternatives considered

- **React Navigation puro** — é a base do próprio Expo Router; usá-lo direto dá mais controle, porém exige configuração manual de linking/tipagem que o Router entrega por convenção.
- **Navegação própria/minimalista** — inviável de manter e sem deep linking.

## Consequences

### Positive

- Estrutura de navegação visível na árvore de arquivos; deep linking e web de graça.
- `typedRoutes` pega links quebrados em compile time.
- Integração nativa com o template e upgrades do Expo.

### Negative

- Convenções de arquivo (grupos `(tabs)`, `_layout`) têm curva de aprendizado.
- Abstração sobre React Navigation: casos exóticos podem exigir escape hatches.

## Related decisions

- ADR 0001 (Expo), ADR 0002 (rotas finas sobre features).
