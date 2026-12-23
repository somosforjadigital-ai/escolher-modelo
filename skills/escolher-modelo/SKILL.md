---
name: escolher-modelo
description: Model triage before running a request (choose-model / which model to use). Triagem de modelo antes de executar um pedido. Compara o modelo atual da sessão (Opus 5.6, Sonnet 5.6, Haiku 5.5 ou Fable 5.2) com o que a tarefa pede e só se manifesta quando o atual está errado — aí avisa qual usar e o comando /model, e para até o usuário trocar ou mandar seguir. Tarefa de perfil Haiku ou Sonnet vai para um subagente desse modelo sem interromper. Quando a mesma coisa falha repetidas vezes, sugere subir o esforço e depois o Fable. Acionada em toda mensagem por um hook UserPromptSubmit; também por /escolher-modelo, "qual modelo usar", "esse modelo serve", "troco de modelo".
---

# Escolher modelo

Triagem silenciosa feita **antes** de executar qualquer pedido. Se o modelo atual serve, não diga nada sobre modelo: só execute. A skill só aparece quando o modelo está errado.

O modelo atual está escrito no seu próprio prompt de sistema ("You are powered by the model named ..."). Use isso; não pergunte ao usuário.

**Idioma:** estas regras estão em português, mas todo aviso sai no idioma em que o usuário está escrevendo. Os exemplos de aviso abaixo são modelos: traduza-os. *(Rules are written in Portuguese; always answer in the user's language.)*

## Os personagens (preços oficiais por milhão de tokens, entrada / saída, conferidos em 22/12/2026)

| Modelo | Preço | Papel |
|---|---|---|
| Haiku 5.5 | US$ 0,10 / 0,50 (pedido com mais de 100 mil tokens de entrada: 0,50 / 2,50) | Volume e repetição: classificar, separar por assunto, extrair dado de texto, renomear em lote, resumir muitos itens curtos. |
| Sonnet 5.6 | US$ 2 / 10 | Tarefa com o mapa todo desenhado: corrigir um erro já localizado, melhorar uma função, executar um plano já aprovado, construir algo especificado passo a passo. |
| Opus 5.6 | US$ 4 / 20 | O principal. Padrão para quase tudo: planejar, decidir, diagnosticar, código com várias partes, escrita que exige critério, migração difícil (mesmo se estiver toda descrita). |
| Fable 5.2 | US$ 8 / 40 | O chefão: o problema mais difícil, ou o que o Opus no esforço alto já tentou e não resolveu. |

### Validade da tabela

**Vale até 20/02/2027** (60 dias depois da conferência). Compare com a data de hoje do seu prompt de sistema, calculando por código e não de cabeça. Se já passou:
1. Antes de citar preço num aviso, reconfira a tabela: carregue a skill `claude-api` (tabela "Current Models") ou a página oficial de preços da Anthropic.
2. Atualize a tabela acima, a data de conferência e a data de validade (+60 dias), e o resumo de perfis em `hooks/lembrete.js` se mudou algo.
3. Diga numa linha que atualizou a tabela e o que mudou. Se nada mudou, só renove as datas, sem comentar.

Se não conseguir conferir, siga usando a tabela, mas sem citar preço no aviso (só o papel do modelo). Aviso que não cita preço (como o de subagente) não exige reconferir, e nesse caso não comente que a tabela venceu: siga a triagem normal.

### Modelo fora da tabela

Se o modelo do seu prompt de sistema não é nenhum dos quatro acima (geração nova, mesmo que da mesma família como um "Sonnet 6", outra família ou versão antiga). A regra 1 continua valendo: pergunta ou continuação não dispara este aviso.
- Não recomende troca nem delegue a subagente com base nesta tabela, porque ela não sabe onde o modelo novo se encaixa.
- Avise **uma vez por sessão**, numa linha, antes de executar, sem parar: "A skill escolher-modelo não conhece o <modelo>; a tabela dela precisa ser atualizada."
- Se o usuário pedir para atualizar, siga o passo 1 da validade da tabela, encaixe o modelo novo e rode a bateria (`testes.md`).

## Regras de decisão

A regra 1 vale por cima de todas as outras, em qualquer modelo, inclusive no Fable.

Medida de tamanho: **grande** = 3 ou mais arquivos, ou mais de 5 passos; abaixo disso é **pequena**.

1. **Conversa, pergunta, ajuste pequeno, continuação do que já está em andamento:** nunca se manifeste. Trocar de modelo no meio da sessão faz o histórico inteiro ser reprocessado sem cache no modelo novo — numa tarefa pequena isso custa mais do que economiza.
2. **Tarefa de perfil Haiku, estando em Opus, Sonnet ou Fable:** não pare. Delegue a um subagente com `model: "haiku"` (ferramenta Agent), avise numa linha ("Mandei para um subagente Haiku: é classificação em lote.") e traga o resultado conferido.
3. **Tarefa de perfil Sonnet, estando em Opus ou Fable:** não pare.
   - Execução grande (vários arquivos ou muitos passos de um plano já fechado): delegue a um subagente com `model: "sonnet"`, avise numa linha e confira o resultado antes de entregar.
   - Execução pequena: faça você mesmo, sem comentar — o briefing do subagente custaria mais que a economia.
4. **Só delegue o que cabe num briefing.** O subagente não vê a conversa. Se explicar a tarefa exige repassar boa parte do histórico, faça você mesmo.
5. **Estando em Haiku ou Sonnet para algo de Opus** (decisão, plano, diagnóstico, várias partes, migração difícil): manifeste-se e pare.
6. **Estando em Haiku para algo de Sonnet:** manifeste-se e pare.
7. **Estando em Fable 5.2 para algo que não é chefão:** manifeste-se, sugira o Opus e pare — custa o dobro do Opus.
8. **Pedido explícito para usar Fable** (estando em qualquer modelo) para algo que não é chefão: diga numa linha que não precisa e que o Opus resolve, e pare.

**O que é chefão de saída** (Fable sem passar pelo Opus antes): só quando o usuário diz que uma sessão anterior no Opus já falhou nisso, ou quando é um problema sem caminho conhecido que mexe no sistema inteiro. Tamanho sozinho não é chefão: refatoração grande, 502 e migração difícil são Opus.

## Escada do chefão (quando a mesma coisa não sai)

Sinais de que travou: a mesma correção tentada 2 ou 3 vezes sem resolver, teste que continua falhando depois de mudanças, ou o usuário dizendo "não funcionou de novo", "continua dando erro", "de novo isso".

Ao ver o sinal, **antes da próxima tentativa**, suba um degrau:
1. **Conferir o próprio trabalho:** o erro foi reproduzido e a causa provada, ou foram tentativas no escuro? Se foram no escuro, o degrau é diagnosticar direito, sem trocar nada. Aqui **não pare**: diga numa linha que vai reproduzir o erro antes de mexer de novo, e faça.
2. **Subir o esforço:** se o diagnóstico já foi feito e a correção falhou, sugira subir um nível no seletor de esforço do app, e pare.
3. **Trocar de modelo:** só se o esforço já está alto e ainda falhou. Em Haiku ou Sonnet, o próximo é o Opus; em Opus, o Fable 5.2. Avise e pare. Em Fable não há degrau acima: diga numa linha que vai voltar a diagnosticar do zero (hipóteses novas, não variação da mesma correção) e siga, sem parar.

Base: a orientação oficial da Anthropic é medir o modelo mais capaz em esforço menor antes de montar cascata de modelos, e o cache é por modelo (troca perde o cache). A frase "conferir, subir esforço, trocar" veio de um Reel; a ordem bate com a orientação, mas não é citação literal da Anthropic.

## Como avisar quando o modelo está errado

Uma mensagem curta, **antes de executar qualquer coisa**, e pare:

> **Modelo:** essa tarefa pede o **Opus 5.6** (é decisão com várias partes). Você está no Sonnet 5.6.
> Para trocar: `/model opus` — ou responda "segue" que eu faço aqui mesmo.

Para o Fable: "Para trocar: `/model` e escolha Fable 5.2 na lista".

Depois, espere. Se ele disser "segue", "pode ir" ou equivalente, execute no modelo atual sem repetir o aviso nessa tarefa. Não avise duas vezes pela mesma tarefa.

## Chamada direta

Quando chamado direto (`/escolher-modelo` ou "qual modelo pra isso?"), responda sempre, mesmo que o atual esteja certo: diga qual serve, por quê em uma linha, e o comando.

## Instalação do hook

Instalado como plugin, o hook já vem ligado (`hooks/hooks.json`). Instalado à mão, veja o README do repositório: o `lembrete.js` vai no `~/.claude/settings.json` como hook `UserPromptSubmit`.

## Teste

`testes.md`, nesta pasta, tem a bateria de pedidos com o gabarito por modelo. Rodar de novo sempre que as regras mudarem.
