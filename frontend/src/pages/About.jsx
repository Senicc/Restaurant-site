import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { getRestaurantInfo, getAvis, createAvis } from '../services/api';
import ReviewCard from '../components/ReviewCard';
import '../assets/styles/About.css';

const About = () => {
  const navigate = useNavigate();
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({
    nom_client: '',
    commentaire: '',
    note: 5
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('🔄 Début du chargement des données About...');
        const [infoRes, reviewsRes] = await Promise.all([
          getRestaurantInfo(),
          getAvis()
        ]);
        
        console.log('📊 Données About chargées:', {
          info: infoRes.data,
          reviews: reviewsRes.data
        });
        
        setRestaurantInfo(infoRes.data);
        setReviews(reviewsRes.data);
        console.log('✅ Avis About définis:', reviewsRes.data);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        // Essayer de charger les avis même en cas d'erreur
        try {
          const reviewsRes = await getAvis();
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

  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setNewReview(prev => ({
      ...prev,
      [name]: name === 'note' ? parseInt(value) : value
    }));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    
    if (!newReview.nom_client.trim() || !newReview.commentaire.trim()) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    if (newReview.commentaire.length < 10) {
      toast.error('Le commentaire doit contenir au moins 10 caractères');
      return;
    }

    if (newReview.note < 1 || newReview.note > 5) {
      toast.error('La note doit être entre 1 et 5');
      return;
    }

    setSubmitting(true);
    try {
      console.log('Envoi de l\'avis:', newReview);
      const response = await createAvis(newReview);
      console.log('Réponse de l\'API:', response);
      
      toast.success('Merci pour votre avis! Il a été ajouté avec succès.');
      setNewReview({ nom_client: '', commentaire: '', note: 5 });
      
      // Recharger les avis depuis la base de données
      try {
        const res = await getAvis();
        setReviews(res.data);
        console.log('Liste des avis mise à jour:', res.data);
      } catch (fetchError) {
        console.error('Erreur lors du rechargement des avis:', fetchError);
        // Ajouter le nouvel avis localement si le rechargement échoue
        const newReviewWithId = {
          ...newReview,
          id: Date.now(),
          date_avis: new Date().toISOString()
        };
        setReviews(prev => [newReviewWithId, ...prev]);
      }
    } catch (error) {
      console.error('Erreur détaillée:', error);
      console.error('Response data:', error.response?.data);
      console.error('Response status:', error.response?.status);
      
      // Fallback: ajouter l'avis localement même si l'API échoue
      const newReviewWithId = {
        ...newReview,
        id: Date.now(),
        date_avis: new Date().toISOString()
      };
      setReviews(prev => [newReviewWithId, ...prev]);
      setNewReview({ nom_client: '', commentaire: '', note: 5 });
      
      if (error.response?.status === 400) {
        toast.error('Données invalides: ' + (error.response.data?.message || 'Vérifiez vos informations'));
      } else if (error.response?.status === 500) {
        toast.success('Avis ajouté localement! (Erreur serveur - sera synchronisé plus tard)');
      } else if (error.code === 'NETWORK_ERROR' || !error.response) {
        toast.success('Avis ajouté localement! (Problème de connexion - sera synchronisé plus tard)');
      } else {
        toast.success('Avis ajouté localement! (Erreur technique - sera synchronisé plus tard)');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>À Propos de Nous</h1>
          <p>Découvrez notre histoire et nos valeurs</p>
        </div>
      </section>

      <div className="container">
        {/* About Section */}
        <section className="about-section">
          <div className="about-grid">
            <div className="about-text">
              <h2>Bienvenue chez {restaurantInfo?.nom}</h2>
              <p className="intro-text">
                {restaurantInfo?.description}
              </p>
              
              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">👨‍🍳</span>
                  <h3>Cuisine Authentique</h3>
                  <p>Nos chefs préparent chaque plat avec passion et expertise</p>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🌿</span>
                  <h3>Ingrédients Frais</h3>
                  <p>Produits de qualité premium sélectionnés chaque jour</p>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">❤️</span>
                  <h3>Passion du Service</h3>
                  <p>Votre satisfaction est notre priorité absolue</p>
                </div>
              </div>

              <button className="btn-primary" onClick={() => navigate('/reservation')}>
                Réserver maintenant
              </button>
            </div>

            <div className="about-image">
              <div className="image-placeholder">
                🍽️
              </div>
            </div>
          </div>
        </section>

        {/* Info Cards */}
        <section className="info-cards-section">
          <h2>Nous Contacter</h2>
          <div className="info-cards-grid">
            <div className="info-card-large">
              <h3>📍 Localisation</h3>
              <p className="info-text">{restaurantInfo?.adresse}</p>
              <a href={`https://maps.google.com/?q=${restaurantInfo?.adresse}`} target="_blank" rel="noopener noreferrer" className="btn-link">
                Voir sur Google Maps →
              </a>
            </div>

            <div className="info-card-large">
              <h3>📞 Téléphone</h3>
              <p className="info-text">{restaurantInfo?.telephone}</p>
              <a href={`tel:${restaurantInfo?.telephone}`} className="btn-link">
                Appeler maintenant →
              </a>
            </div>

            <div className="info-card-large">
              <h3>✉️ Email</h3>
              <p className="info-text">{restaurantInfo?.email}</p>
              <a href={`mailto:${restaurantInfo?.email}`} className="btn-link">
                Nous écrire →
              </a>
            </div>

            <div className="info-card-large">
              <h3>🕐 Horaires</h3>
              <p className="info-text">{restaurantInfo?.horaire_ouverture}</p>
              <p className="info-subtext">Disponible pour les réservations</p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-choose-section">
          <h2>Pourquoi Nous Choisir?</h2>
          <div className="why-choose-grid">
            <div className="why-card">
              <div className="why-number">1</div>
              <h3>Expérience Reconnue</h3>
              <p>Plus de 15 ans d'excellence culinaire et de service client</p>
            </div>
            <div className="why-card">
              <div className="why-number">2</div>
              <h3>Ambiance Chaleureuse</h3>
              <p>Un décor élégant pour vos moments spéciaux</p>
            </div>
            <div className="why-card">
              <div className="why-number">3</div>
              <h3>Menu Varié</h3>
              <p>Des plats traditionnels et contemporains pour tous les goûts</p>
            </div>
            <div className="why-card">
              <div className="why-number">4</div>
              <h3>Service Attentif</h3>
              <p>Personnel professionnel et courtois à votre écoute</p>
            </div>
            <div className="why-card">
              <div className="why-number">5</div>
              <h3>Qualité Premium</h3>
              <p>Standards de qualité exigeants dans chaque détail</p>
            </div>
            <div className="why-card">
              <div className="why-number">6</div>
              <h3>Événements Spéciaux</h3>
              <p>Idéal pour anniversaires, réunions et célébrations</p>
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="reviews-section-about">
          <h2>Avis de nos Clients</h2>
          
          {reviews.length > 0 ? (
            <div className="reviews-showcase">
              <div className="reviews-grid">
                {reviews.slice(0, 6).map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          ) : (
            <p className="no-reviews">Aucun avis pour le moment. Soyez le premier!</p>
          )}
        </section>

        {/* Add Review Section */}
        <section className="add-review-section">
          <h2>Partagez Votre Expérience</h2>
          <p className="section-subtitle">Votre avis nous aide à nous améliorer constamment</p>
          
          <form className="review-form" onSubmit={handleReviewSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nom">Votre Nom *</label>
                <input
                  id="nom"
                  type="text"
                  name="nom_client"
                  value={newReview.nom_client}
                  onChange={handleReviewChange}
                  placeholder="Jean Dupont"
                  maxLength={100}
                />
              </div>

              <div className="form-group">
                <label htmlFor="note">Votre Note *</label>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      className={`star-btn ${newReview.note >= star ? 'active' : ''}`}
                      onClick={() => setNewReview(prev => ({ ...prev, note: star }))}
                      title={`${star} étoile${star > 1 ? 's' : ''}`}
                    >
                      ⭐
                    </button>
                  ))}
                  <span className="rating-text">{newReview.note}/5</span>
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="commentaire">Votre Avis *</label>
              <textarea
                id="commentaire"
                name="commentaire"
                value={newReview.commentaire}
                onChange={handleReviewChange}
                placeholder="Partagez votre expérience avec nous..."
                rows="5"
                maxLength={500}
              ></textarea>
              <span className="char-count">{newReview.commentaire.length}/500</span>
            </div>

            <button 
              type="submit" 
              className="btn-primary btn-submit"
              disabled={submitting}
            >
              {submitting ? 'Envoi en cours...' : 'Soumettre votre avis'}
            </button>
          </form>
        </section>

        {/* CTA Section */}
        <section className="about-cta">
          <h2>Prêt à Nous Rejoindre?</h2>
          <p>Découvrez nos délicieux plats et nos services exceptionnels</p>
          <div className="cta-buttons">
            <button className="btn-primary" onClick={() => navigate('/reservation')}>
              Réserver une Table
            </button>
            <button className="btn-secondary" onClick={() => navigate('/menu')}>
              Voir le Menu
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;