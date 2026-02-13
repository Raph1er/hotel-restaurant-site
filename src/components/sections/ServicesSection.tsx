/**
 * COMPOSANT SERVICES
 * Affiche tous les services sous forme de cartes
 */

import { SERVICES } from "@/constants";

export default function ServicesSection() {
  // Filtrer les services activés
  const enabledServices = SERVICES.filter((service) => service.enabled);

  return (
    <section className="services">
      <div className="container">
        {/* HEADER */}
        <div className="services-header">
          <p className="subtitle">Nos Offres</p>
          <h2>Services Exclusifs</h2>
          <p>
            Découvrez toutes les facilities et services haut de gamme qui font
            de notre établissement un lieu unique et mémorable.
          </p>
        </div>

        {/* GRILLE DE SERVICES */}
        <div className="services-grid">
          {enabledServices.map((service) => (
            <div key={service.id} className="service-card">
              {/* ICÔNE */}
              <div className="service-icon">{service.icon}</div>

              {/* CONTENU */}
              <div className="service-content">
                <h3>{service.title}</h3>
                <p className="service-description">{service.description}</p>

                {/* FEATURES */}
                <ul className="service-features">
                  {service.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>

                {/* BOUTON */}
                <button className="service-btn">En Savoir Plus →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
