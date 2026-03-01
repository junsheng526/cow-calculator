import { Rank } from "@/types/niuniu";

interface Props {
  rank: Rank;
}

export function MiniPokerCard({ rank }: Props) {
  return (
    <div
      className="
        w-10 h-14
        rounded-md
        bg-white
        border border-slate-300
        flex items-center justify-center
        text-sm font-bold text-slate-800
        shadow-sm
      "
    >
      {rank}
    </div>
  );
}
