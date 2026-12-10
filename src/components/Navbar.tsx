"use client";

import React, { useState, useRef, useEffect } from "react";
import { fighterData, type FightEntry } from "@/data/fighter";

interface NavbarProps {
  onSelectFight: (fightId: string) => void;
  onSelectVenue: (fight: FightEntry) => void;
}

interface SearchEntry {
  id: string;
  category: "COMBATTANT" | "ADVERSAIRE" | "LIEU";
  label: string;
  sublabel: string;
  action: () => void;
}

export default function Navbar({ onSelectFight, onSelectVenue }: NavbarProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const entries: SearchEntry[] = [
    {
      id: "main-fighter",
      category: "COMBATTANT",
      label: "Khalil Abdelmoula (1-3-0)",
      sublabel: "Kickboxing / Muay Thaï | Villeurbanne (69100)",
      action: () => {
        const el = document.getElementById("fiche-combattant");
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      },
    },
    ...fighterData.fights.map((fight) => ({
      id: `opp-${fight.id}`,
      category: "ADVERSAIRE" as const,
      label: `${fight.opponent} (${fight.opponentRecordAtBout})`,
      sublabel: `vs Khalil Abdelmoula | ${fight.event} (${fight.date})`,
      action: () => onSelectFight(fight.id),
    })),
    ...fighterData.fights.map((fight) => ({
      id: `venue-${fight.id}`,
      category: "LIEU" as const,
      label: fight.venue,
      sublabel: `${fight.event} | ${fight.discipline}`,
      action: () => onSelectVenue(fight),
    })),
  ];

  const normalized = query.trim().toLowerCase();
  const filtered =
    normalized.length === 0
      ? [entries[0], ...entries.slice(1, 5)]
      : entries.filter(
          (item) =>
            item.label.toLowerCase().includes(normalized) ||
            item.sublabel.toLowerCase().includes(normalized) ||
            item.category.toLowerCase().includes(normalized)
        );

  const navItems = [
    { label: "Fight Center", href: "#historique-combats", active: false },
    { label: "Combattants", href: "#fiche-combattant", active: true },
    { label: "Classements", href: "#repartition-resultats", active: false },
    { label: "Événements", href: "#historique-combats", active: false },
    { label: "Lieux", href: "#lieux-villeurbanne", active: false },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#D94E1F] bg-[#1F2328] text-white">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-3 py-2 md:h-11 md:flex-row md:items-center md:justify-between md:py-0">
        <div className="flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-baseline gap-1.5 tracking-tight text-white no-underline"
          >
            <span className="font-condensed text-[22px] font-extrabold uppercase leading-none tracking-wider text-white">
              PAF<span className="text-[#D94E1F]">OLOGY</span>
            </span>
            <span className="hidden border-l border-[#3F4650] pl-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#9CA3AF] sm:inline">
              REGISTRE COMBAT
            </span>
          </a>

          <nav aria-label="Navigation principale" className="flex items-center">
            <ul className="flex flex-wrap items-center gap-0.5 text-[12px] font-semibold uppercase tracking-wide">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`block px-2.5 py-1.5 transition-colors ${
                      item.active
                        ? "bg-[#2C3138] text-white underline decoration-[#D94E1F] decoration-2 underline-offset-4"
                        : "text-[#D1D5DB] hover:bg-[#2A2F36] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div ref={containerRef} className="relative w-full md:w-[270px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (filtered.length > 0) {
                filtered[0].action();
                setIsOpen(false);
              }
            }}
            className="flex h-7 w-full items-stretch border border-[#3F4650] bg-[#14171A] rounded-[2px]"
          >
            <input
              type="text"
              value={query}
              onFocus={() => setIsOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              placeholder="Rechercher : Khalil Abdelmoula..."
              aria-label="Rechercher dans la base Pafology"
              className="w-full bg-transparent px-2 text-[12px] text-white placeholder-[#9CA3AF] focus:outline-none"
            />
            {query.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setIsOpen(true);
                }}
                aria-label="Effacer la recherche"
                className="px-1.5 text-[11px] font-bold text-[#9CA3AF] hover:text-white"
              >
                X
              </button>
            )}
            <button
              type="submit"
              aria-label="Lancer la recherche"
              className="flex items-center justify-center border-l border-[#3F4650] bg-[#D94E1F] px-2.5 text-white hover:bg-[#C04318]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <path
                  fillRule="evenodd"
                  d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </form>

          {isOpen && (
            <div className="absolute right-0 left-0 z-50 mt-0.5 border border-[#1F2328] bg-white text-[#18181B] rounded-none md:left-auto md:w-[340px]">
              <div className="border-b border-[#E5E7EB] bg-[#F4F4F5] px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                 Index Base de Données ({filtered.length})
              </div>
              {filtered.length === 0 ? (
                <div className="px-2.5 py-2 text-[12px] text-[#52525B]">
                  Aucune entrée pour &laquo; {query} &raquo;. Référence unique :{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("Khalil Abdelmoula");
                    }}
                    className="font-semibold text-[#1B5E9E] hover:underline"
                  >
                    Khalil Abdelmoula (1-3-0)
                  </button>
                </div>
              ) : (
                <ul className="max-h-64 divide-y divide-[#E5E7EB] overflow-y-auto">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          item.action();
                          setIsOpen(false);
                        }}
                        className="flex w-full flex-col items-start px-2.5 py-1.5 text-left hover:bg-[#F4F4F5]"
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="truncate whitespace-nowrap text-[12px] font-bold text-[#1B5E9E] tabular-nums">
                            {item.label}
                          </span>
                          <span className="shrink-0 border border-[#D4D4D8] bg-[#EFEFEF] px-1 py-0.5 text-[9px] font-bold uppercase text-[#3F3F46]">
                            {item.category}
                          </span>
                        </div>
                        <span className="truncate text-[11px] text-[#52525B] tabular-nums">
                          {item.sublabel}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
