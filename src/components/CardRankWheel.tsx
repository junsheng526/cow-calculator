"use client";

import { Rank } from "@/types/niuniu";
import { RANKS } from "@/constants/rank";
import { useEffect, useRef } from "react";

interface Props {
  value: Rank;
  onChange: (rank: Rank) => void;
}

const ITEM_HEIGHT = 36;

export function CardRankWheel({ value, onChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  // snap to current value
  useEffect(() => {
    const index = RANKS.indexOf(value);
    if (ref.current) {
      ref.current.scrollTop = index * ITEM_HEIGHT;
    }
  }, [value]);

  function handleScroll() {
    if (!ref.current) return;
    const index = Math.round(ref.current.scrollTop / ITEM_HEIGHT);
    const rank = RANKS[index];
    if (rank) onChange(rank);
  }

  return (
    <div className="relative w-16 h-28 overflow-hidden">
      {/* center highlight */}
      <div className="pointer-events-none absolute top-1/2 left-0 right-0 h-9 -translate-y-1/2 border-y border-indigo-400/40 bg-indigo-50/50 z-10" />

      <div
        ref={ref}
        onScroll={handleScroll}
        className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-none"
      >
        {RANKS.map((rank) => (
          <div
            key={rank}
            className="h-9 flex items-center justify-center snap-center text-slate-700 font-semibold"
          >
            {rank}
          </div>
        ))}
      </div>
    </div>
  );
}
