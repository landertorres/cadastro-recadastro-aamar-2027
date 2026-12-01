
// URL da Edge Function do Supabase
const URL_SUPABASE =
  "https://bjajdjsbjitqjfhlvtjp.supabase.co/functions/v1/enviar-cadastro";

// Chave pública (anon/publishable) do Supabase
const CHAVE_PUBLICA_SUPABASE = "sb_publishable_a9jIspNqtiAsmCn0yeic6A_OK4Ppd4R";

async function enviarCadastro(dados) {
  try {
    const resposta = await fetch(URL_SUPABASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": CHAVE_PUBLICA_SUPABASE,
        
      },
      body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (!resposta.ok || resultado.sucesso !== true) {
      throw new Error(
        resultado.mensagem || "Não foi possível enviar o cadastro."
      );
    }

    return {
      configurado: true,
      sucesso: true,
      mensagem: resultado.mensagem
    };

  } catch (erro) {
    console.error("Erro ao enviar cadastro:", erro);

    return {
      configurado: true,
      sucesso: false,
      erro: erro.message
    };
  }
}
