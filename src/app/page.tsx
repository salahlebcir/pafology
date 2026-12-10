"use client";

import React, { useState, useCallback } from "react";
import { fighterData, type FightEntry } from "@/data/fighter";
import Navbar from "@/components/Navbar";
import FighterHeader from "@/components/FighterHeader";
import FighterDetails from "@/components/FighterDetails";
import FightHistory, { type DisciplineFilter } from "@/components/FightHistory";
import RecordBreakdown from "@/components/RecordBreakdown";
import VenuesStrip from "@/components/VenuesStrip";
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

  return (
    <div className="flex min-h-screen flex-col bg-[#EFEFEF] text-[#18181B]">
      <Navbar
        onSelectFight={handleHighlightFight}
        onSelectVenue={(fight) => setSelectedVenueFight(fight)}
      />

      <main className="mx-auto flex w-full max-w-[960px] flex-1 flex-col gap-6 px-4 py-6 sm:gap-7 sm:px-6">
        <FighterHeader fighter={fighterData} />
        <FighterDetails details={fighterData.details} />
        <FightHistory
          fights={fighterData.fights}
          activeFilter={disciplineFilter}
          onFilterChange={setDisciplineFilter}
          highlightedFightId={highlightedFightId}
          onSelectOpponent={handleHighlightFight}
          onOpenVenue={(fight) => setSelectedVenueFight(fight)}
        />
        <RecordBreakdown breakdown={fighterData.breakdown} />
        <VenuesStrip
          fights={fighterData.fights}
          onOpenVenue={(fight) => setSelectedVenueFight(fight)}
        />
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
