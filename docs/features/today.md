# Today (Hoje)

## Objetivo

Ser a visão central do dia — a primeira tela do app — respondendo de imediato: **o que preciso fazer hoje e o que importa agora?**

## Problema resolvido

Consolidar em uma tela o que hoje fica espalhado: tarefas, pendências críticas, treino do dia, tempo livre, streaks e projetos parados.

## Status

**Em desenvolvimento (Phase 1).** UI funcional com dados mockados atrás de repositório; sem persistência real.

## Escopo atual

- Saudação por período do dia (manhã/tarde/noite) + data localizada.
- Resumo de streak de treino e pontos disponíveis.
- Card "Prioridade de hoje" (pendência mais severa).
- Timeline do dia: compromissos, tarefa crítica, treino, bloco de tempo livre com sugestões (com "dias sem praticar").
- Projeto há mais tempo sem atividade.
- Recomendação (texto mockado, por locale — simula a futura IA).
- Placeholder "Perguntar à IA".
- Estados de loading/erro com retry.

## Escopo futuro

- Dados reais vindos das features Tasks/Workouts/Free Time/Projects/Rewards.
- Recomendação por heurística local (pré-IA) e depois via assistente.
- Estado vazio real (dia sem itens).
- Pull-to-refresh.

## Regras de negócio

- A saudação usa o horário do dispositivo: 5h–11h59 manhã, 12h–17h59 tarde, restante noite.
- "Vence hoje" aparece quando `dueDate` cai no dia corrente (timezone do dispositivo).
- A recomendação é exibida no idioma atual do app.
- Conteúdo do usuário (títulos, nomes) nunca é traduzido.
- Demais regras (o que entra na timeline, critério do projeto "parado"): **Status: Em aberto** — hoje definido pelo mock.

## Entidades principais

`TodayOverview`, `TodayTimelineEntry` (event | task | workout | freeTime), `TodayPendingItem`, `StaleProject`, `FreeTimeSuggestion` — ver `src/features/today/types`.

## Fluxos

1. Rota `(tabs)/index` → `TodayScreen`.
2. `useTodayOverview()` (TanStack Query, keyed por locale) → `getTodayRepository().getTodayOverview(locale)`.
3. Hoje: `MockTodayRepository` → `buildTodayOverviewMock`. Futuro: `SupabaseTodayRepository` agregando as features.

## Dependências

Timeline compartilhada (`components/shared/timeline`), design system, i18n, prioridades (`config/priorities`), formatação (`shared/format`).

## Decisões abertas

- Critério de "projeto precisando de atenção" (dias parado? prioridade do projeto?).
- A prioridade do dia considera apenas pendências ou também tarefas?
- Ordem dos blocos da Home configurável?

## Histórico de mudanças

- 2026-07-14 — Primeira versão (fundação, mock-driven).
