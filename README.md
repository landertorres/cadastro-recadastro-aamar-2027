# Cadastro e Recadastro Anual – AAmaR

Modelo inicial em HTML, CSS e JavaScript.

## Como abrir
1. Extraia a pasta `CADASTRO-RECADASTRO-AAMAR`.
2. Abra a pasta no Visual Studio Code.
3. Abra `index.html` no navegador (ou use a extensão Live Server).

## Arquivos
- `index.html`: estrutura do formulário.
- `css/styles.css`: aparência e responsividade.
- `js/app.js`: validação e comportamento dos campos dependentes.
- `js/dados.js`: lista de Ministérios, Regiões, Distritos e Clubes/Sociedades.
- `js/armazenamento.js`: ponto reservado para integração futura com a nuvem.
- `assets/imagens/`: pasta para logotipo e imagens institucionais.

## Cadastrar os dados das unidades
Edite `js/dados.js` e preencha `BASE_LOCAL` usando este formato:

```js
const BASE_LOCAL = [
  {
    ministerio: "AVENTUREIROS",
    regiao: "1ª REGIÃO",
    distrito: "DISTRITO EXEMPLO",
    unidade: "CLUBE EXEMPLO"
  },
  {
    ministerio: "DESBRAVADORES",
    regiao: "2ª REGIÃO",
    distrito: "OUTRO DISTRITO",
    unidade: "CLUBE EXEMPLO 2"
  },
  {
    ministerio: "JOVENS",
    regiao: "1ª REGIÃO",
    distrito: "DISTRITO EXEMPLO",
    unidade: "SOCIEDADE EXEMPLO"
  }
];
```

Os nomes acima são apenas exemplos. Substitua pelos dados oficiais da AAmaR.

## Importante sobre o armazenamento
Esta versão ainda não grava cadastros no Google Drive ou OneDrive. A função de integração está reservada em `js/armazenamento.js`. A conexão deverá ser feita por um backend/API seguro depois que a plataforma for escolhida. Não coloque credenciais privadas no JavaScript público.

## Campos incluídos
CPF, nome completo, Ministério, Região, Distrito, Clube/Sociedade, Cargo e termo obrigatório de consentimento para tratamento de dados. Não há campo de ano de referência.

Não há consulta automática de CPF nem campo ID SGC/S-JA.

\n## Validação de CPF
O formulário aplica máscara automática, verifica os 11 dígitos e calcula os
dígitos verificadores do CPF. A validação ocorre ao sair do campo, ao completar
os 11 números e novamente antes de permitir o envio.
