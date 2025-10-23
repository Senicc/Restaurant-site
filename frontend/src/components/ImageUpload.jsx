import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../assets/styles/ImageUpload.css';

const ImageUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (selectedFile) {
      // Vérifier la taille (max 5MB)
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error('Le fichier est trop gros (max 5MB)');
        return;
      }

      // Vérifier le type
      if (!selectedFile.type.startsWith('image/')) {
        toast.error('Veuillez sélectionner une image');
        return;
      }

      setFile(selectedFile);

      // Afficher l'aperçu
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error('Veuillez sélectionner une image');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/upload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          onUploadProgress: (progressEvent) => {
            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setProgress(percent);
          }
        }
      );

      toast.success('Image uploadée avec succès!');
      
      // Passer l'URL au parent
      if (onUploadSuccess) {
        onUploadSuccess(response.data.url);
      }

      // Réinitialiser
      setFile(null);
      setPreview(null);
      setProgress(0);
    } catch (error) {
      toast.error('Erreur lors de l\'upload: ' + error.response?.data?.message || error.message);
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      const event = { target: { files: droppedFiles } };
      handleFileChange(event);
    }
  };

  return (
    <div className="image-upload">
      <div
        className="upload-area"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {preview ? (
          <div className="preview-container">
            <img src={preview} alt="Preview" className="preview-image" />
            <button
              type="button"
              className="btn-change"
              onClick={() => document.getElementById('file-input').click()}
            >
              Changer l'image
            </button>
          </div>
        ) : (
          <div className="upload-content">
            <p className="upload-icon">📸</p>
            <p className="upload-text">
              Glissez-déposez votre image ici
            </p>
            <p className="upload-subtext">ou</p>
            <button
              type="button"
              className="btn-select"
              onClick={() => document.getElementById('file-input').click()}
            >
              Sélectionner une image
            </button>
          </div>
        )}

        <input
          id="file-input"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>

      {file && (
        <div className="upload-info">
          <p className="file-name">📄 {file.name}</p>
          <p className="file-size">Taille: {(file.size / 1024 / 1024).toFixed(2)} MB</p>

          {progress > 0 && progress < 100 && (
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}>
                {progress}%
              </div>
            </div>
          )}

          <button
            className="btn-primary"
            onClick={handleUpload}
            disabled={loading}
            style={{ marginTop: '15px', width: '100%' }}
          >
            {loading ? `Uploading... ${progress}%` : 'Uploader l\'image'}
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;