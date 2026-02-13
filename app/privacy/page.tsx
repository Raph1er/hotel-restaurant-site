/**
 * PAGE POLITIQUE DE CONFIDENTIALITÉ
 */

export const metadata = {
  title: `Politique de Confidentialité - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Politique de Confidentialité</h1>
        </div>
      </section>

      <section style={{ padding: '3rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>1. Introduction</h2>
          <p>
            {process.env.NEXT_PUBLIC_SITE_NAME} respecte la confidentialité de nos clients. Cette
            politique explique comment nous collectons et utilisons vos données.
          </p>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>2. Données Collectées</h2>
          <ul>
            <li>Informations personnelles (nom, email, téléphone)</li>
            <li>Données de réservation</li>
            <li>Données de navigation</li>
          </ul>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>3. Utilisation des Données</h2>
          <p>
            Nous utilisons vos données pour traiter vos réservations, vous contacter et améliorer
            nos services.
          </p>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>4. Protection des Données</h2>
          <p>
            Vos données sont protégées par des mesures de sécurité appropriées conformément à la
            réglementation RGPD.
          </p>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>5. Contact</h2>
          <p>
            Pour toute question concernant cette politique, contactez-nous à:{' '}
            <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}>
              {process.env.NEXT_PUBLIC_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
