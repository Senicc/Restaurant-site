import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../assets/styles/Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo/Branding */}
        <Link to="/" className="branding">
          <div className="brand-icon">🍽️</div>
          <div className="brand-text">
            <h1>BEHAVANA</h1>
            <p className="brand-tagline">Restaurant Gastronomique</p>
          </div>
        </Link>
        
        {/* Navigation */}
        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Accueil
          </Link>
          <Link 
            to="/menu" 
            className={`nav-link ${isActive('/menu') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Menu
          </Link>
          <Link 
            to="/gallery" 
            className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Galerie
          </Link>
          <Link 
            to="/reservation" 
            className={`nav-link ${isActive('/reservation') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Réservation
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            À propos
          </Link>
          <Link 
            to="/admin" 
            className="nav-link admin-link"
            onClick={() => setMenuOpen(false)}
          >
            Admin
          </Link>
        </nav>

        {/* CTA Button */}
        <Link to="/reservation" className="cta-button">
          Réserver
        </Link>

        {/* Hamburger Menu */}
        <button 
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div 
          className="menu-overlay" 
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;