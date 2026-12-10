import React from "react";
import type { FighterProfile } from "@/data/fighter";
import FramedImage from "@/components/FramedImage";

interface FighterHeaderProps {
  fighter: FighterProfile;
}

export default function FighterHeader({ fighter }: FighterHeaderProps) {
  const chronologicalForm = [...fighter.fights].reverse();

  return (
    <section id="top" className="scroll-mt-16">
      {/* Fil d'Ariane */}
      <nav
        aria-label="Fil d'Ariane"
        className="mb-3 flex items-center border border-[#D4D4D8] bg-white px-4 py-1.5 text-[11.5px] text-[#52525B]"
      >
        <ol className="flex items-center gap-1.5">
          <li>
            <a href="#top" className="text-[#1B5E9E] hover:underline">
              Accueil
            </a>
          </li>
          <li className="text-[#9CA3AF]">/</li>
          <li>
            <a
              href="#fiche-combattant"
              className="text-[#1B5E9E] hover:underline"
            >
              Combattants
            </a>
          </li>
          <li className="text-[#9CA3AF]">/</li>
          <li className="font-semibold text-[#18181B]">{fighter.name}</li>
        </ol>
      </nav>

      {/* En-tête principal du profil */}
      <div className="border border-[#D4D4D8] bg-white">
        <div className="flex flex-col gap-5 p-4 sm:flex-row sm:items-stretch sm:justify-between sm:p-5">
          {/* Gauche : Portrait + Identité */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="shrink-0 self-start border border-[#D4D4D8] bg-[#EFEFEF] p-[3px]">
              <FramedImage
                src={fighter.portraitImage}
                alt={`Photo officielle de ${fighter.name}`}
                crop={fighter.portraitCrop}
                className="h-[176px] w-[132px] border border-[#D4D4D8]"
              />
            </div>

            <div className="flex flex-col justify-center">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 border border-[#D4D4D8] bg-[#F4F4F5] px-2 py-0.5 text-[11.5px] font-semibold text-[#18181B]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 18 12"
                    className="h-3 w-[18px] border border-[#A1A1AA]"
                    aria-hidden="true"
                  >
                    <rect width="6" height="12" x="0" fill="#002395" />
                    <rect width="6" height="12" x="6" fill="#FFFFFF" />
                    <rect width="6" height="12" x="12" fill="#ED2939" />
                  </svg>
                  {fighter.country}
                </span>
                <span className="border border-[#D4D4D8] bg-[#F4F4F5] px-2 py-0.5 text-[11.5px] font-semibold text-[#3F3F46] tabular-nums">
                  {fighter.city} ({fighter.postalCode})
                </span>
              </div>

              <h1 className="font-condensed text-[34px] font-extrabold uppercase leading-none tracking-tight text-[#111827] sm:text-[42px]">
                {fighter.name}
              </h1>

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                {fighter.disciplines.map((disc) => (
                  <span
                    key={disc}
                    className="border border-[#1F2328] bg-[#1F2328] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white"
                  >
                    {disc}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-[12.5px] text-[#52525B]">
                Statut :{" "}
                <span className="font-semibold text-[#18181B]">
                  {fighter.status}
                </span>
              </p>
            </div>
          </div>

          {/* Droite : Bloc bilan officiel 1-3-0 + séquence */}
          <div className="flex shrink-0 flex-col justify-between border border-[#D4D4D8] bg-[#FAFAFA] p-3.5 sm:w-[248px]">
            <div>
              <div className="border-b border-[#E5E7EB] pb-1.5 font-condensed text-[12px] font-bold uppercase tracking-wider text-[#52525B]">
                Bilan officiel
              </div>

              <div className="my-2.5 flex items-baseline justify-between">
                <span className="font-condensed text-[46px] font-extrabold leading-none tracking-tight text-[#111827] tabular-nums">
                  {fighter.record.formatted}
                </span>
                <div className="flex items-center gap-1 tabular-nums">
                  <span className="bg-[#2E7D32] px-1.5 py-0.5 text-[11px] font-bold uppercase text-white">
                    {fighter.record.wins}W
                  </span>
                  <span className="bg-[#B91C1C] px-1.5 py-0.5 text-[11px] font-bold uppercase text-white">
                    {fighter.record.losses}L
                  </span>
                  <span className="bg-[#52525B] px-1.5 py-0.5 text-[11px] font-bold uppercase text-white">
                    {fighter.record.draws}D
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E5E7EB] pt-2.5">
              <div className="flex items-center justify-between text-[11.5px]">
                <span className="font-semibold text-[#52525B]">Série :</span>
                <span className="font-bold text-[#B91C1C] tabular-nums">
                  {fighter.record.currentStreak}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[11.5px]">
                <span className="font-semibold text-[#52525B]">Séquence :</span>
                <div className="flex items-center gap-1">
                  {chronologicalForm.map((bout) => (
                    <span
                      key={bout.id}
                      title={`${bout.result} vs ${bout.opponent} (${bout.date})`}
                      className={`inline-flex h-4 w-4 items-center justify-center text-[10px] font-bold text-white ${
                        bout.result === "WIN" ? "bg-[#2E7D32]" : "bg-[#B91C1C]"
                      }`}
                    >
                      {bout.result === "WIN" ? "W" : "L"}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
