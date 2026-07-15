# Rewards (Pontos, Streaks e Recompensas)

## Objetivo

Tornar a constância visível e gratificante: pontos por ações concluídas, streaks por hábitos mantidos, conquistas por marcos e recompensas pessoais resgatáveis.

## Problema resolvido

Hábitos sem feedback desaparecem. Um sistema simples de pontos/recompensas dá custo ao abandono e prazer à consistência.

Exemplo-alvo:

```text
7 dias consecutivos treinando
+50 pontos

Recompensa: Refeição livre
500 pontos
```

## Status

**Planejada (Phase 6).** Streak e pontos aparecem na Home via mock.

## Escopo atual

Nada implementado além dos chips de streak/pontos mockados na Home.

## Escopo futuro

- Regras de ganho de pontos por domínio (treino concluído, tarefa crítica resolvida, prática de hobby…).
- Streaks por hábito (treino primeiro).
- Conquistas (achievements) com traduções.
- Recompensas pessoais cadastradas pelo usuário + resgates debitando pontos.

## Regras de negócio

**Status: Em aberto** (valores de pontos, o que quebra um streak, expiração).

## Entidades principais

`Points`, `Streak`, `Achievement`, `Reward`, `Redemption` — a modelar na fase.

## Fluxos

**Status: Em aberto.**

## Dependências

Todas as features que geram eventos (Tasks, Workouts, Free Time, Projects); i18n (namespace próprio; textos de conquista adaptados culturalmente, não traduzidos literalmente).

## Decisões abertas

- Pontos expiram?
- Streak com "freeze" (dia de descanso não quebra)?
- Conquistas globais traduzidas vs. personalizadas pelo usuário.

## Histórico de mudanças

- 2026-07-14 — Documento criado (feature planejada).
