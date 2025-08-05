export interface GameState {
  flippedCards: string[];
  matchedPairs: Set<string>;
  attempts: number;
  startTime: number;
  isComplete: boolean;
}

export function createInitialGameState(): GameState {
  return {
    flippedCards: [],
    matchedPairs: new Set(),
    attempts: 0,
    startTime: Date.now(),
    isComplete: false,
  };
}

export function canFlipCard(cardId: string, gameState: GameState): boolean {
  return (
    !gameState.isComplete &&
    gameState.flippedCards.length < 2 &&
    !gameState.flippedCards.includes(cardId) &&
    !isCardMatched(cardId, gameState)
  );
}

export function isCardMatched(cardId: string, gameState: GameState): boolean {
  return Array.from(gameState.matchedPairs).some(pairId => 
    gameState.flippedCards.includes(cardId) && 
    gameState.flippedCards.some(id => id !== cardId && getPairId(id) === pairId)
  );
}

export function getPairId(cardId: string): string {
  // This would normally come from the card data
  // For now, we'll extract it from the card data structure
  return cardId; // Simplified - in real implementation, look up in cards array
}

export function checkForMatch(card1Id: string, card2Id: string, cards: any[]): boolean {
  const card1 = cards.find(c => c.id === card1Id);
  const card2 = cards.find(c => c.id === card2Id);
  return card1?.pairId === card2?.pairId;
}

export function calculateStars(timeInSeconds: number): number {
  if (timeInSeconds < 60) return 3;
  if (timeInSeconds < 120) return 2;
  return 1;
}

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}
