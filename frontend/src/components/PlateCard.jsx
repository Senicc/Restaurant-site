import React from 'react';
import { buildImageUrl } from '../services/api';
import '../assets/styles/PlateCard.css';

const PlateCard = ({ plate }) => {
  return (
    <div className="plate-card">
      {plate.image_plat && (
        <div className="plate-image">
          <img src={buildImageUrl(plate.image_plat)} alt={plate.nom_plat} />
        </div>
      )}
      <div className="plate-content">
        <h3>{plate.nom_plat}</h3>
        <p className="description">{plate.description}</p>
        <div className="plate-footer">
          <span className="price">{plate.prix}MGA</span>
          <button className="btn-order">Commander</button>
        </div>
      </div>
    </div>
  );
};

export default PlateCard;