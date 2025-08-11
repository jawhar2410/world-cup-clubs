import React, { useState } from 'react';
import './profil.css';

const Profil = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file.name);
      setPreviewImage(URL.createObjectURL(file));
    } else {
      setSelectedFile('Aucun fichier choisi');
      setPreviewImage(null);
    }
  };

  const handleDeleteFile = () => {
    setSelectedFile(null);
    setPreviewImage(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Profil soumis');
  };

  return (
    <div className="profil-container">
      <form onSubmit={handleSubmit} className="profil-form">
        <div className="profil-card">
          <div className="profil-group">
            <label htmlFor="photo" className="profil-upload-label">
              <i className="fas fa-camera"></i> Insérez votre photo
            </label>
            <input
              type="file"
              id="photo"
              onChange={handleFileChange}
              className="profil-input"
              accept="image/*"
            />
            <span className="profil-file-name">
              {selectedFile || 'Choisir un fichier'}
            </span>
          {previewImage && (
              <div className="profil-photo-section">
                <div className="image-preview-container">
                  <div className="image-preview-wrapper">
                    <img src={previewImage} alt="Aperçu" className="image-preview" />
                    <i
                      className="fas fa-times-circle delete-icon"
                      onClick={handleDeleteFile}
                      title="Supprimer l'image"
                    ></i>
                  </div>
                </div>
              </div>
            )}
             </div>
             <div className="profil-group">
            <label>
              <i className="fas fa-user"></i> Nom
            </label>
            <input type="text" placeholder="Nom" className="profil-input-with-icon" />
          </div>
          <div className="profil-group">
            <label>
              <i className="fas fa-user"></i> Prénom
            </label>
            <input type="text" placeholder="Prénom" className="profil-input-with-icon" />
          </div>
          <div className="profil-group">
            <label>
              <i className="fas fa-phone"></i> Num Tél
            </label>
            <input type="text" placeholder="Num Tél" className="profil-input-with-icon" />
          </div>
          <div className="profil-group">
            <label>
              <i className="fas fa-map-marker-alt"></i> Adresse
            </label>
            <input type="text" placeholder="Adresse" className="profil-input-with-icon" />
          </div>

          <button type="submit" className="profil-submit-button">
            Valider
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profil;
