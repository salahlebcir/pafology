"use client";

import React, { useState, useCallback } from "react";
import { fighterData, type FightEntry } from "@/data/fighter";
import Navbar from "@/components/Navbar";
import FighterHeader from "@/components/FighterHeader";
import FighterDetails from "@/components/FighterDetails";
import RecordBreakdown from "@/components/RecordBreakdown";
import FightHistory, { type DisciplineFilter } from "@/components/FightHistory";
import VenuesStrip from "@/components/VenuesStrip";
import FighterSidebar from "@/components/FighterSidebar";
import VenueModal from "@/components/VenueModal";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [disciplineFilter, setDisciplineFilter] =
    useState<DisciplineFilter>("Tous");
  const [highlightedFightId, setHighlightedFightId] = useState<string | null>(
    null
  );
  const [selectedVenueFight, setSelectedVenueFight] =
    useState<FightEntry | null>(null);

  const handleHighlightFight = useCallback((fightId: string) => {
    setDisciplineFilter("Tous");
    setHighlightedFightId(fightId);

    requestAnimationFrame(() => {
      const desktopRow = document.getElementById(`fight-row-${fightId}`);
      const mobileCard = document.getElementById(`fight-card-${fightId}`);
      const target =
        desktopRow && desktopRow.offsetParent !== null
          ? desktopRow
          : mobileCard || desktopRow;
      target?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, []);

  const handleClearHighlight = useCallback(() => {
    setHighlightedFightId(null);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#EFEFEF] text-[#18181B]">
      <Navbar
        onSelectFight={handleHighlightFight}
        onSelectVenue={(fight) => setSelectedVenueFight(fight)}
      />

      <main className="mx-auto w-full max-w-[1120px] flex-1 px-3 pt-3">
        <FighterHeader fighter={fighterData} />

        {/* Organisation desktop ~70% colonne principale / ~30% barre latérale droite */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] lg:items-start">
          <div>
            <FighterDetails details={fighterData.details} />
            <RecordBreakdown breakdown={fighterData.breakdown} />
            <FightHistory
              fights={fighterData.fights}
              activeFilter={disciplineFilter}
              onFilterChange={setDisciplineFilter}
              highlightedFightId={highlightedFightId}
              onSelectOpponent={handleHighlightFight}
              onOpenVenue={(fight) => setSelectedVenueFight(fight)}
            />
            <VenuesStrip
              fights={fighterData.fights}
              onOpenVenue={(fight) => setSelectedVenueFight(fight)}
            />
          </div>

          <FighterSidebar
            fighter={fighterData}
            highlightedFightId={highlightedFightId}
            onHighlightFight={handleHighlightFight}
            onClearHighlight={handleClearHighlight}
            onOpenVenue={(fight) => setSelectedVenueFight(fight)}
          />
        </div>
      </main>

      <Footer />

      <VenueModal
        fight={selectedVenueFight}
        allFights={fighterData.fights}
        onClose={() => setSelectedVenueFight(null)}
        onSelectFightVenue={(fight) => setSelectedVenueFight(fight)}
      />
    </div>
  );
}
