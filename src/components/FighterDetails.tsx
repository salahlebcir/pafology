import React from "react";
import type { FighterDetailField } from "@/data/fighter";

interface FighterDetailsProps {
  details: FighterDetailField[];
}

export default function FighterDetails({ details }: FighterDetailsProps) {
  return (
    <section
      id="fiche-combattant"
      className="mb-3 scroll-mt-14 border border-[#D4D4D8] bg-white"
    >
      <div className="flex items-center justify-between border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-3 py-1.5">
        <h2 className="font-condensed text-[15px] font-bold uppercase tracking-wider text-[#1F2328]">
          Fiche Combattant (Fighter Details)
        </h2>
        <span className="text-[11px] font-semibold uppercase text-[#71717A]">
          Données biométriques &amp; administratives
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {details.map((field, index) => {
          const isRightCol = index % 2 === 1;
          const isLastTwo = index >= details.length - 2;
          const isVeryLast = index === details.length - 1;

          return (
            <div
              key={field.label}
              className={`flex items-center justify-between px-3 py-2 text-[12.5px] ${
                isRightCol ? "md:border-l md:border-[#E5E7EB]" : ""
              } ${
                isVeryLast
                  ? ""
                  : isLastTwo
                  ? "border-b border-[#E5E7EB] md:border-b-0"
                  : "border-b border-[#E5E7EB]"
              }`}
            >
              <span className="w-[44%] shrink-0 font-semibold text-[#52525B]">
                {field.label}
              </span>
              <span
                className={`w-[56%] text-right font-bold text-[#18181B] ${
                  field.isTabular ? "tabular-nums" : ""
                }`}
              >
                {field.value}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
