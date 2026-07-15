# Tasks (Tarefas e Pendências)

## Objetivo

Gerenciar tarefas do dia e pendências em aberto, com prioridades e prazos, alimentando a tela Hoje.

## Problema resolvido

Tarefas e pendências espalhadas em apps distintos, sem prioridade unificada nem conexão com o resto da vida (treinos, projetos, agenda).

## Status

**Planejada (Phase 2).** Nenhum código implementado; o conceito já aparece na Home via mock (`TodayPendingItem` e entries de timeline com prioridade).

## Escopo atual

Nada implementado além dos tipos usados pela Home.

## Escopo futuro

- CRUD de tarefas e pendências (persistência local primeiro, Supabase depois).
- Prazos, prioridades (5 níveis já definidos) e conclusão.
- Recorrência (avaliar na fase).
- Integração com pontos/streaks (Rewards).

## Regras de negócio

- Prioridades usam o tipo `Priority` e a config central (`src/config/priorities.ts`).
- Distinção Tarefa × Pendência: ver [DOMAIN_GLOSSARY.md](../DOMAIN_GLOSSARY.md).
- Demais regras (recorrência, vencimento, ordenação): **Status: Em aberto.**

## Entidades principais

`Task`, `PendingItem` — a modelar na fase. `Priority` já existe.

## Fluxos

**Status: Em aberto.** Esperado: lista → detalhe → criação/edição com React Hook Form + Zod.

## Dependências

Prioridades, design system, i18n (namespace `tasks` a criar), decisão de persistência local (ADR futuro).

## Decisões abertas

- Persistência local: SQLite, AsyncStorage estruturado ou outro.
- Modelagem da recorrência.
- Pendência vira tarefa ao ganhar data?

## Histórico de mudanças

- 2026-07-14 — Documento criado (feature planejada).
