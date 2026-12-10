import React from "react";
import type { FighterProfile } from "@/data/fighter";

interface RecordBreakdownProps {
  breakdown: FighterProfile["breakdown"];
}

export default function RecordBreakdown({ breakdown }: RecordBreakdownProps) {
  return (
    <section
      id="repartition-resultats"
      className="mb-3 scroll-mt-14 border border-[#D4D4D8] bg-white"
    >
      <div className="flex items-center justify-between border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-1.5">
        <h2 className="font-condensed text-[15px] font-bold uppercase tracking-wider text-[#1F2328]">
          Répartition des Résultats (Record Breakdown)
        </h2>
        <span className="text-[11px] font-semibold text-[#52525B] tabular-nums">
          4 combats | 12 rounds
        </span>
      </div>

      <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Bloc Victoires */}
        <div className="p-3">
          <div className="mb-2.5 flex items-center justify-between border-b border-[#E5E7EB] pb-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 bg-[#2E7D32]" />
              <h3 className="font-condensed text-[14px] font-bold uppercase tracking-wide text-[#18181B] tabular-nums">
                Victoires ({breakdown.winsTotal})
              </h3>
            </div>
            <span className="bg-[#2E7D32] px-2 py-0.5 text-[11px] font-bold uppercase text-white tabular-nums">
              100% Décision
            </span>
          </div>

          <div className="space-y-2.5">
            {breakdown.wins.map((row) => (
              <div key={`win-${row.label}`}>
                <div className="mb-1 flex items-center justify-between text-[12px] tabular-nums">
                  <span className="font-semibold text-[#3F3F46]">
                    {row.label}
                  </span>
                  <span className="font-bold text-[#18181B]">
                    {row.count} ({row.percentage}%)
                  </span>
                </div>
                <div className="h-3.5 w-full border border-[#D4D4D8] bg-[#EFEFEF] rounded-none">
                  <div
                    className="h-full bg-[#2E7D32] rounded-none"
                    style={{ width: `${row.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bloc Défaites */}
        <div className="p-3">
          <div className="mb-2.5 flex items-center justify-between border-b border-[#E5E7EB] pb-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 bg-[#B91C1C]" />
              <h3 className="font-condensed text-[14px] font-bold uppercase tracking-wide text-[#18181B] tabular-nums">
                Défaites ({breakdown.lossesTotal})
              </h3>
            </div>
            <span className="bg-[#B91C1C] px-2 py-0.5 text-[11px] font-bold uppercase text-white tabular-nums">
              100% Décisions
            </span>
          </div>

          <div className="space-y-2.5">
            {breakdown.losses.map((row) => (
              <div key={`loss-${row.label}`}>
                <div className="mb-1 flex items-center justify-between text-[12px] tabular-nums">
                  <span className="font-semibold text-[#3F3F46]">
                    {row.label}
                  </span>
                  <span className="font-bold text-[#18181B]">
                    {row.count} ({row.percentage}%)
                  </span>
                </div>
                <div className="h-3.5 w-full border border-[#D4D4D8] bg-[#EFEFEF] rounded-none">
                  <div
                    className="h-full bg-[#B91C1C] rounded-none"
                    style={{ width: `${row.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
