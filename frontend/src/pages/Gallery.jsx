import React, { useEffect, useState } from 'react';
import { getGalerie, buildImageUrl } from '../services/api';
import '../assets/styles/Gallery.css';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await getGalerie();
        setImages(res.data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, []);

  // Images de démonstration si pas de données
  const demoImages = [
    { id: 1, titre: 'Plat Principal', image_path: 'https://via.placeholder.com/400x300?text=Plat+Principal', category: 'plats' },
    { id: 2, titre: 'Steak Délicieux', image_path: 'https://via.placeholder.com/400x300?text=Steak', category: 'plats' },
    { id: 3, titre: 'Tiramisu', image_path: 'https://via.placeholder.com/400x300?text=Tiramisu', category: 'desserts' },
    { id: 4, titre: 'Salade Fraîche', image_path: 'https://via.placeholder.com/400x300?text=Salade', category: 'plats' },
    { id: 5, titre: 'Gâteau au Chocolat', image_path: 'https://via.placeholder.com/400x300?text=Gateau', category: 'desserts' },
    { id: 6, titre: 'Restaurant Ambiance', image_path: 'https://via.placeholder.com/400x300?text=Ambiance', category: 'ambiance' },
  ];

  const displayImages = images.length > 0 ? images : demoImages;

  // Filtrer les images selon la catégorie
  const filteredImages = filter === 'all' 
    ? displayImages 
    : displayImages.filter(img => img.category === filter);

  const handlePrevious = () => {
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const previousIndex = currentIndex === 0 ? filteredImages.length - 1 : currentIndex - 1;
    setSelectedImage(filteredImages[previousIndex]);
  };

  const handleNext = () => {
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    const nextIndex = currentIndex === filteredImages.length - 1 ? 0 : currentIndex + 1;
    setSelectedImage(filteredImages[nextIndex]);
  };

  if (loading) return <div className="loading">Chargement...</div>;

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <h1>📸 Galerie</h1>
          <p>Découvrez l'univers de notre restaurant</p>
        </div>
      </section>

      <div className="container">
        {/* Description */}
        <div className="gallery-intro">
          <h2>Nos meilleurs moments</h2>
          <p>
            Explorez nos magnifiques photos qui capturent l'essence de notre restaurant, 
            nos plats délicieux et nos moments partagés avec nos clients.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="gallery-filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Tous ({displayImages.length})
          </button>
          <button 
            className={`filter-btn ${filter === 'plats' ? 'active' : ''}`}
            onClick={() => setFilter('plats')}
          >
            🍽️ Plats ({displayImages.filter(img => img.category === 'plats').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'desserts' ? 'active' : ''}`}
            onClick={() => setFilter('desserts')}
          >
            🍰 Desserts ({displayImages.filter(img => img.category === 'desserts').length})
          </button>
          <button 
            className={`filter-btn ${filter === 'ambiance' ? 'active' : ''}`}
            onClick={() => setFilter('ambiance')}
          >
            ✨ Ambiance ({displayImages.filter(img => img.category === 'ambiance').length})
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredImages.length > 0 ? (
            filteredImages.map((image, index) => (
              <div 
                key={image.id} 
                className="gallery-item"
                onClick={() => setSelectedImage(image)}
                style={{
                  animationDelay: `${index * 0.05}s`
                }}
              >
                <div className="gallery-image-wrapper">
                   <img 
                     src={buildImageUrl(image.image_path)} 
                     alt={image.titre}
                     loading="lazy"
                   />
                  <div className="gallery-overlay">
                    <div className="overlay-content">
                      <h3>{image.titre}</h3>
                      <p>Cliquez pour agrandir</p>
                      <button className="view-btn">👁️ Voir</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-images">Aucune image dans cette catégorie</p>
          )}
        </div>

        {/* Stats */}
        <div className="gallery-stats">
          <div className="stat">
            <span className="stat-number">{filteredImages.length}+</span>
            <span className="stat-text">Photos affichées</span>
          </div>
          <div className="stat">
            <span className="stat-number">100%</span>
            <span className="stat-text">Authentique</span>
          </div>
          <div className="stat">
            <span className="stat-number">⭐⭐⭐⭐⭐</span>
            <span className="stat-text">Qualité</span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button 
              className="lightbox-close" 
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            {/* Previous Button */}
            <button 
              className="lightbox-nav lightbox-prev"
              onClick={handlePrevious}
              title="Précédente"
            >
              ❮
            </button>

            {/* Image */}
            <div className="lightbox-image-container">
              <img 
                src={buildImageUrl(selectedImage.image_path)} 
                alt={selectedImage.titre}
                className="lightbox-image"
              />
            </div>

            {/* Next Button */}
            <button 
              className="lightbox-nav lightbox-next"
              onClick={handleNext}
              title="Suivante"
            >
              ❯
            </button>

            {/* Info */}
            <div className="lightbox-info">
              <h2>{selectedImage.titre}</h2>
              <p>
                {filteredImages.findIndex(img => img.id === selectedImage.id) + 1} 
                / {filteredImages.length}
              </p>
            </div>

            {/* Keyboard Navigation Hint */}
            <div className="lightbox-hint">
              Utilisez les flèches ← → ou le clavier pour naviguer
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="gallery-cta">
        <div className="container">
          <h2>Prêt à vivre l'expérience ?</h2>
          <p>Venez découvrir notre restaurant et nos délicieux plats</p>
          <button className="btn-primary">Réserver maintenant</button>
        </div>
      </section>
    </div>
  );
};

export default Gallery;