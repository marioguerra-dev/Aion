# AI Assistant (Assistente com IA)

## Objetivo

Ajudar o usuário a entender prioridades e montar caminhos de ação a partir dos dados já existentes no AION.

Perguntas-alvo:

- O que devo priorizar agora?
- Tenho apenas 30 minutos. O que devo fazer?
- Por que essa pendência está classificada como crítica?
- Monte uma ordem lógica para resolver meu dia.
- Faz 15 dias que não trabalho no projeto X. Devo priorizá-lo?

## Problema resolvido

Dados sem julgamento não decidem nada. O assistente transforma o estado do AION (tarefas, treinos, projetos, tempo livre, streaks) em recomendações acionáveis.

## Status

**Planejada (Phase 7).** Sem integração real — apenas limites arquiteturais preparados.

## Escopo atual

- Placeholder "Perguntar à IA" na Home (`AskAiCard`), sem funcionalidade.
- Recomendação mockada keyed por locale, simulando o contrato de idioma.
- `LOCALE_ENGLISH_NAMES` pronto para compor o contexto de idioma.

## Escopo futuro

- Contexto do usuário montado a partir dos repositórios existentes (a IA **consulta** dados do AION, não inventa).
- Priorização e planos de ação.
- Explicabilidade ("por que crítico?") baseada nas regras de prioridade.

## Regras de negócio

- **Idioma controlado pela aplicação**, nunca inferido pelo modelo. O contexto incluirá explicitamente:

```json
{ "preferredLocale": "pt-BR", "preferredLanguage": "Portuguese (Brazil)" }
```

- Nenhum dado sensível (tokens, credenciais) no contexto enviado.
- Demais regras (provedor, custo, cache, on-device vs. API): **Status: Em aberto.**

## Entidades principais

`AiRecommendation`, contexto do usuário — a modelar na fase.

## Fluxos

**Status: Em aberto.** Esperado: pergunta (ou gatilho da Home) → montagem de contexto via repositórios → resposta no idioma do app → card de recomendação.

## Dependências

Todas as features de dados (Phases 2–6); decisão de provedor de IA (ADR futuro); backend para proteger chaves (chamadas diretas do client exporiam credenciais).

## Decisões abertas

- Provedor e modelo.
- Onde roda a chamada (backend/Edge Function — nunca chave privada no app).
- Persistência do histórico de conversas.

## Histórico de mudanças

- 2026-07-14 — Documento criado (feature planejada; limites arquiteturais definidos).
