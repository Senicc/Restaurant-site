const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les fichiers statiques (images uploadées)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Alternative : servir les uploads avec un chemin absolu
const uploadsPath = path.join(__dirname, 'uploads');
console.log('📁 Chemin des uploads:', uploadsPath);
app.use('/uploads', express.static(uploadsPath));

// Routes
app.use('/api/restaurant', require('./routes/restaurant'));
app.use('/api/menus', require('./routes/menus'));
app.use('/api/plats', require('./routes/plats'));
app.use('/api/reservations', require('./routes/reservations'));
app.use('/api/galerie', require('./routes/galerie'));
app.use('/api/avis', require('./routes/avis'));
app.use('/api/upload', require('./routes/upload'));

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    message: '🍴 Bienvenue sur l\'API du restaurant!',
    version: '1.0.0'
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route non trouvée' });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Erreur serveur',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});