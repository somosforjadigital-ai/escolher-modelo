# Contributing / Como contribuir

Contributions in English or Portuguese are welcome. / Contribuições em português ou inglês são bem-vindas.

## Easiest ways to help / Jeitos mais fáceis de ajudar

1. **Report a misfire.** The skill warned when it shouldn't have, or stayed silent when the model was wrong? Open an issue with your request, the session model and what happened.
   **Relate um erro.** A skill avisou quando não devia, ou ficou quieta com o modelo errado? Abra uma issue com o pedido, o modelo da sessão e o que aconteceu.
2. **Add a test case.** Add the request to `skills/escolher-modelo/testes.md` and the expected answer per model to `gabarito.md`.
   **Acrescente um caso de teste.** Coloque o pedido em `testes.md` e a resposta esperada por modelo em `gabarito.md`.
3. **Run the battery** on your model and add a row to the "Rodadas" table in `gabarito.md`.
   **Rode a bateria** no seu modelo e acrescente uma linha na tabela "Rodadas" do `gabarito.md`.
4. **Update the model table** when new models or prices ship (link the official source).
   **Atualize a tabela de modelos** quando sair modelo ou preço novo (com o link da fonte oficial).

## Rules / Regras

- Rule changes need the battery re-run; say the score in the pull request.
  Mudança de regra exige rodar a bateria de novo; diga a nota no pull request.
- No invented prices or benchmarks: every number needs a source.
  Nada de preço ou benchmark inventado: todo número precisa de fonte.
- Keep the hook small: it runs on every message.
  Mantenha o hook pequeno: ele roda em toda mensagem.
