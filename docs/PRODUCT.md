# AION — Produto

## Visão

O AION centraliza diferentes áreas da vida — tarefas, compromissos, pagamentos, treinos, tempo livre, estudos, hobbies, projetos pessoais, ideias, streaks, pontos e recompensas — em uma única experiência mobile, com um assistente de IA que ajuda a entender prioridades e montar caminhos de ação.

**Tagline:** _What matters now?_ (O que importa agora?)

## Problema que resolve

A vida pessoal fica espalhada em apps desconexos: to-do lists, calendário, planilha de treino, anotações de projetos, lembretes de pagamento. Nenhum deles responde à pergunta que realmente importa em um momento específico: **dado tudo o que existe, o que eu deveria fazer agora?**

## Perguntas fundamentais

Todo o produto é orientado a responder bem estas três perguntas:

1. **O que preciso fazer hoje?** — visão consolidada do dia (tela Hoje).
2. **O que devo priorizar agora?** — prioridades explícitas + recomendações (futuramente com IA).
3. **Como estou evoluindo?** — streaks, pontos, histórico e evolução por área (tela Evolução).

## Público inicial

**Uso pessoal do proprietário (Mario).** Um único usuário, um único dispositivo por vez.

> ⚠️ **Princípio arquitetural derivado:** o AION é inicialmente um aplicativo pessoal. Decisões de arquitetura **não devem assumir prematuramente uma plataforma SaaS multi-tenant complexa** (organizações, times, billing, roles). Se um dia isso mudar, será uma decisão explícita com ADR próprio.

## Princípios de produto

1. **Clareza acima de completude** — melhor responder bem "o que importa agora" do que ter dezenas de funcionalidades rasas.
2. **O dia é a unidade central** — a tela Hoje é o coração do app.
3. **Prioridade é conceito de primeira classe** — cinco níveis (Crítico → Opcional), visíveis e consistentes em todo o app.
4. **Evolução incremental** — features entram por fases (ver [ROADMAP.md](ROADMAP.md)); nada é implementado "para parecer completo".
5. **Recompensa e constância** — streaks e pontos tornam a consistência visível e gratificante.
6. **Multilíngue desde o início** — pt-BR e en-US na fundação; conteúdo criado pelo usuário nunca é traduzido automaticamente.
7. **A IA consulta, não inventa** — o assistente responderá com base nos dados já existentes no AION.

## Escopo atual (v0.1.0 — fundação)

- Navegação principal: Hoje, Agenda, Projetos, Evolução, Perfil.
- Tela Hoje funcional com **dados mockados**: saudação, data, streak, pontos, prioridade do dia, timeline, projeto sem atividade, recomendação, placeholder de IA.
- Sistema de prioridades (Crítico, Urgente, Importante, Normal, Opcional).
- Design system dark premium.
- Internacionalização pt-BR / en-US com preferência do usuário.
- Fundação técnica: arquitetura, testes, CI, documentação.

## Fora de escopo atual

- Persistência real de dados (backend Supabase é fase futura).
- CRUD de tarefas, treinos, projetos, recompensas.
- Integração real com IA.
- Notificações e lembretes.
- Autenticação e múltiplos usuários.
- Sincronização entre dispositivos e modo offline.

## Áreas futuras

Descritas por domínio em [docs/features/](README.md#features-por-domínio) e por fase em [ROADMAP.md](ROADMAP.md):

Today · Tasks · Workouts · Free Time · Projects · Rewards · Calendar · AI Assistant · Profile
