import { Theme } from "@shared/schema";

export const themes: Theme[] = [
  {
    id: "inconfidencia",
    titleKey: "themes.inconfidencia",
    period: "1789",
    icon: "mountain",
    gradient: "from-amber-500 to-yellow-600",
    cards: [
      { id: "1", pairId: "tiradentes", content: "Tiradentes", contentType: "text", altKey: "Tiradentes" },
      { id: "2", pairId: "tiradentes", content: "Mártir da Inconfidência", contentType: "text", altKey: "Mártir da Inconfidência" },
      { id: "3", pairId: "minas-colonial", content: "Mapa de Minas Gerais colonial", contentType: "text", altKey: "Mapa colonial" },
      { id: "4", pairId: "minas-colonial", content: "Capitania de Minas", contentType: "text", altKey: "Capitania de Minas" },
      { id: "5", pairId: "quinto", content: "Ouro sendo carregado", contentType: "text", altKey: "Ouro carregado" },
      { id: "6", pairId: "quinto", content: "Cobrança do Quinto", contentType: "text", altKey: "Cobrança do Quinto" },
      { id: "7", pairId: "conspiração", content: "Documento da conspiração", contentType: "text", altKey: "Documento conspiração" },
      { id: "8", pairId: "conspiração", content: "Ideais Iluministas", contentType: "text", altKey: "Ideais Iluministas" },
      { id: "9", pairId: "execução", content: "Forca", contentType: "text", altKey: "Forca" },
      { id: "10", pairId: "execução", content: "Execução de Tiradentes", contentType: "text", altKey: "Execução de Tiradentes" },
      { id: "11", pairId: "símbolo", content: "Cruz com fitas", contentType: "text", altKey: "Cruz com fitas" },
      { id: "12", pairId: "símbolo", content: "Símbolo da causa", contentType: "text", altKey: "Símbolo da causa" },
      { id: "13", pairId: "igreja", content: "Igreja barroca", contentType: "text", altKey: "Igreja barroca" },
      { id: "14", pairId: "igreja", content: "Religião e arte no movimento", contentType: "text", altKey: "Religião e arte" },
      { id: "15", pairId: "prisão", content: "Cadeia", contentType: "text", altKey: "Cadeia" },
      { id: "16", pairId: "prisão", content: "Prisão dos inconfidentes", contentType: "text", altKey: "Prisão dos inconfidentes" }
    ]
  },
  {
    id: "canudos",
    titleKey: "themes.canudos",
    period: "1896-1897",
    icon: "sword",
    gradient: "from-red-500 to-orange-600",
    cards: [
      { id: "17", pairId: "conselheiro", content: "Antônio Conselheiro", contentType: "text", altKey: "Antônio Conselheiro" },
      { id: "18", pairId: "conselheiro", content: "Líder messiânico", contentType: "text", altKey: "Líder messiânico" },
      { id: "19", pairId: "destruição", content: "Ruínas da vila", contentType: "text", altKey: "Ruínas da vila" },
      { id: "20", pairId: "destruição", content: "Destruição de Canudos", contentType: "text", altKey: "Destruição de Canudos" },
      { id: "21", pairId: "repressão", content: "Exército marchando", contentType: "text", altKey: "Exército marchando" },
      { id: "22", pairId: "repressão", content: "Repressão violenta", contentType: "text", altKey: "Repressão violenta" },
      { id: "23", pairId: "sertanejos", content: "Povo humilde", contentType: "text", altKey: "Povo humilde" },
      { id: "24", pairId: "sertanejos", content: "Sertanejos", contentType: "text", altKey: "Sertanejos" },
      { id: "25", pairId: "guerra", content: "Gravura do conflito", contentType: "text", altKey: "Gravura do conflito" },
      { id: "26", pairId: "guerra", content: "Guerra sangrenta", contentType: "text", altKey: "Guerra sangrenta" },
      { id: "27", pairId: "mídia", content: "Jornal da época", contentType: "text", altKey: "Jornal da época" },
      { id: "28", pairId: "mídia", content: "Visão distorcida da mídia", contentType: "text", altKey: "Visão distorcida da mídia" },
      { id: "29", pairId: "centro-espiritual", content: "Igreja de Canudos", contentType: "text", altKey: "Igreja de Canudos" },
      { id: "30", pairId: "centro-espiritual", content: "Centro espiritual da comunidade", contentType: "text", altKey: "Centro espiritual" },
      { id: "31", pairId: "enfrentamento", content: "Armas antigas", contentType: "text", altKey: "Armas antigas" },
      { id: "32", pairId: "enfrentamento", content: "Enfrentamento desigual", contentType: "text", altKey: "Enfrentamento desigual" }
    ]
  },
  {
    id: "diretas",
    titleKey: "themes.diretas",
    period: "1983-1984",
    icon: "vote-yea",
    gradient: "from-blue-500 to-blue-700",
    cards: [
      { id: "33", pairId: "protesto", content: "Multidão com faixas", contentType: "text", altKey: "Multidão com faixas" },
      { id: "34", pairId: "protesto", content: "Protesto popular", contentType: "text", altKey: "Protesto popular" },
      { id: "35", pairId: "democracia", content: "Cartaz \"Quero Votar para Presidente\"", contentType: "text", altKey: "Cartaz de voto" },
      { id: "36", pairId: "democracia", content: "Luta por democracia", contentType: "text", altKey: "Luta por democracia" },
      { id: "37", pairId: "militar", content: "Tanques nas ruas", contentType: "text", altKey: "Tanques nas ruas" },
      { id: "38", pairId: "militar", content: "Repressão militar", contentType: "text", altKey: "Repressão militar" },
      { id: "39", pairId: "lideranças", content: "Lula e Tancredo", contentType: "text", altKey: "Lula e Tancredo" },
      { id: "40", pairId: "lideranças", content: "Lideranças políticas", contentType: "text", altKey: "Lideranças políticas" },
      { id: "41", pairId: "mobilização", content: "Adesivo \"1984\"", contentType: "text", altKey: "Adesivo 1984" },
      { id: "42", pairId: "mobilização", content: "Ano da mobilização", contentType: "text", altKey: "Ano da mobilização" },
      { id: "43", pairId: "comício", content: "Microfone em praça pública", contentType: "text", altKey: "Microfone em praça" },
      { id: "44", pairId: "comício", content: "Comício das Diretas", contentType: "text", altKey: "Comício das Diretas" },
      { id: "45", pairId: "participação", content: "Crianças com cartazes", contentType: "text", altKey: "Crianças com cartazes" },
      { id: "46", pairId: "participação", content: "Participação popular", contentType: "text", altKey: "Participação popular" },
      { id: "47", pairId: "cobertura", content: "Jornal com manchete", contentType: "text", altKey: "Jornal com manchete" },
      { id: "48", pairId: "cobertura", content: "Cobertura histórica", contentType: "text", altKey: "Cobertura histórica" }
    ]
  },
  {
    id: "independencia",
    titleKey: "themes.independencia",
    period: "1822",
    icon: "flag",
    gradient: "from-green-500 to-emerald-600",
    cards: [
      { id: "49", pairId: "grito", content: "Grito do Ipiranga", contentType: "text", altKey: "Grito do Ipiranga" },
      { id: "50", pairId: "grito", content: "\"Independência ou Morte\"", contentType: "text", altKey: "Independência ou Morte" },
      { id: "51", pairId: "pedro", content: "Dom Pedro I a cavalo", contentType: "text", altKey: "Dom Pedro I a cavalo" },
      { id: "52", pairId: "pedro", content: "Líder da ruptura", contentType: "text", altKey: "Líder da ruptura" },
      { id: "53", pairId: "pressões", content: "Carta da Coroa", contentType: "text", altKey: "Carta da Coroa" },
      { id: "54", pairId: "pressões", content: "Pressões de Portugal", contentType: "text", altKey: "Pressões de Portugal" },
      { id: "55", pairId: "nação", content: "Bandeira do Império", contentType: "text", altKey: "Bandeira do Império" },
      { id: "56", pairId: "nação", content: "Nova nação", contentType: "text", altKey: "Nova nação" },
      { id: "57", pairId: "conflito", content: "Tropas portuguesas", contentType: "text", altKey: "Tropas portuguesas" },
      { id: "58", pairId: "conflito", content: "Conflito armado", contentType: "text", altKey: "Conflito armado" },
      { id: "59", pairId: "marco", content: "Estátua do Ipiranga", contentType: "text", altKey: "Estátua do Ipiranga" },
      { id: "60", pairId: "marco", content: "Marco simbólico", contentType: "text", altKey: "Marco simbólico" },
      { id: "61", pairId: "apoio", content: "Povo assistindo", contentType: "text", altKey: "Povo assistindo" },
      { id: "62", pairId: "apoio", content: "Apoio popular", contentType: "text", altKey: "Apoio popular" },
      { id: "63", pairId: "local", content: "Rio Ipiranga", contentType: "text", altKey: "Rio Ipiranga" },
      { id: "64", pairId: "local", content: "Local histórico", contentType: "text", altKey: "Local histórico" }
    ]
  },
  {
    id: "joanino",
    titleKey: "themes.joanino",
    period: "1808-1821",
    icon: "crown",
    gradient: "from-purple-500 to-purple-700",
    cards: [
      { id: "65", pairId: "chegada", content: "Navios chegando", contentType: "text", altKey: "Navios chegando" },
      { id: "66", pairId: "chegada", content: "Chegada da Corte", contentType: "text", altKey: "Chegada da Corte" },
      { id: "67", pairId: "joao", content: "D. João VI", contentType: "text", altKey: "D. João VI" },
      { id: "68", pairId: "joao", content: "Monarca no Brasil", contentType: "text", altKey: "Monarca no Brasil" },
      { id: "69", pairId: "imprensa", content: "Imprensa Régia", contentType: "text", altKey: "Imprensa Régia" },
      { id: "70", pairId: "imprensa", content: "Fim da censura", contentType: "text", altKey: "Fim da censura" },
      { id: "71", pairId: "portos", content: "Abertura dos portos", contentType: "text", altKey: "Abertura dos portos" },
      { id: "72", pairId: "portos", content: "Comércio liberado", contentType: "text", altKey: "Comércio liberado" },
      { id: "73", pairId: "biblioteca", content: "Biblioteca Real", contentType: "text", altKey: "Biblioteca Real" },
      { id: "74", pairId: "biblioteca", content: "Cultura europeia", contentType: "text", altKey: "Cultura europeia" },
      { id: "75", pairId: "banco", content: "Fundação do Banco do Brasil", contentType: "text", altKey: "Fundação do Banco" },
      { id: "76", pairId: "banco", content: "Estrutura financeira", contentType: "text", altKey: "Estrutura financeira" },
      { id: "77", pairId: "palácio", content: "Palácio Real", contentType: "text", altKey: "Palácio Real" },
      { id: "78", pairId: "palácio", content: "Sede do poder", contentType: "text", altKey: "Sede do poder" },
      { id: "79", pairId: "arte", content: "Criação da Escola de Belas Artes", contentType: "text", altKey: "Escola de Belas Artes" },
      { id: "80", pairId: "arte", content: "Estímulo à arte", contentType: "text", altKey: "Estímulo à arte" }
    ]
  },
  {
    id: "ditadura",
    titleKey: "themes.ditadura",
    period: "1964-1985",
    icon: "shield-alt",
    gradient: "from-gray-600 to-gray-800",
    cards: [
      { id: "81", pairId: "golpe", content: "Soldados nas ruas", contentType: "text", altKey: "Soldados nas ruas" },
      { id: "82", pairId: "golpe", content: "Golpe de 1964", contentType: "text", altKey: "Golpe de 1964" },
      { id: "83", pairId: "censura", content: "Jornal com tarja preta", contentType: "text", altKey: "Jornal com tarja preta" },
      { id: "84", pairId: "censura", content: "Censura", contentType: "text", altKey: "Censura" },
      { id: "85", pairId: "resistência", content: "Estudantes protestando", contentType: "text", altKey: "Estudantes protestando" },
      { id: "86", pairId: "resistência", content: "Resistência", contentType: "text", altKey: "Resistência" },
      { id: "87", pairId: "ai5", content: "AI-5", contentType: "text", altKey: "AI-5" },
      { id: "88", pairId: "ai5", content: "Repressão máxima", contentType: "text", altKey: "Repressão máxima" },
      { id: "89", pairId: "anistia", content: "Cartaz \"Anistia Já\"", contentType: "text", altKey: "Cartaz Anistia Já" },
      { id: "90", pairId: "anistia", content: "Campanha pelo perdão", contentType: "text", altKey: "Campanha pelo perdão" },
      { id: "91", pairId: "exílio", content: "Exílio de artistas", contentType: "text", altKey: "Exílio de artistas" },
      { id: "92", pairId: "exílio", content: "Fuga intelectual", contentType: "text", altKey: "Fuga intelectual" },
      { id: "93", pairId: "milagre", content: "Título de jornal \"Milagre Econômico\"", contentType: "text", altKey: "Milagre Econômico" },
      { id: "94", pairId: "milagre", content: "Crescimento forçado", contentType: "text", altKey: "Crescimento forçado" },
      { id: "95", pairId: "tortura", content: "Tortura", contentType: "text", altKey: "Tortura" },
      { id: "96", pairId: "tortura", content: "Violação de direitos", contentType: "text", altKey: "Violação de direitos" }
    ]
  },
  {
    id: "vargas",
    titleKey: "themes.vargas",
    period: "1930-1945, 1951-1954",
    icon: "industry",
    gradient: "from-yellow-600 to-orange-600",
    cards: [
      { id: "97", pairId: "getúlio", content: "Getúlio discursando", contentType: "text", altKey: "Getúlio discursando" },
      { id: "98", pairId: "getúlio", content: "Populismo", contentType: "text", altKey: "Populismo" },
      { id: "99", pairId: "clt", content: "Leis Trabalhistas", contentType: "text", altKey: "Leis Trabalhistas" },
      { id: "100", pairId: "clt", content: "Consolidação da CLT", contentType: "text", altKey: "Consolidação da CLT" },
      { id: "101", pairId: "estado-novo", content: "Cartaz do Estado Novo", contentType: "text", altKey: "Cartaz do Estado Novo" },
      { id: "102", pairId: "estado-novo", content: "Propaganda autoritária", contentType: "text", altKey: "Propaganda autoritária" },
      { id: "103", pairId: "revolução", content: "Revolução de 1930", contentType: "text", altKey: "Revolução de 1930" },
      { id: "104", pairId: "revolução", content: "Chegada ao poder", contentType: "text", altKey: "Chegada ao poder" },
      { id: "105", pairId: "trabalhadores", content: "Trabalhadores com carteira", contentType: "text", altKey: "Trabalhadores com carteira" },
      { id: "106", pairId: "trabalhadores", content: "Direitos sociais", contentType: "text", altKey: "Direitos sociais" },
      { id: "107", pairId: "personalidade", content: "Getúlio com povo", contentType: "text", altKey: "Getúlio com povo" },
      { id: "108", pairId: "personalidade", content: "Culto à personalidade", contentType: "text", altKey: "Culto à personalidade" },
      { id: "109", pairId: "mídia", content: "Microfone da Hora do Brasil", contentType: "text", altKey: "Microfone da Hora do Brasil" },
      { id: "110", pairId: "mídia", content: "Controle da mídia", contentType: "text", altKey: "Controle da mídia" },
      { id: "111", pairId: "testamento", content: "Carta testamento", contentType: "text", altKey: "Carta testamento" },
      { id: "112", pairId: "testamento", content: "Fim trágico", contentType: "text", altKey: "Fim trágico" }
    ]
  },
  {
    id: "vacina",
    titleKey: "themes.vacina",
    period: "1904",
    icon: "syringe",
    gradient: "from-teal-500 to-cyan-600",
    cards: [
      { id: "113", pairId: "revolta", content: "População revoltada", contentType: "text", altKey: "População revoltada" },
      { id: "114", pairId: "revolta", content: "Resistência à obrigatoriedade", contentType: "text", altKey: "Resistência à obrigatoriedade" },
      { id: "115", pairId: "oswaldo", content: "Oswaldo Cruz", contentType: "text", altKey: "Oswaldo Cruz" },
      { id: "116", pairId: "oswaldo", content: "Líder da campanha", contentType: "text", altKey: "Líder da campanha" },
      { id: "117", pairId: "cartaz", content: "Cartaz de vacinação", contentType: "text", altKey: "Cartaz de vacinação" },
      { id: "118", pairId: "cartaz", content: "Propaganda estatal", contentType: "text", altKey: "Propaganda estatal" },
      { id: "119", pairId: "reformas", content: "Foto do Rio antigo", contentType: "text", altKey: "Foto do Rio antigo" },
      { id: "120", pairId: "reformas", content: "Reformas urbanas", contentType: "text", altKey: "Reformas urbanas" },
      { id: "121", pairId: "desinformação", content: "Jornal de época", contentType: "text", altKey: "Jornal de época" },
      { id: "122", pairId: "desinformação", content: "Desinformação", contentType: "text", altKey: "Desinformação" },
      { id: "123", pairId: "repressão", content: "Militares nas ruas", contentType: "text", altKey: "Militares nas ruas" },
      { id: "124", pairId: "repressão", content: "Repressão", contentType: "text", altKey: "Repressão" },
      { id: "125", pairId: "medo", content: "Agulha hipodérmica", contentType: "text", altKey: "Agulha hipodérmica" },
      { id: "126", pairId: "medo", content: "Medo popular", contentType: "text", altKey: "Medo popular" },
      { id: "127", pairId: "vacinação", content: "Seringa", contentType: "text", altKey: "Seringa" },
      { id: "128", pairId: "vacinação", content: "Vacinação forçada", contentType: "text", altKey: "Vacinação forçada" }
    ]
  },
  {
    id: "ouro",
    titleKey: "themes.ouro",
    period: "Séc. XVIII",
    icon: "coins",
    gradient: "from-yellow-500 to-amber-600",
    cards: [
      { id: "129", pairId: "garimpeiros", content: "Garimpeiros", contentType: "text", altKey: "Garimpeiros" },
      { id: "130", pairId: "garimpeiros", content: "Busca por riquezas", contentType: "text", altKey: "Busca por riquezas" },
      { id: "131", pairId: "barroca", content: "Igreja barroca", contentType: "text", altKey: "Igreja barroca" },
      { id: "132", pairId: "barroca", content: "Arte financiada pelo ouro", contentType: "text", altKey: "Arte financiada pelo ouro" },
      { id: "133", pairId: "tropeiros", content: "Tropeiros", contentType: "text", altKey: "Tropeiros" },
      { id: "134", pairId: "tropeiros", content: "Comércio interior", contentType: "text", altKey: "Comércio interior" },
      { id: "135", pairId: "fundição", content: "Casa de fundição", contentType: "text", altKey: "Casa de fundição" },
      { id: "136", pairId: "fundição", content: "Fiscalização do ouro", contentType: "text", altKey: "Fiscalização do ouro" },
      { id: "137", pairId: "escravizados", content: "Escravizados na mineração", contentType: "text", altKey: "Escravizados na mineração" },
      { id: "138", pairId: "escravizados", content: "Trabalho forçado", contentType: "text", altKey: "Trabalho forçado" },
      { id: "139", pairId: "caminhos", content: "Caminhos coloniais", contentType: "text", altKey: "Caminhos coloniais" },
      { id: "140", pairId: "caminhos", content: "Rota do ouro", contentType: "text", altKey: "Rota do ouro" },
      { id: "141", pairId: "pó", content: "Pó de ouro", contentType: "text", altKey: "Pó de ouro" },
      { id: "142", pairId: "pó", content: "Moeda de troca", contentType: "text", altKey: "Moeda de troca" },
      { id: "143", pairId: "vila-rica", content: "Vila Rica", contentType: "text", altKey: "Vila Rica" },
      { id: "144", pairId: "vila-rica", content: "Centro da exploração", contentType: "text", altKey: "Centro da exploração" }
    ]
  },
  {
    id: "colonia",
    titleKey: "themes.colonia",
    period: "1500-1822",
    icon: "ship",
    gradient: "from-amber-700 to-yellow-800",
    cards: [
      { id: "145", pairId: "negreiro", content: "Navio negreiro", contentType: "text", altKey: "Navio negreiro" },
      { id: "146", pairId: "negreiro", content: "Tráfico de escravizados", contentType: "text", altKey: "Tráfico de escravizados" },
      { id: "147", pairId: "senzala", content: "Senzala", contentType: "text", altKey: "Senzala" },
      { id: "148", pairId: "senzala", content: "Moradia precária", contentType: "text", altKey: "Moradia precária" },
      { id: "149", pairId: "quilombo", content: "Quilombo dos Palmares", contentType: "text", altKey: "Quilombo dos Palmares" },
      { id: "150", pairId: "quilombo", content: "Resistência negra", contentType: "text", altKey: "Resistência negra" },
      { id: "151", pairId: "senhor", content: "Senhor de engenho", contentType: "text", altKey: "Senhor de engenho" },
      { id: "152", pairId: "senhor", content: "Domínio colonial", contentType: "text", altKey: "Domínio colonial" },
      { id: "153", pairId: "culturas", content: "Culturas africanas", contentType: "text", altKey: "Culturas africanas" },
      { id: "154", pairId: "culturas", content: "Herança cultural", contentType: "text", altKey: "Herança cultural" },
      { id: "155", pairId: "castigos", content: "Chibatadas", contentType: "text", altKey: "Chibatadas" },
      { id: "156", pairId: "castigos", content: "Castigos físicos", contentType: "text", altKey: "Castigos físicos" },
      { id: "157", pairId: "capoeira", content: "Capoeira", contentType: "text", altKey: "Capoeira" },
      { id: "158", pairId: "capoeira", content: "Luta e dança", contentType: "text", altKey: "Luta e dança" },
      { id: "159", pairId: "alforria", content: "Carta de alforria", contentType: "text", altKey: "Carta de alforria" },
      { id: "160", pairId: "alforria", content: "Liberdade conquistada", contentType: "text", altKey: "Liberdade conquistada" }
    ]
  }
];

export function getThemeById(id: string): Theme | undefined {
  return themes.find(theme => theme.id === id);
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}