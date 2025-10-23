import React from 'react';
import '../assets/styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Restaurant Info Section */}
        <div className="footer-section">
          <h3 className="footer-title">BEHAVANA</h3>
          <p className="footer-description">
            Restaurant gastronomique proposant une cuisine raffinée dans une ambiance chaleureuse.
          </p>
          <div className="social-links">
            <a 
              href="https://www.instagram.com/BEHAVANA_resto" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link instagram"
              title="Instagram"
            >
              <span>📷</span>
            </a>
            <a 
              href="https://www.facebook.com/Resto-BEHAVANA" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link facebook"
              title="Facebook"
            >
              <span>f</span>
            </a>
            <a 
              href="tel:+261348044486" 
              className="social-link phone"
              title="Appeler"
            >
              <span>📞</span>
            </a>
            <a 
              href="mailto:behavana@gmail.com" 
              className="social-link email"
              title="Email"
            >
              <span>✉️</span>
            </a>
          </div>
        </div>

        {/* Contact Info Section */}
        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <div className="contact-text">
              <p className="contact-label">Adresse</p>
              <p className="contact-value">5RHG+8FG, Farafagana</p>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <div className="contact-text">
              <p className="contact-label">Téléphone</p>
              <a href="tel:+261348044486" className="contact-value">
                +261 34 80 444 86
              </a>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon">✉️</span>
            <div className="contact-text">
              <p className="contact-label">Email</p>
              <a href="mailto:behavana@gmail.com" className="contact-value">
                behavana@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Hours Section */}
        <div className="footer-section">
          <h3 className="footer-title">Horaires</h3>
          <div className="hours-list">
            <div className="hour-item">
              <span className="day">Lundi</span>
              <span className="time">Fermé</span>
            </div>
            <div className="hour-item">
              <span className="day">Mardi - Dimanche</span>
              <span className="time">8h - 21h</span>
            </div>
          </div>
          <p className="hours-note">Ouvert tous les jours sauf lundi</p>
        </div>

        {/* Quick Links Section */}
        <div className="footer-section">
          <h3 className="footer-title">Liens Rapides</h3>
          <ul className="quick-links">
            <li><a href="/">Accueil</a></li>
            <li><a href="/menu">Menu</a></li>
            <li><a href="/gallery">Galerie</a></li>
            <li><a href="/reservation">Réservation</a></li>
            <li><a href="/about">À propos</a></li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="footer-divider"></div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p className="copyright">
          &copy; {currentYear} BEHAVANA Restaurant. Tous droits réservés.
        </p>
        <p className="footer-credit">
          Conçu avec <span className="heart">❤️</span> par votre équipe
        </p>
      </div>
    </footer>
  );
};

export default Footer;