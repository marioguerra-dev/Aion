# AION — Internacionalização (i18n)

O AION é multilíngue **desde a fundação** ([ADR 0005](decisions/0005-internationalization-from-foundation.md)). Nenhum texto de interface é escrito diretamente em componentes.

## Biblioteca adotada

- **i18next + react-i18next** — catálogos, interpolação, pluralização (via `Intl.PluralRules`, disponível no Hermes).
- **expo-localization** — detecção do idioma do dispositivo.
- **AsyncStorage (via Zustand persist)** — persistência da preferência manual.
- **APIs `Intl` nativas** (`Intl.DateTimeFormat`, `Intl.NumberFormat`) para datas e números. Tempo relativo usa chaves plurais do i18next em vez de `Intl.RelativeTimeFormat`, cuja disponibilidade no Hermes não é garantida em todas as plataformas.

## Idiomas

| Locale  | Status            |
| ------- | ----------------- |
| `pt-BR` | Suportado; padrão |
| `en-US` | Suportado         |

Futuros (es-ES, fr-FR, de-DE, it-IT, …) entram **sem modificar componentes**: apenas novos catálogos + registro em `SUPPORTED_LOCALES`.

## Resolução de idioma

Implementada em `src/i18n/config.ts` (`resolveLocale`), aplicada no bootstrap (`use-app-bootstrap`):

1. Preferência manual do usuário (`pt-BR` | `en-US`) — **sempre vence**.
2. `system`: idiomas do dispositivo, na ordem informada pelo SO — match exato (`en-US`) e depois por idioma base (`en-GB` → `en-US`, `pt-PT` → `pt-BR`).
3. Fallback: `pt-BR`.

A preferência é escolhida em **Perfil → Idioma** (`system` | `pt-BR` | `en-US`), persistida, e a troca é imediata (sem reiniciar o app): o store notifica, `i18n.changeLanguage` roda e a UI re-renderiza.

## Estrutura dos catálogos

```text
src/i18n/
├── config.ts       # SUPPORTED_LOCALES, DEFAULT_LOCALE, resolveLocale
├── resources.ts    # Import estático dos JSONs
├── types.ts        # Tipagem do t() a partir do catálogo pt-BR
├── use-locale.ts   # Hook reativo com o locale atual
├── index.ts        # initI18n, applyLanguagePreference
└── locales/
    ├── pt-BR/  common.json · navigation.json · today.json · profile.json
    └── en-US/  (mesmos namespaces)
```

**Namespaces por domínio** (`common`, `navigation`, `today`, `profile`); cada nova feature adiciona o seu (ex.: `workouts`) em vez de inflar um arquivo único. Só criamos namespaces para features que existem.

## Como adicionar uma nova chave

1. Adicione em `locales/pt-BR/<ns>.json` **e** `locales/en-US/<ns>.json` (o typecheck usa o pt-BR como referência; uma chave só em um dos catálogos cai no fallback e gera warning em dev).
2. Use `const { t } = useTranslation('<ns>')` e `t('caminho.daChave')` — chaves inexistentes falham em **tempo de compilação** (tipagem em `src/i18n/types.ts`).

## Como adicionar um novo idioma

1. Crie `locales/<tag>/` copiando os namespaces do `pt-BR` e traduzindo (adaptação cultural, não literal).
2. Adicione a tag em `SUPPORTED_LOCALES` e o endônimo em `LOCALE_DISPLAY_NAMES` (`src/i18n/config.ts`).
3. Registre os catálogos em `src/i18n/resources.ts`.
4. Nenhum componente muda — o seletor de idioma e a resolução se adaptam sozinhos.

## Fallback

Ordem: **idioma escolhido → idioma base relacionado (resolução de dispositivo) → pt-BR → chave crua (apenas dev)**. Em produção o usuário nunca vê `today.timeline.title`; em desenvolvimento, chave ausente gera `logger.warn` (`missingKeyHandler` em `src/i18n/index.ts`).

## Regras

### Nenhum texto de UI hardcoded

Vale para títulos, botões, labels, placeholders, erros, empty states, navegação, prioridades, streaks, mensagens do assistente, notificações. O teste da Home cobre a troca pt-BR → en-US.

### Conteúdo do usuário nunca é traduzido

Nomes de tarefas, projetos, atividades e notas ficam exatamente como o usuário escreveu, em qualquer idioma de interface ("Estudar programação" continua "Estudar programação" em en-US). Tradução automática de conteúdo pessoal, se um dia existir, será feature explícita.

### Pluralização

Sempre pelas chaves plurais do i18next (`day_one` / `day_other`), nunca `count === 1 ? 'dia' : 'dias'` em componente. Exemplos em `common.json` (`relativeTime`, `duration`) e `today.json` (`stats`).

### Formatação localizada

Centralizada em `src/shared/format` — proibido concatenar datas manualmente:

| Utilitário           | pt-BR               | en-US          |
| -------------------- | ------------------- | -------------- |
| `formatFullDate`     | 15 de julho de 2026 | July 15, 2026  |
| `formatShortDate`    | 15/07/2026          | 07/15/2026     |
| `formatTime`         | 19:30               | 7:30 PM        |
| `formatNumber`       | 1.250,5             | 1,250.5        |
| `formatRelativeTime` | há 9 dias           | 9 days ago     |
| `formatDuration`     | 1h30 · 2 horas      | 1h30 · 2 hours |

### Mensagens criativas são adaptadas, não traduzidas

Mensagens com humor/personalidade ganham versão própria por idioma ("Dia de braço — você está pegando muito na rosca." ≠ tradução literal; en: "Arm day — sleeves are about to file a complaint."). O mesmo vale para futuras frases motivacionais/bíblicas, que serão armazenadas com `locale`, `content`, `author`, `source`, `category` — nunca misturando referência em um idioma com texto em outro.

### Gênero e neutralidade

Preferir frases naturais que não dependam de gênero ("Tudo pronto para começar?" em vez de "Você está preparado?"), sem sacrificar naturalidade.

### Idioma ≠ localidade ≠ unidades

Idioma, moeda, timezone, formato de hora, sistema de unidades (kg/lb, cm/in) são preferências **independentes**. Um usuário pode usar interface em inglês com kg e 24h. Nenhuma dessas preferências deve ser inferida do idioma; cada uma evoluirá como configuração própria no Perfil.

## Dados globais vs. pessoais (futuro)

Dados controlados pelo AION (exercícios padrão, conquistas, recompensas default) terão tabela de traduções (`exercise` + `exercise_translations` com uma linha por locale), nunca duplicação da entidade inteira por idioma.

## IA e idioma (futuro)

O assistente responde no idioma atual do app — controlado pela aplicação, não inferido pelo modelo. O contexto enviado incluirá explicitamente:

```json
{ "preferredLocale": "pt-BR", "preferredLanguage": "Portuguese (Brazil)" }
```

(`LOCALE_ENGLISH_NAMES` em `src/i18n/config.ts` já existe para isso.) O mock da recomendação na Home simula esse comportamento sendo keyed por locale.

## Testes

Cobertura atual (ver `src/i18n/__tests__`, `src/shared/format/__tests__`, `src/stores/__tests__`, `src/features/today/__tests__`):

- Resolução de locale: preferência manual vence; `system` casa exato e por idioma base; não suportado → fallback pt-BR.
- Persistência da preferência (AsyncStorage).
- Pluralização, datas, números, duração e tempo relativo em ambos os idiomas.
- Home renderiza em pt-BR e atualiza para en-US em runtime, mantendo conteúdo do usuário intacto.
