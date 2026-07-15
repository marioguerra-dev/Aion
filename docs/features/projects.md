# Projects (Projetos)

## Objetivo

Acompanhar projetos pessoais ativos e ideias: progresso, última atividade, próxima ação e há quanto tempo o projeto está parado.

## Problema resolvido

Projetos pessoais morrem por invisibilidade — semanas passam sem trabalho e ninguém percebe. O AION torna o abandono visível ("AION — última atividade: há 9 dias").

## Status

**Planejada (Phase 5).** O conceito aparece na Home via mock (`StaleProject`).

## Escopo atual

Nada implementado além do card mockado na Home e da tab Projetos (placeholder).

## Escopo futuro

- CRUD de projetos e ideias.
- Registro de atividade/sessões de trabalho.
- Próxima ação por projeto (estilo GTD).
- Destaque na Home do projeto há mais tempo parado.

## Regras de negócio

- Tempo parado exibido com tempo relativo localizado (`formatRelativeTime`).
- Critério de "precisando de atenção": **Status: Em aberto.**

## Entidades principais

`Project`, `Idea`, próxima ação, registro de atividade — a modelar. `StaleProject` já existe na Home.

## Fluxos

**Status: Em aberto.**

## Dependências

Today (card de projeto parado), tab Projetos, i18n (namespace próprio a criar).

## Decisões abertas

- Ideia é entidade própria ou projeto com status `idea`?
- Progresso: percentual manual, marcos ou apenas última atividade?

## Histórico de mudanças

- 2026-07-14 — Documento criado (feature planejada).
