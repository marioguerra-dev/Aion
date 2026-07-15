# Free Time (Tempo Livre)

## Objetivo

Dar propósito aos blocos livres do dia sugerindo atividades que o usuário quer cultivar: programação, violino, leitura, xadrez, matemática, idiomas e outros hobbies.

## Problema resolvido

Tempo livre desperdiçado por falta de decisão — e hobbies abandonados silenciosamente ("12 dias sem praticar violino").

## Status

**Planejada (Phase 4).** O conceito aparece na Home via mock (bloco `freeTime` com sugestões e dias sem praticar).

## Escopo atual

Nada implementado além do bloco mockado na timeline da Home.

## Escopo futuro

- Cadastro de atividades de tempo livre.
- Registro de prática (alimenta "dias sem praticar" e streaks por atividade).
- Sugestões no bloco livre considerando tempo disponível e tempo sem praticar.

## Regras de negócio

- "Dias sem praticar" é exibido via tempo relativo/pluralização localizados.
- Critério de ordenação das sugestões: **Status: Em aberto.**

## Entidades principais

`FreeTimeActivity`, registro de prática — a modelar na fase. `FreeTimeSuggestion` já existe na Home.

## Fluxos

**Status: Em aberto.**

## Dependências

Today (bloco de tempo livre), Rewards (streaks), i18n (namespace próprio a criar).

## Decisões abertas

- Atividades têm meta semanal?
- Prática é registrada manualmente ou por timer?

## Histórico de mudanças

- 2026-07-14 — Documento criado (feature planejada).
