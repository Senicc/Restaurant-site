const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET - Récupérer toutes les images de la galerie
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM galerie ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// POST - Ajouter une image à la galerie
router.post('/', async (req, res) => {
  try {
    const { titre, image_path, category } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO galerie (titre, image_path, category) VALUES (?, ?, ?)',
      [titre, image_path, category || 'plats']
    );
    
    res.status(201).json({ 
      message: 'Image ajoutée avec succès', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// DELETE - Supprimer une image
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM galerie WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Image non trouvée' });
    }
    
    res.json({ message: 'Image supprimée avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;