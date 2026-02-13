'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Images du hero (emojis représentant les images)
  const slides = [
    { emoji: '🍽️', title: 'Gastronomie Exceptionnelle', desc: 'Savourez nos plats signature préparés par nos chefs étoilés' },
    { emoji: '🏨', title: 'Confort Luxueux', desc: 'Chambres élégantes avec vue panoramique' },
    { emoji: '🌳', title: 'Atmosphère Apaisante', desc: 'Un havre de paix au cœur de la nature' }
  ];

  return (
    <main>
      {/* HERO SECTION AVEC CAROUSEL */}
      <section className="hero-carousel">
        <div className="carousel-container">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className={`carousel-slide ${activeSlide === idx ? 'active' : ''}`}
              style={{
                background: `linear-gradient(135deg, ${idx === 0 ? '#C0A080' : idx === 1 ? '#003366' : '#2d5a3d'} 0%, ${idx === 0 ? '#8B7355' : idx === 1 ? '#001a33' : '#1a3a24'} 100%)`,
                animation: activeSlide === idx ? 'slideInDown 0.8s ease-out' : 'none'
              }}
            >
              <div className="carousel-content">
                <div className="carousel-emoji" style={{ animation: activeSlide === idx ? 'float 4s ease-in-out infinite' : 'none' }}>
                  {slide.emoji}
                </div>
                <h1 style={{ animation: activeSlide === idx ? 'slideInUp 0.8s ease-out 0.2s both' : 'none' }}>
                  {slide.title}
                </h1>
                <p style={{ animation: activeSlide === idx ? 'slideInUp 0.8s ease-out 0.4s both' : 'none' }}>
                  {slide.desc}
                </p>
                <div className="cta-buttons" style={{ animation: activeSlide === idx ? 'slideInUp 0.8s ease-out 0.6s both' : 'none' }}>
                  <Link href="/booking" className="btn btn-primary">
                    Réserver Maintenant
                  </Link>
                  <Link href="/services" className="btn btn-secondary">
                    Découvrir nos Services
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* INDICATEURS DE CAROUSEL */}
        <div className="carousel-indicators">
          {slides.map((_, idx) => (
            <button
              key={idx}
              className={`indicator ${activeSlide === idx ? 'active' : ''}`}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* FLÈCHES DE NAVIGATION */}
        <button
          className="carousel-nav prev"
          onClick={() => setActiveSlide((activeSlide - 1 + slides.length) % slides.length)}
          aria-label="Slide précédent"
        >
          ❮
        </button>
        <button
          className="carousel-nav next"
          onClick={() => setActiveSlide((activeSlide + 1) % slides.length)}
          aria-label="Slide suivant"
        >
          ❯
        </button>
      </section>

      {/* SECTION STATISTIQUES */}
      <section className="stats-section">
        <div className="container">
          <h2>Notre Excellence</h2>
          <div className="stats-grid">
            {[
              { number: '25+', label: 'Années d\'expérience', icon: '🏆' },
              { number: '2 ⭐', label: 'Étoiles Michelin', icon: '⭐' },
              { number: '150+', label: 'Chambres Luxueuses', icon: '🏨' },
              { number: '5000+', label: 'Clients Satisfaits', icon: '😊' }
            ].map((stat, idx) => (
              <div key={idx} className="stat-card" style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.1}s both` }}>
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION SERVICES VEDETTE */}
      <section className="featured-services">
        <div className="container">
          <h2>Nos Services Principaux</h2>
          <div className="services-showcase">
            {[
              { title: 'Restaurant Gastronomique', desc: 'Cuisine raffinée, produits frais', icon: '🍽️', color: '#D4AF37' },
              { title: 'Spa & Bien-être', desc: 'Détente et relaxation totale', icon: '💆', color: '#722F37' },
              { title: 'Événements & Séminaires', desc: 'Espaces modulables et services premium', icon: '🎉', color: '#003366' }
            ].map((service, idx) => (
              <div key={idx} className="service-showcase-card" style={{ animation: `zoomIn 0.6s ease-out ${idx * 0.15}s both` }}>
                <div className="service-icon" style={{ background: `linear-gradient(135deg, ${service.color} 0%, ${service.color}cc 100%)` }}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION APPEL À L'ACTION */}
      <section className="premium-cta" style={{ background: 'linear-gradient(135deg, var(--color-secondary) 0%, var(--color-accent) 100%)' }}>
        <div className="container">
          <div className="cta-content" style={{ animation: 'slideInUp 0.8s ease-out' }}>
            <h2 style={{ color: 'white' }}>Prêt pour une Expérience Inoubliable?</h2>
            <p style={{ color: 'rgba(255,255,255,0.9)' }}>
              Réservez votre séjour ou événement dès aujourd'hui et découvrez le confort ultime
            </p>
            <Link href="/booking" className="btn-large">
              Réserver en 30 secondes
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION TÉMOIGNAGES */}
      <section className="testimonials">
        <div className="container">
          <h2>Ce que Disent nos Clients</h2>
          <div className="testimonials-grid">
            {[
              { text: 'Expérience extraordinaire! Service impeccable et cuisine délicieuse.', author: 'Marie D.', rating: 5 },
              { text: 'L\'hôtel le plus luxueux où j\'ai séjourné. Recommandé vivement!', author: 'Jean P.', rating: 5 },
              { text: 'Parfait pour notre événement! Équipe très professionnelle.', author: 'Sophie M.', rating: 5 }
            ].map((testimonial, idx) => (
              <div key={idx} className="testimonial-card" style={{ animation: `slideInUp 0.6s ease-out ${idx * 0.2}s both` }}>
                <div className="stars">{'⭐'.repeat(testimonial.rating)}</div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <p className="testimonial-author">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
