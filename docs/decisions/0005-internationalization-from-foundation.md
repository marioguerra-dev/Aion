# ADR 0005 — Internacionalização desde a fundação

Status: Accepted
Date: 2026-07-14

## Context

Adicionar i18n a um app que nasceu monolíngue significa caçar centenas de strings hardcoded, datas concatenadas e regras acopladas a uma localidade — um retrofit caro e propenso a regressões. O AION quer suportar múltiplos idiomas e o proprietário usa pt-BR, mas termos e conteúdos em inglês fazem parte do dia a dia.

## Decision

O AION adota **internacionalização desde a fundação**, começando com `pt-BR` (padrão) e `en-US`, para impedir que textos, formatos e decisões específicas de uma única localidade sejam acoplados à interface e às regras de negócio.

Implementação: **i18next + react-i18next** (catálogos por namespace/domínio, pluralização nativa, tipagem do `t()` a partir do catálogo pt-BR), **expo-localization** para detectar o idioma do dispositivo, preferência manual persistida (`system` | `pt-BR` | `en-US`) com prioridade sobre o sistema, formatação por `Intl` centralizada em `src/shared/format`, e tempo relativo via chaves plurais (evitando dependência de `Intl.RelativeTimeFormat` no Hermes). Regras completas em [INTERNATIONALIZATION.md](../INTERNATIONALIZATION.md).

## Alternatives considered

- **i18n depois, quando "precisar"** — o retrofit é exatamente o problema que queremos evitar; rejeitada.
- **Solução própria (dicionário + contexto React)** — subestima pluralização, interpolação e fallbacks; reinventa i18next mal.
- **react-intl (FormatJS)** — maduro, mas namespaces por domínio e o ecossistema react-i18next se encaixam melhor no modelo feature-first.
- **Strings apenas em inglês no código com tradução total depois** — mantém o acoplamento que queremos impedir.

## Consequences

### Positive

- Adicionar um 3º idioma = novos catálogos + 1 registro em config; zero mudança em componentes.
- Textos, datas, números, plurais e tempo relativo corretos nos dois idiomas desde o dia 1, cobertos por testes.
- Fronteira clara para o futuro assistente de IA (locale explícito no contexto).
- Conteúdo do usuário protegido de tradução automática por regra documentada.

### Negative

- Toda string de UI exige chave em dois catálogos (custo pequeno e constante).
- Bundle carrega todos os catálogos (irrelevante no tamanho atual; lazy loading possível depois).
- Mensagens criativas exigem adaptação cultural, não tradução literal — mais esforço editorial.

## Related decisions

- ADR 0002 (namespaces por domínio seguem o feature-first), ADR 0004 (INTERNATIONALIZATION.md é doc viva).
