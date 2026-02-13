/**
 * CONSTANTES DE NAVIGATION
 * Liens et menu de navigation du site
 */

// Interface pour un lien de navigation
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

// Menu principal de navigation
export const MAIN_MENU: NavLink[] = [
  { label: "Accueil", href: "/" },
  { label: "À Propos", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Galerie", href: "/gallery" },
  { label: "Réservation", href: "/booking" },
  { label: "Contact", href: "/contact" },
];

// Liens des réseaux sociaux
export const SOCIAL_LINKS: NavLink[] = [
  {
    label: "Instagram",
    href: `https://instagram.com/${process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM}`,
    external: true,
  },
  {
    label: "Facebook",
    href: `https://facebook.com/${process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK}`,
    external: true,
  },
  {
    label: "Twitter",
    href: `https://twitter.com/${process.env.NEXT_PUBLIC_SOCIAL_TWITTER}`,
    external: true,
  },
];
