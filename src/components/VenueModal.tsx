"use client";

import React, { useEffect } from "react";
import type { FightEntry } from "@/data/fighter";
import FramedImage from "@/components/FramedImage";

interface VenueModalProps {
  fight: FightEntry | null;
  allFights: FightEntry[];
  onClose: () => void;
  onSelectFightVenue: (fight: FightEntry) => void;
}

export default function VenueModal({
  fight,
  allFights,
  onClose,
  onSelectFightVenue,
}: VenueModalProps) {
  useEffect(() => {
    if (!fight) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [fight, onClose]);

  if (!fight) return null;

  const currentIndex = allFights.findIndex((item) => item.id === fight.id);
  const prevFight =
    currentIndex > 0
      ? allFights[currentIndex - 1]
      : allFights[allFights.length - 1];
  const nextFight =
    currentIndex < allFights.length - 1
      ? allFights[currentIndex + 1]
      : allFights[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="venue-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[680px] border-2 border-[#1F2328] bg-white rounded-none"
      >
        {/* Barre supérieure sobre */}
        <div className="flex items-center justify-between border-b border-[#1F2328] bg-[#1F2328] px-3 py-2 text-white">
          <div className="flex items-center gap-2">
            <span className="bg-[#D94E1F] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              ARCHIVE LIEU
            </span>
            <h3
              id="venue-modal-title"
              className="font-condensed text-[17px] font-bold uppercase tracking-wide text-white"
            >
              {fight.venue}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="border border-[#52525B] bg-[#2C3138] px-2 py-0.5 text-[11px] font-bold uppercase text-white hover:bg-[#D94E1F]"
          >
            Fermer [X]
          </button>
        </div>

        {/* Image du lieu en grand */}
        <div className="border-b border-[#D4D4D8] bg-[#EFEFEF] p-2.5">
          <FramedImage
            src={fight.venueImage}
            alt={`Lieu du combat : ${fight.venue}`}
            crop={fight.venueImageCrop}
            className="aspect-[16/10] w-full border border-[#A1A1AA]"
          />
        </div>

        {/* Légende factuelle du combat et du quartier à Villeurbanne */}
        <div className="divide-y divide-[#E5E7EB] px-3 py-2 text-[12px]">
          <div className="flex flex-wrap items-center justify-between gap-2 py-1.5">
            <span className="font-semibold text-[#52525B]">
              Quartier / Secteur :
            </span>
            <span className="font-bold text-[#18181B] tabular-nums">
              {fight.neighborhood} ({fight.postalSector})
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 py-1.5">
            <span className="font-semibold text-[#52525B]">
              Affiche homologuée :
            </span>
            <div className="flex items-center gap-2">
              <span
                className={`px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-white ${
                  fight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                }`}
              >
                {fight.result}
              </span>
              <span className="font-bold text-[#18181B]">
                Khalil Abdelmoula vs {fight.opponent}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 py-1.5">
            <span className="font-semibold text-[#52525B]">
              Événement &amp; Date :
            </span>
            <span className="font-semibold text-[#18181B] tabular-nums">
              {fight.event} | {fight.date}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 py-1.5">
            <span className="font-semibold text-[#52525B]">
              Discipline &amp; Verdict :
            </span>
            <span className="font-semibold text-[#18181B] tabular-nums">
              {fight.discipline} | {fight.method}
            </span>
          </div>
        </div>

        {/* Pied de modale */}
        <div className="flex items-center justify-between border-t border-[#D4D4D8] bg-[#F4F4F5] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectFightVenue(prevFight)}
              className="border border-[#D4D4D8] bg-white px-2.5 py-1 text-[11px] font-bold uppercase text-[#1F2328] hover:bg-[#EFEFEF]"
            >
              &lt; Lieu préc.
            </button>
            <button
              type="button"
              onClick={() => onSelectFightVenue(nextFight)}
              className="border border-[#D4D4D8] bg-white px-2.5 py-1 text-[11px] font-bold uppercase text-[#1F2328] hover:bg-[#EFEFEF]"
            >
              Lieu suiv. &gt;
            </button>
          </div>
          <span className="text-[11px] font-semibold text-[#52525B] tabular-nums">
            Combat #{fight.boutOrder} / {allFights.length}
          </span>
        </div>
      </div>
    </div>
  );
}
