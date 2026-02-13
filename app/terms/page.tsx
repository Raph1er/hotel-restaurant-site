/**
 * PAGE CONDITIONS D'UTILISATION
 */

export const metadata = {
  title: `Conditions d'Utilisation - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
};

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Conditions d'Utilisation</h1>
        </div>
      </section>

      <section style={{ padding: '3rem 0' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>1. Conditions Générales</h2>
          <p>
            En accédant au site de {process.env.NEXT_PUBLIC_SITE_NAME}, vous acceptez ces
            conditions d'utilisation.
          </p>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>2. Réservations</h2>
          <ul>
            <li>Les réservations sont confirmées par email</li>
            <li>L'annulation gratuite est possible jusqu'à 7 jours avant l'arrivée</li>
            <li>Les conditions spéciales s'appliquent pour les groupes</li>
          </ul>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>3. Paiement</h2>
          <p>
            Les réservations requièrent un acompte de 25% à la confirmation. Le solde doit être
            payé à l'arrivée.
          </p>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>4. Responsabilité</h2>
          <p>
            {process.env.NEXT_PUBLIC_SITE_NAME} ne peut être tenu responsable des dommages
            résultant de votre utilisation du site ou des services.
          </p>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>5. Propriété Intellectuelle</h2>
          <p>
            Tout contenu sur ce site est protégé par les droits d'auteur. L'utilisation non
            autorisée est interdite.
          </p>

          <h2 style={{ color: 'var(--color-secondary)', marginTop: '2rem' }}>6. Contact</h2>
          <p>
            Pour toute question, contactez: <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}>
              {process.env.NEXT_PUBLIC_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
