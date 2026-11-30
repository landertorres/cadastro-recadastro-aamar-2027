
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({
        sucesso: false,
        mensagem: "Método não permitido."
      })
    };
  }

  try {
    const URL_PLANILHA = process.env.URL_PLANILHA;
    const CHAVE_SEGURANCA = process.env.CHAVE_SEGURANCA;

    if (!URL_PLANILHA || !CHAVE_SEGURANCA) {
      throw new Error("Configuração do servidor incompleta.");
    }

    const dados = JSON.parse(event.body || "{}");

    const resposta = await fetch(URL_PLANILHA, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        ...dados,
        chaveSeguranca: CHAVE_SEGURANCA
      })
    });

    const resultado = await resposta.json();

    if (!resposta.ok || resultado.sucesso !== true) {
      throw new Error(
        resultado.mensagem || "Não foi possível registrar o cadastro."
      );
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(resultado)
    };

  } catch (erro) {
    console.error("Erro na integração:", erro);

    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        sucesso: false,
        mensagem: erro.message
      })
    };
  }
};
