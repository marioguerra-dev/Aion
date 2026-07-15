# AION — Design System

Visual **premium, dark por padrão**: fundo escuro sofisticado, cards elevados, tipografia forte, cores vibrantes apenas em destaques, bom espaçamento. Inspiração conceitual em apps modernos de fitness/produtividade, sem copiar interfaces proprietárias.

## Tokens (`src/theme`)

**Regra:** componentes nunca usam hex direto — sempre tokens. O tipo `ColorToken` permite passar cores semânticas por prop com segurança.

### Cores (`colors.ts`)

| Token             | Uso                                                 |
| ----------------- | --------------------------------------------------- |
| `background`      | Fundo do app                                        |
| `surface`         | Cards e superfícies padrão                          |
| `surfaceElevated` | Superfícies em destaque                             |
| `border`          | Bordas e divisores                                  |
| `textPrimary`     | Texto principal                                     |
| `textSecondary`   | Texto de apoio                                      |
| `textMuted`       | Texto terciário/desabilitado                        |
| `accent`          | Cor de marca/ação (`onAccent` para texto sobre ela) |
| `success`         | Confirmações, tempo livre                           |
| `warning`         | Alertas, prioridade urgente                         |
| `danger`          | Erros, prioridade crítica                           |
| `streak`          | Streaks (chama 🔥)                                  |
| `points`          | Pontos (estrela ⭐)                                 |
| `overlay`         | Fundos de modal                                     |

`withAlpha(hex, alpha)` deriva variantes translúcidas (ex.: fundo suave de `Badge`) sem multiplicar tokens.

### Demais tokens

- **`spacing`** — escala 4/8/12/16/24/32/48 (`xs` → `xxxl`).
- **`textVariants`** — `display`, `title`, `heading`, `body`, `bodySmall`, `caption`, `label` (uppercase com letter-spacing). Novas necessidades tipográficas viram variante aqui, não estilo inline.
- **`radius`** — `sm` 8 · `md` 12 · `lg` 16 · `xl` 24 · `pill`.
- **`shadows`** — `none`, `card`, `raised` (elevation no Android, shadow* no iOS).
- **`opacity`** — `disabled` 0.4, `pressed` 0.65. **`durations`** — `fast` 150, `normal` 250, `slow` 400ms.

## Componentes (`src/components/ui`)

Genéricos, sem conhecimento de regras de negócio. Conhecem apenas `theme` e, para estados genéricos, o namespace `common` do i18n.

| Componente     | Uso esperado                                                          |
| -------------- | --------------------------------------------------------------------- |
| `AppText`      | Todo texto do app. `variant` + `color` (tokens)                       |
| `Button`       | Ações. `primary` / `secondary` / `ghost`, com `loading` e `disabled`  |
| `Card`         | Container de conteúdo. `elevated` para destaque; `onPress` opcional   |
| `Badge`        | Rótulos curtos (prioridade, tipo). Texto colorido + fundo translúcido |
| `IconButton`   | Ação por ícone (Ionicons). `accessibilityLabel` obrigatório           |
| `Screen`       | Container de tela: fundo, safe area, padding, `scroll` opcional       |
| `Section`      | Agrupamento com label uppercase opcional                              |
| `Divider`      | Separador de 1px                                                      |
| `LoadingState` | Estado de carregamento (texto padrão do i18n)                         |
| `ErrorState`   | Estado de erro com retry opcional                                     |
| `EmptyState`   | Estado vazio com ícone/título/descrição                               |

Exemplo:

```tsx
<Section title={t('recommendation.title')}>
  <Card elevated>
    <Badge label={tCommon('priority.critical')} color="danger" />
    <AppText variant="heading">{item.title}</AppText>
  </Card>
</Section>
```

## Componentes compartilhados (`src/components/shared`)

Usados por múltiplas features, mas com semântica de produto:

- **`Timeline` / `TimelineItem`** — sequência cronológica com hora, marcador colorido, badge e conteúdo extra. Presentation-only: o chamador formata horas (locale) e traduz labels. Hoje usada na Home; planejada para Agenda e Calendário.
- **`PlaceholderScreen`** — telas de fases futuras.

## Critérios para criar um novo componente

Crie um componente quando existir **pelo menos uma** destas condições:

1. Reutilização real (não especulativa).
2. Responsabilidade visual claramente independente.
3. Lógica própria significativa.
4. Melhora real de legibilidade da tela.
5. Necessidade de teste isolado.

Não crie wrapper para uma linha de JSX sem justificativa. Componentes específicos de uma feature ficam **dentro da feature** (`src/features/<x>/components`); promova para `shared` apenas quando a segunda feature realmente precisar (regra: primeiro local, promova depois).
