import type { Card } from "./card";

export type StudyDirection = "front_to_back" | "back_to_front" | "mixed";

export interface DeckCounts {
  total_cards: number;
  new_cards: number;
  learning_cards: number;
  due_cards: number;
}

export interface Deck {
  id: string;
  user_id: string;
  name: string;
  description: string;
  study_direction?: StudyDirection;
  counts: DeckCounts;
  created_at: string;
  updated_at: string;
}

export interface DeckPayload {
  name: string;
  description: string;
  study_direction?: StudyDirection;
}

export type DeckExportFormat = "csv" | "json";

export interface ImportDeckResponse {
  imported_count: number;
  cards: Card[];
}
