# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo.

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [Unreleased]

## [0.1.0] — 2026-07-14

### Added

- Fundação do projeto: Expo SDK 57, TypeScript estrito, Expo Router e arquitetura feature-first (`src/features`).
- Design system inicial: tokens (cores, espaçamento, tipografia, raios, sombras, opacidade, durações) e componentes base (`AppText`, `Button`, `Card`, `Badge`, `IconButton`, `Screen`, `Section`, `Divider`, `EmptyState`, `ErrorState`, `LoadingState`).
- Componente compartilhado `Timeline` (reutilizável por Hoje, Agenda e Calendário).
- Navegação por tabs: Hoje, Agenda, Projetos, Evolução e Perfil.
- Tela **Hoje** com dados mockados atrás de `TodayRepository`: saudação, data, streak, pontos, prioridade do dia, timeline, projeto sem atividade, recomendação e placeholder da IA.
- Conceito de prioridades (`critical` → `optional`) com metadados centralizados em `src/config/priorities.ts`.
- Internacionalização desde a fundação: pt-BR (padrão) e en-US, detecção do idioma do dispositivo, preferência manual persistida, pluralização, datas/números/tempo relativo localizados.
- Tela Perfil com seleção de idioma (Automático / Português (Brasil) / English (United States)).
- Estado global com Zustand (preferência de idioma) e TanStack Query para dados assíncronos.
- Logger com transporte substituível (`src/shared/logger`).
- Qualidade: ESLint, Prettier, Jest + React Native Testing Library (26 testes), Husky + lint-staged + Commitlint.
- CI com GitHub Actions (typecheck, lint, format check, testes).
- Documentação viva: `docs/` completo (produto, arquitetura, design system, i18n, roadmap, backlog, glossário, testes, versionamento, git workflow, ADRs 0001–0005 e docs por feature).

[Unreleased]: https://github.com/marioguerra-dev/Aion/compare/main...HEAD
