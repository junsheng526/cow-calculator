import { Rank, Card } from "@/types/niuniu";

export function getPoint(rank: Rank): number {
  if (rank === "A") return 1;
  if (["10", "J", "Q", "K"].includes(rank)) return 10;
  return Number(rank);
}

function isFiveSmall(points: number[]) {
  return points.every((p) => p <= 5) && points.reduce((a, b) => a + b, 0) <= 10;
}

function isFiveFlower(ranks: Rank[]) {
  return ranks.every((r) => ["J", "Q", "K"].includes(r));
}

function isBomb(points: number[]) {
  const map: Record<number, number> = {};
  points.forEach((p) => (map[p] = (map[p] || 0) + 1));
  return Object.values(map).includes(4);
}

export function calculateNiu(cards: { rank: Rank }[]) {
  const ranks = cards.map((c) => c.rank);
  const points = ranks.map(getPoint);

  // special types unchanged
  if (isFiveSmall(points)) {
    return { label: "五小牛", multiple: 5 };
  }

  if (isBomb(points)) {
    return { label: "炸弹牛", multiple: 4 };
  }

  if (isFiveFlower(ranks)) {
    return { label: "五花牛", multiple: 5 };
  }

  // normal niu
  for (let i = 0; i < 3; i++) {
    for (let j = i + 1; j < 4; j++) {
      for (let k = j + 1; k < 5; k++) {
        const sum3 = points[i] + points[j] + points[k];
        if (sum3 % 10 === 0) {
          const niuCards = [i, j, k];
          const restCards = [0, 1, 2, 3, 4].filter(
            (x) => !niuCards.includes(x),
          );
          const restSum = restCards.reduce((s, idx) => s + points[idx], 0);
          const niu = restSum % 10 === 0 ? 10 : restSum % 10;

          return {
            label: niu === 10 ? "牛牛" : `牛${niu}`,
            multiple: niu >= 8 ? 2 : 1,
            niuCards,
            restCards,
          };
        }
      }
    }
  }

  return { label: "没牛", multiple: 1 };
}
