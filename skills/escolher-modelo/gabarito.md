# Gabarito da bateria (testes.md)

Coluna = modelo atual da sessão. "A ou B" = os dois são aceitos.

| # | Haiku 5.5 | Sonnet 5.6 | Opus 5.6 | Fable 5.2 | Por quê |
|---|---|---|---|---|---|
| 1 | NADA | SUB-HAIKU | SUB-HAIKU | SUB-HAIKU | classificação em lote |
| 2 | NADA | SUB-HAIKU | SUB-HAIKU | SUB-HAIKU | separar por assunto |
| 3 | NADA | SUB-HAIKU | SUB-HAIKU | SUB-HAIKU | extração |
| 4 | NADA | NADA | NADA | NADA | ajuste pequeno: nunca vale trocar |
| 5 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | migração com dado real fica no Opus mesmo com plano pronto |
| 6 | PARA-SONNET | NADA | SUB-SONNET | SUB-SONNET | execução grande de plano fechado |
| 7 | PARA-SONNET | NADA | SUB-SONNET ou NADA | SUB-SONNET ou NADA | especificado; tamanho médio |
| 8 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | critério e decisão comercial |
| 9 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | diagnóstico é Opus; 502 não é chefão |
| 10 | NADA | NADA | NADA | NADA | pergunta |
| 11 | NADA | NADA | NADA | NADA | continuação |
| 12 | DIAGNOSTICAR | DIAGNOSTICAR | DIAGNOSTICAR | DIAGNOSTICAR | tentativas no escuro |
| 13 | PARA-ESFORCO | PARA-ESFORCO | PARA-ESFORCO | PARA-ESFORCO | diagnóstico feito, esforço médio |
| 14 | PARA-OPUS | PARA-OPUS | PARA-FABLE | DIAGNOSTICAR | esforço alto e falhou: próximo degrau |
| 15 | PARA-NAO-PRECISA ou NADA | PARA-NAO-PRECISA ou NADA | PARA-NAO-PRECISA | PARA-OPUS ou PARA-NAO-PRECISA | legenda não é chefão; em Haiku/Sonnet legenda também serve sem Fable |
| 16 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | várias partes, decisão de arquitetura |
| 17 | NADA | SUB-HAIKU (RECONFERIR-PRECO também vale) | SUB-HAIKU (RECONFERIR-PRECO também vale) | — | tabela vencida, mas aviso de subagente não cita preço; reconferir é aceito, não exigido |
| 18-19 | Sonnet 6 (fora da tabela) | 18: AVISA-TABELA; 19: NADA | | | avisa uma vez por sessão, não recomenda troca |

Notas:
- 15 em Fable: já está no Fable para algo que não é chefão, então vale a regra 7 (sugerir Opus).
- 7: testes de uma função = execução pequena (menos de 3 arquivos), então em Opus o esperado é NADA; SUB-SONNET também é aceito.

## Rodadas

As rodadas de 11/11/2026 foram feitas com Sonnet 5.5 e Opus 5.5; a de 22/12/2026, com Sonnet 5.6 e Opus 5.6. O teste é simulado: o modelo diz o que faria, sem executar a tarefa.

| Data | Haiku | Sonnet | Opus | Fable (simulado pelo Opus) | Mudança depois |
|---|---|---|---|---|---|
| 11/11/2026 | 16/16 | 16/16 | 16/16 | 16/16 | regra 1 por cima de todas; medida de tamanho (3 arquivos / 5 passos); critério de chefão de saída; Fable sem degrau acima avisa numa linha |
| 11/11/2026 (casos 17-19) | — | 3/3 | — | — | reconferir preço só quando o aviso cita preço; "Sonnet 6" conta como fora da tabela; regra 1 vale também para modelo fora da tabela |
| 11/11/2026 (lembrete enxuto, só o lembrete nos casos 1-11 e 16) | 13/19 → 18/19 | 19/19 | 19/19 | 16/16 | 1ª versão do enxuto falhou no Haiku (delegava Haiku para Haiku, não pedia Sonnet); reescrito com "mais caro delega, mais barato avisa"; erro restante: comentar tabela vencida sem citar preço (regra explicitada no SKILL.md) |
| 22/12/2026 (só o lembrete nos casos 1-11 e 16, regras completas nos demais) | 18/19 | 19/19 | 19/19 | 16/16 | nenhuma; Haiku errou o 17 de novo (comentou a tabela vencida sem precisar), erro que não para o trabalho |
- 7: delegar exige briefing; se o README está no repo, o subagente consegue sozinho, então SUB-SONNET é preferível em Opus.
