/**
 * PAGE CONTACT
 * Formulaire de contact et informations
 */

export const metadata = {
  title: `Contact - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
  description: "Nous contacter facilement",
};

export default function ContactPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1>Contactez-Nous</h1>
            <p>Nous sommes là pour répondre à toutes vos questions</p>
          </div>
        </div>
      </section>

      {/* FORMULAIRE ET INFOS */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="contact-container">
            {/* FORMULAIRE */}
            <form className="contact-form">
              <h2>Envoyez-nous un Message</h2>

              <div className="form-group">
                <label>Nom complet</label>
                <input type="text" required />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" required />
              </div>

              <div className="form-group">
                <label>Téléphone (optionnel)</label>
                <input type="tel" />
              </div>

              <div className="form-group">
                <label>Sujet</label>
                <select required>
                  <option value="">-- Sélectionnez un sujet --</option>
                  <option>Information générale</option>
                  <option>Réservation</option>
                  <option>Événement professionnel</option>
                  <option>Mariage</option>
                  <option>Réclamation</option>
                  <option>Autre</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  rows={6}
                  placeholder="Votre message ici..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="form-submit">
                Envoyer le Message
              </button>

              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--color-text-light)', textAlign: 'center' }}>
                Nous répondrons à votre demande dans les 24 heures ouvrables.
              </p>
            </form>

            {/* INFORMATIONS CONTACT */}
            <div className="contact-info">
              <div className="contact-item">
                <h3>📞 Téléphone</h3>
                <p>
                  <a href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}>
                    {process.env.NEXT_PUBLIC_PHONE}
                  </a>
                </p>
                <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  Disponible 24h/24, 7j/7
                </p>
              </div>

              <div className="contact-item">
                <h3>📧 Email</h3>
                <p>
                  <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}>
                    {process.env.NEXT_PUBLIC_EMAIL}
                  </a>
                </p>
                <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  Réponse en moins de 24h
                </p>
              </div>

              <div className="contact-item">
                <h3>📍 Adresse</h3>
                <p>{process.env.NEXT_PUBLIC_ADDRESS}</p>
              </div>

              <div className="contact-item">
                <h3>🕐 Horaires d'Ouverture</h3>
                <p>
                  <strong>Restaurant:</strong><br />
                  {process.env.NEXT_PUBLIC_HOURS_RESTAURANT}
                </p>
                <p style={{ marginTop: '1rem' }}>
                  <strong>Réception:</strong><br />
                  {process.env.NEXT_PUBLIC_HOURS_RECEPTION}
                </p>
              </div>

              <div className="contact-item" style={{ backgroundColor: 'var(--color-gray-light)' }}>
                <h3>Suivez-Nous</h3>
                <p style={{ display: 'flex', gap: '1rem', marginBottom: 0 }}>
                  <a href="#" title="Facebook">
                    👍
                  </a>
                  <a href="#" title="Instagram">
                    📸
                  </a>
                  <a href="#" title="Twitter">
                    𝕏
                  </a>
                </p>
              </div>

              <div className="map-placeholder">
                🗺️ Google Maps
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '3rem 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '3rem' }}>
            Questions Fréquentes
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                q: "Quels sont les délais de confirmation?",
                a: "Nous confirmons toutes les réservations dans les 2 heures suivant votre demande."
              },
              {
                q: "Disposez-vous d'un parking?",
                a: "Oui, nous proposons un parking souterrain gratuit pour tous nos clients."
              },
              {
                q: "Puis-je annuler ma réservation?",
                a: "Annulation gratuite jusqu'à 7 jours avant l'arrivée. Conditions spéciales pour les annulations plus tardives."
              },
              {
                q: "Acceptez-vous les animaux?",
                a: "Les animaux de compagnie sont acceptés moyennant un supplément de 25€/jour. Veuillez nous prévenir à l'avance."
              }
            ].map((item, idx) => (
              <div key={idx} className="info-card">
                <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>
                  {item.q}
                </h3>
                <p style={{ marginBottom: 0 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
