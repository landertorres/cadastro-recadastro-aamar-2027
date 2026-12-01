const form = document.getElementById("formCadastro");
const ministerio = document.getElementById("ministerio");
const regiao = document.getElementById("regiao");
const distrito = document.getElementById("distrito");
const unidade = document.getElementById("unidade");
const cpf = document.getElementById("cpf");
const mensagem = document.getElementById("mensagemFormulario");
const painelFormulario = document.getElementById("painelFormulario");
const telaSucesso = document.getElementById("telaSucesso");

function preencherSelect(select, valores, textoInicial) {
  select.innerHTML = "";
  const inicial = document.createElement("option");
  inicial.value = "";
  inicial.textContent = textoInicial;
  select.appendChild(inicial);
  [...new Set(valores)].sort((a, b) => a.localeCompare(b, "pt-BR")).forEach(valor => {
    const option = document.createElement("option");
    option.value = valor;
    option.textContent = valor;
    select.appendChild(option);
  });
  select.disabled = valores.length === 0;
}

function limparAbaixo(nivel) {
  if (nivel <= 1) preencherSelect(regiao, [], "Selecione primeiro o ministério");
  if (nivel <= 2) preencherSelect(distrito, [], "Selecione primeiro a região");
  if (nivel <= 3) preencherSelect(unidade, [], "Selecione primeiro o distrito");
}

ministerio.addEventListener("change", () => {
  limparAbaixo(1);
  if (!ministerio.value) return;
  const regioes = BASE_LOCAL
    .filter(item => item.ministerio === ministerio.value)
    .map(item => item.regiao);
  preencherSelect(regiao, regioes, regioes.length ? "Selecione a região" : "Nenhuma região cadastrada");
});

regiao.addEventListener("change", () => {
  limparAbaixo(2);
  if (!regiao.value) return;
  const distritos = BASE_LOCAL
    .filter(item => item.ministerio === ministerio.value && item.regiao === regiao.value)
    .map(item => item.distrito);
  preencherSelect(distrito, distritos, distritos.length ? "Selecione o distrito" : "Nenhum distrito cadastrado");
});

distrito.addEventListener("change", () => {
  limparAbaixo(3);
  if (!distrito.value) return;
  const unidades = BASE_LOCAL
    .filter(item => item.ministerio === ministerio.value &&
      item.regiao === regiao.value && item.distrito === distrito.value)
    .map(item => item.unidade);
  preencherSelect(unidade, unidades, unidades.length ? "Selecione o clube/sociedade" : "Nenhum clube/sociedade cadastrado");
});

function mostrarResultadoCpf() {
  const erroCpf = document.getElementById("erroCpf");
  const numeros = cpf.value.replace(/\D/g, "");

  cpf.classList.remove("campo-invalido", "campo-valido");
  cpf.setAttribute("aria-invalid", "false");

  if (numeros.length === 0) {
    erroCpf.textContent = "";
    erroCpf.classList.remove("sucesso-cpf");
    return;
  }

  if (numeros.length < 11) {
    erroCpf.textContent = "Digite os 11 números do CPF.";
    erroCpf.classList.remove("sucesso-cpf");
    cpf.classList.add("campo-invalido");
    cpf.setAttribute("aria-invalid", "true");
    return;
  }

  if (!cpfValido(cpf.value)) {
    erroCpf.textContent = "CPF inválido. Confira os números digitados.";
    erroCpf.classList.remove("sucesso-cpf");
    cpf.classList.add("campo-invalido");
    cpf.setAttribute("aria-invalid", "true");
    return;
  }

  erroCpf.textContent = "CPF válido.";
  erroCpf.classList.add("sucesso-cpf");
  cpf.classList.add("campo-valido");
}

// MÁSCARA DO CPF
cpf.addEventListener("input", () => {
  let numeros = cpf.value.replace(/\D/g, "").slice(0, 11);

  let formatado = numeros;

  if (numeros.length > 9) {
    formatado = numeros.replace(
      /^(\d{3})(\d{3})(\d{3})(\d{1,2})$/,
      "$1.$2.$3-$4"
    );
  } else if (numeros.length > 6) {
    formatado = numeros.replace(
      /^(\d{3})(\d{3})(\d{1,3})$/,
      "$1.$2.$3"
    );
  } else if (numeros.length > 3) {
    formatado = numeros.replace(
      /^(\d{3})(\d{1,3})$/,
      "$1.$2"
    );
  }

  cpf.value = formatado;

  if (numeros.length === 11) {
    mostrarResultadoCpf();
  } else {
    document.getElementById("erroCpf").textContent = "";
    document.getElementById("erroCpf").classList.remove("sucesso-cpf");
    cpf.classList.remove("campo-invalido", "campo-valido");
    cpf.setAttribute("aria-invalid", "false");
  }
});

  cpf.addEventListener("blur", mostrarResultadoCpf);

  cpf.addEventListener("input", () => {
  // Remove tudo que não for número
  let numeros = cpf.value.replace(/\D/g, "").slice(0, 11);

  // Formata o CPF
  let formatado = numeros;

  if (numeros.length > 9) {
    formatado = numeros.replace(
      /^(\d{3})(\d{3})(\d{3})(\d{1,2})$/,
      "$1.$2.$3-$4"
    );
  } else if (numeros.length > 6) {
    formatado = numeros.replace(
      /^(\d{3})(\d{3})(\d{1,3})$/,
      "$1.$2.$3"
    );
  } else if (numeros.length > 3) {
    formatado = numeros.replace(
      /^(\d{3})(\d{1,3})$/,
      "$1.$2"
    );
  }

  cpf.value = formatado;

  if (numeros.length === 11) {
    mostrarResultadoCpf();
  } else {
    document.getElementById("erroCpf").textContent = "";
    document.getElementById("erroCpf").classList.remove("sucesso-cpf");
    cpf.classList.remove("campo-invalido", "campo-valido");
    cpf.setAttribute("aria-invalid", "false");
  }
});

cpf.addEventListener("blur", () => {
  if (cpf.value.trim()) mostrarResultadoCpf();
});

function cpfValido(valor) {
  const n = valor.replace(/\D/g, "");
  if (n.length !== 11 || /^([0-9])\1{10}$/.test(n)) return false;
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += Number(n[i]) * (10 - i);
  let digito = (soma * 10) % 11;
  if (digito === 10) digito = 0;
  if (digito !== Number(n[9])) return false;
  soma = 0;
  for (let i = 0; i < 10; i++) soma += Number(n[i]) * (11 - i);
  digito = (soma * 10) % 11;
  if (digito === 10) digito = 0;
  return digito === Number(n[10]);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  mensagem.textContent = "";
  document.getElementById("erroCpf").textContent = "";

  if (!cpfValido(cpf.value)) {
    mostrarResultadoCpf();
    cpf.focus();
    return;
  }
  if (!form.reportValidity()) return;

  const dados = Object.fromEntries(new FormData(form).entries());

dados.cpf = dados.cpf.replace(/\D/g, "");
dados.consentimento = document.getElementById("consentimento").checked;
dados.dataHora = new Date().toISOString();

// Preparar comprovante para envio
const arquivo = document.getElementById("comprovanteSG").files[0];

if (!arquivo) {
  mensagem.textContent = "Anexe o comprovante antes de continuar.";
  return;
}

dados.comprovanteTipo = arquivo.type;

dados.comprovanteBase64 = await new Promise((resolve, reject) => {
  const leitor = new FileReader();

  leitor.onload = () => resolve(leitor.result);
  leitor.onerror = () => reject(new Error("Erro ao ler o comprovante."));

  leitor.readAsDataURL(arquivo);
});

    
const resultado = await enviarCadastro(dados);

console.log("Dados do cadastro:", dados);
console.log("Campos recebidos:", Object.keys(dados));
console.log("Resultado do envio:", resultado);

// VERIFICAR O RESULTADO DO ENVIO

if (!resultado.configurado || !resultado.sucesso) {

  const erro = resultado.erro || resultado.mensagem || "";

  if (erro.includes("CPF já possui um cadastro")) {

    mensagem.innerHTML = `
      <strong>CPF JÁ CADASTRADO!</strong><br><br>
      Este CPF já possui um cadastro em nosso sistema.
      Não é permitido realizar outro cadastro com o mesmo CPF.
    `;

    mensagem.classList.add("erro-cpf-duplicado");

  } else {

    mensagem.textContent =
      erro || "Não foi possível concluir o cadastro.";

  }

  return;
}

console.log("PASSOU PELA VALIDAÇÃO!");

// PREPARAR A TELA DE BOAS-VINDAS

document.getElementById("nomeSucesso").textContent =
  dados.nome || "";

document.getElementById("cargoSucesso").textContent =
  dados.cargo || "";

document.getElementById("ministerioSucesso").textContent =
  dados.ministerio || "";

document.getElementById("regiaoSucesso").textContent =
  dados.regiao || "";

document.getElementById("distritoSucesso").textContent =
  dados.distrito || "";

document.getElementById("clubeSucesso").textContent =
  dados.unidade || "";

// DATA E HORA DO CADASTRO

document.getElementById("dataHoraCadastro").textContent =
  new Date(dados.dataHora || Date.now()).toLocaleString("pt-BR", {
    dateStyle: "long",
    timeStyle: "short"
  });

// EXIBIR A TELA DE BOAS-VINDAS

painelFormulario.hidden = true;
telaSucesso.hidden = false;
console.log("Tela de boas-vindas exibida.");
console.log("Nome:", document.getElementById("nomeSucesso").textContent);
console.log("Tela visível:", !telaSucesso.hidden);
});

// ENVIAR CÓPIA DO CADASTRO POR E-MAIL

document.getElementById("enviarCadastroEmail").addEventListener("click", () => {

  const emailDestino = document.getElementById("emailDestino").value.trim();

  if (!emailDestino) {
    alert("Digite o e-mail de destino.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailDestino)) {
    alert("Digite um endereço de e-mail válido.");
    return;
  }

  const nome = document.getElementById("nomeSucesso").textContent;
  const cargo = document.getElementById("cargoSucesso").textContent;
  const ministerio = document.getElementById("ministerioSucesso").textContent;
  const regiao = document.getElementById("regiaoSucesso").textContent;
  const distrito = document.getElementById("distritoSucesso").textContent;
  const clube = document.getElementById("clubeSucesso").textContent;
  const dataHora = document.getElementById("dataHoraCadastro").textContent;

  const assunto = "Cópia do meu cadastro - AAmaR 2027";

  const corpo = `
  Olá!

  Segue a cópia dos dados do seu cadastro de 2027:

  Nome completo: ${nome}
  Cargo: ${cargo}
  Ministério: ${ministerio}
  Região: ${regiao}
  Distrito: ${distrito}
  Clube/Sociedade: ${clube}
  Data e hora do cadastro: ${dataHora}

  Atenciosamente,
  Lander Torres
  Coordenador SGC/S-JA AAmaR
  `;

  const link = "mailto:" + encodeURIComponent(emailDestino) +
    "?subject=" + encodeURIComponent(assunto) +
    "&body=" + encodeURIComponent(corpo);

  window.location.href = link;

});

document.getElementById("novoCadastro").addEventListener("click", () => {
  form.reset();
  limparAbaixo(1);
  mensagem.textContent = "";
  telaSucesso.hidden = true;
  painelFormulario.hidden = false;
});
// Controle do comprovante de registro
const comprovanteSG = document.getElementById("comprovanteSG");
const camposCadastro = document.getElementById("camposCadastro");
const statusComprovante = document.getElementById("statusComprovante");

comprovanteSG.addEventListener("change", () => {
  const arquivo = comprovanteSG.files[0];

  camposCadastro.disabled = true;

  if (!arquivo) {
    statusComprovante.textContent =
      "Anexe uma imagem PNG ou JPG para liberar o formulário.";
    return;
  }

  const tiposPermitidos = ["image/png", "image/jpeg"];

  if (!tiposPermitidos.includes(arquivo.type)) {
    comprovanteSG.value = "";
    statusComprovante.textContent =
      "Arquivo inválido. Envie somente PNG ou JPG.";
    return;
  }

  statusComprovante.textContent =
    "Comprovante anexado! Os demais campos foram liberados.";

  camposCadastro.disabled = false;
});
// Registrar o aplicativo PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then(() => {
        console.log("PWA AAmaR ativado com sucesso!");
      })
      .catch((erro) => {
        console.error("Erro ao ativar PWA:", erro);
      });
  });
}