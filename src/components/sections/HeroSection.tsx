/**
 * COMPOSANT HERO
 * Section d'accueil avec titre accrocheur
 */

import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          {/* TEXTE */}
          <div className="hero-text">
            <p className="subtitle">✨ Bienvenue au Château Gourmand ✨</p>
            <h1>Expérience Gastronomique & Hôtellerie d'Exception</h1>
            <p>
              Découvrez un lieu unique où la gastronomie fine, le confort, les
              salles de conférence et la détente se rencontrent. Un établissement
              pensé pour tous vos besoins professionnels et de loisirs.
            </p>

            {/* STATS */}
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">{process.env.NEXT_PUBLIC_ROOMS_COUNT}+</div>
                <div className="stat-label">Chambres</div>
              </div>
              <div className="stat">
                <div className="stat-number">{process.env.NEXT_PUBLIC_CONFERENCE_ROOMS}</div>
                <div className="stat-label">Salles Conférence</div>
              </div>
              <div className="stat">
                <div className="stat-number">⭐⭐</div>
                <div className="stat-label">Michelin</div>
              </div>
            </div>

            {/* BOUTONS */}
            <div className="hero-buttons">
              <Link href="/booking" className="btn-primary">
                Réserver Maintenant
              </Link>
              <Link href="/services" className="btn-secondary">
                Découvrir nos Services
              </Link>
            </div>
          </div>

          {/* IMAGE/ILLUSTRATION */}
          <div className="hero-image">
            🏰✨
          </div>
        </div>
      </div>
    </section>
  );
}
