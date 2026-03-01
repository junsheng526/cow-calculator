"use client";

import { useState } from "react";
import { Rank } from "@/types/niuniu";
import { calculateNiu } from "@/utils/niuniu";
import { PokerCard } from "@/components/PokerCard";
import { nextRank } from "@/utils/cycleRank";
import { CardRankWheel } from "@/components/CardRankWheel";
import { NiuExplain } from "@/components/NiuExplain";

export default function Home() {
  const [cards, setCards] = useState<Rank[]>(["J", "Q", "K", "10", "10"]);
  const result = calculateNiu(cards.map((rank) => ({ rank })));

  function updateCard(i: number) {
    const next = [...cards];
    next[i] = nextRank(next[i]);
    setCards(next);
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-indigo-50 to-sky-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-xl p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center text-slate-800">
          Cow-culator 🐮
        </h1>

        {/* Selector + Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Left: Card selection */}
          <div className="flex justify-center gap-3">
            {cards.map((rank, i) => (
              <PokerCard
                key={i}
                rank={rank}
                onClick={() => updateCard(i)}
                highlight={"niuCards" in result && result.niuCards?.includes(i)}
              />
            ))}
          </div>

          {/* Right: Niu explanation */}
          {"niuCards" in result && (
            <div className="flex justify-center">
              <NiuExplain
                niuCards={result.niuCards!}
                restCards={result.restCards!}
                cards={cards}
                label={result.label}
              />
            </div>
          )}
        </div>
        {/* Result */}
        <div className="rounded-xl bg-slate-50 border p-4 text-center">
          <div className="text-xl font-semibold text-slate-800">
            {result.label}
          </div>
          <div className="text-sm text-slate-500">倍率 × {result.multiple}</div>
        </div>
      </div>
    </main>
  );
}
