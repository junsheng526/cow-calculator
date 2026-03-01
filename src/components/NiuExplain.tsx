import { Rank } from "@/types/niuniu";
import { MiniPokerCard } from "./MiniPokerCard";

interface Props {
  niuCards: number[];
  restCards: number[];
  cards: Rank[];
  label: string;
}

export function NiuExplain({ niuCards, restCards, cards, label }: Props) {
  return (
    <div className="flex items-center justify-center gap-4">
      {/* Card groups */}
      <div className="space-y-2">
        <div className="flex gap-1">
          {niuCards.map((i) => (
            <MiniPokerCard key={i} rank={cards[i]} />
          ))}
        </div>
        <div className="flex gap-1">
          {restCards.map((i) => (
            <MiniPokerCard key={i} rank={cards[i]} />
          ))}
        </div>
      </div>
    </div>
  );
}
