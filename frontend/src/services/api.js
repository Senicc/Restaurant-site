import axios from 'axios';

const API_URL = 'http://localhost:5000/api';
const BACKEND_ORIGIN = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Restaurant Info
export const getRestaurantInfo = () => api.get('/restaurant');
export const updateRestaurantInfo = (data) => api.post('/restaurant', data);

// Menus
export const getMenus = () => api.get('/menus');
export const getMenuById = (id) => api.get(`/menus/${id}`);
export const createMenu = (data) => api.post('/menus', data);
export const updateMenu = (id, data) => api.put(`/menus/${id}`, data);
export const deleteMenu = (id) => api.delete(`/menus/${id}`);

// Plats
export const getPlats = () => api.get('/plats');
export const getplatsByMenu = (id_menu) => api.get(`/plats/menu/${id_menu}`);
export const getPlatById = (id) => api.get(`/plats/${id}`);
export const createPlat = (data) => api.post('/plats', data);
export const updatePlat = (id, data) => api.put(`/plats/${id}`, data);
export const deletePlat = (id) => api.delete(`/plats/${id}`);

// Réservations
export const getReservations = () => api.get('/reservations');
export const getReservationById = (id) => api.get(`/reservations/${id}`);
export const createReservation = (data) => api.post('/reservations', data);
export const updateReservation = (id, data) => api.put(`/reservations/${id}`, data);
export const deleteReservation = (id) => api.delete(`/reservations/${id}`);

// Galerie
export const getGalerie = () => api.get('/galerie');
export const addGalerie = (data) => api.post('/galerie', data);
export const deleteGalerie = (id) => api.delete(`/galerie/${id}`);

// Avis
export const getAvis = () => {
  console.log('🌐 Appel API: GET /avis');
  return api.get('/avis');
};
export const getMeilleursAvis = () => {
  console.log('🌐 Appel API: GET /avis/meilleurs');
  return api.get('/avis/meilleurs');
};
export const createAvis = (data) => {
  console.log('🌐 Appel API: POST /avis', data);
  return api.post('/avis', data);
};
export const deleteAvis = (id) => {
  console.log('🌐 Appel API: DELETE /avis/' + id);
  return api.delete(`/avis/${id}`);
};

export default api;

// Helper: construit une URL d'image absolue à partir d'un chemin relatif renvoyé par l'API
export const buildImageUrl = (maybeRelativePath) => {
  if (!maybeRelativePath) return '';
  // Si c'est déjà une URL absolue (http/https/data blob), on renvoie tel quel
  if (/^(https?:)?\/\//i.test(maybeRelativePath) || /^data:/i.test(maybeRelativePath) || /^blob:/i.test(maybeRelativePath)) {
    return maybeRelativePath;
  }
  // Normaliser pour éviter double slash
  if (maybeRelativePath.startsWith('/')) {
    return `${BACKEND_ORIGIN}${maybeRelativePath}`;
  }
  return `${BACKEND_ORIGIN}/${maybeRelativePath}`;
};