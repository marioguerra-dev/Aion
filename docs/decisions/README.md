# Architecture Decision Records (ADRs)

Registro das decisões arquiteturais relevantes do AION: o contexto em que foram tomadas, alternativas consideradas e consequências. ADRs não são editados para "mudar de ideia" — uma decisão revertida gera um **novo** ADR que substitui o anterior (marcado como `Superseded`).

## Quando criar um ADR

- A decisão restringe ou direciona a arquitetura por muito tempo (stack, padrão estrutural, contrato).
- A decisão seria cara de reverter.
- Alguém no futuro perguntaria "por que isso é assim?".

**Não** criar ADR para decisões triviais ou facilmente reversíveis.

## Formato

```markdown
# ADR XXXX — Título

Status: Accepted | Superseded by ADR-YYYY
Date: YYYY-MM-DD

## Context

## Decision

## Alternatives considered

## Consequences

### Positive

### Negative

## Related decisions
```

## Índice

| ADR                                                  | Título                               | Status   |
| ---------------------------------------------------- | ------------------------------------ | -------- |
| [0001](0001-use-react-native-expo.md)                | React Native com Expo                | Accepted |
| [0002](0002-use-feature-first-architecture.md)       | Arquitetura feature-first            | Accepted |
| [0003](0003-use-expo-router.md)                      | Expo Router para navegação           | Accepted |
| [0004](0004-living-documentation-strategy.md)        | Estratégia de documentação viva      | Accepted |
| [0005](0005-internationalization-from-foundation.md) | Internacionalização desde a fundação | Accepted |
