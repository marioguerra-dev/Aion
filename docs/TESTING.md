# AION — Testes

## Ferramentas

- **Jest** com preset `jest-expo` (config em `jest.config.js`).
- **React Native Testing Library v14** — atenção: `render` e `fireEvent` são **assíncronos** (`await`).
- Setup em `src/test/setup.ts`: mocks de AsyncStorage (mock oficial) e `expo-localization` (dispositivo pt-BR determinístico).
- `src/test/test-utils.tsx`: `renderWithProviders` (SafeArea + i18n isolado + QueryClient sem retry) e `createTestI18n(locale)`.

## Filosofia

**Testar comportamento, não implementação.** Nada de cobertura artificial: cada teste existe porque protege um comportamento que importa. Não testamos detalhes internos (estado privado, chamadas internas) — testamos o que o usuário vê ou o contrato público de um módulo.

## O que está coberto hoje (26 testes)

| Suíte                                           | Comportamento protegido                                                                      |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `config/__tests__/priorities`                   | Todo `Priority` tem config, label nos dois idiomas e ordenação por severidade                |
| `i18n/__tests__/resolve-locale`                 | Preferência manual vence; match exato/base; fallback pt-BR                                   |
| `shared/format/__tests__/format`                | Datas, números, duração e tempo relativo localizados (pt/en)                                 |
| `stores/__tests__/settings-store`               | Default `system`; preferência manual persiste no AsyncStorage                                |
| `components/ui/__tests__/Button`                | Render, press, disabled                                                                      |
| `components/shared/timeline/__tests__/Timeline` | Hora, título, subtítulo, badge e conteúdo custom                                             |
| `features/today/__tests__/TodayScreen`          | Home renderiza em pt-BR; troca para en-US atualiza a UI; conteúdo do usuário não é traduzido |

## Convenções

- Testes em `__tests__/` ao lado do código testado.
- Use `renderWithProviders` para qualquer componente (nunca `render` cru — providers de i18n/SafeArea/Query são necessários).
- Para textos localizados, asserte a string final visível (ex.: `'há 9 dias'`), não a chave.
- Datas em testes: construa `Date` explícitas (`new Date(2026, 6, 15)`) e passe `now` para utilitários que aceitam — evita testes dependentes do relógio.
- Mocks de dados ficam em `features/<x>/mocks`, nunca inline gigante no teste.

## Comandos

```bash
npm test                # suíte completa
npm run test:watch      # watch mode
npm test -- --ci        # como o CI roda
npm test -- Timeline    # filtra por nome de arquivo
```

## Ao adicionar uma feature

Inclua pelo menos: um teste do fluxo principal da screen (com estados loading/erro quando fizer sentido), testes de utilitários/mappers com lógica real e, se houver textos novos, cobertura de que aparecem nos dois idiomas.
