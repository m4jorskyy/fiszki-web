import type { Deck, StudyDirection } from "@/types";
import { request } from "../client";

export async function createDeck(
  name: string,
  description: string,
  studyDirection: StudyDirection = "front_to_back"
): Promise<Deck> {
  return request<Deck>("/api/v1/decks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      description,
      study_direction: studyDirection,
    }),
  });
}
