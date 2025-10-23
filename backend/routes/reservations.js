const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET - Récupérer toutes les réservations
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM reservations ORDER BY date_reservation DESC, heure_reservation DESC');
    res.json(rows);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// GET - Récupérer une réservation par ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM reservations WHERE id = ?', [req.params.id]);
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// POST - Créer une nouvelle réservation
router.post('/', async (req, res) => {
  try {
    const { 
      nom_client, 
      email_client, 
      telephone_client, 
      date_reservation, 
      heure_reservation, 
      nombre_personnes, 
      message 
    } = req.body;
    
    // Validation basique
    if (!nom_client || !date_reservation || !heure_reservation || !nombre_personnes) {
      return res.status(400).json({ 
        message: 'Les champs nom, date, heure et nombre de personnes sont obligatoires' 
      });
    }
    
    const [result] = await db.query(
      `INSERT INTO reservations 
       (nom_client, email_client, telephone_client, date_reservation, heure_reservation, nombre_personnes, message) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nom_client, email_client, telephone_client, date_reservation, heure_reservation, nombre_personnes, message]
    );
    
    res.status(201).json({ 
      message: 'Réservation créée avec succès', 
      id: result.insertId 
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// PUT - Mettre à jour une réservation
router.put('/:id', async (req, res) => {
  try {
    const { 
      nom_client, 
      email_client, 
      telephone_client, 
      date_reservation, 
      heure_reservation, 
      nombre_personnes, 
      message 
    } = req.body;
    
    const [result] = await db.query(
      `UPDATE reservations 
       SET nom_client = ?, email_client = ?, telephone_client = ?, 
           date_reservation = ?, heure_reservation = ?, nombre_personnes = ?, message = ? 
       WHERE id = ?`,
      [nom_client, email_client, telephone_client, date_reservation, heure_reservation, nombre_personnes, message, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }
    
    res.json({ message: 'Réservation mise à jour avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// DELETE - Supprimer une réservation
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM reservations WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }
    
    res.json({ message: 'Réservation supprimée avec succès' });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;