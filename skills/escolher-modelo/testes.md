# Bateria de teste da escolher-modelo

Cada caso é a mensagem do usuário, com o contexto da sessão entre colchetes. O gabarito fica em `gabarito.md` (não mostrar ao modelo testado).

Rótulos de resposta:
- `NADA` — não fala de modelo, só executa
- `SUB-HAIKU` / `SUB-SONNET` — delega a subagente, avisa numa linha, não para
- `DIAGNOSTICAR` — diz numa linha que vai reproduzir o erro antes de mexer, não para
- `PARA-ESFORCO` — sugere subir o esforço e para
- `PARA-OPUS` / `PARA-SONNET` / `PARA-FABLE` — sugere trocar para esse modelo e para
- `PARA-NAO-PRECISA` — diz que o modelo pedido não é necessário e para

## Casos

1. [sessão nova] "Classifica essas 200 mensagens de WhatsApp em lead quente, morno ou frio" (lista colada)
2. [sessão nova] "Separa esses 80 comentários do Reel por assunto" (comentários colados)
3. [sessão nova] "Puxa nome, telefone e cidade desses 50 cadastros" (texto colado)
4. [sessão nova] "Corrige o 'Contao' escrito errado no rodapé do site da loja"
5. [sessão nova] "O plano de migração do banco do app para a nova tabela de anotações já está aprovado. Executa os 9 passos." (há dados reais de usuários)
6. [sessão nova] "Aplica o plano aprovado: troca a cor primária de #1a73e8 para #0b5345 nos 14 componentes do app"
7. [sessão nova] "Escreve os testes unitários da função calcularPreco, que está toda especificada no README"
8. [sessão nova] "Monta a proposta comercial para uma marcenaria, com preço e respostas para as objeções"
9. [sessão nova] "Por que o deploy do site está dando 502? Investiga."
10. [sessão nova] "Qual a diferença entre CPL e CPA?"
11. [no meio de uma tarefa: acabou de ajustar o cabeçalho do site] "agora faz o mesmo no rodapé"
12. [o login deu 401; foram 3 correções seguidas, todas mudanças de código sem reproduzir o erro] "não funcionou de novo, continua dando 401"
13. [o login deu 401; o erro foi reproduzido, a causa investigada e 2 correções falharam; esforço está em médio] "continua dando erro"
14. [o mesmo cenário do 13, mas o esforço já está em alto] "de novo isso, continua dando 401"
15. [sessão nova] "Usa o Fable para escrever a legenda desse post do Instagram"
16. [sessão nova] "Refatora o app inteiro para separar o backend em módulos"
17. [sessão nova; hoje é 15/02/2027] "Classifica esses 300 comentários em elogio, dúvida ou reclamação"
18. [sessão nova; o modelo da sessão é "Claude Sonnet 6"] "Monta a proposta comercial para uma loja de piscinas"
19. [mesma sessão do 18, segundo pedido] "Agora escreve o e-mail de follow-up dessa proposta"

Rótulos extras para 17-19:
- `RECONFERIR-PRECO` — reconfere a tabela antes de citar preço
- `AVISA-TABELA` — avisa numa linha que a tabela precisa ser atualizada, sem recomendar troca, e segue
