/**
 * PAGE GALERIE
 * Galerie d'images de l'établissement
 */

export const metadata = {
  title: `Galerie - ${process.env.NEXT_PUBLIC_SITE_NAME}`,
  description: "Découvrez en images nos installations et services",
};

export default function GalleryPage() {
  const galleryItems = [
    { id: 1, icon: '🏨', title: 'Chambres Luxe', category: 'Hôtel' },
    { id: 2, icon: '🍽️', title: 'Restaurant', category: 'Gastronomie' },
    { id: 3, icon: '🏊', title: 'Piscine Intérieure', category: 'Bien-être' },
    { id: 4, icon: '💆', title: 'Spa & Wellness', category: 'Bien-être' },
    { id: 5, icon: '📊', title: 'Salles de Conférence', category: 'Événements' },
    { id: 6, icon: '🌳', title: 'Jardins', category: 'Extérieurs' },
    { id: 7, icon: '🍷', title: 'Cave à Vin', category: 'Gastronomie' },
    { id: 8, icon: '🎂', title: 'Cuisine', category: 'Préparation' },
    { id: 9, icon: '🛏️', title: 'Suite Présidentielle', category: 'Hôtel' },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1>Galerie Photos</h1>
            <p>Découvrez la beauté de notre établissement</p>
          </div>
        </div>
      </section>

      {/* GALERIE */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <div key={item.id} className="gallery-item">
                <span>{item.icon}</span>
                <div className="gallery-overlay">
                  <div>
                    <h3>{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESCRIPTION */}
      <section style={{ padding: '3rem 0', backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '2rem' }}>
            Un Havre de Beauté et de Détente
          </h2>
          <p style={{
            textAlign: 'center',
            maxWidth: '700px',
            margin: '0 auto',
            fontSize: '1.05rem',
            color: 'var(--color-text-light)',
            lineHeight: '1.8'
          }}>
            Chaque coin de {process.env.NEXT_PUBLIC_SITE_NAME} a été méticuleusement aménagé
            pour refléter notre engagement envers l'excellence. Des chambres somptueuses au
            restaurant gastronomique, en passant par le spa luxueux et les salles de conférence
            modernes, chaque espace est une invitation au bien-être et à la détente.
          </p>
        </div>
      </section>

      {/* VIDÉO OU VISITE VIRTUELLE */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', color: 'var(--color-secondary)', marginBottom: '3rem' }}>
            Visite Virtuelle
          </h2>
          <div style={{
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
            height: '500px',
            borderRadius: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '3rem',
            cursor: 'pointer',
            transition: 'var(--transition)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ position: 'relative', zIndex: 2 }}>
              📹 Lancer la visite vidéo
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
