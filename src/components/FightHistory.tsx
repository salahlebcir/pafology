"use client";

import React from "react";
import type { Discipline, FightEntry } from "@/data/fighter";
import FramedImage from "@/components/FramedImage";

export type DisciplineFilter = "Tous" | Discipline;

interface FightHistoryProps {
  fights: FightEntry[];
  activeFilter: DisciplineFilter;
  onFilterChange: (filter: DisciplineFilter) => void;
  highlightedFightId: string | null;
  onSelectOpponent: (fightId: string) => void;
  onOpenVenue: (fight: FightEntry) => void;
}

export default function FightHistory({
  fights,
  activeFilter,
  onFilterChange,
  highlightedFightId,
  onSelectOpponent,
  onOpenVenue,
}: FightHistoryProps) {
  const filters: DisciplineFilter[] = ["Tous", "Kickboxing", "Muay Thaï"];

  const filteredFights =
    activeFilter === "Tous"
      ? fights
      : fights.filter((fight) => fight.discipline === activeFilter);

  const countByFilter = (filter: DisciplineFilter) =>
    filter === "Tous"
      ? fights.length
      : fights.filter((f) => f.discipline === filter).length;

  return (
    <section
      id="historique-combats"
      className="mb-3 scroll-mt-14 border border-[#D4D4D8] bg-white"
    >
      {/* Barre d'en-tête + filtres */}
      <div className="flex flex-col gap-2 border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-condensed text-[15px] font-bold uppercase tracking-wider text-[#1F2328]">
            Historique des Combats (Fight History)
          </h2>
          <p className="text-[11px] text-[#52525B] tabular-nums">
            Affichage : {filteredFights.length} sur {fights.length} combats homologués (Villeurbanne)
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrer par discipline"
          className="flex flex-wrap items-center gap-1"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => onFilterChange(filter)}
                className={`border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide transition-colors rounded-none tabular-nums ${
                  isActive
                    ? "border-[#1F2328] bg-[#1F2328] text-white"
                    : "border-[#D4D4D8] bg-white text-[#3F3F46] hover:bg-[#EFEFEF]"
                }`}
              >
                {filter} ({countByFilter(filter)})
              </button>
            );
          })}
        </div>
      </div>

      {/* Vue Desktop : Tableau haute densité */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-[#D4D4D8] bg-[#FAFAFA] text-[11px] font-bold uppercase tracking-wider text-[#52525B]">
              <th className="w-[74px] px-2.5 py-2">Résultat</th>
              <th className="px-2.5 py-2">Adversaire</th>
              <th className="px-2.5 py-2">Événement</th>
              <th className="px-2.5 py-2">Méthode</th>
              <th className="w-[104px] px-2.5 py-2">Discipline</th>
              <th className="w-[215px] px-2.5 py-2">Lieu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {filteredFights.map((fight) => {
              const isHighlighted = highlightedFightId === fight.id;
              return (
                <tr
                  key={fight.id}
                  id={`fight-row-${fight.id}`}
                  className={`transition-colors ${
                    isHighlighted
                      ? "bg-[#FEF3C7] ring-1 ring-inset ring-[#D94E1F]"
                      : "hover:bg-[#F9FAFB]"
                  }`}
                >
                  {/* Résultat */}
                  <td className="px-2.5 py-2.5 align-middle">
                    <span
                      className={`inline-flex w-[52px] items-center justify-center py-1 text-[11px] font-extrabold uppercase tracking-wider text-white rounded-none ${
                        fight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                      }`}
                    >
                      {fight.result}
                    </span>
                  </td>

                  {/* Adversaire */}
                  <td className="px-2.5 py-2.5 align-middle">
                    <button
                      type="button"
                      onClick={() => onSelectOpponent(fight.id)}
                      className="text-left font-bold text-[#1B5E9E] hover:underline"
                    >
                      {fight.opponent}
                    </button>
                    <div className="text-[11px] text-[#71717A] tabular-nums">
                      Bilan : {fight.opponentRecordAtBout}
                    </div>
                  </td>

                  {/* Événement + Date */}
                  <td className="px-2.5 py-2.5 align-middle">
                    <button
                      type="button"
                      onClick={() => onOpenVenue(fight)}
                      className="text-left font-semibold text-[#1B5E9E] hover:underline"
                    >
                      {fight.event}
                    </button>
                    <div className="text-[11px] font-medium text-[#52525B] tabular-nums">
                      {fight.date}
                    </div>
                  </td>

                  {/* Méthode */}
                  <td className="px-2.5 py-2.5 align-middle">
                    <div className="font-semibold text-[#18181B]">
                      {fight.methodType}
                    </div>
                    <div className="text-[11px] text-[#52525B] tabular-nums">
                      (3 rounds)
                    </div>
                  </td>

                  {/* Discipline */}
                  <td className="px-2.5 py-2.5 align-middle">
                    <span className="inline-block border border-[#D4D4D8] bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-bold text-[#27272A]">
                      {fight.discipline}
                    </span>
                  </td>

                  {/* Lieu + Miniature cliquable */}
                  <td className="px-2.5 py-2.5 align-middle">
                    <button
                      type="button"
                      onClick={() => onOpenVenue(fight)}
                      title={`Voir la photo du lieu : ${fight.venue}`}
                      className="group flex w-full items-center gap-2 text-left"
                    >
                      <FramedImage
                        src={fight.venueImage}
                        alt={fight.venue}
                        crop={fight.venueImageCrop}
                        className="h-[40px] w-[64px] shrink-0 border border-[#A1A1AA] group-hover:border-[#1B5E9E]"
                      />
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-[#1B5E9E] group-hover:underline">
                          {fight.venue}
                        </div>
                        <div className="text-[10px] font-semibold uppercase tracking-wide text-[#71717A]">
                          Voir photo [+]
                        </div>
                      </div>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Vue Mobile : Empilement dense sans débordement horizontal */}
      <div className="divide-y divide-[#D4D4D8] md:hidden">
        {filteredFights.map((fight) => {
          const isHighlighted = highlightedFightId === fight.id;
          return (
            <div
              key={`mob-${fight.id}`}
              id={`fight-card-${fight.id}`}
              className={`p-3 ${
                isHighlighted
                  ? "border-l-4 border-l-[#D94E1F] bg-[#FEF3C7]"
                  : "bg-white"
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex w-[50px] items-center justify-center py-0.5 text-[11px] font-extrabold uppercase text-white rounded-none ${
                      fight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                    }`}
                  >
                    {fight.result}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectOpponent(fight.id)}
                    className="text-[13px] font-bold text-[#1B5E9E] hover:underline"
                  >
                    {fight.opponent}
                  </button>
                </div>
                <span className="border border-[#D4D4D8] bg-[#F4F4F5] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#27272A]">
                  {fight.discipline}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-1 border-t border-[#E5E7EB] pt-2 text-[12px]">
                <div className="flex justify-between gap-2">
                  <span className="font-semibold text-[#71717A]">Événement :</span>
                  <button
                    type="button"
                    onClick={() => onOpenVenue(fight)}
                    className="text-right font-semibold text-[#1B5E9E] hover:underline"
                  >
                    {fight.event}
                  </button>
                </div>
                <div className="flex justify-between gap-2 tabular-nums">
                  <span className="font-semibold text-[#71717A]">Date :</span>
                  <span className="text-right font-medium text-[#18181B]">
                    {fight.date}
                  </span>
                </div>
                <div className="flex justify-between gap-2 tabular-nums">
                  <span className="font-semibold text-[#71717A]">Méthode :</span>
                  <span className="text-right font-semibold text-[#18181B]">
                    {fight.method}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenVenue(fight)}
                className="group mt-2.5 flex w-full items-center gap-2.5 border border-[#D4D4D8] bg-[#FAFAFA] p-1.5 text-left hover:border-[#1B5E9E]"
              >
                <FramedImage
                  src={fight.venueImage}
                  alt={fight.venue}
                  crop={fight.venueImageCrop}
                  className="h-[44px] w-[70px] shrink-0 border border-[#A1A1AA]"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] font-bold text-[#1B5E9E] group-hover:underline">
                    {fight.venue}
                  </div>
                  <div className="truncate text-[11px] text-[#52525B]">
                    {fight.neighborhood}
                  </div>
                </div>
                <span className="shrink-0 border border-[#D4D4D8] bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#1F2328]">
                  Photo
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
