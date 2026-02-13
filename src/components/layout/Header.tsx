"use client";
/**
 * COMPOSANT HEADER
 * Barre de navigation principale du site
 */

import Link from "next/link";
import { useState } from "react";
import { MAIN_MENU } from "@/constants";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const tagline = process.env.NEXT_PUBLIC_SITE_TAGLINE;

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* LOGO */}
          <Link href="/" className="logo-container">
            <div className="logo-icon">🏰</div>
            <div className="logo-text hidden-mobile">
              <h1>{siteName}</h1>
              <p>{tagline}</p>
            </div>
          </Link>

          {/* MENU NAVIGATION */}
          <nav className="nav-menu" id="nav-menu">
            <ul style={{ display: 'flex', listStyle: 'none', gap: '2rem' }}>
              {MAIN_MENU.map((link) => (
                <li key={link.href} className="nav-item">
                  <Link href={link.href} className="nav-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* BOUTON RÉSERVER */}
          <Link href="/booking" className="btn-reserve">
            Réserver
          </Link>

          {/* HAMBURGER MENU */}
          <button
            className="hamburger"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
            style={{ display: 'none' }}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
