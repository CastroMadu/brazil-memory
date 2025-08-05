import { useState, useEffect, useCallback } from "react";
import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { LanguageSelector } from "@/components/language-selector";
import { MemoryCard } from "@/components/memory-card";
import { CompletionModal } from "@/components/completion-modal";
import { GameStorage } from "@/lib/storage";
import { getTranslation, Language } from "@/lib/translations";
import { getThemeById, shuffleArray } from "@/lib/game-data";
import { createInitialGameState, GameState, canFlipCard, checkForMatch, calculateStars, formatTime } from "@/lib/game-logic";
import { ArrowLeft, Star } from "lucide-react";

export default function Game() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/game/:themeId");
  const [language, setLanguage] = useState<Language>("pt");
  const [gameState, setGameState] = useState<GameState>(createInitialGameState());
  const [timer, setTimer] = useState(0);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [shuffledCards, setShuffledCards] = useState<any[]>([]);

  const themeId = params?.themeId;
  const theme = themeId ? getThemeById(themeId) : null;

  useEffect(() => {
    const savedLanguage = GameStorage.getCurrentLanguage() as Language;
    setLanguage(savedLanguage);

    if (!theme) {
      setLocation("/themes");
      return;
    }

    // Initialize shuffled cards
    setShuffledCards(shuffleArray(theme.cards));
    setGameState(createInitialGameState());
    setTimer(0);
  }, [theme, setLocation]);

  // Timer effect
  useEffect(() => {
    if (gameState.isComplete) return;

    const interval = setInterval(() => {
      setTimer(Math.floor((Date.now() - gameState.startTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState.startTime, gameState.isComplete]);

  const handleCardClick = useCallback((cardId: string) => {
    if (!canFlipCard(cardId, gameState)) return;

    setGameState(prevState => {
      const newFlippedCards = [...prevState.flippedCards, cardId];
      
      if (newFlippedCards.length === 2) {
        const [card1Id, card2Id] = newFlippedCards;
        const isMatch = checkForMatch(card1Id, card2Id, shuffledCards);
        
        if (isMatch) {
          const card1 = shuffledCards.find(c => c.id === card1Id);
          const newMatchedPairs = new Set(Array.from(prevState.matchedPairs).concat(card1?.pairId));
          const isGameComplete = newMatchedPairs.size >= shuffledCards.length / 2;
          
          const newState = {
            ...prevState,
            flippedCards: [],
            matchedPairs: newMatchedPairs,
            attempts: prevState.attempts + 1,
            isComplete: isGameComplete,
          };

          if (isGameComplete) {
            setTimeout(() => setShowCompletionModal(true), 500);
          }

          return newState;
        } else {
          // No match - cards will be flipped back after delay
          setTimeout(() => {
            setGameState(currentState => ({
              ...currentState,
              flippedCards: [],
              attempts: currentState.attempts + 1,
            }));
          }, 1000);

          return {
            ...prevState,
            flippedCards: newFlippedCards,
          };
        }
      }

      return {
        ...prevState,
        flippedCards: newFlippedCards,
      };
    });
  }, [gameState, shuffledCards]);

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  const handleBackToThemes = () => {
    setLocation("/themes");
  };

  const handleCompletionContinue = () => {
    if (theme) {
      const stars = calculateStars(timer);
      GameStorage.updateProgress(theme.id, {
        completed: true,
        stars,
        bestTime: timer,
        completedAt: new Date().toISOString(),
      });
    }
    setLocation("/themes");
  };

  const isCardFlipped = (cardId: string) => {
    return gameState.flippedCards.includes(cardId);
  };

  const isCardMatched = (cardId: string) => {
    const card = shuffledCards.find(c => c.id === cardId);
    return card && gameState.matchedPairs.has(card.pairId);
  };

  const pairsFound = gameState.matchedPairs.size;
  const totalPairs = shuffledCards.length / 2;

  if (!match || !theme) {
    return null;
  }

  return (
    <div className="min-h-screen p-6 bg-white">
      <LanguageSelector 
        currentLanguage={language} 
        onLanguageChange={handleLanguageChange} 
      />
      
      <div className="max-w-4xl mx-auto">
        {/* Game Header */}
        <div className="flex justify-between items-center mb-6">
          <Button
            variant="ghost"
            onClick={handleBackToThemes}
            className="text-gray-600 hover:text-warm-gold transition-colors duration-200 font-medium"
            data-testid="button-back-to-themes"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {getTranslation(language, "backToThemes")}
          </Button>
          
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800" data-testid="text-game-theme-title">
              {getTranslation(language, theme.titleKey)}
            </h2>
            <p className="text-gray-600" data-testid="text-game-theme-period">
              {theme.period}
            </p>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-600">
              {getTranslation(language, "time")}
            </div>
            <div className="text-2xl font-bold text-warm-gold" data-testid="text-timer">
              {formatTime(timer)}
            </div>
          </div>
        </div>

        {/* Game Stats */}
        <div className="flex justify-center items-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-sm text-gray-600">
              {getTranslation(language, "pairsFound")}
            </div>
            <div className="text-xl font-bold text-green-500" data-testid="text-pairs-found">
              {pairsFound}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600">
              {getTranslation(language, "attempts")}
            </div>
            <div className="text-xl font-bold text-gray-800" data-testid="text-attempts">
              {gameState.attempts}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-600">
              {getTranslation(language, "goal")}
            </div>
            <div className="flex gap-1" data-testid="goal-stars">
              <Star className="w-4 h-4 text-warm-gold fill-current" />
              <Star className="w-4 h-4 text-warm-gold fill-current" />
              <Star className="w-4 h-4 text-warm-gold fill-current" />
            </div>
          </div>
        </div>

        {/* Memory Game Board */}
        <div className="grid grid-cols-4 gap-4 mb-8" data-testid="game-board">
          {shuffledCards.map((card) => (
            <MemoryCard
              key={card.id}
              id={card.id}
              pairId={card.pairId}
              imageUrl={card.imageUrl}
              altText={card.altKey}
              content={card.content}
              contentType={card.contentType}
              isFlipped={isCardFlipped(card.id)}
              isMatched={isCardMatched(card.id)}
              onCardClick={handleCardClick}
              disabled={gameState.flippedCards.length >= 2}
            />
          ))}
        </div>

        {/* Completion Modal */}
        <CompletionModal
          isOpen={showCompletionModal}
          onClose={() => setShowCompletionModal(false)}
          completionTime={timer}
          earnedStars={calculateStars(timer)}
          language={language}
          onContinue={handleCompletionContinue}
        />
      </div>
    </div>
  );
}
