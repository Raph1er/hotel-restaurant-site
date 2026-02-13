/**
 * PAGE SERVICES DÉTAILLÉE
 * Présentation complète de tous les services
 */

import { SERVICES } from "@/constants";

export const metadata = {
  title: `Services - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
  description: "Découvrez tous nos services et installations",
};

export default function ServicesPage() {
  const enabledServices = SERVICES.filter((service) => service.enabled);

  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1>Nos Services</h1>
            <p>Une gamme complète pour tous vos besoins</p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
              {process.env.NEXT_PUBLIC_SITE_NAME} offre une expérience complète et intégrée,
              où chacune de nos installations a été pensée pour votre confort et votre bien-être.
              Que vous veniez en famille, pour un événement professionnel ou en couple, nous avons
              tout ce qu'il vous faut.
            </p>
          </div>
        </div>
      </section>

      {/* GRILLE DE SERVICES */}
      <section style={{ padding: '3rem 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="services-detail-grid">
            {enabledServices.map((service) => (
              <div key={service.id} className="service-detail-card">
                <div className="service-detail-header">{service.icon}</div>
                <div className="service-detail-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul className="service-features-list">
                    {service.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>

                  <button className="service-details-btn">
                    En Savoir Plus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARIFS ET PACKAGES */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '3rem' }}>
            Nos Packages
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                name: 'Package Découverte',
                price: '249€',
                duration: 'par personne / 2 jours',
                items: ['1 nuit en chambre standard', 'Petit-déjeuner buffet', 'Accès piscine', 'Dîner restaurant']
              },
              {
                name: 'Package Prestige',
                price: '499€',
                duration: 'par personne / 2 jours',
                items: ['1 nuit en suite luxe', 'Petit-déjeuner gastronomique', 'Spa 1h', 'Séance bien-être', 'Dîner gastronomique'],
                featured: true
              },
              {
                name: 'Package Entreprise',
                price: 'Sur devis',
                duration: 'groupe / journée complète',
                items: ['Salle de conférence', 'Parking privé', 'Déjeuner d\'affaires', 'Équipement audiovisuel', 'Assistance événementielle']
              }
            ].map((pkg, idx) => (
              <div
                key={idx}
                className="info-card"
                style={{
                  border: pkg.featured ? `2px solid var(--color-primary)` : '1px solid var(--color-gray)',
                  transform: pkg.featured ? 'scale(1.05)' : 'scale(1)',
                  boxShadow: pkg.featured ? 'var(--shadow-lg)' : 'var(--shadow-md)'
                }}
              >
                {pkg.featured && (
                  <div style={{
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.5rem 0.5rem 0 0',
                    marginBottom: '1rem',
                    textAlign: 'center',
                    fontWeight: '600'
                  }}>
                    ⭐ MEILLEUR CHOIX
                  </div>
                )}
                <h3 style={{ color: 'var(--color-secondary)', marginBottom: '0.5rem' }}>
                  {pkg.name}
                </h3>
                <p style={{ fontSize: '2rem', color: 'var(--color-primary)', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  {pkg.price}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>
                  {pkg.duration}
                </p>
                <ul style={{ listStyle: 'none', marginBottom: '1.5rem' }}>
                  {pkg.items.map((item, i) => (
                    <li key={i} style={{ padding: '0.5rem 0', paddingLeft: '1.5rem', position: 'relative', color: 'var(--color-text-light)' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'var(--color-primary)', fontWeight: 'bold' }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="service-details-btn">
                  Réserver ce package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
