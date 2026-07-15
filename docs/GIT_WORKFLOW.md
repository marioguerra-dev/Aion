# AION — Git Workflow

Estratégia simples, adequada a projeto pessoal — sem Git Flow complexo.

## Branches

- **`main`** — estado estável: sempre compila, lint e testes verdes. CI roda em todo push/PR.
- Branches curtas a partir de `main`, mescladas via PR (ou merge local disciplinado):

```text
feature/*    nova funcionalidade        feature/today-timeline
fix/*        correção                   fix/streak-calculation
docs/*       documentação               docs/update-architecture
refactor/*   refatoração sem mudança    refactor/timeline-components
chore/*      manutenção/tooling         chore/update-expo-sdk
```

## Conventional Commits

Formato: `tipo(escopo opcional): descrição no imperativo, em inglês`.

Tipos aceitos (Commitlint): `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `build`, `ci`, `style`.

Exemplos:

```text
feat(today): add daily timeline foundation
fix(i18n): resolve base language for regional variants
docs(architecture): document feature-first structure
refactor(ui): extract reusable card component
test(today): add priority configuration tests
chore: bump expo sdk
```

Escopos comuns: `today`, `tasks`, `workouts`, `projects`, `rewards`, `profile`, `i18n`, `ui`, `theme`, `ci`, `deps`.

## Hooks automatizados

| Hook         | Roda          | Objetivo                                |
| ------------ | ------------- | --------------------------------------- |
| `pre-commit` | `lint-staged` | ESLint + Prettier só no staged (rápido) |
| `commit-msg` | `commitlint`  | Garante Conventional Commits            |

Verificações pesadas (typecheck + suíte completa) ficam em `npm run validate` e no CI — o commit não pode ser lento.

## Pull Requests

- Use o template (`.github/pull_request_template.md`): summary, why, what changed, how to test, checklist de documentação e qualidade.
- PR pequeno e focado; documentação atualizada **no mesmo PR** da mudança.
- CI verde é pré-requisito de merge.

## Releases

Ver [VERSIONING.md](VERSIONING.md): versão sobe em commit próprio (`chore(release): v0.2.0`), sincronizando `package.json`, `app.json` e `CHANGELOG.md`, com tag `v0.2.0`.
