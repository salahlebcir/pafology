import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khalil Abdelmoula | Pafology",
  description:
    "Fiche combattant officielle, bilan, statistiques et historique des combats de Khalil Abdelmoula (1-3-0) sur Pafology, base de données des sports de combat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${barlowCondensed.variable}`}>
      <body className="min-h-screen bg-[#EFEFEF] font-sans text-[13px] leading-snug text-[#18181B]">
        {children}
      </body>
    </html>
  );
}
