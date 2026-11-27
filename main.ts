import { mkdirSync, writeFileSync } from "node:fs";

// The best meal I ever had: ayam geprek on a plastic stool in Yogyakarta.
// One sentence, at most 200 characters — concrete, personal, and specific:
// the place (Jalan Malioboro), the dish, the heat of the sambal, the sound
// of the crispy skin against the motorbikes behind me.
const sentence =
  "At a plastic stool on Jalan Malioboro past midnight, I tore into ayam geprek so hot the sambal made my eyes water, and the crispy skin shattered louder than the motorbikes roaring behind me.";

mkdirSync("/output", { recursive: true });
if (sentence.length > 200 || sentence.trim().length === 0) {
  throw new Error(`entry must be 1-200 chars, got ${sentence.length}`);
}
writeFileSync("/output/entry.txt", sentence, "utf8");
