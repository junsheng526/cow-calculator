import { Rank } from "@/types/niuniu";

interface Props {
  rank: Rank;
  onClick?: () => void;
  highlight?: boolean;
}

export function PokerCard({ rank, onClick, highlight }: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        w-14 h-20 rounded-lg border
        flex items-center justify-center
        text-lg font-bold
        transition
        ${
          highlight
            ? "bg-indigo-500 text-white border-indigo-400 scale-105"
            : "bg-white text-slate-800 border-slate-300 hover:scale-105"
        }
      `}
    >
      {rank}
    </button>
  );
}
