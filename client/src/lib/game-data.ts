import { Theme } from "@shared/schema";

export const themes: Theme[] = [
  {
    id: "inconfidencia",
    titleKey: "themes.inconfidencia",
    period: "1789",
    icon: "mountain",
    gradient: "from-amber-500 to-yellow-600",
    cards: [
      { id: "1", pairId: "tiradentes", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Tiradentes" },
      { id: "2", pairId: "vila-rica", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Vila Rica" },
      { id: "3", pairId: "tiradentes", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Monumento Tiradentes" },
      { id: "4", pairId: "ouro-preto", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Igreja Ouro Preto" },
      { id: "5", pairId: "minas-gerais", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Minas Gerais" },
      { id: "6", pairId: "vila-rica", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Ruas de Vila Rica" },
      { id: "7", pairId: "ouro-preto", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Arquitetura Ouro Preto" },
      { id: "8", pairId: "minas-gerais", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Montanhas de Minas" }
    ]
  },
  {
    id: "canudos",
    titleKey: "themes.canudos",
    period: "1896-1897",
    icon: "sword",
    gradient: "from-red-500 to-orange-600",
    cards: [
      { id: "9", pairId: "antonio-conselheiro", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Antônio Conselheiro" },
      { id: "10", pairId: "canudos-arraial", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Arraial de Canudos" },
      { id: "11", pairId: "antonio-conselheiro", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Liderança de Conselheiro" },
      { id: "12", pairId: "sertao", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Sertão da Bahia" },
      { id: "13", pairId: "exercito", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Exército Brasileiro" },
      { id: "14", pairId: "canudos-arraial", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Comunidade de Canudos" },
      { id: "15", pairId: "sertao", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Paisagem do Sertão" },
      { id: "16", pairId: "exercito", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Campanha Militar" }
    ]
  },
  {
    id: "diretas",
    titleKey: "themes.diretas",
    period: "1983-1984",
    icon: "vote-yea",
    gradient: "from-blue-500 to-blue-700",
    cards: [
      { id: "17", pairId: "manifestacao", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Manifestação Diretas Já" },
      { id: "18", pairId: "vale-anhangabau", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Vale do Anhangabaú" },
      { id: "19", pairId: "manifestacao", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Comício Diretas" },
      { id: "20", pairId: "democracia", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Símbolo Democracia" },
      { id: "21", pairId: "ulysses", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Ulysses Guimarães" },
      { id: "22", pairId: "vale-anhangabau", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Comício Anhangabaú" },
      { id: "23", pairId: "democracia", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Eleições Diretas" },
      { id: "24", pairId: "ulysses", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Liderança Política" }
    ]
  },
  {
    id: "independencia",
    titleKey: "themes.independencia",
    period: "1822",
    icon: "flag",
    gradient: "from-green-500 to-emerald-600",
    cards: [
      { id: "25", pairId: "dom-pedro", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Dom Pedro I" },
      { id: "26", pairId: "ipiranga", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Rio Ipiranga" },
      { id: "27", pairId: "dom-pedro", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Imperador Pedro I" },
      { id: "28", pairId: "bandeira", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Bandeira Imperial" },
      { id: "29", pairId: "7setembro", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "7 de Setembro" },
      { id: "30", pairId: "ipiranga", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Grito do Ipiranga" },
      { id: "31", pairId: "bandeira", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Símbolos Nacionais" },
      { id: "32", pairId: "7setembro", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Independência" }
    ]
  },
  {
    id: "joanino",
    titleKey: "themes.joanino",
    period: "1808-1821",
    icon: "crown",
    gradient: "from-purple-500 to-purple-700",
    cards: [
      { id: "33", pairId: "dom-joao", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Dom João VI" },
      { id: "34", pairId: "corte-portuguesa", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Corte Portuguesa" },
      { id: "35", pairId: "dom-joao", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Rei Dom João" },
      { id: "36", pairId: "rio-janeiro", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Rio de Janeiro Colonial" },
      { id: "37", pairId: "napoleao", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Invasões Napoleônicas" },
      { id: "38", pairId: "corte-portuguesa", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Família Real" },
      { id: "39", pairId: "rio-janeiro", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Capital Colonial" },
      { id: "40", pairId: "napoleao", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Guerra Europa" }
    ]
  },
  {
    id: "ditadura",
    titleKey: "themes.ditadura",
    period: "1964-1985",
    icon: "shield-alt",
    gradient: "from-gray-600 to-gray-800",
    cards: [
      { id: "41", pairId: "golpe-64", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Golpe de 1964" },
      { id: "42", pairId: "militares", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Regime Militar" },
      { id: "43", pairId: "golpe-64", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "31 de Março" },
      { id: "44", pairId: "ai5", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Ato Institucional 5" },
      { id: "45", pairId: "resistencia", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Resistência Civil" },
      { id: "46", pairId: "militares", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Governo Militar" },
      { id: "47", pairId: "ai5", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Repressão Política" },
      { id: "48", pairId: "resistencia", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Movimentos de Oposição" }
    ]
  },
  {
    id: "vargas",
    titleKey: "themes.vargas",
    period: "1930-1945, 1951-1954",
    icon: "industry",
    gradient: "from-yellow-600 to-orange-600",
    cards: [
      { id: "49", pairId: "getulio", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Getúlio Vargas" },
      { id: "50", pairId: "revolucao-30", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Revolução de 1930" },
      { id: "51", pairId: "getulio", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Presidente Vargas" },
      { id: "52", pairId: "estado-novo", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Estado Novo" },
      { id: "53", pairId: "clt", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "CLT" },
      { id: "54", pairId: "revolucao-30", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Movimento de 30" },
      { id: "55", pairId: "estado-novo", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Ditadura Vargas" },
      { id: "56", pairId: "clt", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Direitos Trabalhistas" }
    ]
  },
  {
    id: "vacina",
    titleKey: "themes.vacina",
    period: "1904",
    icon: "syringe",
    gradient: "from-teal-500 to-cyan-600",
    cards: [
      { id: "57", pairId: "oswaldo-cruz", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Oswaldo Cruz" },
      { id: "58", pairId: "revolta-popular", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Revolta Popular" },
      { id: "59", pairId: "oswaldo-cruz", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Sanitarista" },
      { id: "60", pairId: "vacinacao", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Campanha Vacinação" },
      { id: "61", pairId: "rio-antigo", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Rio de Janeiro 1900" },
      { id: "62", pairId: "revolta-popular", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Manifestações" },
      { id: "63", pairId: "vacinacao", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Política Sanitária" },
      { id: "64", pairId: "rio-antigo", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Capital Federal" }
    ]
  },
  {
    id: "ouro",
    titleKey: "themes.ouro",
    period: "Séc. XVIII",
    icon: "coins",
    gradient: "from-yellow-500 to-amber-600",
    cards: [
      { id: "65", pairId: "descoberta-ouro", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Descoberta do Ouro" },
      { id: "66", pairId: "bandeirantes", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Bandeirantes" },
      { id: "67", pairId: "descoberta-ouro", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Mineração" },
      { id: "68", pairId: "minas-século18", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Minas no Século XVIII" },
      { id: "69", pairId: "igreja-barroca", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Igreja Barroca" },
      { id: "70", pairId: "bandeirantes", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Expedições" },
      { id: "71", pairId: "minas-século18", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Riqueza Colonial" },
      { id: "72", pairId: "igreja-barroca", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Arte Barroca" }
    ]
  },
  {
    id: "colonia",
    titleKey: "themes.colonia",
    period: "1500-1822",
    icon: "ship",
    gradient: "from-amber-700 to-yellow-800",
    cards: [
      { id: "73", pairId: "descobrimento", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Descobrimento" },
      { id: "74", pairId: "caravelas", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Caravelas" },
      { id: "75", pairId: "descobrimento", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "1500" },
      { id: "76", pairId: "escravidao", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Escravidão" },
      { id: "77", pairId: "engenho", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Engenho de Açúcar" },
      { id: "78", pairId: "caravelas", imageUrl: "https://images.unsplash.com/photo-1605379399642-870262d3d051?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Navegação" },
      { id: "79", pairId: "escravidao", imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Trabalho Escravo" },
      { id: "80", pairId: "engenho", imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400", altKey: "Produção Açúcar" }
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
