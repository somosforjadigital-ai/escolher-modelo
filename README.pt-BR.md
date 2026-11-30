# escolher-modelo

[English](README.md) · **Português**

Triagem de modelo para o [Claude Code](https://claude.com/claude-code), em português.

Antes de cada pedido, o Claude compara a tarefa com o modelo da sessão. Se o modelo serve, ele não diz nada e só executa. Ele só se manifesta quando o modelo está errado:

- **Modelo mais barato que a tarefa pede** (Sonnet num diagnóstico, Haiku numa decisão): avisa qual usar, mostra o `/model` e para até você trocar ou responder "segue".
- **Modelo mais caro que a tarefa pede** (Opus classificando 200 mensagens): não para. Manda a parte repetitiva para um subagente Haiku ou Sonnet, avisa numa linha e confere o resultado.
- **A mesma coisa falhando de novo:** sobe um degrau de cada vez: primeiro reproduzir o erro, depois subir o esforço, só então trocar de modelo.
- **Conversa, pergunta, ajuste pequeno ou continuação:** nunca. Trocar de modelo no meio da sessão perde o cache e custa mais do que economiza.

## Os perfis

| Modelo | Papel |
|---|---|
| Haiku | Volume e repetição: classificar, separar, extrair, resumir muitos itens curtos |
| Sonnet | Tarefa com o mapa desenhado: plano aprovado, erro já localizado, especificação pronta |
| Opus | O padrão: planejar, decidir, diagnosticar, código com várias partes, migração |
| Fable | O chefão: o que o Opus em esforço alto já tentou e não resolveu |

A tabela de preços no `SKILL.md` foi conferida em 11/11/2026 e tem validade de 60 dias. Vencida, a skill manda reconferir antes de citar preço.

## Instalar

### Como plugin (recomendado)

No Claude Code:

```
/plugin marketplace add somosforjadigital-ai/escolher-modelo
/plugin install escolher-modelo@escolher-modelo
```

O hook já vem ligado. Precisa do `node` no PATH.

### À mão

1. Copie `skills/escolher-modelo/` para `~/.claude/skills/escolher-modelo/`.
2. Copie `hooks/lembrete.js` para a mesma pasta.
3. No `~/.claude/settings.json`, acrescente (troque pelo caminho real da sua pasta):

```json
"hooks": {
  "UserPromptSubmit": [
    { "hooks": [ { "type": "command", "command": "node /caminho/para/.claude/skills/escolher-modelo/lembrete.js" } ] }
  ]
}
```

## Como funciona

- `hooks/lembrete.js` roda a cada mensagem (hook `UserPromptSubmit`) e injeta um lembrete curto no contexto do Claude. Você não vê o lembrete. Mensagens de confirmação ("ok", "segue", "valeu") são puladas.
- `skills/escolher-modelo/SKILL.md` tem as regras completas, que o Claude lê quando o caso é difícil: falha repetida, modelo fora da tabela, pedido de Fable ou aviso com preço.
- `skills/escolher-modelo/testes.md` e `gabarito.md` são a bateria de 19 casos usada para calibrar as regras em cada modelo. Rode de novo sempre que mudar uma regra.

O lembrete não bloqueia nada, não muda o seu pedido e não manda dado para fora: é só texto impresso no terminal.

## Limites

- Os nomes de modelo (Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2) são os de novembro de 2026. Com modelo novo, a skill avisa uma vez que a tabela precisa ser atualizada e não recomenda troca até isso acontecer.
- A decisão é do Claude lendo as regras, não de um classificador. Erra às vezes. A bateria de testes existe para medir isso.

## Contribuir

Issues e pull requests são bem-vindos, principalmente casos novos para a bateria (`testes.md` + `gabarito.md`) e a tabela atualizada quando sair modelo novo.

## Licença

[MIT](LICENSE)
