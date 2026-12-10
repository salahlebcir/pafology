import React from "react";
import type { FightEntry } from "@/data/fighter";
import FramedImage from "@/components/FramedImage";

interface VenuesStripProps {
  fights: FightEntry[];
  onOpenVenue: (fight: FightEntry) => void;
}

export default function VenuesStrip({ fights, onOpenVenue }: VenuesStripProps) {
  return (
    <section
      id="lieux-villeurbanne"
      className="scroll-mt-16 border border-[#D4D4D8] bg-white"
    >
      <div className="flex items-center justify-between border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-4 py-2">
        <h2 className="font-condensed text-[16px] font-bold uppercase tracking-wider text-[#1F2328]">
          Lieux des combats à Villeurbanne
        </h2>
        <span className="text-[11px] font-semibold text-[#71717A] md:hidden">
          Glisser &gt;
        </span>
      </div>

      {/* Carrousel horizontal swipeable sur mobile, grille 4 colonnes sur desktop */}
      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto p-4 md:grid md:grid-cols-4 md:overflow-visible">
        {fights.map((fight) => (
          <button
            key={`strip-${fight.id}`}
            type="button"
            onClick={() => onOpenVenue(fight)}
            className="group flex w-[78%] shrink-0 snap-start flex-col border border-[#D4D4D8] bg-[#FAFAFA] text-left transition-colors hover:border-[#1B5E9E] rounded-none sm:w-[46%] md:w-auto"
          >
            <div className="relative w-full border-b border-[#D4D4D8]">
              <FramedImage
                src={fight.venueImage}
                alt={fight.venue}
                crop={fight.venueImageCrop}
                className="aspect-[16/10] w-full"
              />
              <span
                className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-white ${
                  fight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                }`}
              >
                {fight.result}
              </span>
              <span className="absolute right-1.5 bottom-1.5 border border-[#1F2328] bg-[#1F2328]/90 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                Agrandir
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-2.5">
              <div>
                <div className="font-condensed text-[16px] font-bold uppercase leading-tight text-[#1B5E9E] group-hover:underline">
                  {fight.venue.replace(", Villeurbanne", "")}
                </div>
                <div className="mt-0.5 text-[11px] text-[#71717A]">
                  Villeurbanne (69100)
                </div>
              </div>

              <div className="mt-2.5 space-y-1 border-t border-[#E5E7EB] pt-2 text-[11.5px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#71717A]">Discipline</span>
                  <span className="font-bold text-[#18181B]">
                    {fight.discipline}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#71717A]">Adversaire</span>
                  <span className="truncate font-semibold text-[#18181B]">
                    {fight.opponent}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
