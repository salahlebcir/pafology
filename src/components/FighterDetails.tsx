import React from "react";
import type { FighterDetailField } from "@/data/fighter";

interface FighterDetailsProps {
  details: FighterDetailField[];
}

export default function FighterDetails({ details }: FighterDetailsProps) {
  return (
    <section
      id="fiche-combattant"
      className="scroll-mt-16 border border-[#D4D4D8] bg-white"
    >
      <div className="border-b border-[#D4D4D8] border-l-[3px] border-l-[#D94E1F] bg-[#F4F4F5] px-4 py-2">
        <h2 className="font-condensed text-[16px] font-bold uppercase tracking-wider text-[#1F2328]">
          Fiche combattant
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {details.map((field, index) => {
          const isRightCol = index % 2 === 1;
          const isLastTwo = index >= details.length - 2;
          const isVeryLast = index === details.length - 1;

          return (
            <div
              key={field.label}
              className={`flex items-center justify-between gap-4 px-4 py-2.5 text-[13px] ${
                isRightCol ? "md:border-l md:border-[#E5E7EB]" : ""
              } ${
                isVeryLast
                  ? ""
                  : isLastTwo
                  ? "border-b border-[#E5E7EB] md:border-b-0"
                  : "border-b border-[#E5E7EB]"
              }`}
            >
              <span className="shrink-0 font-semibold text-[#52525B]">
                {field.label}
              </span>
              <span
                className={`text-right font-bold text-[#18181B] ${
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
