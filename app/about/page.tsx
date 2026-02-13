/**
 * PAGE À PROPOS
 * Présentation détaillée de l'établissement
 */

export const metadata = {
  title: `À Propos - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
  description: "Découvrez l'histoire et la philosophie de notre établissement",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1>À Propos de Nous</h1>
            <p>Une expérience d'exception depuis plus de 20 ans</p>
          </div>
        </div>
      </section>

      {/* HISTOIRE */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Notre Histoire</h2>
              <p>
                Depuis sa création en 2003, {process.env.NEXT_PUBLIC_SITE_NAME} s'est établi
                comme une référence incontournable en matière d'hospitalité et de gastronomie.
                Fondé par une famille passionnée, notre établissement incarne les valeurs de
                l'excellence, de l'authenticité et du respect.
              </p>
              <p>
                Ce qui a commencé comme un petit restaurant familial s'est transformé en un
                complexe hôtelier prestigieux, combinant un restaurant gastronomique raffiné,
                un hôtel 4 étoiles, des salles de conférence modernes et un espace bien-être
                complet.
              </p>
              <p>
                Aujourd'hui, nous accueillons plus de 50 000 clients par an, des touristes en
                quête de détente aux professionnels organisant des séminaires d'importance.
              </p>
            </div>
            <div className="about-image">
              📖✨
            </div>
          </div>

          {/* POINTS FORTS */}
          <div className="highlights">
            <div className="highlight-card">
              <div className="highlight-icon">🏆</div>
              <h3>Excellence</h3>
              <p>Reconnu pour la qualité exceptionnelle de nos services et équipements</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">👨‍🍳</div>
              <h3>Gastronomie</h3>
              <p>Cuisine créative élaborée par nos chefs talentueux avec produits locaux</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">💼</div>
              <h3>Professionnel</h3>
              <p>Équipe dévouée offrant un service impeccable en toute occasion</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="about-section" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '3rem' }}>
            Nos Valeurs
          </h2>

          <div className="highlights">
            <div className="highlight-card">
              <div className="highlight-icon">🌟</div>
              <h3>Qualité</h3>
              <p>
                Nous ne compromis jamais sur la qualité. Chaque détail est soigneusement pensé
                pour votre satisfaction.
              </p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🤝</div>
              <h3>Hospitalité</h3>
              <p>
                L'accueil chaleureux et bienveillant est au cœur de notre philosophie. Vous
                êtes nos invités chéris.
              </p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🌱</div>
              <h3>Durabilité</h3>
              <p>
                Engagés envers l'environnement, nous privilégions les produits écologiques
                et les pratiques responsables.
              </p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🎯</div>
              <h3>Innovation</h3>
              <p>
                Nous évoluons constamment pour offrir les meilleures expériences et
                technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ÉQUIPE */}
      <section className="about-section">
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '3rem' }}>
            Notre Équipe
          </h2>
          <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2rem', fontSize: '1.05rem' }}>
            Une équipe de plus de 150 professionnels passionnés, formés aux plus hauts
            standards internationaux, travaillent chaque jour pour créer des moments
            inoubliables.
          </p>

          <div className="highlights">
            <div className="highlight-card">
              <div className="highlight-icon">👨‍🍳</div>
              <h3>Chefs Expérimentés</h3>
              <p>45 ans d'expérience combinée en gastronomie fine</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🛎️</div>
              <h3>Concierges Attentifs</h3>
              <p>Disponibles 24h/24 pour réponds à tous vos besoins</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🎓</div>
              <h3>Personnel Formé</h3>
              <p>Formation continue et certification en excellence du service</p>
            </div>
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section className="testimonials">
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '3rem' }}>
            Ce que nos clients disent
          </h2>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Une expérience exceptionnelle ! L'accueil, la gastronomie, les chambres...
                tout est parfait. Nous reviendrons certainement !"
              </p>
              <p className="testimonial-author">Sophie Martin</p>
              <p className="testimonial-role">Touriste</p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Nous avons organisé un séminaire d'une centaine de personnes. Les salles,
                le service, la logistique... impeccable !"
              </p>
              <p className="testimonial-author">Jean Dupont</p>
              <p className="testimonial-role">Directeur RH</p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Un lieu magique pour une lune de miel. Le spa, le restaurant, la piscine...
                merci pour ces moments précieux !"
              </p>
              <p className="testimonial-author">Marie & Pierre</p>
              <p className="testimonial-role">Couple en lune de miel</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
