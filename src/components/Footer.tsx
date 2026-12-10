import React from "react";

export default function Footer() {
  const footerLinks = [
    { label: "Combattants", href: "#fiche-combattant" },
    { label: "Historique", href: "#historique-combats" },
    { label: "Répartition", href: "#repartition-resultats" },
    { label: "Lieux à Villeurbanne", href: "#lieux-villeurbanne" },
  ];

  return (
    <footer className="mt-8 border-t-2 border-[#D4D4D8] bg-[#1F2328] text-[#D1D5DB]">
      <div className="mx-auto max-w-[960px] px-4 py-5 sm:px-6">
        <div className="flex flex-col justify-between gap-3 border-b border-[#323842] pb-4 sm:flex-row sm:items-center">
          <div className="font-condensed text-[18px] font-extrabold uppercase tracking-wider text-white">
            PAF<span className="text-[#D94E1F]">OLOGY</span>
          </div>

          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] font-semibold">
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

        <div className="mt-3 flex flex-col justify-between gap-1 text-[11px] text-[#9CA3AF] sm:flex-row sm:items-center tabular-nums">
          <span>Copyright &copy; 2025-2026 Pafology.com. Base de données des sports de combat.</span>
          <span>Villeurbanne (69100), France</span>
        </div>
      </div>
    </footer>
  );
}
