# AION — Glossário de Domínio

Vocabulário canônico: termo em português (interface/conversa) ↔ termo técnico adotado no código. Manter nomenclatura consistente evita ambiguidade entre docs, código e UI.

| Português                | Código               | Definição                                                                                                                           |
| ------------------------ | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Tarefa                   | `Task`               | Ação com intenção de conclusão, geralmente associada a um dia; pode ter prazo e prioridade.                                         |
| Pendência                | `PendingItem`        | Algo que precisa ser resolvido e que pode ou não possuir data ou prazo (ex.: pagar fatura).                                         |
| Item da timeline         | `TimelineEntry`      | Qualquer momento renderizado na timeline de um dia (compromisso, tarefa, treino, tempo livre).                                      |
| Prioridade               | `Priority`           | Nível de importância: `critical` (Crítico), `urgent` (Urgente), `important` (Importante), `normal` (Normal), `optional` (Opcional). |
| Compromisso              | `Event`              | Bloco com horário definido (ex.: trabalho, consulta).                                                                               |
| Treino                   | `Workout`            | Sessão de exercícios de um dia (ex.: "Treino B — Peito, ombros e tríceps").                                                         |
| Exercício                | `Exercise`           | Movimento individual dentro de um treino, com séries e cargas.                                                                      |
| Série                    | `Set`                | Execução de um exercício (repetições × carga).                                                                                      |
| PR (recorde pessoal)     | `PersonalRecord`     | Melhor marca do usuário em um exercício.                                                                                            |
| Projeto                  | `Project`            | Iniciativa pessoal de longo prazo com progresso e próxima ação (ex.: o próprio AION).                                               |
| Ideia                    | `Idea`               | Projeto potencial ainda não iniciado.                                                                                               |
| Atividade de tempo livre | `FreeTimeActivity`   | Atividade praticável em tempo livre (programação, violino, leitura, xadrez, …).                                                     |
| Tempo livre              | `FreeTime`           | Bloco do dia sem compromissos, com duração e sugestões de atividades.                                                               |
| Streak                   | `Streak`             | Sequência de dias consecutivos mantendo um hábito (ex.: 6 dias treinando).                                                          |
| Pontos                   | `Points`             | Moeda interna ganha por ações concluídas; usada em resgates.                                                                        |
| Recompensa               | `Reward`             | Benefício pessoal resgatável com pontos (ex.: "Refeição livre — 500 pontos").                                                       |
| Conquista                | `Achievement`        | Marco desbloqueado por comportamento (ex.: "7 dias consecutivos treinando").                                                        |
| Resgate                  | `Redemption`         | Ato de trocar pontos por uma recompensa.                                                                                            |
| Recomendação             | `Recommendation`     | Sugestão do AION sobre o que fazer, hoje por heurística/mocks.                                                                      |
| Recomendação de IA       | `AiRecommendation`   | Recomendação gerada pelo assistente (Phase 7), sempre no idioma do app.                                                             |
| Projeto parado           | `StaleProject`       | Projeto há muito tempo sem atividade registrada, destacado na Home.                                                                 |
| Preferência de idioma    | `LanguagePreference` | `system` \| `pt-BR` \| `en-US` — escolha do usuário sobre o idioma da interface.                                                    |

## Notas de uso

- **Tarefa vs. Pendência:** tarefa nasce planejada para um dia; pendência é uma dívida em aberto que pressiona até ser resolvida. Na timeline ambas aparecem como `TimelineEntry` de kind `task` — a distinção formal vem na Phase 2.
- Novos termos entram aqui **no mesmo PR** em que o conceito aparece no código.
