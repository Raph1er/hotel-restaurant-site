/**
 * CONFIGURATION POSTCSS
 * PostCSS traite le CSS avant qu'il ne soit compilé
 * Il fonctionne avec Tailwind et autres plugins
 */

const config = {
  // Plugins PostCSS à utiliser
  plugins: {
    // Tailwind CSS - Génère toutes les classes utilitaires
    // Ce plugin doit être activé pour que Tailwind fonctionne
    "@tailwindcss/postcss": {},
  },
};

export default config;
