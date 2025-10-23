const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET - Récupérer les informations du restaurant
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM restaurant_info LIMIT 1');
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Informations du restaurant non trouvées' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// POST - Créer/Mettre à jour les informations du restaurant
router.post('/', async (req, res) => {
  try {
    const { nom, description, adresse, telephone, email, horaire_ouverture, image_principale } = req.body;
    
    // Vérifier si des infos existent déjà
    const [existing] = await db.query('SELECT * FROM restaurant_info LIMIT 1');
    
    if (existing.length > 0) {
      // Mise à jour
      const [result] = await db.query(
        `UPDATE restaurant_info 
         SET nom = ?, description = ?, adresse = ?, telephone = ?, 
             email = ?, horaire_ouverture = ?, image_principale = ? 
         WHERE id = ?`,
        [nom, description, adresse, telephone, email, horaire_ouverture, image_principale, existing[0].id]
      );
      
      res.json({ message: 'Informations mises à jour avec succès', id: existing[0].id });
    } else {
      // Création
      const [result] = await db.query(
        `INSERT INTO restaurant_info 
         (nom, description, adresse, telephone, email, horaire_ouverture, image_principale) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [nom, description, adresse, telephone, email, horaire_ouverture, image_principale]
      );
      
      res.status(201).json({ message: 'Informations créées avec succès', id: result.insertId });
    }
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;