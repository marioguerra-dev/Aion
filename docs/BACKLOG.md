# AION — Backlog

Organizado por status. Itens grandes referenciam a fase do [ROADMAP.md](ROADMAP.md). Não é uma lista exaustiva — só o que tem contexto e valor claros.

## Now

- [ ] Recomendação por heurística local na Home (Phase 1)
  - Contexto: a recomendação atual é texto mockado; uma heurística simples (prioridade máxima + treino + projeto parado) já entrega valor sem IA.
  - Valor: a Home passa a "pensar" de verdade.
  - Dependências: nenhuma.
- [ ] Estado vazio da Home (dia sem itens)
  - Contexto: o mock sempre tem conteúdo; o `EmptyState` existe mas a Home nunca o exercita.
  - Valor: robustez visual antes de dados reais.
  - Dependências: nenhuma.

## Next

- [ ] CRUD local de tarefas/pendências (Phase 2)
  - Contexto: primeira feature com escrita; define o padrão de persistência local + formulários (React Hook Form + Zod).
  - Valor: o app começa a ser usável de verdade.
  - Dependências: decisão de persistência local (ADR).
- [ ] Screenshot real no README
  - Contexto: o README aponta para placeholder em `docs/assets/`.
  - Valor: documentação fiel.
  - Dependências: rodar o app em device/emulador.

## Later

- [ ] Backend Supabase (Auth + PostgreSQL) — repositórios `Supabase*` substituindo mocks
  - Dependências: credenciais; ADR de persistência/sync.
- [ ] Workouts (Phase 3) · Free time (Phase 4) · Projects (Phase 5) · Rewards (Phase 6)
- [ ] Tela Evolução com dados reais (gráficos por área)
- [ ] Preferências de unidades (kg/lb, 12/24h) independentes de idioma
- [ ] Notificações e lembretes de pagamento

## Ideas

- [ ] Assistente IA (Phase 7): "monte uma ordem lógica para meu dia"
- [ ] Frases motivacionais/bíblicas localizadas (com fonte e categoria)
- [ ] Mensagens de humor adaptadas por idioma nos treinos/pagamentos
- [ ] Modo semana na Agenda usando a Timeline compartilhada
- [ ] Exportação de dados pessoais (JSON)

## Rejected / Not planned

- Multi-tenant / times / billing — o AION é pessoal ([PRODUCT.md](PRODUCT.md)).
- Tradução automática de conteúdo criado pelo usuário — só como feature explícita futura, nunca implícita.
- Git Flow completo — overhead sem valor para projeto solo ([GIT_WORKFLOW.md](GIT_WORKFLOW.md)).
