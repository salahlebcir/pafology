"use client";

import React from "react";
import type { FightEntry, FighterProfile } from "@/data/fighter";
import FramedImage from "@/components/FramedImage";

interface FighterSidebarProps {
  fighter: FighterProfile;
  highlightedFightId: string | null;
  onHighlightFight: (fightId: string) => void;
  onClearHighlight: () => void;
  onOpenVenue: (fight: FightEntry) => void;
}

export default function FighterSidebar({
  fighter,
  highlightedFightId,
  onHighlightFight,
  onClearHighlight,
  onOpenVenue,
}: FighterSidebarProps) {
  const latestFight = fighter.fights[0];

  return (
    <aside aria-label="Synthèse statistique et combattants liés" className="space-y-3">
      {/* 1. Résumé rapide */}
      <div className="border border-[#D4D4D8] bg-white">
        <div className="border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-1.5">
          <h2 className="font-condensed text-[14px] font-bold uppercase tracking-wider text-[#1F2328]">
            Résumé rapide
          </h2>
        </div>
        <div className="divide-y divide-[#E5E7EB] px-3 text-[12px]">
          <div className="flex items-center justify-between py-2">
            <span className="font-semibold text-[#52525B]">Bilan homologué</span>
            <span className="font-bold text-[#18181B] tabular-nums">
              {fighter.record.formatted}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-semibold text-[#52525B]">Taux de victoire</span>
            <span className="font-bold text-[#18181B] tabular-nums">
              {fighter.record.winRate}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-semibold text-[#52525B]">Taux de finition</span>
            <span className="font-bold text-[#18181B] tabular-nums">
              {fighter.record.finishRate}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-semibold text-[#52525B]">Bilan Kickboxing</span>
            <span className="font-bold text-[#18181B] tabular-nums">1-1-0</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-semibold text-[#52525B]">Bilan Muay Thaï</span>
            <span className="font-bold text-[#18181B] tabular-nums">0-2-0</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-semibold text-[#52525B]">Rounds disputés</span>
            <span className="font-bold text-[#18181B] tabular-nums">
              {fighter.record.totalRounds}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-semibold text-[#52525B]">Périmètre actif</span>
            <span className="font-bold text-[#18181B] tabular-nums">
              Villeurbanne (69100)
            </span>
          </div>
        </div>
      </div>

      {/* 2. Répartition des décisions */}
      <div className="border border-[#D4D4D8] bg-white">
        <div className="border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-1.5">
          <h2 className="font-condensed text-[14px] font-bold uppercase tracking-wider text-[#1F2328]">
            Répartition des décisions
          </h2>
        </div>
        <div className="p-3 text-[12px]">
          <div className="mb-2 flex items-center justify-between tabular-nums">
            <span className="font-semibold text-[#52525B]">
              Combats à la limite
            </span>
            <span className="font-bold text-[#18181B]">4 / 4 (100%)</span>
          </div>

          <div className="mb-3 flex h-3 w-full border border-[#D4D4D8] bg-[#EFEFEF]">
            <div
              title="Décisions unanimes : 75% (3 combats)"
              className="h-full bg-[#1F2328]"
              style={{ width: "75%" }}
            />
            <div
              title="Décisions partagées : 25% (1 combat)"
              className="h-full bg-[#71717A]"
              style={{ width: "25%" }}
            />
          </div>

          <div className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between py-1.5 tabular-nums">
              <span className="flex items-center gap-1.5 font-semibold text-[#3F3F46]">
                <span className="inline-block h-2.5 w-2.5 bg-[#1F2328]" />
                Décision unanime
              </span>
              <span className="font-bold text-[#18181B]">3 (1V - 2D)</span>
            </div>
            <div className="flex items-center justify-between py-1.5 tabular-nums">
              <span className="flex items-center gap-1.5 font-semibold text-[#3F3F46]">
                <span className="inline-block h-2.5 w-2.5 bg-[#71717A]" />
                Décision partagée
              </span>
              <span className="font-bold text-[#18181B]">1 (0V - 1D)</span>
            </div>
            <div className="flex items-center justify-between py-1.5 tabular-nums">
              <span className="font-semibold text-[#71717A]">
                KO / TKO / Soumission
              </span>
              <span className="font-bold text-[#71717A]">0 (0%)</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Dernier combat */}
      <div className="border border-[#D4D4D8] bg-white">
        <div className="flex items-center justify-between border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-1.5">
          <h2 className="font-condensed text-[14px] font-bold uppercase tracking-wider text-[#1F2328]">
            Dernier combat
          </h2>
          <span className="text-[11px] font-semibold text-[#52525B] tabular-nums">
            {latestFight.date}
          </span>
        </div>

        <div className="p-3 text-[12px]">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span
              className={`px-2 py-0.5 text-[11px] font-extrabold uppercase text-white ${
                latestFight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
              }`}
            >
              {latestFight.result}
            </span>
            <span className="border border-[#D4D4D8] bg-[#F4F4F5] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#27272A]">
              {latestFight.discipline}
            </span>
          </div>

          <div className="mb-2">
            <div className="text-[11px] font-semibold text-[#71717A]">
              Adversaire :
            </div>
            <button
              type="button"
              onClick={() => onHighlightFight(latestFight.id)}
              className="text-[14px] font-bold text-[#1B5E9E] hover:underline"
            >
              {latestFight.opponent}
            </button>
          </div>

          <div className="space-y-1 border-t border-[#E5E7EB] pt-2 text-[11.5px]">
            <div className="flex justify-between gap-2">
              <span className="text-[#71717A]">Événement :</span>
              <span className="text-right font-semibold text-[#18181B]">
                {latestFight.event}
              </span>
            </div>
            <div className="flex justify-between gap-2 tabular-nums">
              <span className="text-[#71717A]">Méthode :</span>
              <span className="text-right font-semibold text-[#18181B]">
                {latestFight.method}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenVenue(latestFight)}
            className="group mt-2.5 flex w-full items-center gap-2 border border-[#D4D4D8] bg-[#FAFAFA] p-1.5 text-left hover:border-[#1B5E9E]"
          >
            <FramedImage
              src={latestFight.venueImage}
              alt={latestFight.venue}
              crop={latestFight.venueImageCrop}
              className="h-[38px] w-[60px] shrink-0 border border-[#A1A1AA]"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[11.5px] font-bold text-[#1B5E9E] group-hover:underline">
                {latestFight.venue}
              </div>
              <div className="text-[10px] uppercase text-[#71717A]">
                Ouvrir archive lieu
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* 4. Combattants liés */}
      <div className="border border-[#D4D4D8] bg-white">
        <div className="flex items-center justify-between border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-1.5">
          <h2 className="font-condensed text-[14px] font-bold uppercase tracking-wider text-[#1F2328]">
            Combattants liés
          </h2>
          {highlightedFightId && (
            <button
              type="button"
              onClick={onClearHighlight}
              className="text-[10px] font-bold uppercase text-[#1B5E9E] hover:underline"
            >
              Effacer sélection
            </button>
          )}
        </div>

        <div className="border-b border-[#E5E7EB] bg-[#FAFAFA] px-3 py-1.5 text-[11px] text-[#52525B]">
          Cliquez sur un adversaire pour cibler le combat correspondant dans l&apos;historique.
        </div>

        <ul className="divide-y divide-[#E5E7EB]">
          {fighter.fights.map((fight) => {
            const isSelected = highlightedFightId === fight.id;
            return (
              <li
                key={`linked-${fight.id}`}
                className={isSelected ? "bg-[#FEF3C7]" : "bg-white"}
              >
                <button
                  type="button"
                  onClick={() => onHighlightFight(fight.id)}
                  className="group flex w-full items-center justify-between gap-2 px-3 py-2 text-left hover:bg-[#F4F4F5]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[12.5px] font-bold text-[#1B5E9E] group-hover:underline">
                      {fight.opponent}
                    </div>
                    <div className="text-[11px] text-[#71717A] tabular-nums">
                      {fight.discipline} | {fight.date}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-white ${
                      fight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                    }`}
                  >
                    {fight.result}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
