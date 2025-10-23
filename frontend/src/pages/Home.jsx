import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRestaurantInfo, getMenus, getMeilleursAvis } from '../services/api';
import MenuCard from '../components/MenuCard';
import ReviewCard from '../components/ReviewCard';
import '../assets/styles/Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [menus, setMenus] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('🔄 Début du chargement des données...');
        const [infoRes, menusRes, reviewsRes] = await Promise.all([
          getRestaurantInfo(),
          getMenus(),
          getMeilleursAvis()
        ]);
        
        console.log('📊 Données chargées:', {
          info: infoRes.data,
          menus: menusRes.data,
          reviews: reviewsRes.data
        });
        
        // Fusion des données API avec les données statiques
        const staticInfo = {
          telephone: '+261 34 80 444 86',
          email: 'behavana@gmail.com',
          horaire_ouverture: 'Ouvert de 8h à 21h tous les jours sauf le lundi'
        };
        
        setRestaurantInfo({
          ...infoRes.data,
          ...staticInfo
        });
        setMenus(menusRes.data);
        setReviews(reviewsRes.data);
        console.log('✅ Avis définis:', reviewsRes.data);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        // En cas d'erreur, utiliser les données statiques
        setRestaurantInfo({
          nom: 'BEHAVANA',
          description: 'Découvrez une cuisine raffinée dans une ambiance chaleureuse',
          adresse: '5RHG+8FG, Farafagana',
          telephone: '+261 34 80 444 86',
          email: 'behavana@gmail.com',
          horaire_ouverture: 'Ouvert de 8h à 21h tous les jours sauf le lundi'
        });
        
        // Essayer de charger les avis même en cas d'erreur
        try {
          const reviewsRes = await getMeilleursAvis();
          setReviews(reviewsRes.data);
          console.log('Avis chargés malgré l\'erreur:', reviewsRes.data);
        } catch (reviewError) {
          console.error('Erreur lors du chargement des avis:', reviewError);
          setReviews([]);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="home">
      {/* Hero Section Amélioré */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">{restaurantInfo?.nom || 'BEHAVANA'}</h1>
            <p className="hero-subtitle">Expérience culinaire inoubliable</p>
            <p className="hero-description">
              {restaurantInfo?.description || 'Découvrez une cuisine raffinée dans une ambiance chaleureuse'}
            </p>
            <div className="hero-buttons">
              <button 
                className="btn-primary btn-lg"
                onClick={() => navigate('/reservation')}
              >
                ✨ Réserver une table
              </button>
              <button 
                className="btn-secondary btn-lg"
                onClick={() => navigate('/menu')}
              >
                📋 Voir le menu
              </button>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="hero-image-placeholder">
              🍽️
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">15+</span>
              <span className="stat-label">Années d'expérience</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">500+</span>
              <span className="stat-label">Clients satisfaits</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">50+</span>
              <span className="stat-label">Plats spécialisés</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">⭐⭐⭐⭐⭐</span>
              <span className="stat-label">Avis clients</span>
            </div>
          </div>
        </div>
      </section>

      {/* Menus Section Améliorée */}
      <section className="menus-section">
        <div className="container">
          <div className="section-header">
            <h2>🍴 Nos Menus</h2>
            <p>Découvrez notre sélection culinaire variée</p>
          </div>
          <div className="menus-grid">
            {menus.map(menu => (
              <MenuCard 
                key={menu.id} 
                menu={menu}
                onClick={() => navigate('/menu', { state: { menuId: menu.id } })}
              />
            ))}
          </div>
          <div className="section-action">
            <button className="btn-primary" onClick={() => navigate('/menu')}>
              Voir tous les menus →
            </button>
          </div>
        </div>
      </section>

      {/* Reviews Section Améliorée */}
      <section className="reviews-section">
        <div className="container">
          <div className="section-header">
            <h2>⭐ Avis de nos clients</h2>
            <p>Ce que pensent nos visiteurs</p>
          </div>
          <div className="reviews-grid">
            {reviews.slice(0, 3).map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* Location & Info Section */}
      <section className="location-section">
        <div className="container">
          <div className="location-grid">
            {/* Maps */}
            <div className="map-container">
              <h2>📍 Notre localisation</h2>
              <iframe
                width="100%"
                height="400"
                frameBorder="0"
                title="Restaurant BEHAVANA"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.2434567890123!2d47.3234!3d-22.9156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x21db59b50000001%3A0x0!2sFarafagana!5e0!3m2!1sfr!2smg!4v1234567890"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  borderRadius: '10px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                }}
              ></iframe>
            </div>

            {/* Contact Info */}
            <div className="info-container">
              <h2>📞 Nous contacter</h2>
              
              <div className="info-card-large">
                <h3>📍 Adresse</h3>
                <p className="info-text">{restaurantInfo?.adresse}</p>
                <p className="info-subtext">5RHG+8FG, Farafagana</p>
              </div>

              <div className="info-card-large">
                <h3>📞 Téléphone</h3>
                <p className="info-text">{restaurantInfo?.telephone}</p>
                <a href={`tel:${restaurantInfo?.telephone}`} className="btn-call">
                  📞 Appeler maintenant
                </a>
              </div>

              <div className="info-card-large">
                <h3>✉️ Email</h3>
                <p className="info-text">{restaurantInfo?.email}</p>
                <a href={`mailto:${restaurantInfo?.email}`} className="btn-email">
                  📧 Nous écrire
                </a>
              </div>

              <div className="info-card-large">
                <h3>🕐 Horaires d'ouverture</h3>
                <p className="info-text">{restaurantInfo?.horaire_ouverture}</p>
                <p className="info-subtext">Fermé le lundi</p>
              </div>

              <button 
                className="btn-primary btn-full"
                onClick={() => navigate('/reservation')}
              >
                Réserver maintenant ✨
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="offers-section">
        <div className="container">
          <div className="section-header">
            <h2>🎁 Offres spéciales</h2>
            <p>Profitez de nos promotions exclusives</p>
          </div>
          <div className="offers-grid">
            <div className="offer-card">
              <div className="offer-icon">🍽️</div>
              <h3>Menu du jour</h3>
              <p className="offer-price">-20%</p>
              <p className="offer-desc">Sur les plats sélectionnés</p>
            </div>
            <div className="offer-card">
              <div className="offer-icon">👥</div>
              <h3>Groupe (4+)</h3>
              <p className="offer-price">-15%</p>
              <p className="offer-desc">Sur l'addition totale</p>
            </div>
            <div className="offer-card">
              <div className="offer-icon">🎂</div>
              <h3>Anniversaire</h3>
              <p className="offer-price">Gratuit</p>
              <p className="offer-desc">Dessert offert</p>
            </div>
            <div className="offer-card">
              <div className="offer-icon">🌙</div>
              <h3>Service continu</h3>
              <p className="offer-price">8h-21h</p>
              <p className="offer-desc">Tous les jours sauf lundi</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>🌟 Une expérience gastronomique unique</h2>
            <p>Rejoignez-nous pour un moment inoubliable en famille ou entre amis</p>
            <div className="cta-buttons">
              <button 
                className="btn-primary btn-lg"
                onClick={() => navigate('/reservation')}
              >
                Réserver votre table
              </button>
              <button 
                className="btn-secondary btn-lg"
                onClick={() => navigate('/gallery')}
              >
                Voir notre galerie
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Pourquoi nous choisir ?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👨‍🍳</div>
              <h3>Chef expérimenté</h3>
              <p>Cuisine traditionnelle et moderne préparée avec passion</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌿</div>
              <h3>Produits frais</h3>
              <p>Ingrédients de qualité premium sélectionnés chaque jour</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎉</div>
              <h3>Ambiance chaleureuse</h3>
              <p>Décor élégant pour vos moments précieux</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Service continu</h3>
              <p>Ouvert de 8h à 21h tous les jours sauf le lundi</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;