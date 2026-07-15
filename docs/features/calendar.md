# Calendar (Agenda / Calendário)

## Objetivo

Visão temporal da rotina além do dia atual: semana e mês, compromissos e prazos futuros.

## Problema resolvido

A tela Hoje responde "e agora?"; o calendário responde "e depois?" — planejamento e antecipação de prazos.

## Status

**Planejada (fase transversal — a Agenda existe como tab placeholder).**

## Escopo atual

Tab Agenda com `PlaceholderScreen`.

## Escopo futuro

- Visão de dia/semana reutilizando a `Timeline` compartilhada.
- Compromissos com horário.
- Prazos de tarefas/pendências projetados no tempo.
- Possível integração com calendário do dispositivo (avaliar).

## Regras de negócio

**Status: Em aberto.** Datas/horas sempre localizadas (`shared/format`).

## Entidades principais

`Event` e projeções de `Task`/`PendingItem` — a modelar.

## Fluxos

**Status: Em aberto.**

## Dependências

Timeline compartilhada (motivo pelo qual ela não é acoplada à Home), Tasks, i18n (namespace `calendar` a criar).

## Decisões abertas

- Integração com calendário nativo (expo-calendar) ou dados próprios?
- A Agenda e o Calendário são a mesma tela ou visões distintas?

## Histórico de mudanças

- 2026-07-14 — Documento criado (feature planejada).
