// Hook UserPromptSubmit: injeta a triagem de modelo antes de cada pedido.
// O texto vai para o contexto do Claude; o usuario nao ve.
// Mensagens curtas de confirmacao ("ok", "segue", "valeu") nao recebem o lembrete.

const CONFIRMACAO = /^(ok(ay)?|segue|sim|n[aã]o|valeu|vlw|obrigad[oa]|brigad[oa]|beleza|blz|show|top|isso|pode( ir| seguir| fazer)?|manda|faz|fechado|certo|perfeito|boa|massa|entendi|t[aá] bom|tudo bem|bora)[\s.!?,👍🙏]*$/i;

let entrada = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (entrada += c));
process.stdin.on("end", () => {
  let pedido = "";
  try {
    pedido = (JSON.parse(entrada).prompt || "").trim();
  } catch {
    // Sem JSON legivel: injeta o lembrete por seguranca.
  }
  if (pedido && (pedido.length < 4 || CONFIRMACAO.test(pedido))) return;

  console.log(
    "[escolher-modelo] Antes de executar, compare a tarefa com o modelo do seu prompt de sistema. " +
    "Pergunta, conversa, ajuste pequeno ou continuação: nada a dizer. " +
    "Perfis: volume/repetição = Haiku; código ou plano já especificado = Sonnet; decisão, diagnóstico, várias partes ou migração (mesmo com plano pronto) = Opus; Fable só para o que o Opus já tentou. " +
    "Já está no modelo do perfil: só execute. Em modelo MAIS CARO que o perfil Haiku ou Sonnet: delegue a subagente desse modelo (se grande), avise numa linha e não pare. " +
    "Em modelo MAIS BARATO que o perfil, ou no Fable com tarefa de perfil Opus: modelo errado. " +
    "Modelo errado: diga qual, por quê e /model, e PARE até trocar ou 'segue'. " +
    "Falha repetida, modelo fora desses quatro, pedido de Fable ou aviso com preço: leia a skill escolher-modelo (SKILL.md) antes. Avisos sempre no idioma do usuário."
  );
});
