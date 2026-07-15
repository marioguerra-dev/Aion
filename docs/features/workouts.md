# Workouts (Treinos)

## Objetivo

Registrar treinos, exercícios, séries e cargas, acompanhando histórico e recordes pessoais (PRs).

## Problema resolvido

Planilhas/apps de treino desconectados do resto do dia — o treino é parte da rotina e deve aparecer na Home e alimentar streaks.

## Status

**Planejada (Phase 3).** O conceito aparece na Home via mock (entry `workout` na timeline + streak de treino).

## Escopo atual

Nada implementado além do entry de timeline mockado.

## Escopo futuro

- Treinos (ex.: A/B/C) com exercícios, séries, repetições e cargas.
- Registro de execução por dia; histórico.
- PRs por exercício.
- Streak de treino real alimentando Rewards.
- Exercícios globais com traduções (`exercise` + `exercise_translations` — ver [INTERNATIONALIZATION.md](../INTERNATIONALIZATION.md)).

## Regras de negócio

**Status: Em aberto** (cálculo de PR, critério de streak, descanso entre séries).

## Entidades principais

`Workout`, `Exercise`, `Set`, `PersonalRecord` — a modelar na fase.

## Fluxos

**Status: Em aberto.** Esperado: treino do dia na Home → sessão de treino → registro série a série.

## Dependências

Design system, i18n (namespace `workouts` a criar), Rewards (streaks/pontos), preferências de unidade (kg/lb) independentes de idioma.

## Decisões abertas

- Catálogo de exercícios: global (com traduções) + custom do usuário?
- Como marcar "treino concluído" para efeito de streak.

## Histórico de mudanças

- 2026-07-14 — Documento criado (feature planejada).
