import { z } from "zod";

export const gameProgressSchema = z.object({
  themeId: z.string(),
  completed: z.boolean(),
  stars: z.number().min(0).max(3),
  bestTime: z.number().optional(),
  completedAt: z.string().optional(),
});

export const playerDataSchema = z.object({
  name: z.string().min(1),
  language: z.enum(["pt", "en", "es"]),
  progress: z.array(gameProgressSchema),
});

export const themeSchema = z.object({
  id: z.string(),
  titleKey: z.string(),
  period: z.string(),
  icon: z.string(),
  gradient: z.string(),
  cards: z.array(z.object({
    id: z.string(),
    pairId: z.string(),
    imageUrl: z.string().optional(),
    altKey: z.string(),
    content: z.string(),
    contentType: z.enum(["text", "image"]),
  })),
});

export type GameProgress = z.infer<typeof gameProgressSchema>;
export type PlayerData = z.infer<typeof playerDataSchema>;
export type Theme = z.infer<typeof themeSchema>;
