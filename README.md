# AION

> **What matters now?**

AION helps you decide what matters now — organizing tasks, workouts, projects, free time, streaks, rewards, and personal growth in one place.

**Status:** 🚧 Em desenvolvimento inicial — versão `0.1.0` (Phase 0/1 do [roadmap](docs/ROADMAP.md)).

> 📸 _Screenshot em breve — rode `npm start` e abra a tela **Hoje** para ver o estado atual._

## Objetivo

Centralizar diferentes áreas da vida em uma única experiência mobile, respondendo a três perguntas:

1. **O que preciso fazer hoje?**
2. **O que devo priorizar agora?**
3. **Como está minha evolução nas diferentes áreas da minha vida?**

Detalhes de visão e escopo em [docs/PRODUCT.md](docs/PRODUCT.md).

## Stack

- [Expo](https://expo.dev) (SDK 57) + React Native + TypeScript estrito
- [Expo Router](https://docs.expo.dev/router/introduction/) — navegação file-based
- [TanStack Query](https://tanstack.com/query) — server state · [Zustand](https://zustand.docs.pmnd.rs) — estado global de cliente
- [i18next](https://www.i18next.com) + expo-localization — internacionalização (pt-BR / en-US)
- [Zod](https://zod.dev) — validação · React Hook Form — formulários (a partir das próximas fases)
- Jest + React Native Testing Library · ESLint + Prettier · Husky + Commitlint
- Futuro: Supabase (PostgreSQL, Auth, Storage) — ver [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Quick start

Pré-requisitos: Node.js 22+, npm 10+ e o app [Expo Go](https://expo.dev/go) (ou um emulador Android/iOS).

```bash
git clone https://github.com/marioguerra-dev/Aion.git
cd Aion
npm install
cp .env.example .env   # opcional por enquanto — o app roda 100% com mocks
npm start
```

## Comandos

| Comando             | O que faz                                     |
| ------------------- | --------------------------------------------- |
| `npm start`         | Inicia o Metro bundler (QR code para Expo Go) |
| `npm run android`   | Abre no emulador/dispositivo Android          |
| `npm run ios`       | Abre no simulador iOS (requer macOS)          |
| `npm run web`       | Abre no navegador                             |
| `npm run typecheck` | Verifica tipos (TypeScript estrito)           |
| `npm run lint`      | ESLint                                        |
| `npm run format`    | Aplica Prettier                               |
| `npm test`          | Testes (Jest + React Native Testing Library)  |
| `npm run validate`  | typecheck + lint + testes + format check      |

## Estrutura de pastas

```text
src/
├── app/          # Rotas (Expo Router): tabs Hoje, Agenda, Projetos, Evolução, Perfil
├── components/
│   ├── ui/       # Design system: AppText, Button, Card, Badge, Screen, ...
│   └── shared/   # Componentes usados por múltiplas features (Timeline, ...)
├── features/     # Feature-first: today/, profile/ (cada uma com components, hooks, ...)
├── i18n/         # Configuração e catálogos de tradução (pt-BR, en-US)
├── shared/       # Utilitários transversais (logger, formatação localizada)
├── stores/       # Estado global (Zustand) — apenas o realmente compartilhado
├── theme/        # Design tokens: cores, espaçamento, tipografia, raios, sombras
├── config/       # Prioridades, env validado (Zod), QueryClient
├── hooks/        # Hooks de app (bootstrap)
├── types/        # Tipos de domínio transversais (Priority)
└── test/         # Setup e utilitários de teste
```

Arquitetura em detalhe: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Testes

```bash
npm test            # roda a suíte
npm run test:watch  # modo watch
```

Estratégia e convenções em [docs/TESTING.md](docs/TESTING.md).

## Como contribuir

Projeto pessoal, mas segue processo de time: branches `feature/*` a partir de `main`, Conventional Commits, PR com checklist de documentação e CI verde. Ver [docs/GIT_WORKFLOW.md](docs/GIT_WORKFLOW.md) e [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).

**Documentação viva é parte da Definition of Done**: toda mudança significativa atualiza a documentação correspondente no mesmo PR/commit lógico.

## Versionamento

[Semantic Versioning](https://semver.org/lang/pt-BR/), atualmente em `0.x` (API instável). Mudanças registradas no [CHANGELOG.md](CHANGELOG.md). Detalhes em [docs/VERSIONING.md](docs/VERSIONING.md).

## Documentação

| Documento                                                    | Conteúdo                              |
| ------------------------------------------------------------ | ------------------------------------- |
| [docs/PRODUCT.md](docs/PRODUCT.md)                           | Visão de produto, princípios e escopo |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)                 | Arquitetura, camadas e dependências   |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)               | Tokens e componentes de UI            |
| [docs/INTERNATIONALIZATION.md](docs/INTERNATIONALIZATION.md) | Idiomas, formatação e fallbacks       |
| [docs/ROADMAP.md](docs/ROADMAP.md)                           | Fases de evolução                     |
| [docs/BACKLOG.md](docs/BACKLOG.md)                           | Now / Next / Later / Ideas            |
| [docs/decisions/](docs/decisions/README.md)                  | ADRs — decisões arquiteturais         |
| [docs/features/](docs/README.md)                             | Documentação por domínio              |

## Licença

[MIT](LICENSE)
