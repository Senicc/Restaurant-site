const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET - Récupérer tous les plats
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, m.nom_menu 
      FROM plats p 
      LEFT JOIN menus m ON p.id_menu = m.id 
      ORDER BY p.id_menu, p.id
    `);
    res.json(rows);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// GET - Récupérer les plats d'un menu spécifique
router.get('/menu/:id_menu', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM plats WHERE id_menu = ? ORDER BY id',
      [req.params.id_menu]
    );
    res.json(rows);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// GET - Récupérer un plat par ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT p.*, m.nom_menu FROM plats p LEFT JOIN menus m ON p.id_menu = m.id WHERE p.id = ?',
      [req.params.id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Plat non trouvé' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// POST - Créer un nouveau plat
router.post('/', async (req, res) => {
  try {
    const { id_menu, nom_plat, description, prix, image_plat } = req.body;
    
    const [result] = await db.query(
      'INSERT INTO plats (id_menu, nom_plat, description, prix, image_plat) VALUES (?, ?, ?, ?, ?)',
      [id_menu, nom_plat, description, prix, image_plat]
    );
    
    res.status(201).json({ 
      message: 'Plat créé avec succès', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// PUT - Mettre à jour un plat
router.put('/:id', async (req, res) => {
  try {
    const { id_menu, nom_plat, description, prix, image_plat } = req.body;
    
    const [result] = await db.query(
      'UPDATE plats SET id_menu = ?, nom_plat = ?, description = ?, prix = ?, image_plat = ? WHERE id = ?',
      [id_menu, nom_plat, description, prix, image_plat, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Plat non trouvé' });
    }
    
    res.json({ message: 'Plat mis à jour avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// DELETE - Supprimer un plat
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM plats WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Plat non trouvé' });
    }
    
    res.json({ message: 'Plat supprimé avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;