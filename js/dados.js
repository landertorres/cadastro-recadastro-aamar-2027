/*
  DADOS IMPORTADOS DA PLANILHA MDA-GERAL.xlsx
  Total de registros importados: 979
  Mapeamento da coluna Área:
    AVT -> AVENTUREIROS
    DBV -> DESBRAVADORES
    JA  -> JOVENS

  A coluna Id_Clube da planilha não é exibida nem solicitada no formulário.
  Para atualizar os dados, substitua este arquivo por uma nova exportação
  convertida para a mesma estrutura.
*/
const BASE_LOCAL = [
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "DEFENSORES DA NATUREZA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "ESTRELA CELESTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "QUERUBINS DO ADVENTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "CENTRAL - AAMAR",
    "unidade": "BRILHO DO SOL"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "AMIGOS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "TRILHA DOS AMIGUINHOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "CRIANÇAS MISSIONARIAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "RAIOS DE LUZ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "LUZ DO SENHOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "QUERUBINS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "MARANATA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "PEDRAS DE JASPE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "BRUNIR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "SEMEADORES MIRINS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "MANÁ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "ARCO ÍRIS DA ESPERANÇA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "LUZEIROS DO VALE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "JARDIN DE DEUS - VALE DO SINAI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "MISSIONEIROS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "01ª R – ÁREA 1 / AVT AM",
    "distrito": "MONTE SINAI",
    "unidade": "MONTE MORIÁ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "PARQUE 10",
    "unidade": "ANAVILHANAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "PARQUE 10",
    "unidade": "GUARDIÕES DO PARAÍSO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "PARQUE 10",
    "unidade": "HERDEIROS DO CÉU (AVT)"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "BEIJA FLOR",
    "unidade": "TESOUROS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "BEIJA FLOR",
    "unidade": "REINO CELESTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "BEIJA FLOR",
    "unidade": "JÓIAS DE CRISTO - BEIJA FLOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "CAMPOS ELISEOS",
    "unidade": "PEQUENOS HERÓIS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "BEIJA FLOR",
    "unidade": "FRUTOS DA VIDEIRA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "REDENÇÃO II",
    "unidade": "FONTE DE ÁGUA VIVA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "REDENÇÃO I",
    "unidade": "PUREZA DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "REDENÇÃO I",
    "unidade": "LUMINARES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "REDENÇÃO I",
    "unidade": "ARCO-ÍRIS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "REDENÇÃO II",
    "unidade": "ESTRELINHAS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "CAMPOS ELISEOS",
    "unidade": "PEQUENOS DICIPULOS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "BEIJA FLOR",
    "unidade": "PÉROLAS DE CRISTO - PN"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "BEIJA FLOR",
    "unidade": "ATALAIAS MIRINS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "REDENÇÃO I",
    "unidade": "ARQUITETOS DA NATUREZA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "02ª R – ÁREA 1 / AVT AM",
    "distrito": "REDENÇÃO II",
    "unidade": "SOMOS O AMANHÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "AQUARELA KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "LUZES DA AURORA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "PEQUENOS GIGANTES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "VERDADEIROS ADORADORES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "PROFETINHAS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "PEQUENOS ARCANJOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "PEQUENOS ARAUTOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "GETSÊMANI AVT"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "ANDORINHAS NOBRES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "GUARDIÕES DO ÉDEN - PSP"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "AMIGUINHOS DA ESPERANÇA - 3ª"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "VINDE A MIM"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "ESTRELINHAS DA MANHÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "GERAÇÃO LUZ - RP"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "ESTRELINHAS DE DAVI- 30ª"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "GUARDIÕES DO ÉDEN"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "LEÕES DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "03ª R – ÁREA 2 / AVT AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "PEQUENOS MISSIONÁRIOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "FORMIGUINHAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "QUERUBINS DO ÉDEN"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "QUERUBINS DO AMANHÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "ESCRITORES DA VERDADE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "SEMENTINHAS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "FILHOS DE ISRAEL - PARQUE SOLIMÕES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "GERAÇÃO DE DAVI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "JÓIAS DE CRISTO - PSP"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "PRIMÍCIAS DO REINO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "INTEGRANTES DO REINO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "ÁGUIA DO NORTE KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "HERDEIROS DA ALIANÇA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "PRECIOSA SEMENTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "O PEQUENO CIDADÃO DOS CÉUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "ADORADORES MIRIM"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / AVT AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "ARCA DA ALIANÇA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "STAFFS AVENTURI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "PEQUENOS SENTINELAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ESTRELINHA DE DAVI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "PEQUENOS GUERREIROS 5ª REGIÃO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "LUZ FULGURANTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "PEQUENOS DO ALTISSIMO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "PIONEIROS DA FÉ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "CORDEIROS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "PEQUENOS ADORADORES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "FRUTOS DO ESPÍRITO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ANJOS MENSAGEIROS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "CORDEIRINHOS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "GIGANTES DO NOVO MILÊNIO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ESTRELAS LUZENTES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "SOLDADINHOS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "EMBAIXADORES MIRINS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "JÓIAS DO SENHOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "EDIFICADORES DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "ESTRELINHAS DE DAVI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "LUZ GLORIOSA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "NOVA CIDADE",
    "unidade": "PEDRAS PRECIOSAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "HERDEIRINHOS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "HERDEIROS DO REINOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / AVT AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "LUMINARES DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "DIAMANTE DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "PEDRINHA ANGULAR - RP"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "ÁGAPE KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "FILHOS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "LUZEIRINHOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "PEQUENINOS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "RAIZ DE DAVI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "SEMENTINHAS DO ALTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "CASTELO DOS PRINCIPES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "MARAPE ITUPANA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "SEMENTES DA VERDADE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "06ª R – ÁREA 3 / AVT AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "SEMENTINHAS DA ESPERANÇA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "LUZEIRINHOS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "PEQUENOS CORAÇÕES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "HERÓIS DA BÍBLIA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "PEQUENOS SEMEADORES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "CASTELO FORTE - PRES. FIGUEREDO I"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "PEQUENOS GIDEÕES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "ABELHINHAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "VAGA - LUMES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "07ª R – ÁREA 3 / AVT AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "GIGANTE DAVI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "08ª R – ÁREA 3 / AVT AM",
    "distrito": "BARCELOS",
    "unidade": "ATALAIAS KIDS - BARCELOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "08ª R – ÁREA 3 / AVT AM",
    "distrito": "BARCELOS",
    "unidade": "ATALAIAS DO RIO NEGRO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "09ª R – ÁREA 4 / AVT AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "JÓIAS PRECIOSAS - BVR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "09ª R – ÁREA 4 / AVT AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "ESTRELA GUIA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "09ª R – ÁREA 4 / AVT AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "AMIGUINHOS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "10ª R – ÁREA 4 / AVT AM",
    "distrito": "URUCARÁ",
    "unidade": "DOCE PROMESSA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "10ª R – ÁREA 4 / AVT AM",
    "distrito": "URUCARÁ",
    "unidade": "GRANDES COMO DAVI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "10ª R – ÁREA 4 / AVT AM",
    "distrito": "URUCARÁ",
    "unidade": "ARCA DA PROMESSA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "11ª R – ÁREA 4 / AVT AM",
    "distrito": "ITAPIRANGA",
    "unidade": "PEQUENO GUARDIÃO DO ADVETHUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "11ª R – ÁREA 4 / AVT AM",
    "distrito": "ITAPIRANGA",
    "unidade": "OVELHINHAS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "11ª R – ÁREA 4 / AVT AM",
    "distrito": "ITAPIRANGA",
    "unidade": "GUARDIÕES DO  REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "11ª R – ÁREA 4 / AVT AM",
    "distrito": "ITAPIRANGA",
    "unidade": "PEROLAS DE JESUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "11ª R – ÁREA 4 / AVT AM",
    "distrito": "ITAPIRANGA",
    "unidade": "DISCÍPULOS KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "11ª R – ÁREA 4 / AVT AM",
    "distrito": "ITAPIRANGA",
    "unidade": "PEQUENOS ATALAIA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ESTRELA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ÁGAPE - [12ª /AVT]"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ITACOATIARA",
    "unidade": "HERANÇA DO SENHOR - URUCURITUBA I"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ÓRION - AC"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "JÓIAS DA NATUREZA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "JARDIM DO ÉDEN - ITA_AC"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ITACOATIARA",
    "unidade": "PÉROLA DE CRISTO - ITA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ATALAIA DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ITACOATIARA",
    "unidade": "ESTRELINHAS DO ALTÍSSIMO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "HARPIA  - AVT"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "EMANUEL"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "12ª R – ÁREA 4 / AVT AM",
    "distrito": "URUCARÁ",
    "unidade": "ESTRELINHAS DO UATUMÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "13ª R – ÁREA 5 / AVT AM",
    "distrito": "BARREIRINHA",
    "unidade": "TESOURO DO SENHOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "13ª R – ÁREA 5 / AVT AM",
    "distrito": "BARREIRINHA II",
    "unidade": "ESTRELINHAS DO AMANHÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "13ª R – ÁREA 5 / AVT AM",
    "distrito": "BARREIRINHA",
    "unidade": "FRUTO DA CRIAÇÃO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "13ª R – ÁREA 5 / AVT AM",
    "distrito": "BARREIRINHA II",
    "unidade": "SEMENTES DO AMOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PALMARES",
    "unidade": "JÓIAS PRECIOSAS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "CRISÓLITO - ITAÚNA III"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "SEMEADORES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PALMARES",
    "unidade": "ESTRELINHAS DO NORTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "GIGANTES DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "SEMENTINHAS DE JESUS- NHAMUNDÁ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PALMARES",
    "unidade": "ADORADORES DO REI 16° (PARINTINS)"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "QUERUBINS - ITAUNA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PALMARES",
    "unidade": "PEQUENO HERDEIROS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "UNIVERSO - PARINTINS CENTRAL"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "PEQUENOS ADORADORES -  PARINTINS I"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "LUZEIROS DO REINO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PALMARES",
    "unidade": "BRILHANDO POR JESUS - 16ª"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PALMARES",
    "unidade": "GUERREIROS MIRINS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / AVT AM",
    "distrito": "PALMARES",
    "unidade": "PEQUENOS RELUZENTES DO MAMURU"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "CORDEIRINHOS DO MASSAUARI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "CAÇARI",
    "unidade": "HERÓIS DA VIDA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "HERÓIS DA FÉ - 13 DE SETEMBRO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "ABELHINHAS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "PIONEIROS DO ADVENTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "KLEINE ENGEL"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "BONFIM",
    "unidade": "ESTRELAS DE BELÉM"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "CAÇARI",
    "unidade": "FRUTOS DA CRIAÇÃO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "BONFIM",
    "unidade": "GUARDIÕES DA MONTANHA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "BONFIM",
    "unidade": "GUARDIÕES DA MONTANHA - NORMANDIA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "15ª R – ÁREA 6 / AVT RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "PEDACINHO DO CÉU"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "PEQUENOS DISCIPULOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "LIBERDADE",
    "unidade": "ANJINHOS DA ESPERANÇA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "LIBERDADE",
    "unidade": "PEQUENOS GIDEÕES - PRICUMÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "ANJOS CELESTES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "LIBERDADE",
    "unidade": "ESTRELINHA DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "PEQUENOS CORAJOSOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "LIBERDADE",
    "unidade": "CORDEIRINHOS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "ASA BRANCA",
    "unidade": "ÁGUA DA VIDA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "LIBERDADE",
    "unidade": "FILHINHOS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "LIBERDADE",
    "unidade": "UNGIDOS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "CORDEIRINHOS DE JESUS RR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "TESOUROS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "ASA BRANCA",
    "unidade": "AMIGOS DE JESUS - 66°"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "CORDERINHO DE JESUS C J"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "ASA BRANCA",
    "unidade": "DIANTE DO TRONO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "ASA BRANCA",
    "unidade": "TESOUROS DO JARDIM"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "JÓIAS DO ALTÍSSIMO 52ª"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "ASA BRANCA",
    "unidade": "PASTORZINHO DE JESSÉ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "ASA BRANCA",
    "unidade": "LITTE ANGELS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "17ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "AZINHAS DA ALVA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "ARCO ÍRIS DO SENHOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "NASCIDOS PARA CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "PEQUENOS EXPLORADORES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "VOZ DO ARCANJO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "PEQUENOS GUARDIÕES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "GERAÇÃO LUZ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "PEQUENOS CURIOSOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "JÓIAS DE ISRAEL"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "ALIANÇA DO SENHOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "SEMENTINHAS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "GUARDIÕES DA VERDADE - RR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "SANTA TEREZA",
    "unidade": "HERDEIROS DO REI - SILVIO LEITE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "MENSAGEIROS DO NORTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "ZIP-ZAP LUZ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "ÁGUIAS DA MONTANHA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "18ª R – ÁREA 7 / AVT RR",
    "distrito": "CARANÃ",
    "unidade": "CASTELO FORTE KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "MENSAGEIROS DO REI KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "ANJOS DE LUZ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "HERANÇA DO SENHOR - BV"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "JÓIAS DE CRISTO BELA VISTA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "GERAÇÃO DE DAVI KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "MISSIONEIROS KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "PEQUENOS REMANESCENTES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "GUARDIÕES DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "BRILHO CELESTE - BC"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "JASPE - PEROLA II"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "PEQUENOS CALEBES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "DESCENDENTES DE ABRAÃO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "VALENTES DE DAVI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "NASCIDOS PARA BRILHAR - 49º"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "GUARDIÕES DA VERDADE KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "CRESCENDO COM CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "ATHALAIAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "NOVA CIDADE",
    "unidade": "ALPHA CENTAURI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "19ª R – ÁREA 8 / AVT RR",
    "distrito": "BELA VISTA",
    "unidade": "PEQUENOS MENSAGEIROS DE LUZ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "20ª R – ÁREA 8 / AVT RR",
    "distrito": "MUCAJAI",
    "unidade": "VALENTES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "20ª R – ÁREA 8 / AVT RR",
    "distrito": "MUCAJAI",
    "unidade": "AMIGUINHOS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "21ª R – ÁREA 9 / AVT RR",
    "distrito": "CARACARAÍ",
    "unidade": "PEQUENINOS DO REINO CARACARAÍ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "21ª R – ÁREA 9 / AVT RR",
    "distrito": "CARACARAÍ",
    "unidade": "BRILHO DO SOL - CARACARAI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "21ª R – ÁREA 9 / AVT RR",
    "distrito": "CARACARAÍ",
    "unidade": "PEQUENA LUZ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "22ª R – ÁREA 9 / AVT RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "PEQUENOS DO REINO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "22ª R – ÁREA 9 / AVT RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "PEQUENOS SERVOS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "22ª R – ÁREA 9 / AVT RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "ESTRELINHAS DO NORTE KIDS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "PEDRAS PRECIOSAS RR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "PEQUENINOS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "GUERREIROS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "JARDIM DE DEUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "EMBAIXADORES DO PARAÍSO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "JÓIAS DE CRISTO - 19ª"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "NOVA COLINA",
    "unidade": "ATALAIA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "LÍRIO DO VALE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "23ª R – ÁREA 10 / AVT RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "AMIGOS DA NATUREZA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "24ª R – ÁREA 10 / AVT RR",
    "distrito": "CAROEBE",
    "unidade": "ESTRELAS DO NORTE 55ª"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "24ª R – ÁREA 10 / AVT RR",
    "distrito": "CAROEBE",
    "unidade": "PEQUENINOS DO PAI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "24ª R – ÁREA 10 / AVT RR",
    "distrito": "CAROEBE",
    "unidade": "SEGUNDO CORAÇÃO DE DEUS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "25ª R – ÁREA 11 / AVT RR",
    "distrito": "PACARAIMA",
    "unidade": "TESOUROS NO CÉU"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "25ª R – ÁREA 11 / AVT RR",
    "distrito": "PACARAIMA",
    "unidade": "ANDORINHAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "25ª R – ÁREA 11 / AVT RR",
    "distrito": "PACARAIMA",
    "unidade": "AMIGUINHOS DO REI - PACARAIMA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "25ª R – ÁREA 11 / AVT RR",
    "distrito": "PACARAIMA",
    "unidade": "PEQUENOS MENSAGEIROS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "25ª R – ÁREA 11 / AVT RR",
    "distrito": "PACARAIMA",
    "unidade": "PEQUENINOS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "25ª R – ÁREA 11 / AVT RR",
    "distrito": "PACARAIMA",
    "unidade": "SOLDADINHOS DE CRISTO"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "25ª R – ÁREA 11 / AVT RR",
    "distrito": "PACARAIMA",
    "unidade": "FORMIGUINHAS MISSIONÁRIAS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "001 -  CAMPO AAMAR - AVENTUREIROS"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "19° REGIÃO - AVT"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "55° REGIÃO - AVT"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "57° REGIÃO - AVT"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "ABELINHAS DO REI"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "AMIGUINHOS DA ESPERANÇA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "ANJOS DA ESPERANÇA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "SANTA TEREZA",
    "unidade": "CLUBE AVT POTÊNCIA - TESTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "CLUBE AVT TESTE"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "FRUTOS DO AMANHÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "JÓIAS DO SENHOR - DESATIVAR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "LUZ DA MANHÃ"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "OS VENCEDORES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "PEDRINHA ANGULAR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "PEQUENOS EDIFICADORES"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "OVELHINHAS DO SENHOR"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "SOLDADINHOS DA SELVA"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "10ª R – ÁREA 4 / DBV AM",
    "distrito": "BARCELOS",
    "unidade": "ATALAIAS DO RIO NEGRO - 60ª"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "09ª R – ÁREA 4 / DBV AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "ESTRELAS DE ÓRION"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "16ª R – ÁREA 7 / DBV AM",
    "distrito": "RORAINÓPOLIS",
    "unidade": "HERDEIRO REAL"
  },
  {
    "ministerio": "AVENTUREIROS",
    "regiao": "16ª R – ÁREA 7 / DBV AM",
    "distrito": "RORAINÓPOLIS",
    "unidade": "JÓIAS PRECIOSAS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "EXÉRCITO CELESTIAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "GUERREIROS DO VALE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "IDE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "CENTRAL - AAMAR",
    "unidade": "NOVA JERUSALÉM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "GUARDIÕES DA VERDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "APOCALIPSE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "NOVO TEMPO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "TRILHA DOS PIONEIROS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "ÁGUIAS DO ALTÍSSIMO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "LUZEIROS DO VALE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "ÔNIX"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "MAANAIM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "EBENÉZER"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "ATALAIA DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "VANGUARDA DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "MENSAGEIROS DE CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "PEDRAS DE JASPE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "GUARDIÕES DO ALTÍSSIMO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "PIONEIROS DO ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "BANDEIRANTES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "MONTE SINAI",
    "unidade": "ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "01ª R – ÁREA 1 / DBV AM",
    "distrito": "CENTRAL - AAMAR",
    "unidade": "CORAÇÃO DE REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO I",
    "unidade": "REDENÇÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "PARQUE 10",
    "unidade": "LEÃO DE JUDÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "BEIJA FLOR",
    "unidade": "GUARDIÕES CELESTES - MUNDO NOVO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "BEIJA FLOR",
    "unidade": "BEIJA-FLOR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "BEIJA FLOR",
    "unidade": "300 DE GIDEÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "BEIJA FLOR",
    "unidade": "MENSAGEIROS  DAS NAÇÕES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "BEIJA FLOR",
    "unidade": "SANTA CRUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "CAMPOS ELISEOS",
    "unidade": "ESTRELA DA MANHÃ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO II",
    "unidade": "SENTINELAS DA RENDENÇÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO II",
    "unidade": "ARAUTOS DA VERDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "PARQUE 10",
    "unidade": "GUARDIÕES DO PARAÍSO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO I",
    "unidade": "GAVIÕES DO NORTE - REDENÇÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO I",
    "unidade": "ROCHA ETERNA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "BEIJA FLOR",
    "unidade": "VIGILANTES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "CAMPOS ELISEOS",
    "unidade": "ESCOLHIDOS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "PARQUE 10",
    "unidade": "FALCÕES CELESTES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "CAMPOS ELISEOS",
    "unidade": "MÁRTIRES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO II",
    "unidade": "ARCANJOS DA PAZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO I",
    "unidade": "UNICHRIST"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "REDENÇÃO I",
    "unidade": "EMBAIXADORES DA PAZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "02ª R – ÁREA 1 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "MENSAGEIROS DO EVANGELHO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "BETEL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "ÁGAPE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "GUARDIÕES DO GENESIS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "MILÊNIO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "GUARDIÕES DA LIBERDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "NASCIDOS PARA BRILHAR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "GETSÊMANI - RP"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "MENSAGEIROS DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "MENSAGEIROS DO REI - 3ª R"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "ÁGUIAS DO MONTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "HERDEIROS DO REINO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "ARAUTOS DA TRINDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "PROFETAS DE CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "SANTUÁRIO CELESTIAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "MANANCIAL DE LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "GUARDIÕES DE ÓRION"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "FORTALEZA DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "MISSIONÁRIOS DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "ATALAIAS DO MONTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "GUARDIÕES DA PALAVRA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "03ª R – ÁREA 2 / DBV AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "LEÕES DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "AMIGOS DE CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "GERAÇÃO DO ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "JÓIAS PRECIOSAS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "GUERREIROS DE ISRAEL - ISMAIL AZIZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "PORTADORES DA UNIÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "QUERUBINS GUARDADORES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "ÁGUIA DO NORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "PRIMÍCIAS DO UNIVERSO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "JEOVÁ SHAMMAH"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "GUERREIRO DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "ISRAEL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "RESGATE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "GUARDIÕES NA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "O CIDADÃO DOS CÉUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "GUARDAS  DE ISRAEL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "GUARDIÕES DA ALIANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "HERDEIROS DA PROMESSA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "HERDEIROS DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "EXÉRCITO DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "VIVO POR JESUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "HERDEIROS DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "04ª R – ÁREA 2 / DBV AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "SIGMA ALPHA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ALFORJE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "OS VALDENSES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "GUERREIROS DE DAVI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ESTRELA DE DAVI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "GUERREIROS DE JUDÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "BANDEIRANTES DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "GUARDIÕES DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "PORTAL DE ÓRION"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "CORDEIROS DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "GUERREIROS DA VERDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "EMBAIXADORES DO ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "RAIO DO SOL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "FORÇA CELESTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "HERÓIS DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "AMAZÔNIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "PILARES DE ESPERANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "HERDEIROS DE ISRAEL - NOVO MILÊNIO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "PIONEIROS DA FÉ - 5°"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "GUERREIROS DO ALTÍSSIMO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "HERDEIROS DO ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "AMIGOS DA FAUNA E FLORA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "YESHUA SHALON"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "YHWH TZEVAOT"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "APÓSTOLOS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "FIÉIS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "NOVA CIDADE",
    "unidade": "GUERREIRO DE JUDÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "GETISÊMANI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "GUARDIÕES DO ÓRION"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "05ª R – ÁREA 2 / DBV AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "MENSAGEIROS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "GERAÇÃO FORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "PEDRA ANGULAR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "GUARDIÕES DA MORADA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "GUERREIROS DA ESPERANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "FRUTOS DO ESPIRITO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "BEM AVENTURADOS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "ÁGUIA DA PAZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "ANGÉLON PHOS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "IAAI - RIO PRETO DA EVA",
    "unidade": "PIONEIROS DA FLORESTA-IAAI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "ELOHIM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "LEÕES DO VALE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "WAIKIRU"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "APOCALIPSE DO ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "EMANUEL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "06ª R – ÁREA 3 / DBV AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "TRIBO DE JUDÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "ESTRELAS DE PODER"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "FALCÕES DA SERRA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "GERAÇÃO CELESTIAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "ILUMINADOS EM CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "EXÉRCITO REAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "ATALAIAS DE CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "ÁGUIA REAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "ÁGUIA CENTRAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "ESPERANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "RUMO CERTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "ÚLTIMOS GIDEÕES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "07ª R – ÁREA 3 / DBV AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "O SELO DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "08ª R – ÁREA 3 / DBV AM",
    "distrito": "BARCELOS",
    "unidade": "VALDENSES DE MOURA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "08ª R – ÁREA 3 / DBV AM",
    "distrito": "BARCELOS",
    "unidade": "AJURICABA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "08ª R – ÁREA 3 / DBV AM",
    "distrito": "BARCELOS",
    "unidade": "CONEXÃO CELESTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "08ª R – ÁREA 3 / DBV AM",
    "distrito": "BARCELOS",
    "unidade": "MARIUÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "09ª R – ÁREA 4 / DBV AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "GUERREIROS DO SENHOR - BVR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "09ª R – ÁREA 4 / DBV AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "ARCO CELESTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "09ª R – ÁREA 4 / DBV AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "ESTRELA DO ORIENTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "09ª R – ÁREA 4 / DBV AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "ANJOS DE SALÉM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "09ª R – ÁREA 4 / DBV AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "SETE ESTRELO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "09ª R – ÁREA 4 / DBV AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "ESTRELAS DE ÓRION"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "10ª R – ÁREA 4 / DBV AM",
    "distrito": "URUCARÁ",
    "unidade": "GUARDIÃO DO ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "10ª R – ÁREA 4 / DBV AM",
    "distrito": "URUCARÁ",
    "unidade": "MENSAGEIROS DO SENHOR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "10ª R – ÁREA 4 / DBV AM",
    "distrito": "URUCARÁ",
    "unidade": "FALCÕES DO NORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "10ª R – ÁREA 4 / DBV AM",
    "distrito": "URUCARÁ",
    "unidade": "LUZEIROS DO UATUMÃ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "10ª R – ÁREA 4 / DBV AM",
    "distrito": "URUCARÁ",
    "unidade": "ADVENTHUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "10ª R – ÁREA 4 / DBV AM",
    "distrito": "URUCARÁ",
    "unidade": "ESQUADRÃO ÁGUIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "11ª R – ÁREA 4 / DBV AM",
    "distrito": "ITAPIRANGA",
    "unidade": "FALCÕES DO REINO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "11ª R – ÁREA 4 / DBV AM",
    "distrito": "ITAPIRANGA",
    "unidade": "O VÔO DA ÁGUIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "11ª R – ÁREA 4 / DBV AM",
    "distrito": "ITAPIRANGA",
    "unidade": "FILHOS DE ISRAEL - ITAPIRANGA II"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "11ª R – ÁREA 4 / DBV AM",
    "distrito": "ITAPIRANGA",
    "unidade": "EMBAIXADORES DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "11ª R – ÁREA 4 / DBV AM",
    "distrito": "ITAPIRANGA",
    "unidade": "HERDEIROS DO REI - ITAPIRANGA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "11ª R – ÁREA 4 / DBV AM",
    "distrito": "ITAPIRANGA",
    "unidade": "PEDRA JASPE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "OS PIONEIROS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "GUARDIÕES CELESTES  - ARAÚJO COSTA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "PUMA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "PÉROLAS DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ITA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ESCUDEIROS DA PALAVRA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "ÁGUIAS DO REI - ITA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "ÔMEGA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "MONTE SINAI (ITA)"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "ALBATROZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "PIONEIROS DA SUDAM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "BETELGEUSE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "SOL DA JUSTIÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "HERÓIS DE  SIÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "CASTELO FORTE - ITACOATIARA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "MENSAGEIROS DO REI- AC"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "UNGIDOS DO SENHOR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "CORAÇÃO DE DAVI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "HARPIA - ARAÚJO COSTA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "SEVENTH DAY"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "EBENÉZER -  TROCAR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ITACOATIARA",
    "unidade": "FALCONS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "LEOPARDO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "12ª R – ÁREA 4 / DBV AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "PIONEIROS DO SERPA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "ARMADURA DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "GOLFINHO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "GUERREIROS DO ANDIRÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "SANTOS DO SENHOR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "ARIRAMBA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA II",
    "unidade": "ESTRELA DO MAR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA II",
    "unidade": "GUERREIROS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "JAGUAR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "JAPIIM DO ANDIRÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "LUZEIROS DO MASSAUARI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "13ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "ÁGUIAS DA MASSAUARI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "KADOSH"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "ASTROS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "ADVENTURES - ITAÚNA II"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "YESHUÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "AGUELLÓS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "FILHOS DA SELVA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "PIONEIRO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "ATLÂNTICO NORTE - ITAÚNA I"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "GUERREIROS DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "REMANESCENTE (PARINTINS)"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "FALCÕES DA ILHA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "ÁGUIAS DE FOGO - PALMARES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "SACERDÓCIO REAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "MANAIN"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "MAMURÚ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "MONTE MORIÁ -  COMUNIDADE MORIÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "ARAUTOS DA AMAZÔNIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "EXÉRCITO DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "17° REGIÃO - DBV"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "BARREIRINHA",
    "unidade": "ÁGUIAS DE PEDRAS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "HERÓIS DO ADVENTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "14ª R – ÁREA 5 / DBV AM",
    "distrito": "PALMARES",
    "unidade": "MENSAGEIROS DE JESUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "CAÇARI",
    "unidade": "GUERREIROS DA VIDA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "NASCENTE DE ANTARES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "INFANTES DE DAVI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "MENSAGEIROS DA LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "CASTELO FORTE - 13 DE SETEMBRO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "REI DOS REIS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "EPTÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "ADVENT ANGELS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "15ª R – ÁREA 6 / DBV RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "JOIAS CELESTIAIS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "16ª R – ÁREA 6 / DBV RR",
    "distrito": "BONFIM",
    "unidade": "GUARDIÕES DA ESPERANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "16ª R – ÁREA 6 / DBV RR",
    "distrito": "BONFIM",
    "unidade": "EXÉRCITO DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "16ª R – ÁREA 6 / DBV RR",
    "distrito": "BONFIM",
    "unidade": "GUARDIÕES CELESTES - BONFIM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "16ª R – ÁREA 6 / DBV RR",
    "distrito": "BONFIM",
    "unidade": "RAIO DA ESPERANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "16ª R – ÁREA 6 / DBV RR",
    "distrito": "BONFIM",
    "unidade": "GUARDIÕES DA FRONTEIRA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "16ª R – ÁREA 6 / DBV RR",
    "distrito": "BONFIM",
    "unidade": "RAIO DE ESPERANÇA - RR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "PLÊIADES"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "FILHOS DO REINO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "PIONEIROS DA FÉ BV"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "ARAUTOS DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "GUERREIROS DA FRONTEIRA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "ASA BRANCA",
    "unidade": "GUARDIÕES DA PROMESSA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "HERDEIROS DE ISRAEL  - CENTENÁRIO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "ALPHAS DO PRICUMÃ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "GUARDIÕES DA PALAVRA - LIBERDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "DYNAMUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "CRISTAL CELESTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "RAIO DE LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "ASA BRANCA",
    "unidade": "RUMO AO ÓRION"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "ASA BRANCA",
    "unidade": "AMIGOS DA NATUREZA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "ÁGUA DA VIDA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "ASA BRANCA",
    "unidade": "MAANAIM 53"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "ASA BRANCA",
    "unidade": "WASSURENAIDE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "ALPHAS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "GUERREIROS DE CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "ASA BRANCA",
    "unidade": "HERÓIS DA FÉ 66°"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "66ª REGIÃO - DBV"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "17ª R – ÁREA 7 / DBV RR",
    "distrito": "LIBERDADE",
    "unidade": "ÁGUIA ESMERALDA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "CARANÃ",
    "unidade": "ÁGATA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "CARANÃ",
    "unidade": "ASES DE RORAIMA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "MONTE SINAI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "GUERREIROS DE ÓRION RR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "CARANÃ",
    "unidade": "EMUNAH"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "LEÕES DA MONTANHA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "GETSEMANI.SANTA TEREZA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "CONSTELAÇÃO DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "CARANÃ",
    "unidade": "REMANESCENTES DO MONTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "ANJOS DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "OÁSIS CELESTE-ST"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "BEER LAAI ROI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "CARANÃ",
    "unidade": "SANSERAI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "GUERREIROS DE ISRAEL - JARDIM PRIMAVERA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "CARANÃ",
    "unidade": "MONTANHA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "CARANÃ",
    "unidade": "VALDENSES DO NORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "18ª R – ÁREA 7 / DBV RR",
    "distrito": "SANTA TEREZA",
    "unidade": "HARPIA 48°"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "ALVORECER"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "SÉTIMUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "FALCÕES DA AMAZÔNIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "MASTER"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "GUARDIÕES DO NORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "EMBAIXADORES DE CRISTO - BV"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "FILHOS DE ISRAEL-  SILVIO BOTELHO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "NOVA JERUSALÉM CDNJ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "LOCOMOTIVA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "LEÕES DO NORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "ALFA E ÔMEGA-BV"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "ATALAIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "MENSAGEIROS DO REI 49ª"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "REMANESCENTES -52º"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "GUERREIROS DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "SOLDADOS DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "GUARDIÕES DA LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "GUARDIÕES DO TESOURO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "CONSTELAÇÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "ASA BRANCA",
    "unidade": "MENSAGEIRO DO APOCALIPSE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "GERAÇÃO ANJOS DE CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "ÁGUIAS DO REI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "19ª R – ÁREA 8 / DBV RR",
    "distrito": "BELA VISTA",
    "unidade": "ASAS DE ÁGUIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "20ª R – ÁREA 8 / DBV RR",
    "distrito": "MUCAJAI",
    "unidade": "BRAVOS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "20ª R – ÁREA 8 / DBV RR",
    "distrito": "MUCAJAI",
    "unidade": "MALAKHIM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "20ª R – ÁREA 8 / DBV RR",
    "distrito": "MUCAJAI",
    "unidade": "TOCHA DA LIBERDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "20ª R – ÁREA 8 / DBV RR",
    "distrito": "MUCAJAI",
    "unidade": "MENSAGEIRO DE CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "20ª R – ÁREA 8 / DBV RR",
    "distrito": "MUCAJAI",
    "unidade": "APIACÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "21ª R – ÁREA 9 / DBV RR",
    "distrito": "CARACARAÍ",
    "unidade": "GUARDIÕES DA FÉ - CARACARAÍ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "21ª R – ÁREA 9 / DBV RR",
    "distrito": "CARACARAÍ",
    "unidade": "ÁGUIA DE FOGO - SANTO ANTÔNIO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "21ª R – ÁREA 9 / DBV RR",
    "distrito": "CARACARAÍ",
    "unidade": "WOLF PACK"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "21ª R – ÁREA 9 / DBV RR",
    "distrito": "CARACARAÍ",
    "unidade": "ESTRELAS DO RIO BRANCO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "22ª R – ÁREA 9 / DBV RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "RAIOS DO NORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "22ª R – ÁREA 9 / DBV RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "HERDEIROS DA ETERNIDADE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "22ª R – ÁREA 9 / DBV RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "FALCÕES DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "22ª R – ÁREA 9 / DBV RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "LEMUEL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "ABRAÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "GUARDIÕES DO REINO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "CONQUISTADORES DE HAVILÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "JASPE RR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "DIAMANTE REAL"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "NOVA COLINA",
    "unidade": "REI DA GLÓRIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "EXÉRCITO DO NORTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "NOVA COLINA",
    "unidade": "FILHOS DA LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "MARANATA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "JOSUÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "NOVA COLINA",
    "unidade": "ARCANJO LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "NOVA COLINA",
    "unidade": "CONQUISTADORES DA LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "HARPIA - RORAINÓPOLIS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "NOVA COLINA",
    "unidade": "REI DA LUZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "SENTINELAS DE JESUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "MONTE MORIÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "HERDEIROS DA GLÓRIA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "NOVA COLINA",
    "unidade": "HIERO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "23ª R – ÁREA 10 / DBV RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "SALOMÃO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "24ª R – ÁREA 10 / DBV RR",
    "distrito": "CAROEBE",
    "unidade": "ÁGUIAS DO VALE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "24ª R – ÁREA 10 / DBV RR",
    "distrito": "CAROEBE",
    "unidade": "GIGANTES DA FÉ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "24ª R – ÁREA 10 / DBV RR",
    "distrito": "CAROEBE",
    "unidade": "PIONEIROS DO REI ETERNO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "24ª R – ÁREA 10 / DBV RR",
    "distrito": "CAROEBE",
    "unidade": "ACARÍ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "24ª R – ÁREA 10 / DBV RR",
    "distrito": "CAROEBE",
    "unidade": "PEDRAS LAPIDADAS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "24ª R – ÁREA 10 / DBV RR",
    "distrito": "CAROEBE",
    "unidade": "UNIVERSO PARA CRISTO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "ÁGUIA BRANCA SENEI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "NEVIIM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "PIONEIROS DA MONTANHA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "GERAÇÃO DE HÉROIS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "PAKARAIMÃ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "BEM-TE-VIS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "GERAÇÃO ELEITA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "TRIBOS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "NOVA ESPERANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "25ª R – ÁREA 11 / DBV RR",
    "distrito": "PACARAIMA",
    "unidade": "ESCUDO DE DEUS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "ALFA E ÔMEGA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "CLUBE MJ RAIZ - TESTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "SANTA TEREZA",
    "unidade": "REMANECENTES DBV"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "ÁGUIAS DE MEROM"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "CLUBE MJ POWER - TESTE"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "EL- SHALON"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "FONTE DE ESPERANÇA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "LEÕES DA PAZ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "LUZEIROS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "OSVALDO FROTA",
    "unidade": "LUZES DO ESPLENDOR"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "AAMAR AM (VERIFICAR)",
    "distrito": "INSTITUIÇÕES",
    "unidade": "NÃO USAR CADASTRO"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "VERIFICAR",
    "distrito": "PACARAIMA",
    "unidade": "GUERREIROS DA PAZ-18"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "VERIFICAR",
    "distrito": "NOVA COLINA",
    "unidade": "DEFENSORES DA NATUREZA"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "VERIFICAR",
    "distrito": "PACARAIMA",
    "unidade": "TRIBOS - TAXI"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "VERIFICAR",
    "distrito": "NOVA COLINA",
    "unidade": "ASAS DE ÁGUIAS"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "VERIFICAR",
    "distrito": "NOVA COLINA",
    "unidade": "ESTRELA DO AMANHÃ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "VERIFICAR",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "LEÕES DA TRIBO DE JUDÁ"
  },
  {
    "ministerio": "DESBRAVADORES",
    "regiao": "VERIFICAR",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "TESOUROS DO REI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "SANTUARIO CELESTE -  FLORESTAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "ATALAIAS DO ADVENTO - VALE DO SINAI II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "ÁGUIAS DO ALTÍSSIMO - MONTE PASCOAL II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "UNIÃO ALFA - TERRA NOVA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "FIEL A TODA PROVA - MONTE SINAI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "APOLO SEVEN - SANTA MARTA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "ADVENTO - COLÔNIA REAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "ANJOS DA ESPERANÇA - TERRA NOVA IV"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "GUERREIROS DA PAZ - TERRA NOVA III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "CENTRAL - AAMAR",
    "unidade": "NOVA SIÃO - CENTRAL AAMAR"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "ADORADORES A SERVIÇO DE CRISTO - TERRA NOVA I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "ELÉCTOS - PARQUE CANAÃ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "ELOS DO ALTÍSSIMO - NOVA CANAÃ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "RELUZIR - NOVO ISRAEL III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "ADORADORES - VALE DO SINAI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "MONTE SINAI",
    "unidade": "SOCIEDADE 360° - TERRA NOVA V"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "SUNLIGHT - JOSÉ BONIFÁCIO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "MAANAIM - NOVO ISRAEL I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "BANDEIRANTES - BANDEIRANTES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "ADON OLAM - NOVO ISRAEL II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "MARANATA - JARDIM SÃO LUIZ TERRA NOVA III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "01° REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "01ª R – ÁREA 1 / MJ AM",
    "distrito": "NOVA CANAÃ",
    "unidade": "GERAÇÃO APLHA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "PARQUE 10",
    "unidade": "JOVEM 10 - PARQUE 10"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "CAMPOS ELISIOS",
    "unidade": "GUERREIROS DO ALTÍSSIMO - CAMPOS ELÍSEOS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "BEIJA FLOR",
    "unidade": "HERDEIROS DO REI - NOVO MUNDO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "BEIJA FLOR",
    "unidade": "BRILHA EM MIM - PARQUE DAS NAÇÕES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "BEIJA FLOR",
    "unidade": "SANTA CRUZ - SANTA CRUZ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "BEIJA FLOR",
    "unidade": "JADE - BEIJA FLOR II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "REDENÇÃO II",
    "unidade": "AMAR - REDENÇÃO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "CAMPOS ELISIOS",
    "unidade": "VOZ DA VERDADE - BAIRRO DA PAZ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "PARQUE 10",
    "unidade": "GUARDIÕES DO PARAISO - SHANGRILÁ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "BEIJA FLOR",
    "unidade": "APÓSTOLOS - MUNDO NOVO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "REDENÇÃO I",
    "unidade": "JASPE - REDENÇÃO I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "REDENÇÃO I",
    "unidade": "SOCIEDADE LUZES - REDENÇÃO IV"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "REDENÇÃO II",
    "unidade": "JOVENS DA PAZ -  BAIRRO DA PAZ II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "BEIJA FLOR",
    "unidade": "BEIJA-FLOR - BEIJA FLOR I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "REDENÇÃO I",
    "unidade": "VIVENDO A ETERNIDADE - REDENÇÃO VII"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "PARQUE 10",
    "unidade": "UNIJAD  - UNIÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "REDENÇÃO II",
    "unidade": "RELUZ - REDENÇÃO III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "CAMPOS ELISIOS",
    "unidade": "MINISTÉRIO JOVEM - BAIRRO DA PAZ I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "CAMPOS ELISIOS",
    "unidade": "RECOMEÇAR - ESPAÇO RECOMEÇAR"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "02ª R – ÁREA 1 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "02ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "OS LEVITAS - RENOVO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "HERDEIROS DA PROMESSA - RIO PIORINI I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "IDE - COMUNIDADE SÃO JOÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "SOJAM - MISSIONARIOS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "MENSAGEIROS DA ESPERANÇA - PARQUE SANTA ETELVINA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "SIJASE - SANTA ETELVINA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "LEÃO DE JUDÁ - MONTE PASCOAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "ARAUTOS DO MONTE - MONTE DAS OLIVEIRAS III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "JOVENS DO ADVENTOS - MONTE DAS OLIVEIRA IV"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "GETSEMANI - RIO PIORINI II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "GUARDIÕES DO MONTE - MONTE DAS OLIVEIRAS I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "KERIGMA - LAGO AZUL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "JOVENS UNIDOS EM CRISTO - MONTE DAS OLIVEIRAS V"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "LEÕES DA ESPERANÇA - CACHOEIRA DO LEÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "MONTE DAS OLIVEIRAS",
    "unidade": "CONECTADOS COM CRISTO - MONTE DAS OLIVEIRAS II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "ALPHA - COMUNIDADE 23 DE SETEMBRO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "JERUSALÉM - COMUNIDADE NOBRE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "SANTA ETELVINA",
    "unidade": "SIJA - MANANCIAL PAU ROSA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "03ª R – ÁREA 2 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "03ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "A ÚLTIMA GERACÃO - PARQUE SOLIMÕES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "QUERUBINS CELESTES - PARQUE SÃO PEDRO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "SAL E LUZ - ISMAIL AZIZ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "JUVENTUDE ATIVA - PARQUE SÃO PEDRO I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "PRIMICIAS DO REI - PARQUE SÃO PEDRO III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "ADVENTUS - JESUS ME DEU II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "PORTO SEGURO - PONTAL DA CACHOEIRA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "ALIANÇA JOVEM - CAMPOS SALES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "UZIEL - RIACHELO I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "UNIDOS NA FÉ - VIVER MELHOR I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "JUVENTUDE E FÉ - TARUMÃ I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "TRIUNFANTES- UNIÃO DA VITÓRIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "ALIANÇA ETERNA - CAMPOS SALES II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "VOU TESTEMUNHAR - JEFERSON PERES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "VALOROSOS - CAMPOS SALES III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "ÁGUIAS DO ADVENTO - PARQUE RIACHUELO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "UNIDOS EM CRISTO - TARUMÃ II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "OS ESCOLHIDOS - TARUMÂ III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "ANJOS DE SALÉM - JESUS ME DEU"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "JEOVÁ RAPHÁ -CAMPOS SALES IV"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SOLIMÕES",
    "unidade": "CONECTADOS POR DEUS - PARQUE RIACHUELO III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "PARQUE SÃO PEDRO",
    "unidade": "ALPINISTA - JESUS ME DEU III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "04ª R – ÁREA 2 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "04ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ANJOS DE LUZ - NOVA CIDADE IV"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "BOPE - BATALHÃO ORANDO PELA ETERNIDADE - RAIO DO SOL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "NAÇÃO ELEITA - CAMPO DOURADO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "ÔNIX"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "PRÍNCIPE DA PAZ - NOVA CIDADE III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ESTRELAS DE ÓRION - VIVER MELHOR"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "AÇÃO JOVEM - NOVO MILÊNIO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "ELITE JOVEM - RIACHO DOCE I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "SÓ JOVENS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "JUMP - NOVA CIDADE II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "NEW JOVEM - NOVA CIDADE I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "GALILEUS - NOVA GALILÉIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "MORIÁ - RIACHO DOCE III"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "JASD - RIACHO DOCE II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "OSVALDO FROTA",
    "unidade": "SIJOF - OSVALDO FROTA I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "JAAD - AGNUS DEI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "EMBAIXADORES - CONJ. CIDADÃO XII"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ÓRION - CONJ. JOÃO PAULO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "MEU FAROL -  PARQUE DOS BURITIS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "ESTRELA DE DAVI - ESTRELA DE DAVI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "GUERREIROS DO ALTISSIMO - VIVER MELHOR II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "NOVA CIDADE",
    "unidade": "SAAJ AVIVA JOVEM - PARAÍSO VERDE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "05ª R – ÁREA 2 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "05ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "SOCIEDADE JOVENS ADVENTISTAS EU SOU SJAES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "TRANSFORMADOS POR JESUS - RESIDENCIAL SEBASTIÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "VOZ DO ARCANJO - 2ª ETAPA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "INCOMUM - RAMAL DO PARAÍBA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "JOVENS ADVENTISTAS DE RIO PRETO DA EVA - JARPE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "PRINCÍPIO - PARQUE DOS COQUEIROS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "IMITADORES DE CRISTO - MONTE CASTELO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "MOREKUAT-KORÓ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "GERAÇÃO FORTE - KM 126"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "GERAÇÃO LUZ - MORADA DO SOL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "ENVIADOS PARA BATALHA - RAMAL CASA BRANCA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "MENSAGEIROS DO ALTO - ALTO RIO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "RIO PRETO DA EVA",
    "unidade": "DESPERTOS - COQUEIRAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "06ª R – ÁREA 3 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "06ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "VENCEDORES EM CRISTO - PRESIDENTE FIGUEIREDO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "JOVENS DO ADVENTO - SOL NASCENTE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "SJA CENTRAL  - PRESIDENTE FIGUEIREDO II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "SENTINELAS DO ALTISSIMO - GALO DA SERRA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "REMANESCENTES - BALBINA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO II",
    "unidade": "SOCIEDADE ORGANIZADA DOS JOVENS ADVENTISTAS DO RUMO CERTO - SOJARC"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "GUERREIROS EM ASCENSÃO - MARCOS FREIRE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "PRESIDENTE FIGUEIREDO I",
    "unidade": "INABALÁVEIS - GALO DA SERRA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "07ª R – ÁREA 3 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "07ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "08ª R – ÁREA 3 / MJ AM",
    "distrito": "BARCELOS",
    "unidade": "ADVENTOS - SANTO ANTÔNIO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "08ª R – ÁREA 3 / MJ AM",
    "distrito": "BARCELOS",
    "unidade": "JOVENS ADVENTISTAS DE BARCELOS - CENTRAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "08ª R – ÁREA 3 / MJ AM",
    "distrito": "BARCELOS",
    "unidade": "LINDO AMANHECER - MOURA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "08ª R – ÁREA 3 / MJ AM",
    "distrito": "BARCELOS",
    "unidade": "KERIGMA - SÃO SEBASTIÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "08ª R – ÁREA 3 / MJ AM",
    "distrito": "BARCELOS",
    "unidade": "CONEXÃO CELESTE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "08ª R – ÁREA 3 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "08ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "09ª R – ÁREA 4 / MJ AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "EMBAIXADORES DE CRISTO - BVR"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "09ª R – ÁREA 4 / MJ AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "MENSAGEIROS DO SENHOR - FÁBIO LUCENA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "09ª R – ÁREA 4 / MJ AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "SHALLON - SHALON BVR"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "09ª R – ÁREA 4 / MJ AM",
    "distrito": "BOA VISTA DO RAMOS",
    "unidade": "JOVENS DISCÍPULOS - MONTE SIÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "09ª R – ÁREA 4 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "09ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "10ª R – ÁREA 4 / MJ AM",
    "distrito": "URUCARÁ",
    "unidade": "BEYTH-EL - URUCARÁ I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "10ª R – ÁREA 4 / MJ AM",
    "distrito": "URUCARÁ",
    "unidade": "ADVENTHUS - SÃO SEBASTIÃO DO UATUMÃ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "10ª R – ÁREA 4 / MJ AM",
    "distrito": "URUCARÁ",
    "unidade": "MORADA CELESTIAL - URUCARA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "10ª R – ÁREA 4 / MJ AM",
    "distrito": "URUCARÁ",
    "unidade": "JOASS -  SÃO SEBASTIÃO DO UATUMÃ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "10ª R – ÁREA 4 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "10ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "ITAPIRANGA",
    "unidade": "O CÉU É NOSSA HERANÇA - ITAPIRANGA I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "ITAPIRANGA",
    "unidade": "ADVENTO - SILVES II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "ITAPIRANGA",
    "unidade": "ADVENTO DE JESUS - ITAPIRANGA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "ITAPIRANGA",
    "unidade": "SEMEADORES - SANTANA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "ITAPIRANGA",
    "unidade": "CONEXÃO - ITAPIRANGA 5"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "ITAPIRANGA",
    "unidade": "GUERREIROS DA CRUZ - GRUPO JABOTE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "ITAPIRANGA",
    "unidade": "ILHA DA ESPERANÇA - SILVES CENTRAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "11ª R – ÁREA 4 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "11ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "SOCIEDADE JOVEM ARAUTOS DE CRISTO - SOJAC"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ORION"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "LIRIO DO VALE - EDUARDO BRAGA I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "HERDEIROS DO REINO - SÃO FRANCISCO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "PÉROLA - SÃO CRISTOVÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "O SENHOR É O MEU PASTOR  =  PARQUE PORANGA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ITACOATIARA",
    "unidade": "SOL DA JUSTIÇA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ITACOATIARA",
    "unidade": "HERDEIROS DO REINO - URUCURITUBA I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ITACOATIARA",
    "unidade": "GUARDIÕES DA VERDADE - ITACOATIARA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ITACOATIARA",
    "unidade": "ÔMEGA - JAUARY"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "HARPIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ANJOS DA ESPERANÇA - TIRADENTES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "PACIFICADORES - LAGO DO SERPA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "FONTE DE LUZ - JARDIM FLORESTAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "ESTRELA DO ORIENTE - EDUARDO BRAGA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ITACOATIARA",
    "unidade": "MINISTÉRIO JOVEM - URUCURITUBA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "HERDEIROS DO REINO - ABBI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ITACOATIARA",
    "unidade": "ÁGUIAS DA PAZ - BAIRRO DA PAZ (ITA)"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ITACOATIARA",
    "unidade": "JOVEM ALFA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "MENSAGEIROS DO REI - MAMOUD"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "ARAÚJO COSTA",
    "unidade": "SOCIEDADE DE JOVENS ARCANJO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "12ª R – ÁREA 4 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "12ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA II",
    "unidade": "EM ACÃO - WLLISES GUIMARÃES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA",
    "unidade": "A ÚNICA ESPERANCA - NOVA CONQUISTA (BAE)"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA",
    "unidade": "JASPE - TERRA PRETA DO LIMÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA",
    "unidade": "HERDEIROS DA FÉ - BOA F"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA II",
    "unidade": "JOVENS EM AÇÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA",
    "unidade": "OFIR - BARREIRINHA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA",
    "unidade": "FREGUESIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA II",
    "unidade": "NOVA GERAÇÃO - GETÚLIO VARGAS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA II",
    "unidade": "NOVA CANAÃ - BARREIRINHA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "13ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA",
    "unidade": "UNIÃO CELESTIAL  - NOVA UNIÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "13ª R – ÁREA 5 / MJ AM",
    "distrito": "BARREIRINHA II",
    "unidade": "VITORIOSOS - IASD DE COATA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "TERCEIRO ANJO - PARINTINS I"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "MARANATA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "REMANESCENTES - ITAUNA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "FORÇA JOVEM ADVENTISTA - ITAUNA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PALMARES",
    "unidade": "MENSAGEIROS DA FÉ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PALMARES",
    "unidade": "GERAÇÃO DE DAVI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PALMARES",
    "unidade": "EMANUEL - MORIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PALMARES",
    "unidade": "GERAÇÃO ELEITA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "SOCIEDADE JOVEM LUZ DO MUNDO -NHAMUNDA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PALMARES",
    "unidade": "UNIDOS PELO AMOR - UNIÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PARINTINS CENTRAL",
    "unidade": "ATALAIAS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "PALMARES",
    "unidade": "ROCHA ETERNA - SANTA RITA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "14ª R – ÁREA 5 / MJ AM",
    "distrito": "INSTITUIÇÕES",
    "unidade": "14ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "SOCIEDADE ADVENTISTA BAIRRO DOS ESTADOS REMANESCENTES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "MOCIDADE ADVENTISTA UNIDA EM CRISTO- MAUC"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "SOCIEDADE SHEKINAH"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "SOCIEDADE WONDER POWER"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "GÊNESIS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "13 DE SETEMBRO",
    "unidade": "MINISTÉRIO JOVEM - CANTA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "CAÇARI",
    "unidade": "VIDA JOVEM"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "BOA VISTA - CENTRAL",
    "unidade": "EMUNÁ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "15ª R – ÁREA 6 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "15ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "16ª R – ÁREA 6 / MJ RR",
    "distrito": "BONFIM",
    "unidade": "ATALAIOS DA FÉ - NORMANDIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "16ª R – ÁREA 6 / MJ RR",
    "distrito": "BONFIM",
    "unidade": "SOCIEDADE JOVEM ÁGAPE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "16ª R – ÁREA 6 / MJ RR",
    "distrito": "BONFIM",
    "unidade": "EMBAIXADORES DE CRISTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "16ª R – ÁREA 6 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "16ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "LIBERDADE",
    "unidade": "MENSAGEIROS DO ADVENTO - LIBERDADE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "SOCIEDADE JOVEM SHAMÁ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "CANAÃ CELESTIAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "ATALAIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "GETSEMANI - 66º"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "JOVENS SUPER JA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "LIBERDADE",
    "unidade": "ÁGUIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "LIBERDADE",
    "unidade": "REACENDER"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "LIBERDADE",
    "unidade": "MOCIDADE ADVENTISTA CHAYAS- MAC"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "LIBERDADE",
    "unidade": "KERYGMA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "GERAÇÃO 3:16"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "HERÓIS DA FÉ - JARD. OLÍMPICO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "BERIT"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "JUC - JOVENS UNIDOS EM CRISTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "MASTER"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "SOCIEDADE DE JOVENS ADVENTISTAS ÓRION"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "GUIADOS POR CRISTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "TANCREDO NEVES",
    "unidade": "ELITE DO REI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "FIEL TESTEMUNHA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "ASA BRANCA",
    "unidade": "SAL E LUZ - ARACELIS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "LIBERDADE",
    "unidade": "RENASCIDOS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "LIBERDADE",
    "unidade": "ALPHAS -PRICUMÃ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "17ª R – ÁREA 7 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "17ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "DUNAMIS - JARDIM PRIMAVERA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "UNIDOS EM CRISTO - JAUC"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "BETEL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "SOCIEDADE JOVEM DÁDIVAS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "HERÓIS DA FÉ - SANTA TEREZA(RR)"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "CARANÃ",
    "unidade": "GERAÇÃO PULSAR - CENTRAL  DO CARANÃ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "CARANÃ",
    "unidade": "EMINUS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "CARANÃ",
    "unidade": "JOVENS DO ADVENTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "CARANÃ",
    "unidade": "JOVENS PROFETAS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "CARANÃ",
    "unidade": "LEO HALLIWEL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "ADVIR - ALVORADA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "EXÉRCITO DO SENHOR"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "CARANÃ",
    "unidade": "SOCIEDADE JOVEM VALOINS - VALOR E INSPIRAÇÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "JOVEM ADORADORES - JA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "SANTA TEREZA",
    "unidade": "PARUSIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "CARANÃ",
    "unidade": "YAHWEH - PEDRA PINTADA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "18ª R – ÁREA 7 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "18ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "SOCIEDADE ANJOS GUERREIROS ADVENTISTAS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "ANJOS DA FRONTEIRA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "LIGADOS A VIDEIRA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "LUMINARES - RAIAR DO SOL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "HAZIEL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "ALIANÇA - SENADOR HÉLIO CAMPOS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "SHEKINAH -  4ºREGIÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "ZOÉ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "SEGUIDORES DE JESUS - SJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "PÉROLAS DO REINO DE DEUS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "SOCIEDADE CHOSEN"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "SOCIEDADE ATALAIS DO ADVENTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "VALDENSES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "7º ESQUADRÃO DE CRISTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "SOCIEDADE JOVEM REMANESCENTE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "19ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "KAIRÓS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "CORAÇÃO VALENTE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "ENOQUE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "LUZ DO MUNDO 4°"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "SALT - SOCIEDADE ADVENTISTA LEAIS AO TESTEMUNHO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "SILVIO BOTELHO",
    "unidade": "MENSAGEIROS DA PAZ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "CONECTADOS EM CRISTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "OS ESCOLHIDOS - BELA VISTA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "ALFA E ÔMEGA -  BELA VISTA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "19ª R – ÁREA 8 / MJ RR",
    "distrito": "BELA VISTA",
    "unidade": "ROCHA ETERNA - NOVA CIDADE II (RR)"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "SOMOS TEUS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "FORTES"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "BARUCH"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "GERAÇÃO ESCOLHIDA - PIONEIROS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "ÁGUIAS DO CORDEIRO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "TOCHA DA SALVAÇÃO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "GUERREIROS DE CRISTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "20ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "MARANATA  - IRACEMA II"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "20ª R – ÁREA 8 / MJ RR",
    "distrito": "MUCAJAI",
    "unidade": "UBUNTU - ROXINHO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "CARACARAÍ",
    "unidade": "SEVEN"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "CARACARAÍ",
    "unidade": "GUARDIÕES DA FÉ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "CARACARAÍ",
    "unidade": "AMIGOS DE DANIEL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "NOVA COLINA",
    "unidade": "MARANATA (NOVA COLINA)"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "ÁGUIA DA MONTANHA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "CARACARAÍ",
    "unidade": "EBENÉZER"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "CARACARAÍ",
    "unidade": "HERÓIS - SÃO JOSÉ OPERÁRUI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "CARACARAÍ",
    "unidade": "TOPÁZIO - CENTRAL DE CARACARAÍ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "CARACARAÍ",
    "unidade": "DISCÍPULOS DE DEUS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "21ª R – ÁREA 9 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "21ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "22ª R – ÁREA 9 / MJ RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "LIBERTOS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "22ª R – ÁREA 9 / MJ RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "DISCÍPULOS EM CRISTO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "22ª R – ÁREA 9 / MJ RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "SAVE - SOCIEDADE ADVENTISTA VIVENDO PARA A ETERNIDADE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "22ª R – ÁREA 9 / MJ RR",
    "distrito": "ALTO ALEGRE",
    "unidade": "JOVENS ÁGAPE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "22ª R – ÁREA 9 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "22ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "NOVA COLINA",
    "unidade": "KADOSH"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "SOCIEDADE EVANGELISTA DOS JOVENS ADVENTISTA DE ANDARAÍ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "MINISTÉRIO JOVEM MIZPA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "ALABASTRO - NOVO HORIZONTE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "SOCIEDADE JOVEM OURO DE OUFIR"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "RENASCER"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "SOCIEDADE ANJOS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "LUZ DE ISRAEL - ELDOURADO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "CASTELO FORTE -  PANTANAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "NOVA COLINA",
    "unidade": "EMUNAH"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "NOVA COLINA",
    "unidade": "CRISTO VIVE EM MIM"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "RIO ÁGUA DA VIDA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "RORAINÓPOLIS",
    "unidade": "REMANESCENTES DO NORTE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "23ª R – ÁREA 10 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "23ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "SOCIEDADE INTEGRADA DE JOVENS ADVENTISTAS EVAGELISTA SIJAE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "JOVENS AMIGOS UNIDOS PELO EVANGELHO - JAUPE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "MENSAGEIROS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "JOVENS UNIDOS DE FÉ - JAPHÉ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "SOCIEDADE INTEGRADA MUNICÍPIO DE BALIZA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "SOCIEDADE GIDEÕES - SÃO LUIZ DO ANAUÁ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "LIBERTOS - CIDADE ALTA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "24ª REGIÃO - MJ"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "24ª R – ÁREA 10 / MJ RR",
    "distrito": "CAROEBE",
    "unidade": "KALEO - CENTRAL DE CAROEBE"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "LUZ DA ESPERANÇA - BANANAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "NOVA ESPERANÇA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "DEUS CONOSCO"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "FORJADOS POR CRISTO - CENTRAL"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "TAXI"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "TRIBOS DA MONTANHA - SÁBIA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "ESCUDO DA FÉ - CAMARAREM"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "HERDEIROS DE DEUS"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "PACARAIMA",
    "unidade": "FORTALEZA"
  },
  {
    "ministerio": "JOVENS",
    "regiao": "25ª R – ÁREA 11 / MJ RR",
    "distrito": "INSTITUIÇÕES",
    "unidade": "25ª REGIÃO - MJ"
  }
];
