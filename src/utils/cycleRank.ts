import { Rank } from "@/types/niuniu";
import { RANKS } from "@/constants/rank";

export function nextRank(current: Rank): Rank {
  const index = RANKS.indexOf(current);
  return RANKS[(index + 1) % RANKS.length];
}
