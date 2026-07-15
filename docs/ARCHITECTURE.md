# AION — Arquitetura

## Visão geral

Aplicativo React Native (Expo SDK 57, TypeScript estrito) com **arquitetura feature-first**: o código é organizado por domínio (`features/today`, `features/profile`, …), não por tipo técnico. Capacidades transversais (tema, i18n, logger, formatação) vivem fora das features e são consumidas por todas.

Princípios: manutenibilidade, baixo acoplamento, alta coesão, evolução incremental e o mínimo de abstração necessária — abstrações só existem onde há benefício demonstrado hoje (ex.: repositório da Home) ou onde a separação evita acoplamento estrutural (ex.: i18n).

## Fluxo de dependências

```mermaid
flowchart TD
    Route["Rota (src/app)"] --> Screen["Screen da feature"]
    Screen --> Hook["Hook da feature (useTodayOverview)"]
    Hook --> Repo["Repository (interface)"]
    Repo --> Mock["MockTodayRepository (hoje)"]
    Repo -.-> Supabase["SupabaseTodayRepository (futuro)"]
    Screen --> Shared["components/shared (Timeline)"]
    Screen --> UI["components/ui (design system)"]
    UI --> Theme["theme (tokens)"]
    Shared --> UI
    Screen --> I18n["i18n"]
    Hook --> Query["TanStack Query"]
```

Regras de dependência (de cima para baixo, nunca o contrário):

1. **Rotas** (`src/app`) são finas: importam a screen pública da feature e nada mais.
2. **Features** podem depender de `components`, `theme`, `i18n`, `shared`, `config`, `stores`, `types` — nunca de outra feature. Se duas features precisam do mesmo código, ele é promovido para `components/shared` ou `shared`.
3. **`components/ui`** não conhece regras de negócio nem features; conhece apenas `theme` e `i18n` (para estados genéricos como loading/error).
4. **`theme`** não depende de nada do app.

## Organização de pastas

```text
src/
├── app/                  # Expo Router — apenas wiring de rotas
│   ├── _layout.tsx       # Providers (QueryClient), bootstrap, splash
│   └── (tabs)/           # Tabs: index (Hoje), agenda, projects, progress, profile
├── components/
│   ├── ui/               # Design system (docs/DESIGN_SYSTEM.md)
│   └── shared/           # Compartilhados entre features (Timeline, PlaceholderScreen)
├── features/
│   ├── today/
│   │   ├── components/   # TodayHeader, TodayTimeline, RecommendationCard, ...
│   │   ├── hooks/        # use-today-overview
│   │   ├── mocks/        # today.mock.ts — dados fake isolados
│   │   ├── repositories/ # TodayRepository (interface) + implementação mock
│   │   ├── screens/      # TodayScreen (composição)
│   │   ├── types/        # TodayOverview, TodayTimelineEntry, ...
│   │   └── index.ts      # API pública da feature
│   └── profile/          # ProfileScreen + LanguageSelector
├── i18n/                 # Config, resolução de locale, catálogos (locales/)
├── shared/
│   ├── logger/           # Logger com transporte substituível
│   └── format/           # Datas, números, duração, tempo relativo (localizados)
├── stores/               # Zustand — apenas estado global real (settings)
├── theme/                # Tokens: colors, spacing, typography, radius, shadows
├── config/               # priorities, env (Zod), query-client
├── hooks/                # Hooks de app (use-app-bootstrap)
├── types/                # Tipos de domínio transversais (Priority)
└── test/                 # setup.ts e test-utils (render com providers)
```

Módulos planejados (ainda inexistentes — criados quando a fase começar): `features/tasks`, `features/workouts`, `features/free-time`, `features/projects`, `features/rewards`, `features/calendar`, `features/ai-assistant`, `services/supabase`.

## Responsabilidade das camadas

| Camada          | Responsabilidade                                            | Não faz                                    |
| --------------- | ----------------------------------------------------------- | ------------------------------------------ |
| Rota (`app/`)   | Mapear URL/tab → screen                                     | Lógica, estado, layout                     |
| Screen          | Compor componentes; orquestrar estados (loading/erro/vazio) | Buscar dados diretamente; formatar valores |
| Componentes     | Renderizar uma responsabilidade visual clara                | Conhecer repositórios ou stores globais    |
| Hooks (feature) | Ligar UI a dados (TanStack Query) e transformações          | Renderizar                                 |
| Repository      | Contrato de acesso a dados do domínio                       | Regras de apresentação                     |
| Data source     | Mock hoje; Supabase/local depois                            | —                                          |

## Estado

- **Local** (`useState`/`useReducer`): padrão para tudo que pertence a uma tela.
- **Global de cliente** (Zustand, `src/stores`): apenas estado genuinamente compartilhado entre módulos. Hoje: preferência de idioma (persistida em AsyncStorage). Zustand **não** é um banco de dados global.
- **Server state** (TanStack Query): tudo que vem de repositórios passa por `useQuery`, mesmo com mock — as telas já ganham loading/erro/refetch e a troca para Supabase não muda a UI. `QueryClient` único em `src/config/query-client.ts`.

## Data fetching e repositórios

O padrão UI → Hook → Repository → Data source está implementado onde demonstra benefício real (Home):

```ts
interface TodayRepository {
  getTodayOverview(locale: SupportedLocale): Promise<TodayOverview>;
}
```

`getTodayRepository()` é o ponto único de troca. Não criamos interfaces vazias para features que ainda não existem — cada nova feature ganha seu repositório quando nasce.

## Tratamento de erro e estados

Toda tela com dados representa quatro estados: **loading** (`LoadingState`), **erro** (`ErrorState`, com retry), **vazio** (`EmptyState`) e **sucesso**. Erros são registrados via `logger` (`src/shared/logger`) — nunca `console.log` espalhado. Em produção o transporte do logger poderá ser trocado por um serviço de crash reporting sem tocar nos call sites.

## Internacionalização

Capacidade transversal, configurada em `src/i18n` — ver [INTERNATIONALIZATION.md](INTERNATIONALIZATION.md) e o [ADR 0005](decisions/0005-internationalization-from-foundation.md).

## Persistência futura e Supabase

Planejado (sem implementação até haver credenciais e fase de backend):

- `services/supabase/` com o client criado a partir de `src/config/env.ts` (Zod valida `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_ANON_KEY` — ver `.env.example`).
- Repositórios `Supabase*Repository` implementando as mesmas interfaces dos mocks.
- Supabase Auth para autenticação; Supabase Storage para mídia.
- Dados sensíveis locais (tokens de sessão) em `expo-secure-store`, nunca em AsyncStorage.

## Segurança

- Nenhum segredo versionado; `.env` está no `.gitignore` e `.env.example` documenta as variáveis.
- Apenas variáveis `EXPO_PUBLIC_*` chegam ao bundle — chaves privadas (ex.: `service_role`) jamais entram em env de cliente.
- Logger não deve receber tokens ou credenciais em contexto.
- Não existe "sistema de segurança" fake: autenticação real chega com o Supabase Auth.

## Estratégia offline (futura)

Ainda não implementada. Direção: TanStack Query com cache persistido + fila de mutações quando o backend existir. Decisão será registrada em ADR próprio na fase de backend.

## Performance

Sem otimizações prematuras. Diretrizes: listas longas usarão `FlatList`/`FlashList` quando surgirem; `useMemo`/`useCallback` apenas com problema medido; estados globais mínimos; componentes previsíveis.
