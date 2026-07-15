# AION — Versionamento

O AION segue [Semantic Versioning](https://semver.org/lang/pt-BR/): `MAJOR.MINOR.PATCH`.

## Significado

| Parte     | Quando incrementa                                            |
| --------- | ------------------------------------------------------------ |
| **MAJOR** | Mudanças incompatíveis após estabilidade pública (pós-1.0.0) |
| **MINOR** | Nova funcionalidade compatível                               |
| **PATCH** | Correções e melhorias sem mudança funcional importante       |

## Fase atual: `0.x.y`

- Versão inicial: **`0.1.0`** (fundação).
- Durante `0.x`, mudanças importantes ainda podem ocorrer rapidamente e a API interna é instável — mesmo assim o `CHANGELOG.md` é mantido em toda mudança relevante.
- `1.0.0` só quando o app estiver estável para uso diário real com dados persistidos.

## Regras práticas

1. **Não** criar versão a cada commit — versões agrupam um conjunto coerente de mudanças (tipicamente o fechamento de uma fase ou um marco funcional).
2. Mudanças acumulam em `## [Unreleased]` no `CHANGELOG.md`; no release, viram uma seção versionada com data.
3. A versão é sincronizada em: `package.json` (`version`) e `app.json` (`expo.version`) — sempre juntas, no mesmo commit.
4. Commit de release: `chore(release): v0.2.0` + tag `v0.2.0`.

## Exemplo de fluxo

```text
… feats/fixes acumulam no [Unreleased] …
1. Atualizar CHANGELOG: [Unreleased] → [0.2.0] — YYYY-MM-DD
2. Bump em package.json e app.json para 0.2.0
3. git commit -m "chore(release): v0.2.0"
4. git tag v0.2.0
```
