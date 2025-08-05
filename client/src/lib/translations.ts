export const translations = {
  pt: {
    // Home page
    gameTitle: "Memória Histórica",
    gameSubtitle: "do Brasil",
    playerNameLabel: "Como você se chama?",
    playerNamePlaceholder: "Digite seu nome aqui",
    startButton: "Começar Aventura",
    welcomeMessage: "Explore a rica história do Brasil através de jogos de memória divertidos!",

    // Themes page
    chooseTheme: "Escolha um Tema",
    playerGreeting: "Olá, {name}! Selecione um período histórico para começar",
    themesCompleted: "{completed} de 10 temas concluídos",
    backToHome: "Voltar ao Início",

    // Game page
    backToThemes: "Voltar aos Temas",
    time: "Tempo",
    pairsFound: "Pares Encontrados",
    attempts: "Tentativas",
    goal: "Meta",

    // Completion modal
    congratulations: "Parabéns!",
    completedSuccessfully: "Você completou o tema com sucesso!",
    finalTime: "Tempo Final",
    yourRating: "Sua Avaliação",
    continueExploring: "Continuar Explorando",

    // Star messages
    starMessage1: "Bom trabalho!",
    starMessage2: "Muito bom! Continue assim!",
    starMessage3: "Excelente! Você é um expert!",

    // Themes
    themes: {
      inconfidencia: "Inconfidência Mineira",
      canudos: "Guerra de Canudos",
      diretas: "Diretas Já",
      independencia: "Independência do Brasil",
      joanino: "Período Joanino",
      ditadura: "Ditadura Militar",
      vargas: "Era Vargas",
      vacina: "Revolta da Vacina",
      ouro: "Ciclo do Ouro",
      colonia: "Brasil Colônia"
    }
  },

  en: {
    // Home page
    gameTitle: "Historical Memory",
    gameSubtitle: "of Brazil",
    playerNameLabel: "What's your name?",
    playerNamePlaceholder: "Enter your name here",
    startButton: "Start Adventure",
    welcomeMessage: "Explore Brazil's rich history through fun memory games!",

    // Themes page
    chooseTheme: "Choose a Theme",
    playerGreeting: "Hello, {name}! Select a historical period to begin",
    themesCompleted: "{completed} of 10 themes completed",
    backToHome: "Back to Home",

    // Game page
    backToThemes: "Back to Themes",
    time: "Time",
    pairsFound: "Pairs Found",
    attempts: "Attempts",
    goal: "Goal",

    // Completion modal
    congratulations: "Congratulations!",
    completedSuccessfully: "You have successfully completed the theme!",
    finalTime: "Final Time",
    yourRating: "Your Rating",
    continueExploring: "Continue Exploring",

    // Star messages
    starMessage1: "Good job!",
    starMessage2: "Very good! Keep it up!",
    starMessage3: "Excellent! You're an expert!",

    // Themes
    themes: {
      inconfidencia: "Minas Conspiracy",
      canudos: "Canudos War",
      diretas: "Direct Elections Now",
      independencia: "Brazil's Independence",
      joanino: "Joanine Period",
      ditadura: "Military Dictatorship",
      vargas: "Vargas Era",
      vacina: "Vaccine Revolt",
      ouro: "Gold Cycle",
      colonia: "Colonial Brazil"
    }
  },

  es: {
    // Home page
    gameTitle: "Memoria Histórica",
    gameSubtitle: "de Brasil",
    playerNameLabel: "¿Cómo te llamas?",
    playerNamePlaceholder: "Escribe tu nombre aquí",
    startButton: "Comenzar Aventura",
    welcomeMessage: "¡Explora la rica historia de Brasil a través de juegos de memoria divertidos!",

    // Themes page
    chooseTheme: "Elige un Tema",
    playerGreeting: "¡Hola, {name}! Selecciona un período histórico para comenzar",
    themesCompleted: "{completed} de 10 temas completados",
    backToHome: "Volver al Inicio",

    // Game page
    backToThemes: "Volver a Temas",
    time: "Tiempo",
    pairsFound: "Pares Encontrados",
    attempts: "Intentos",
    goal: "Meta",

    // Completion modal
    congratulations: "¡Felicitaciones!",
    completedSuccessfully: "¡Has completado el tema con éxito!",
    finalTime: "Tiempo Final",
    yourRating: "Tu Calificación",
    continueExploring: "Continuar Explorando",

    // Star messages
    starMessage1: "¡Buen trabajo!",
    starMessage2: "¡Muy bien! ¡Sigue así!",
    starMessage3: "¡Excelente! ¡Eres un experto!",

    // Themes
    themes: {
      inconfidencia: "Inconfidencia Minera",
      canudos: "Guerra de Canudos",
      diretas: "Directas Ya",
      independencia: "Independencia de Brasil",
      joanino: "Período Joanino",
      ditadura: "Dictadura Militar",
      vargas: "Era Vargas",
      vacina: "Revuelta de la Vacuna",
      ouro: "Ciclo del Oro",
      colonia: "Brasil Colonia"
    }
  }
} as const;

export type Language = keyof typeof translations;
export type TranslationKey = keyof typeof translations.pt;

export function getTranslation(language: Language, key: string, replacements?: Record<string, string>): string {
  const keys = key.split('.');
  let value: any = translations[language];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  if (typeof value !== 'string') {
    return key; // Return key as fallback
  }
  
  if (replacements) {
    return Object.entries(replacements).reduce(
      (text, [placeholder, replacement]) => 
        text.replace(`{${placeholder}}`, replacement),
      value
    );
  }
  
  return value;
}
