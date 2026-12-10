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
      className="mb-3 scroll-mt-14 border border-[#D4D4D8] bg-white"
    >
      <div className="flex items-center justify-between border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-1.5">
        <h2 className="font-condensed text-[15px] font-bold uppercase tracking-wider text-[#1F2328]">
          Lieux des combats (Villeurbanne)
        </h2>
        <span className="text-[11px] font-semibold text-[#52525B] tabular-nums">
          4 secteurs homologués (69100)
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-3 lg:grid-cols-4">
        {fights.map((fight) => (
          <button
            key={`strip-${fight.id}`}
            type="button"
            onClick={() => onOpenVenue(fight)}
            className="group flex flex-col border border-[#D4D4D8] bg-[#FAFAFA] text-left transition-colors hover:border-[#1B5E9E] rounded-none"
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

            <div className="flex flex-1 flex-col justify-between p-2">
              <div>
                <div className="font-condensed text-[15px] font-bold uppercase leading-tight text-[#1B5E9E] group-hover:underline">
                  {fight.venue.replace(", Villeurbanne", "")}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-[#52525B]">
                  Villeurbanne (69100)
                </div>
              </div>

              <div className="mt-2 border-t border-[#E5E7EB] pt-1.5 text-[11px]">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[#71717A]">Discipline :</span>
                  <span className="font-bold text-[#18181B]">
                    {fight.discipline}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-1">
                  <span className="text-[#71717A]">Adversaire :</span>
                  <span className="truncate font-semibold text-[#18181B]">
                    {fight.opponent}
                  </span>
                </div>
                <div className="mt-0.5 flex items-center justify-between gap-1 tabular-nums">
                  <span className="text-[#71717A]">Date :</span>
                  <span className="text-[#52525B]">{fight.date}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
