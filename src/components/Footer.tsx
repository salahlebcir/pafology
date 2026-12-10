import React from "react";

export default function Footer() {
  const footerLinks = [
    { label: "Index des combattants", href: "#fiche-combattant" },
    { label: "Calendrier régional 69100", href: "#historique-combats" },
    { label: "Registre des lieux (Villeurbanne)", href: "#lieux-villeurbanne" },
    { label: "Barème des décisions", href: "#repartition-resultats" },
    { label: "Règlementation Kickboxing / Muay Thaï", href: "#top" },
    { label: "Soumettre une rectification", href: "#top" },
  ];

  return (
    <footer className="mt-8 border-t-2 border-[#D4D4D8] bg-[#1F2328] text-[#D1D5DB]">
      <div className="mx-auto max-w-[1120px] px-3 py-5">
        <div className="flex flex-col justify-between gap-4 border-b border-[#323842] pb-4 md:flex-row md:items-center">
          <div>
            <div className="font-condensed text-[18px] font-extrabold uppercase tracking-wider text-white">
              PAF<span className="text-[#D94E1F]">OLOGY</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#9CA3AF]">
              Base de données statistique des sports pieds-poings | Antenne régionale Villeurbanne (69100), France.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-semibold">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[#D1D5DB] hover:text-white hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-2 text-[11px] text-[#9CA3AF] sm:flex-row sm:items-center tabular-nums">
          <span>
            Copyright &copy; 2025-2026 Pafology.com. Tous droits réservés. Données compilées à titre documentaire.
          </span>
          <span>
            Réf. dossier : PAF-FR-69100-041 | Dernière mise à jour : 14/03/2026
          </span>
        </div>
      </div>
    </footer>
  );
}
