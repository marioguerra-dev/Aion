# AION — Roadmap

> Roadmap inicial, sujeito a evolução. Fases podem ser reordenadas ou fatiadas conforme aprendizado de uso real. Cada fase que alterar comportamento/arquitetura atualiza a documentação correspondente.

## Phase 0 — Foundation ✅ (v0.1.0)

- [x] Projeto Expo + TypeScript estrito
- [x] Arquitetura feature-first + aliases
- [x] Design system (tokens + componentes base)
- [x] Navegação (tabs: Hoje, Agenda, Projetos, Evolução, Perfil)
- [x] Internacionalização pt-BR/en-US desde a fundação
- [x] Testes (Jest + RNTL) e CI (GitHub Actions)
- [x] Documentação viva + ADRs

## Phase 1 — Today (em andamento)

- [x] Home com dados mockados atrás de repositório
- [x] Timeline componentizada
- [x] Prioridades (critical → optional) centralizadas
- [ ] Recomendações básicas por heurística local (sem IA)
- [ ] Estados vazios reais (dia sem itens)

## Phase 2 — Tasks e pendências

- Tarefas e pendências (CRUD local)
- Prazos e prioridades
- Persistência local
- Recorrência (avaliar escopo)

## Phase 3 — Workouts

- Treinos e exercícios
- Séries, cargas e histórico
- PRs (recordes pessoais)
- Streak real de treino (alimenta Rewards)

## Phase 4 — Free time e aprendizado

- Atividades de tempo livre (programação, violino, leitura, xadrez, matemática, idiomas, …)
- Tempo desde a última prática por atividade
- Sugestões no bloco de tempo livre da Home

## Phase 5 — Projects

- Projetos ativos e ideias
- Última atividade / tempo parado
- Progresso e próxima ação

## Phase 6 — Rewards e streaks

- Sistema de pontos
- Streaks por hábito
- Conquistas
- Recompensas pessoais e resgates

## Phase 7 — AI assistant

- Contexto do usuário (dados existentes no AION + locale explícito)
- Priorização assistida ("tenho 30 minutos, o que faço?")
- Planos de ação para o dia

## Transversal (entra quando necessário)

- Backend Supabase (PostgreSQL, Auth, Storage) — provavelmente junto da Phase 2/3
- Sincronização e estratégia offline
- Notificações e lembretes
- Tela Evolução (gráficos) — alimentada pelas fases 3–6
- Preferências de unidades/formato independentes de idioma
