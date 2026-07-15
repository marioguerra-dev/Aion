# AION — Desenvolvimento

## Setup

1. Node.js 22+ e npm 10+ (o projeto usa **npm** — não misturar Yarn/pnpm).
2. `npm install` (instala hooks do Husky via `prepare`).
3. `cp .env.example .env` (opcional por enquanto — o app roda 100% com mocks).
4. `npm start` e abrir no Expo Go, emulador (`npm run android`) ou web (`npm run web`).

## Scripts

| Script                                  | O que faz                                                      |
| --------------------------------------- | -------------------------------------------------------------- |
| `npm start` / `android` / `ios` / `web` | Executa o app                                                  |
| `npm run typecheck`                     | `tsc --noEmit`                                                 |
| `npm run lint` / `lint:fix`             | ESLint (config em `eslint.config.js`)                          |
| `npm run format` / `format:check`       | Prettier                                                       |
| `npm test` / `test:watch`               | Jest + React Native Testing Library                            |
| `npm run validate`                      | typecheck → lint → testes → format check (rodar antes de push) |

## Convenções de código

- **Idioma:** código, commits, nomes de arquivos/tipos/funções em **inglês**; interface do usuário via i18n (pt-BR/en-US); documentação em pt-BR.
- **Arquivos:** componentes em `PascalCase.tsx`; módulos não-componente em `kebab-case.ts` (ex.: `use-today-overview.ts`, `settings-store.ts`).
- **TypeScript estrito** (+ `noUncheckedIndexedAccess`). `any` só com justificativa documentada no local. Dados externos validados com Zod nos limites da aplicação; internamente, prefira inferência.
- **Imports com alias:** `@/…` → `src/…` (nunca `../../../..`). Barrel files (`index.ts`) apenas em pontos públicos: `features/<x>`, `theme`, `components/ui`, `components/shared/timeline`, `shared/format` — sem barrels profundos.
- **Sem `console.log`:** use `logger` (`@/shared/logger`). O ESLint bloqueia `console` fora do transporte do logger.
- **Sem texto de UI hardcoded:** ver [INTERNATIONALIZATION.md](INTERNATIONALIZATION.md).
- **Sem hex em componentes:** tokens do tema ([DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)).
- **Comentários** apenas para decisões e restrições não óbvias — não repetir o que o código já diz.
- **Componentes** têm responsabilidade clara; se uma tela mistura fetching + transformação + navegação + rendering complexo, separe. Não fragmente só para reduzir linhas.

## Fluxo de trabalho

1. Branch a partir de `main` (`feature/*`, `fix/*`, `docs/*`, …) — [GIT_WORKFLOW.md](GIT_WORKFLOW.md).
2. Desenvolva com testes representativos ([TESTING.md](TESTING.md)).
3. `npm run validate` antes do push.
4. PR usando o template; CI precisa passar.

### Hooks locais (Husky)

- **pre-commit:** `lint-staged` (ESLint --fix + Prettier apenas nos arquivos staged — rápido).
- **commit-msg:** Commitlint (Conventional Commits).

A suíte completa fica para `npm run validate` / CI, não para o commit.

## Documentation checklist

Copie para o PR (já incluso no template) e responda honestamente:

```markdown
## Documentation checklist

- [ ] A mudança altera comportamento?
- [ ] A documentação da feature foi atualizada? (docs/features/)
- [ ] Existe decisão arquitetural nova?
- [ ] Um ADR é necessário? (docs/decisions/)
- [ ] O CHANGELOG precisa ser atualizado?
- [ ] A versão precisa ser alterada?
```

**Documentação viva não é opcional** — faz parte da Definition of Done de qualquer mudança significativa.

## Dependências

Antes de instalar qualquer dependência, pergunte: é realmente necessária? Expo/RN já resolve? Dá para resolver simples no projeto? É mantida? O custo de manutenção compensa? Dependências estruturais novas devem ser mencionadas em [ARCHITECTURE.md](ARCHITECTURE.md) (e, se a decisão for relevante, em ADR).

## Segurança

- Nunca commitar segredos (`.env` está no `.gitignore`; use `.env.example` como referência).
- Nunca logar tokens/credenciais.
- Dados sensíveis futuros: `expo-secure-store`, nunca AsyncStorage.
