"use client";
/**
 * COMPOSANT FOOTER
 * Pied de page du site
 */

import Link from "next/link";
import { MAIN_MENU, SOCIAL_LINKS } from "@/constants";

export default function Footer() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME;
  const address = process.env.NEXT_PUBLIC_ADDRESS;
  const phone = process.env.NEXT_PUBLIC_PHONE;
  const email = process.env.NEXT_PUBLIC_EMAIL;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* INFOS */}
          <div className="footer-section">
            <h3>À Propos</h3>
            <p>{process.env.NEXT_PUBLIC_SITE_TAGLINE}</p>
            <div className="social-links">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.label}
                >
                  {link.label === "Instagram" && "📸"}
                  {link.label === "Facebook" && "👍"}
                  {link.label === "Twitter" && "𝕏"}
                </a>
              ))}
            </div>
          </div>

          {/* NAVIGATION */}
          <div className="footer-section">
            <h3>Navigation</h3>
            <ul className="footer-links">
              {MAIN_MENU.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="footer-section">
            <h3>Contact</h3>
            <p>
              <strong>📍 Adresse:</strong>
              <br />
              {address}
            </p>
            <p>
              <strong>📞 Tél:</strong>
              <br />
              <a href={`tel:${phone}`}>{phone}</a>
            </p>
            <p>
              <strong>📧 Email:</strong>
              <br />
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
        </div>

        {/* BAS DE PAGE */}
        <div className="footer-bottom">
          <p>© {currentYear} {siteName}. Tous droits réservés.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/privacy">Politique de confidentialité</Link>
            <Link href="/terms">Conditions d'utilisation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
