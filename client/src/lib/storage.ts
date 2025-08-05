import { PlayerData, GameProgress } from "@shared/schema";

const STORAGE_KEYS = {
  PLAYER_DATA: 'brazilMemoryGame_playerData',
  CURRENT_LANGUAGE: 'brazilMemoryGame_language',
} as const;

export class GameStorage {
  static getPlayerData(): PlayerData | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PLAYER_DATA);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  static savePlayerData(data: PlayerData): void {
    localStorage.setItem(STORAGE_KEYS.PLAYER_DATA, JSON.stringify(data));
  }

  static updateProgress(themeId: string, progress: Omit<GameProgress, 'themeId'>): void {
    const playerData = this.getPlayerData();
    if (!playerData) return;

    const existingProgressIndex = playerData.progress.findIndex(p => p.themeId === themeId);
    const newProgress: GameProgress = { themeId, ...progress };

    if (existingProgressIndex >= 0) {
      // Update existing progress only if new completion is better
      const existing = playerData.progress[existingProgressIndex];
      if (!existing.completed || (progress.stars > existing.stars) || 
          (progress.stars === existing.stars && progress.bestTime && 
           (!existing.bestTime || progress.bestTime < existing.bestTime))) {
        playerData.progress[existingProgressIndex] = newProgress;
      }
    } else {
      playerData.progress.push(newProgress);
    }

    this.savePlayerData(playerData);
  }

  static getThemeProgress(themeId: string): GameProgress | null {
    const playerData = this.getPlayerData();
    return playerData?.progress.find(p => p.themeId === themeId) || null;
  }

  static getCompletedThemesCount(): number {
    const playerData = this.getPlayerData();
    return playerData?.progress.filter(p => p.completed).length || 0;
  }

  static getCurrentLanguage(): string {
    return localStorage.getItem(STORAGE_KEYS.CURRENT_LANGUAGE) || 'pt';
  }

  static setCurrentLanguage(language: string): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_LANGUAGE, language);
  }

  static initializePlayer(name: string, language: string): PlayerData {
    const playerData: PlayerData = {
      name,
      language: language as any,
      progress: []
    };
    this.savePlayerData(playerData);
    return playerData;
  }
}
