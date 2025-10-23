const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET - Récupérer tous les menus
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM menus ORDER BY id');
    res.json(rows);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// GET - Récupérer un menu par ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM menus WHERE id = ?', [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Menu non trouvé' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// POST - Créer un nouveau menu
router.post('/', async (req, res) => {
  try {
    const { nom_menu, description, image_menu } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO menus (nom_menu, description, image_menu) VALUES (?, ?, ?)',
      [nom_menu, description, image_menu]
    );
    
    res.status(201).json({ 
      message: 'Menu créé avec succès', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// PUT - Mettre à jour un menu
router.put('/:id', async (req, res) => {
  try {
    const { nom_menu, description, image_menu } = req.body;
    
    const [result] = await db.query(
      'UPDATE menus SET nom_menu = ?, description = ?, image_menu = ? WHERE id = ?',
      [nom_menu, description, image_menu, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Menu non trouvé' });
    }
    
    res.json({ message: 'Menu mis à jour avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// DELETE - Supprimer un menu
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM menus WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Menu non trouvé' });
    }
    
    res.json({ message: 'Menu supprimé avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;