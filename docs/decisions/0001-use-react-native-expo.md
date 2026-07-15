# ADR 0001 — React Native com Expo

Status: Accepted
Date: 2026-07-14

## Context

O AION é um app mobile pessoal (Android como alvo primário, iOS e web como bônus), mantido por uma pessoa. Precisamos de uma stack produtiva, com bom ecossistema, que não exija manter toolchains nativas complexas.

## Decision

Usar **React Native com Expo** (workflow gerenciado, SDK 57) e **TypeScript em modo estrito** como base do aplicativo.

## Alternatives considered

- **React Native "bare"** — controle total do nativo, mas custo permanente de manutenção de builds/upgrades que não se justifica sem necessidade nativa específica.
- **Flutter** — excelente runtime, porém stack Dart nova a dominar e menor sinergia com o ecossistema JS/TS já usado no restante do projeto.
- **PWA/web-first** — distribuição simples, mas experiência inferior para notificações, offline e integração com o dispositivo, que são relevantes no roadmap.

## Consequences

### Positive

- Onboarding e execução triviais (`npm install && npm start`, Expo Go).
- Upgrades de SDK guiados; acesso a módulos maduros (localization, secure store, notifications).
- TypeScript estrito pega classes inteiras de bugs em compile time.

### Negative

- Dependência do ciclo de releases do Expo.
- Módulos nativos fora do ecossistema Expo exigem dev builds (aceitável; nada no roadmap exige hoje).

## Related decisions

- ADR 0003 (Expo Router).
