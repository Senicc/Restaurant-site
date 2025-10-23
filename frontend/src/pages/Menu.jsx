import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getMenus, getplatsByMenu } from '../services/api';
import MenuCard from '../components/MenuCard';
import PlateCard from '../components/PlateCard';
import '../assets/styles/Menu.css';

const Menu = () => {
  const location = useLocation();
  const [menus, setMenus] = useState([]);
  const [selectedMenuId, setSelectedMenuId] = useState(location.state?.menuId || null);
  const [plats, setPlats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await getMenus();
        setMenus(res.data);
        
        // Si pas de menu sélectionné, en prendre le premier
        if (!selectedMenuId && res.data.length > 0) {
          setSelectedMenuId(res.data[0].id);
        }
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenus();
  }, []);

  useEffect(() => {
    if (selectedMenuId) {
      const fetchPlats = async () => {
        try {
          const res = await getplatsByMenu(selectedMenuId);
          setPlats(res.data);
        } catch (error) {
          console.error('Erreur:', error);
        }
      };
      fetchPlats();
    }
  }, [selectedMenuId]);

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="menu-page">
      <div className="container">
        <h1>Notre Menu</h1>
        
        {/* Menus Selection */}
        <div className="menus-tabs">
          {menus.map(menu => (
            <button
              key={menu.id}
              className={`menu-tab ${selectedMenuId === menu.id ? 'active' : ''}`}
              onClick={() => setSelectedMenuId(menu.id)}
            >
              {menu.nom_menu}
            </button>
          ))}
        </div>

        {/* Plats Display */}
        <div className="plats-section">
          {plats.length > 0 ? (
            <div className="plats-grid">
              {plats.map(plat => (
                <PlateCard key={plat.id} plate={plat} />
              ))}
            </div>
          ) : (
            <p className="no-plats">Aucun plat disponible pour ce menu</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;