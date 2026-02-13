import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./components.css";
import "./pages.css";
import { Header, Footer } from "@/components";

/**
 * POLICES GOOGLE FONTS
 * Geist: Police moderne et légère pour le texte principal
 * Geist Mono: Police monospace pour le code et détails techniques
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * MÉTADONNÉES DU SITE
 * Informations de base pour SEO et partage sur réseaux sociaux
 * Les valeurs viennent des variables d'environnement pour flexibilité
 */
export const metadata: Metadata = {
  title: `${process.env.NEXT_PUBLIC_SITE_NAME} - ${process.env.NEXT_PUBLIC_SITE_TAGLINE}`,
  description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || "Site de présentation d'un restaurant-hôtel avec salles de conférence et piscine",
  keywords: "restaurant, hôtel, gastronomie, conférence, piscine, Paris",
  authors: [{ name: process.env.NEXT_PUBLIC_SITE_NAME }],
};

/**
 * LAYOUT RACINE
 * Structure commune à toutes les pages du site
 * - Header (navigation)
 * - Contenu des pages
 * - Footer (pied de page)
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      {/* HEAD - Métadonnées dans l'en-tête HTML */}
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>

      {/* BODY - Contenu principal */}
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-800`}
      >
        {/* HEADER - Barre de navigation */}
        <Header />

        {/* CONTENU PRINCIPAL - Changé selon la page */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* FOOTER - Pied de page */}
        <Footer />
      </body>
    </html>
  );
}
