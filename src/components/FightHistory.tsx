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
      className="scroll-mt-16 border border-[#D4D4D8] bg-white"
    >
      {/* En-tête + filtres */}
      <div className="flex flex-col gap-2.5 border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-condensed text-[16px] font-bold uppercase tracking-wider text-[#1F2328]">
          Historique des combats
        </h2>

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

      {/* Vue Desktop : Tableau sobre et lisible */}
      <div className="hidden md:block">
        <table className="w-full border-collapse text-left text-[12.5px]">
          <thead>
            <tr className="border-b border-[#D4D4D8] bg-[#FAFAFA] text-[11px] font-bold uppercase tracking-wider text-[#52525B]">
              <th className="w-[82px] px-4 py-2.5">Résultat</th>
              <th className="px-3 py-2.5">Adversaire</th>
              <th className="px-3 py-2.5">Événement</th>
              <th className="w-[118px] px-3 py-2.5">Discipline</th>
              <th className="px-3 py-2.5">Méthode</th>
              <th className="w-[235px] px-4 py-2.5">Lieu</th>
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
                      : "hover:bg-[#FAFAFA]"
                  }`}
                >
                  {/* Résultat */}
                  <td className="px-4 py-3 align-middle">
                    <span
                      className={`inline-flex w-[54px] items-center justify-center py-1 text-[11px] font-extrabold uppercase tracking-wider text-white rounded-none ${
                        fight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                      }`}
                    >
                      {fight.result}
                    </span>
                  </td>

                  {/* Adversaire */}
                  <td className="px-3 py-3 align-middle">
                    <button
                      type="button"
                      onClick={() => onSelectOpponent(fight.id)}
                      className="text-left font-bold text-[#1B5E9E] hover:underline"
                    >
                      {fight.opponent}
                    </button>
                    <div className="mt-0.5 text-[11px] text-[#71717A] tabular-nums">
                      {fight.date}
                    </div>
                  </td>

                  {/* Événement */}
                  <td className="px-3 py-3 align-middle">
                    <button
                      type="button"
                      onClick={() => onOpenVenue(fight)}
                      className="text-left font-semibold text-[#1B5E9E] hover:underline"
                    >
                      {fight.event}
                    </button>
                  </td>

                  {/* Discipline */}
                  <td className="px-3 py-3 align-middle">
                    <span className="inline-block border border-[#D4D4D8] bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-bold text-[#27272A]">
                      {fight.discipline}
                    </span>
                  </td>

                  {/* Méthode */}
                  <td className="px-3 py-3 align-middle">
                    <div className="font-semibold text-[#18181B]">
                      {fight.methodType}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#71717A] tabular-nums">
                      (3 rounds)
                    </div>
                  </td>

                  {/* Lieu + Miniature cliquable */}
                  <td className="px-4 py-3 align-middle">
                    <button
                      type="button"
                      onClick={() => onOpenVenue(fight)}
                      title={`Voir la photo : ${fight.venue}`}
                      className="group flex w-full items-center gap-2.5 text-left"
                    >
                      <FramedImage
                        src={fight.venueImage}
                        alt={fight.venue}
                        crop={fight.venueImageCrop}
                        className="h-[42px] w-[66px] shrink-0 border border-[#A1A1AA] group-hover:border-[#1B5E9E]"
                      />
                      <div className="min-w-0">
                        <div className="truncate font-semibold text-[#1B5E9E] group-hover:underline">
                          {fight.venue}
                        </div>
                        <div className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-[#71717A]">
                          Voir photo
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

      {/* Vue Mobile : Cartes empilées aérées et sans débordement */}
      <div className="divide-y divide-[#D4D4D8] md:hidden">
        {filteredFights.map((fight) => {
          const isHighlighted = highlightedFightId === fight.id;
          return (
            <div
              key={`mob-${fight.id}`}
              id={`fight-card-${fight.id}`}
              className={`p-4 ${
                isHighlighted
                  ? "border-l-4 border-l-[#D94E1F] bg-[#FEF3C7]"
                  : "bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex w-[52px] items-center justify-center py-1 text-[11px] font-extrabold uppercase text-white rounded-none ${
                      fight.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                    }`}
                  >
                    {fight.result}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectOpponent(fight.id)}
                    className="text-[14px] font-bold text-[#1B5E9E] hover:underline"
                  >
                    {fight.opponent}
                  </button>
                </div>

                <span className="shrink-0 border border-[#D4D4D8] bg-[#F4F4F5] px-2 py-0.5 text-[11px] font-bold text-[#27272A]">
                  {fight.discipline}
                </span>
              </div>

              <div className="mt-3 space-y-1.5 border-t border-[#E5E7EB] pt-2.5 text-[12.5px]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-[#71717A]">Événement</span>
                  <span className="text-right font-semibold text-[#18181B]">
                    {fight.event}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3 tabular-nums">
                  <span className="text-[#71717A]">Méthode</span>
                  <span className="text-right font-semibold text-[#18181B]">
                    {fight.method}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3 tabular-nums">
                  <span className="text-[#71717A]">Date</span>
                  <span className="text-right text-[#52525B]">{fight.date}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenVenue(fight)}
                className="group mt-3 flex w-full items-center gap-3 border border-[#D4D4D8] bg-[#FAFAFA] p-2 text-left hover:border-[#1B5E9E]"
              >
                <FramedImage
                  src={fight.venueImage}
                  alt={fight.venue}
                  crop={fight.venueImageCrop}
                  className="h-[46px] w-[74px] shrink-0 border border-[#A1A1AA]"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12.5px] font-bold text-[#1B5E9E] group-hover:underline">
                    {fight.venue}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#71717A]">
                    Cliquer pour agrandir
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
