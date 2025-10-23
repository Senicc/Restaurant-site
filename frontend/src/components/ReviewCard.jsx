import React from 'react';
import '../assets/styles/ReviewCard.css';

const ReviewCard = ({ review }) => {
  const stars = Array(review.note).fill('⭐').join('');

  return (
    <div className="review-card">
      <div className="review-header">
        <h4>{review.nom_client}</h4>
        <span className="stars">{stars}</span>
      </div>
      <p className="review-comment">"{review.commentaire}"</p>
      <span className="review-date">
        {new Date(review.date_avis).toLocaleDateString('fr-FR')}
      </span>
    </div>
  );
};

export default ReviewCard;