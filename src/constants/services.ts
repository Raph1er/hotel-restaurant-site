/**
 * CONSTANTES DES SERVICES
 * Fichier centralisé pour gérer tous les services et leurs informations
 * Facile à modifier et à maintenir
 */

// Interface pour définir la structure d'un service
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  enabled: boolean;
}

// Tableau des services disponibles dans l'établissement
export const SERVICES: Service[] = [
  {
    id: "restaurant",
    title: "Restaurant Gastronomique",
    description:
      "Découvrez notre cuisine sophistiquée préparée par nos chefs talentueux, régalée de produits frais et locaux",
    icon: "🍽️",
    features: [
      "Menu gastronomique",
      "Cuisine française de haut niveau",
      "Sélection de vins d'exception",
      "Terrasse panoramique",
    ],
    enabled: process.env.NEXT_PUBLIC_SERVICE_RESTAURANT === "true",
  },
  {
    id: "hotel",
    title: "Hôtel de Charme",
    description:
      "45 chambres élégantes et confortables avec vue exceptionnelle sur les jardins",
    icon: "🛏️",
    features: [
      "45 chambres luxe",
      "Salle de bain privée",
      "Climatisation",
      "WiFi haute vitesse",
    ],
    enabled: process.env.NEXT_PUBLIC_SERVICE_HOTEL === "true",
  },
  {
    id: "conference",
    title: "Salles de Conférence",
    description:
      "5 salles modulables équipées de technologie moderne pour vos réunions et événements",
    icon: "📊",
    features: [
      "5 salles différentes",
      "Capacité jusqu'à 500 personnes",
      "Équipement audiovisuel complet",
      "Services de catering inclus",
    ],
    enabled: process.env.NEXT_PUBLIC_SERVICE_CONFERENCE === "true",
  },
  {
    id: "swimming",
    title: "Piscine et Bien-Être",
    description:
      "Piscine intérieure chauffée et spa pour votre relaxation complète",
    icon: "🏊",
    features: [
      "Piscine intérieure 25m",
      "Espace spa",
      "Sauna traditionnel",
      "Jacuzzi",
    ],
    enabled: process.env.NEXT_PUBLIC_SERVICE_SWIMMING === "true",
  },
  {
    id: "parking",
    title: "Parking Privé",
    description:
      "Parking souterrain gratuit pour nos clients internes et externes",
    icon: "🚗",
    features: [
      "Parking gratuit",
      "Surveillance 24h/24",
      "Accès direct à l'établissement",
      "Bornes de recharge électrique",
    ],
    enabled: process.env.NEXT_PUBLIC_SERVICE_PARKING === "true",
  },
];
