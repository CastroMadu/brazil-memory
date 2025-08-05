import { type PlayerData, type GameProgress } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getPlayerData(id: string): Promise<PlayerData | undefined>;
  savePlayerData(data: PlayerData): Promise<PlayerData>;
  updateProgress(playerId: string, themeId: string, progress: Omit<GameProgress, 'themeId'>): Promise<void>;
}

export class MemStorage implements IStorage {
  private players: Map<string, PlayerData>;

  constructor() {
    this.players = new Map();
  }

  async getPlayerData(id: string): Promise<PlayerData | undefined> {
    return this.players.get(id);
  }

  async savePlayerData(data: PlayerData): Promise<PlayerData> {
    const id = randomUUID();
    this.players.set(id, data);
    return data;
  }

  async updateProgress(playerId: string, themeId: string, progress: Omit<GameProgress, 'themeId'>): Promise<void> {
    const playerData = this.players.get(playerId);
    if (!playerData) return;

    const existingProgressIndex = playerData.progress.findIndex(p => p.themeId === themeId);
    const newProgress: GameProgress = { themeId, ...progress };

    if (existingProgressIndex >= 0) {
      playerData.progress[existingProgressIndex] = newProgress;
    } else {
      playerData.progress.push(newProgress);
    }

    this.players.set(playerId, playerData);
  }
}

export const storage = new MemStorage();
