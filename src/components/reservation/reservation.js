import React, { useState } from 'react';
import './reservation.css';

const Reservation = () => {
  const [forms, setForms] = useState([{}]);
  const [selectedFiles, setSelectedFiles] = useState({});

  const addForm = () => {
    setForms([...forms, {}]);
  };

  const removeForm = (index) => {
    setForms(forms.filter((_, i) => i !== index));
  };

  const handleFileChange = (e, index, field) => {
    const file = e.target.files[0];
    setSelectedFiles((prevFiles) => ({
      ...prevFiles,
      [`${index}-${field}`]: file ? file.name : 'Aucun fichier choisi',
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Formulaire soumis');
  };

  return (
    <div className="reservation-container">
      <form onSubmit={handleSubmit} className="reservation-form">
        {forms.map((_, index) => (
          <div key={index} className="reservation-block reservation-card">
            <div className="reservation-content">
              <div className="reservation-group">
                <label>
                  <i className="fas fa-user"></i> Nom
                </label>
                <input type="text" placeholder="Nom" />
              </div>
              <div className="reservation-group">
                <label>
                  <i className="fas fa-user"></i> Prénom
                </label>
                <input type="text" placeholder="Prénom" />
              </div>
              <div className="reservation-group reservation-file-group">
                <label htmlFor={`passport-${index}`} className="reservation-upload-label">
                  <i className="fas fa-passport"></i> Passeport
                </label>
                <input
                  type="file"
                  id={`passport-${index}`}
                  name="passport"
                  onChange={(e) => handleFileChange(e, index, 'passport')}
                />
                <span className="reservation-file-name">
                  {selectedFiles[`${index}-passport`] || 'Choisir un fichier'}
                </span>
              </div>
              <div className="reservation-group reservation-file-group">
                <label htmlFor={`cin-${index}`} className="reservation-upload-label">
                  <i className="fas fa-id-card"></i> CIN
                </label>
                <input
                  type="file"
                  id={`cin-${index}`}
                  name="cin"
                  onChange={(e) => handleFileChange(e, index, 'cin')}
                />
                <span className="reservation-file-name">
                  {selectedFiles[`${index}-cin`] || 'Choisir un fichier'}
                </span>
              </div>
            </div>
            {index !== 0 && (
              <button
                type="button"
                onClick={() => removeForm(index)}
                className="reservation-remove-button"
              >
                <i className="fas fa-trash"></i>
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addForm} className="reservation-add-button">
          <i className="fas fa-plus"></i>
        </button>
        <button type="submit" className="reservation-submit-button">
          Valider
        </button>
      </form>
    </div>
  );
};

export default Reservation;
