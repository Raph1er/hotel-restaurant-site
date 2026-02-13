/**
 * PAGE RÉSERVATION
 * Formulaire de réservation
 */

export const metadata = {
  title: `Réservation - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
  description: "Réservez votre séjour en quelques clics",
};

export default function BookingPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1>Réservez Votre Séjour</h1>
            <p>Accueil chaleureux et séjours inoubliables</p>
          </div>
        </div>
      </section>

      {/* FORMULAIRE ET INFOS */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="booking-container">
            {/* FORMULAIRE */}
            <form className="booking-form">
              <h2>Effectuez votre Réservation</h2>

              {/* DATES */}
              <div className="form-row">
                <div className="form-group">
                  <label>Date d'arrivée</label>
                  <input type="date" required />
                </div>
                <div className="form-group">
                  <label>Date de départ</label>
                  <input type="date" required />
                </div>
              </div>

              {/* CHAMBRES ET PERSONNES */}
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre de chambres</label>
                  <select required>
                    <option>1 chambre</option>
                    <option>2 chambres</option>
                    <option>3 chambres</option>
                    <option>4 chambres</option>
                    <option>5+ chambres</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Nombre de personnes</label>
                  <select required>
                    <option>1-2 personnes</option>
                    <option>3-4 personnes</option>
                    <option>5-6 personnes</option>
                    <option>7+ personnes</option>
                  </select>
                </div>
              </div>

              {/* TYPE DE CHAMBRE */}
              <div className="form-group">
                <label>Type de chambre</label>
                <select required>
                  <option>Suite Déluxe</option>
                  <option>Suite Standard</option>
                  <option>Chambre Premium</option>
                  <option>Chambre Suite Présidentielle</option>
                </select>
              </div>

              {/* SERVICES SUPPLÉMENTAIRES */}
              <div className="form-group">
                <label>Services supplémentaires (optionnel)</label>
                <div style={{ marginTop: '0.75rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input type="checkbox" />
                    Petit-déjeuner premium (+25€/jour)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input type="checkbox" />
                    Accès Spa (+50€/jour)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <input type="checkbox" />
                    Transfert aéroport (+80€)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <input type="checkbox" />
                    Arrangement floral (+30€)
                  </label>
                </div>
              </div>

              {/* INFORMATIONS PERSONNELLES */}
              <div style={{ borderTop: '1px solid var(--color-gray)', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
                <h3 style={{ color: 'var(--color-secondary)', marginBottom: '1rem' }}>Vos Informations</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Prénom</label>
                    <input type="text" required />
                  </div>
                  <div className="form-group">
                    <label>Nom</label>
                    <input type="text" required />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input type="email" required />
                </div>

                <div className="form-group">
                  <label>Téléphone</label>
                  <input type="tel" required />
                </div>

                <div className="form-group">
                  <label>Remarques spéciales</label>
                  <textarea rows={4} placeholder="Allergies, demandes spéciales..."></textarea>
                </div>
              </div>

              <button type="submit" className="form-submit">
                Confirmer la Réservation
              </button>

              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-light)', textAlign: 'center' }}>
                Nous confirmerons votre réservation par email dans les 2 heures.
              </p>
            </form>

            {/* INFOS PRATIQUES */}
            <div className="booking-info">
              <div className="info-card">
                <h3>Heures d'Ouverture</h3>
                <p>
                  <strong>Réception:</strong><br />
                  {process.env.NEXT_PUBLIC_HOURS_RECEPTION}
                </p>
              </div>

              <div className="info-card">
                <h3>Politique d'Annulation</h3>
                <p>
                  Annulation gratuite jusqu'à 7 jours avant l'arrivée. Des frais s'appliquent
                  pour les annulations plus tardives.
                </p>
              </div>

              <div className="info-card">
                <h3>Tarifs Spéciaux</h3>
                <p>
                  <strong>Groupe (10+ personnes):</strong> -15%<br />
                  <strong>Séminaire:</strong> Devis sur demande<br />
                  <strong>Lune de miel:</strong> Offre spéciale disponible
                </p>
              </div>

              <div className="info-card" style={{ backgroundColor: 'var(--color-gray-light)' }}>
                <h3>Besoin d'Aide ?</h3>
                <p>
                  <strong>Téléphone:</strong><br />
                  <a href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}>
                    {process.env.NEXT_PUBLIC_PHONE}
                  </a>
                </p>
                <p>
                  <strong>Email:</strong><br />
                  <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}>
                    {process.env.NEXT_PUBLIC_EMAIL}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
