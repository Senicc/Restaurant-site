import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { createReservation } from '../services/api';
import '../assets/styles/Reservation.css';

const Reservation = () => {
  const [formData, setFormData] = useState({
    nom_client: '',
    email_client: '',
    telephone_client: '',
    date_reservation: '',
    heure_reservation: '',
    nombre_personnes: '2',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.nom_client.trim() || !formData.date_reservation || 
        !formData.heure_reservation || !formData.nombre_personnes) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setLoading(true);
    try {
      await createReservation(formData);
      toast.success('Réservation confirmée ! Nous vous appellerons bientôt.');
      
      setFormData({
        nom_client: '',
        email_client: '',
        telephone_client: '',
        date_reservation: '',
        heure_reservation: '',
        nombre_personnes: '2',
        message: ''
      });
    } catch (error) {
      toast.error('Erreur lors de la réservation. Veuillez réessayer.');
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reservation-page">
      {/* Hero Section */}
      <section className="reservation-hero">
        <div className="reservation-hero-content">
          <h1>Réservez votre Table</h1>
          <p>Découvrez une expérience culinaire inoubliable chez BEHAVANA</p>
        </div>
      </section>

      <div className="container">
        <div className="reservation-wrapper">
          {/* Form Section */}
          <section className="reservation-form-section">
            <div className="form-header">
              <h2>Formulaire de Réservation</h2>
              <p>Remplissez le formulaire ci-dessous pour réserver votre table</p>
            </div>

            <form className="reservation-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nom">Votre Nom *</label>
                  <input
                    id="nom"
                    type="text"
                    name="nom_client"
                    value={formData.nom_client}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email_client"
                    value={formData.email_client}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="telephone">Téléphone</label>
                  <input
                    id="telephone"
                    type="tel"
                    name="telephone_client"
                    value={formData.telephone_client}
                    onChange={handleChange}
                    placeholder="+261 34 80 444 86"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="personnes">Nombre de Personnes *</label>
                  <select
                    id="personnes"
                    name="nombre_personnes"
                    value={formData.nombre_personnes}
                    onChange={handleChange}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'personne' : 'personnes'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Date *</label>
                  <input
                    id="date"
                    type="date"
                    name="date_reservation"
                    value={formData.date_reservation}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="heure">Heure *</label>
                  <input
                    id="heure"
                    type="time"
                    name="heure_reservation"
                    value={formData.heure_reservation}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="message">Message Spécial</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Allergies, préférences spéciales, occasions particulières..."
                  rows="4"
                  maxLength="500"
                ></textarea>
                <span className="char-count">{formData.message.length}/500</span>
              </div>

              <button 
                type="submit" 
                className="btn-submit"
                disabled={loading}
              >
                {loading ? 'Réservation en cours...' : 'Confirmer la Réservation'}
              </button>
            </form>
          </section>

          {/* Info Section */}
          <section className="reservation-info-section">
            <div className="info-box">
              <h3>Informations Importantes</h3>
              
              <div className="info-item">
                <span className="info-icon">📅</span>
                <div>
                  <h4>Horaires de Réservation</h4>
                  <p>Lundi: Fermé</p>
                  <p>Mardi - Dimanche: 8h - 21h</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">👥</span>
                <div>
                  <h4>Nombre de Personnes</h4>
                  <p>De 1 à 10 personnes</p>
                  <p>Pour plus de personnes, contactez-nous directement</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">⏰</span>
                <div>
                  <h4>Délai de Confirmation</h4>
                  <p>Nous confirmerons votre réservation par téléphone</p>
                  <p>dans les 2 heures suivant votre demande</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <h4>Contact Direct</h4>
                  <p><a href="tel:+261348044486">+261 34 80 444 86</a></p>
                  <p><a href="mailto:behavana@gmail.com">behavana@gmail.com</a></p>
                </div>
              </div>
            </div>

            <div className="special-offers">
              <h3>Offres Spéciales</h3>
              
              <div className="offer-item">
                <span className="offer-icon">🎂</span>
                <h4>Anniversaire</h4>
                <p>Dessert offert pour les anniversaires</p>
              </div>

              <div className="offer-item">
                <span className="offer-icon">👫</span>
                <h4>Couple</h4>
                <p>Verre de champagne gratuit</p>
              </div>

              <div className="offer-item">
                <span className="offer-icon">👨‍👩‍👧‍👦</span>
                <h4>Famille</h4>
                <p>Menu enfant à -20%</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Reservation;