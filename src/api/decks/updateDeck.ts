import type { Deck, StudyDirection } from "@/types";
import { request } from "../client";

export async function updateDeck(
  deckID: string,
  name: string,
  description: string,
  studyDirection?: StudyDirection
): Promise<Deck> {
  return request<Deck>(`/api/v1/decks/${encodeURIComponent(deckID)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      description,
      ...(studyDirection ? { study_direction: studyDirection } : {}),
    }),
  });
}
