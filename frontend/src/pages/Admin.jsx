import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ImageUpload from '../components/ImageUpload';
import {
  getMenus,
  getPlats,
  getReservations,
  getAvis,
  getGalerie,
  createMenu,
  updateMenu,
  deleteMenu,
  createPlat,
  updatePlat,
  deletePlat,
  deleteReservation,
  deleteAvis,
  addGalerie,
  deleteGalerie,
  buildImageUrl
} from '../services/api';
import '../assets/styles/Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('menus');
  const [menus, setMenus] = useState([]);
  const [plats, setPlats] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [avis, setAvis] = useState([]);
  const [galerie, setGalerie] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [menuForm, setMenuForm] = useState({ nom_menu: '', description: '', image_menu: '' });
  const [platForm, setPlatForm] = useState({ id_menu: '', nom_plat: '', description: '', prix: '', image_plat: '' });
  const [galerieForm, setGalerieForm] = useState({ titre: '', image_path: '', category: 'plats' });
  const [editingMenu, setEditingMenu] = useState(null);
  const [editingPlat, setEditingPlat] = useState(null);

  // Password check
  const [isAuthenticated, setIsAuthenticated] = useState(localStorage.getItem('adminAuth') === 'true');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchData();
  }, [isAuthenticated]);

  const fetchData = async () => {
    try {
      const [menusRes, platsRes, resoRes, avisRes, galerieRes] = await Promise.all([
        getMenus(),
        getPlats(),
        getReservations(),
        getAvis(),
        getGalerie()
      ]);
      setMenus(menusRes.data);
      setPlats(platsRes.data);
      setReservations(resoRes.data);
      setAvis(avisRes.data);
      setGalerie(galerieRes.data);
    } catch (error) {
      console.error('Erreur:', error);
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  // Authentication
  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      toast.success('Connecté avec succès!');
      setPassword('');
      fetchData();
    } else {
      toast.error('Mot de passe incorrect');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    toast.info('Déconnecté');
  };

  // Menu handlers
  const handleAddMenu = async (e) => {
    e.preventDefault();
    if (!menuForm.nom_menu || !menuForm.description) {
      toast.error('Remplissez tous les champs');
      return;
    }

    try {
      if (editingMenu) {
        await updateMenu(editingMenu.id, menuForm);
        toast.success('Menu mis à jour!');
        setEditingMenu(null);
      } else {
        await createMenu(menuForm);
        toast.success('Menu créé!');
      }
      setMenuForm({ nom_menu: '', description: '', image_menu: '' });
      fetchData();
    } catch (error) {
      toast.error('Erreur: ' + error.response?.data?.message);
    }
  };

  const handleDeleteMenu = async (id) => {
    if (window.confirm('Êtes-vous sûr?')) {
      try {
        await deleteMenu(id);
        toast.success('Menu supprimé!');
        fetchData();
      } catch (error) {
        toast.error('Erreur');
      }
    }
  };

  // Plat handlers
  const handleAddPlat = async (e) => {
    e.preventDefault();
    if (!platForm.id_menu || !platForm.nom_plat || !platForm.prix) {
      toast.error('Remplissez tous les champs');
      return;
    }

    try {
      if (editingPlat) {
        await updatePlat(editingPlat.id, platForm);
        toast.success('Plat mis à jour!');
        setEditingPlat(null);
      } else {
        await createPlat(platForm);
        toast.success('Plat créé!');
      }
      setPlatForm({ id_menu: '', nom_plat: '', description: '', prix: '', image_plat: '' });
      fetchData();
    } catch (error) {
      toast.error('Erreur: ' + error.response?.data?.message);
    }
  };

  const handleDeletePlat = async (id) => {
    if (window.confirm('Êtes-vous sûr?')) {
      try {
        await deletePlat(id);
        toast.success('Plat supprimé!');
        fetchData();
      } catch (error) {
        toast.error('Erreur');
      }
    }
  };

  // Reservation handlers
  const handleDeleteReservation = async (id) => {
    if (window.confirm('Êtes-vous sûr?')) {
      try {
        await deleteReservation(id);
        toast.success('Réservation supprimée!');
        fetchData();
      } catch (error) {
        toast.error('Erreur');
      }
    }
  };

  // Avis handlers
  const handleDeleteAvis = async (id) => {
    if (window.confirm('Êtes-vous sûr?')) {
      try {
        await deleteAvis(id);
        toast.success('Avis supprimé!');
        fetchData();
      } catch (error) {
        toast.error('Erreur');
      }
    }
  };

  // Galerie handlers
  const handleAddGalerie = async (e) => {
    e.preventDefault();
    if (!galerieForm.titre || !galerieForm.image_path || !galerieForm.category) {
      toast.error('Remplissez tous les champs');
      return;
    }

    try {
      await addGalerie(galerieForm);
      toast.success('Image ajoutée à la galerie!');
      setGalerieForm({ titre: '', image_path: '', category: 'plats' });
      fetchData();
    } catch (error) {
      toast.error('Erreur: ' + error.response?.data?.message);
    }
  };

  const handleDeleteGalerie = async (id) => {
    if (window.confirm('Êtes-vous sûr?')) {
      try {
        await deleteGalerie(id);
        toast.success('Image supprimée!');
        fetchData();
      } catch (error) {
        toast.error('Erreur');
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="login-container">
          <h1>🔐 Espace Admin</h1>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Entrez le mot de passe"
              />
            </div>
            <button type="submit" className="btn-primary">Se connecter</button>
          </form>
          <button onClick={() => navigate('/')} className="btn-secondary">← Retour</button>
        </div>
      </div>
    );
  }

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>🔐 Tableau de bord Admin</h1>
        <button onClick={handleLogout} className="btn-logout">Déconnexion</button>
      </div>

      <div className="admin-container">
        <div className="admin-tabs">
          <button className={`tab ${activeTab === 'menus' ? 'active' : ''}`} onClick={() => setActiveTab('menus')}>
            📋 Menus
          </button>
          <button className={`tab ${activeTab === 'plats' ? 'active' : ''}`} onClick={() => setActiveTab('plats')}>
            🍽️ Plats
          </button>
          <button className={`tab ${activeTab === 'galerie' ? 'active' : ''}`} onClick={() => setActiveTab('galerie')}>
            📸 Galerie ({galerie.length})
          </button>
          <button className={`tab ${activeTab === 'reservations' ? 'active' : ''}`} onClick={() => setActiveTab('reservations')}>
            📅 Réservations ({reservations.length})
          </button>
          <button className={`tab ${activeTab === 'avis' ? 'active' : ''}`} onClick={() => setActiveTab('avis')}>
            ⭐ Avis ({avis.length})
          </button>
        </div>

        {/* Menus Tab */}
        {activeTab === 'menus' && (
          <div className="tab-content">
            <h2>Gérer les menus</h2>
            
            <form onSubmit={handleAddMenu} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nom du menu</label>
                  <input
                    value={menuForm.nom_menu}
                    onChange={(e) => setMenuForm({ ...menuForm, nom_menu: e.target.value })}
                    placeholder="Ex: Petit-déjeuner"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={menuForm.description}
                    onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                    placeholder="Description du menu"
                    rows="2"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Image du menu</label>
                <ImageUpload onUploadSuccess={(url) => setMenuForm({ ...menuForm, image_menu: url })} />
                {menuForm.image_menu && <p>✅ Image: {menuForm.image_menu}</p>}
              </div>

              <button type="submit" className="btn-primary">
                {editingMenu ? 'Mettre à jour' : 'Créer'} le menu
              </button>
              {editingMenu && (
                <button type="button" onClick={() => { setEditingMenu(null); setMenuForm({ nom_menu: '', description: '', image_menu: '' }); }} className="btn-secondary">
                  Annuler
                </button>
              )}
            </form>

            <div className="items-list">
              <h3>Menus existants</h3>
              {menus.map(menu => (
                <div key={menu.id} className="item-card">
                  <div>
                    <h4>{menu.nom_menu}</h4>
                    <p>{menu.description}</p>
                  </div>
                  <div className="actions">
                    <button onClick={() => { setEditingMenu(menu); setMenuForm(menu); }} className="btn-edit">✏️</button>
                    <button onClick={() => handleDeleteMenu(menu.id)} className="btn-delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Plats Tab */}
        {activeTab === 'plats' && (
          <div className="tab-content">
            <h2>Gérer les plats</h2>

            <form onSubmit={handleAddPlat} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Menu *</label>
                  <select
                    value={platForm.id_menu}
                    onChange={(e) => setPlatForm({ ...platForm, id_menu: e.target.value })}
                  >
                    <option value="">Sélectionner un menu</option>
                    {menus.map(m => (
                      <option key={m.id} value={m.id}>{m.nom_menu}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Nom du plat *</label>
                  <input
                    value={platForm.nom_plat}
                    onChange={(e) => setPlatForm({ ...platForm, nom_plat: e.target.value })}
                    placeholder="Ex: Pizza Margherita"
                  />
                </div>
                <div className="form-group">
                  <label>Prix *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={platForm.prix}
                    onChange={(e) => setPlatForm({ ...platForm, prix: e.target.value })}
                    placeholder="12.99"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={platForm.description}
                  onChange={(e) => setPlatForm({ ...platForm, description: e.target.value })}
                  placeholder="Description du plat"
                  rows="2"
                />
              </div>

              <div className="form-group">
                <label>Image du plat</label>
                <ImageUpload onUploadSuccess={(url) => setPlatForm({ ...platForm, image_plat: url })} />
                {platForm.image_plat && <p>✅ Image: {platForm.image_plat}</p>}
              </div>

              <button type="submit" className="btn-primary">
                {editingPlat ? 'Mettre à jour' : 'Créer'} le plat
              </button>
              {editingPlat && (
                <button type="button" onClick={() => { setEditingPlat(null); setPlatForm({ id_menu: '', nom_plat: '', description: '', prix: '', image_plat: '' }); }} className="btn-secondary">
                  Annuler
                </button>
              )}
            </form>

            <div className="items-list">
              <h3>Plats existants</h3>
              {plats.map(plat => (
                <div key={plat.id} className="item-card">
                  <div>
                    <h4>{plat.nom_plat}</h4>
                    <p>{plat.description}</p>
                    <p className="price">{plat.prix}€</p>
                  </div>
                  <div className="actions">
                    <button onClick={() => { setEditingPlat(plat); setPlatForm(plat); }} className="btn-edit">✏️</button>
                    <button onClick={() => handleDeletePlat(plat.id)} className="btn-delete">🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Galerie Tab */}
        {activeTab === 'galerie' && (
          <div className="tab-content">
            <h2>Gérer la galerie</h2>

            <form onSubmit={handleAddGalerie} className="admin-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Titre de l'image *</label>
                  <input
                    value={galerieForm.titre}
                    onChange={(e) => setGalerieForm({ ...galerieForm, titre: e.target.value })}
                    placeholder="Ex: Pizza Margherita"
                  />
                </div>
                <div className="form-group">
                  <label>Catégorie *</label>
                  <select
                    value={galerieForm.category}
                    onChange={(e) => setGalerieForm({ ...galerieForm, category: e.target.value })}
                  >
                    <option value="plats">🍽️ Plats</option>
                    <option value="desserts">🍰 Desserts</option>
                    <option value="ambiance">✨ Ambiance</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Image *</label>
                <ImageUpload onUploadSuccess={(url) => setGalerieForm({ ...galerieForm, image_path: url })} />
                {galerieForm.image_path && <p>✅ Image: {galerieForm.image_path}</p>}
              </div>

              <button type="submit" className="btn-primary">
                Ajouter à la galerie
              </button>
            </form>

            <div className="items-list">
              <h3>Images de la galerie</h3>
              {galerie.length === 0 ? (
                <p>Aucune image</p>
              ) : (
                galerie.map(img => (
                  <div key={img.id} className="item-card gallery-card-compact">
                    <div className="gallery-item-admin">
                      <div className="gallery-image-preview">
                        <img 
                          src={buildImageUrl(img.image_path)} 
                          alt={img.titre}
                          className="admin-gallery-thumb-small"
                        />
                      </div>
                      <div className="gallery-info-compact">
                        <h4>{img.titre}</h4>
                        <p className="category-badge">🏷️ {img.category || 'plats'}</p>
                        <p className="date-small">📁 {img.image_path.split('/').pop()}</p>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteGalerie(img.id)} className="btn-delete btn-small">🗑️</button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Reservations Tab */}
        {activeTab === 'reservations' && (
          <div className="tab-content">
            <h2>Réservations</h2>
            <div className="items-list">
              {reservations.length === 0 ? (
                <p>Aucune réservation</p>
              ) : (
                reservations.map(res => (
                  <div key={res.id} className="item-card">
                    <div>
                      <h4>{res.nom_client}</h4>
                      <p>📅 {new Date(res.date_reservation).toLocaleDateString('fr-FR')} à {res.heure_reservation}</p>
                      <p>👥 {res.nombre_personnes} personnes</p>
                      <p>📞 {res.telephone_client || 'N/A'}</p>
                      <p>📧 {res.email_client || 'N/A'}</p>
                      {res.message && <p>💬 {res.message}</p>}
                    </div>
                    <button onClick={() => handleDeleteReservation(res.id)} className="btn-delete">🗑️</button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Avis Tab */}
        {activeTab === 'avis' && (
          <div className="tab-content">
            <h2>Avis clients</h2>
            <div className="items-list">
              {avis.length === 0 ? (
                <p>Aucun avis</p>
              ) : (
                avis.map(av => (
                  <div key={av.id} className="item-card">
                    <div>
                      <h4>{av.nom_client} {'⭐'.repeat(av.note)}</h4>
                      <p>"{av.commentaire}"</p>
                      <p className="date">{new Date(av.date_avis).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <button onClick={() => handleDeleteAvis(av.id)} className="btn-delete">🗑️</button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;