import React from 'react';
import { buildImageUrl } from '../services/api';
import '../assets/styles/MenuCard.css';

const MenuCard = ({ menu, onClick }) => {
  return (
    <div className="menu-card" onClick={onClick}>
      {menu.image_menu && (
        <div className="menu-image">
          <img src={buildImageUrl(menu.image_menu)} alt={menu.nom_menu} />
        </div>
      )}
      <div className="menu-content">
        <h3>{menu.nom_menu}</h3>
        <p>{menu.description}</p>
        <button className="btn-view">Voir les plats →</button>
      </div>
    </div>
  );
};

export default MenuCard;