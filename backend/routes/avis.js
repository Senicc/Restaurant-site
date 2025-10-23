const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET - Récupérer tous les avis
router.get('/', async (req, res) => {
  try {
    console.log('📥 Requête GET /avis reçue');
    const [rows] = await db.query('SELECT * FROM avis_clients ORDER BY date_avis DESC');
    console.log('📊 Avis trouvés:', rows.length, 'avis');
    console.log('📋 Premiers avis:', rows.slice(0, 3));
    res.json(rows);
  } catch (error) {
    console.error('❌ Erreur lors de la récupération des avis:', error);
    if (error.code === 'ER_NO_SUCH_TABLE') {
      console.log('⚠️ Table avis_clients n\'existe pas, retour d\'un tableau vide');
      res.json([]);
    } else {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
});

// GET - Récupérer les meilleurs avis (note >= 4)
router.get('/meilleurs', async (req, res) => {
  try {
    console.log('📥 Requête GET /avis/meilleurs reçue');
    const [rows] = await db.query(
      'SELECT * FROM avis_clients WHERE note >= 4 ORDER BY note DESC, date_avis DESC LIMIT 6'
    );
    console.log('⭐ Meilleurs avis trouvés:', rows.length, 'avis');
    console.log('📋 Meilleurs avis:', rows.slice(0, 3));
    res.json(rows);
  } catch (error) {
    console.error('❌ Erreur lors de la récupération des meilleurs avis:', error);
    if (error.code === 'ER_NO_SUCH_TABLE') {
      console.log('⚠️ Table avis_clients n\'existe pas, retour d\'un tableau vide');
      res.json([]);
    } else {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
});

// POST - Ajouter un avis
router.post('/', async (req, res) => {
  try {
    const { nom_client, commentaire, note } = req.body;
    
    // Validation
    if (!nom_client || !commentaire || !note) {
      return res.status(400).json({ 
        message: 'Le nom, le commentaire et la note sont obligatoires' 
      });
    }
    
    if (note < 1 || note > 5) {
      return res.status(400).json({ 
        message: 'La note doit être entre 1 et 5' 
      });
    }
    
    const [result] = await db.query(
      'INSERT INTO avis_clients (nom_client, commentaire, note) VALUES (?, ?, ?)',
      [nom_client, commentaire, note]
    );
    
    res.status(201).json({ 
      message: 'Avis ajouté avec succès', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// DELETE - Supprimer un avis
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM avis_clients WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Avis non trouvé' });
    }
    
    res.json({ message: 'Avis supprimé avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;