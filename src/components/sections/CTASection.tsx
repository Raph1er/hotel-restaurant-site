/**
 * COMPOSANT CTA
 * Section d'appel à l'action
 */

import Link from "next/link";

export default function CTASection() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2>Prêt pour une Expérience Inoubliable ?</h2>
          <p>
            Contactez-nous dès maintenant pour réserver votre séjour,
            votre événement ou simplement pour en savoir plus sur nos services
            exclusifs.
          </p>

          {/* BOUTONS */}
          <div className="cta-buttons">
            <Link href="/booking" className="btn-light">
              Réserver Maintenant
            </Link>
            <Link href="/contact" className="btn-outline">
              Nous Contacter
            </Link>
          </div>

          {/* INFOS CONTACT */}
          <div className="cta-info">
            <div className="cta-info-item">
              <strong>📞 Appelez-nous</strong>
              <a href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}>
                {process.env.NEXT_PUBLIC_PHONE}
              </a>
            </div>
            <div className="cta-info-item">
              <strong>📧 Écrivez-nous</strong>
              <a href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}>
                {process.env.NEXT_PUBLIC_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
