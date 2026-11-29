// Cole aqui a URL gerada na implantação do Google Apps Script (termina com /exec)
const URL_PLANILHA = "https://script.google.com/macros/s/AKfycbybyRVag1JkUDBeh0iSXfNtA1ZWtKM_ZSeS7blnIfLW2LL_W6Ip2Yel5FqVzf2MeIcLMw/exec";

async function enviarCadastro(dados) {
  try {
    // O mode: "no-cors" evita bloqueios de segurança do navegador ao enviar para o Google
    await fetch(URL_PLANILHA, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(dados)
    });

    return { configurado: true, sucesso: true };
  } catch (erro) {
    console.error("Erro ao enviar cadastro para a planilha:", erro);
    return { configurado: true, sucesso: false, erro: erro };
  }
}
