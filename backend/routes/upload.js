const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

// POST - Upload une image
router.post('/', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Aucun fichier uploadé' });
    }

    // Construire l'URL de l'image
    const imageUrl = `/uploads/${req.file.filename}`;

    res.status(200).json({
      message: 'Image uploadée avec succès',
      url: imageUrl,
      filename: req.file.filename,
      size: req.file.size
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ 
      message: 'Erreur lors de l\'upload', 
      error: error.message 
    });
  }
});

// POST - Upload plusieurs images
router.post('/multiple', upload.array('images', 10), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Aucun fichier uploadé' });
    }

    const urls = req.files.map(file => ({
      url: `/uploads/${file.filename}`,
      filename: file.filename,
      size: file.size
    }));

    res.status(200).json({
      message: 'Images uploadées avec succès',
      count: req.files.length,
      files: urls
    });
  } catch (error) {
    console.error('Erreur:', error);
    res.status(500).json({ 
      message: 'Erreur lors de l\'upload', 
      error: error.message 
    });
  }
});

module.exports = router;