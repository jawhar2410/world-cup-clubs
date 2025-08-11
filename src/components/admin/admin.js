import React, { useState } from 'react';
import './admin.css';

const Admin = () => {
  const [currentStatus, setCurrentStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDetails, setSelectedDetails] = useState(null);
  const [actionModal, setActionModal] = useState({ show: false, action: '', index: null });
  const rowsPerPage = 6;

  const data = [
    {
      nom: "Nom 1",
      prenom: "Prénom 1",
      email: "email1@example.com",
      pack: "Mkacha5 N1",
      nombres: 3,
      date: "11/12/2024",
      statut: "En attente",
      numero: "123456789",
      adresse: "Adresse 1",
      cin: "cin_image_1.jpg",
      passeport: "passport_image_1.jpg",
    },
    {
      nom: "Nom 2",
      prenom: "Prénom 2",
      email: "email2@example.com",
      pack: "Mkacha5 N4",
      nombres: 1,
      date: "19/12/2024",
      statut: "Accepté",
      numero: "987654321",
      adresse: "Adresse 2",
      cin: "cin_image_2.jpg",
      passeport: "passport_image_2.jpg",
    },
    {
      nom: "Nom 3",
      prenom: "Prénom 3",
      email: "email3@example.com",
      pack: "Mkacha5 N2",
      nombres: 2,
      date: "15/12/2024",
      statut: "Réfusé",
      numero: "555666777",
      adresse: "Adresse 3",
      cin: "cin_image_3.jpg",
      passeport: "passport_image_3.jpg",
    },
  ];
  

  const filteredData = currentStatus === 'all' ? data : data.filter(item => item.statut === currentStatus);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const renderTable = () => {
    const indexOfLastRow = currentPage * rowsPerPage;
    const indexOfFirstRow = indexOfLastRow - rowsPerPage;
    const currentRows = filteredData.slice(indexOfFirstRow, indexOfLastRow);

    return currentRows.map((item, index) => (
      <tr key={index}>
        <td>{item.nom}</td>
        <td>{item.prenom}</td>
        <td>{item.email}</td>
        <td>{item.pack}</td>
        <td>{item.nombres}</td>
        <td>{item.date}</td>
        <td>{item.numero}</td>
        <td>{item.adresse}</td>
        <td>{item.statut}</td>
        <td className="options">
          <button className="btn-action btn-accept" onClick={() => handleActionModal('accept', index)}>Accepter</button>
          <button className="btn-action btn-decline" onClick={() => handleActionModal('decline', index)}>Réfuser</button>
          <button className="btn-action btn-details" onClick={() => handleDetails(item)}>Détails</button>
        </td>
      </tr>
    ));
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleActionModal = (action, index) => {
    setActionModal({ show: true, action, index });
  };

  const handleConfirmAction = () => {
    const actionText = actionModal.action === 'accept' ? 'accepter' : 'refuser';
    console.log(`Demande ${actionText}ée`);
    // Vous pouvez mettre à jour l'état de l'utilisateur ici (accepté ou refusé)
    setActionModal({ show: false, action: '', index: null });
  };

  const handleCancelAction = () => {
    setActionModal({ show: false, action: '', index: null });
  };

  const handleDetails = (item) => {
    setSelectedDetails(item);
  };

  const closeDetails = () => {
    setSelectedDetails(null);
  };

  return (
    <div className="admin-container">
      <div className="admin-status">
        <span onClick={() => { setCurrentStatus('all'); setCurrentPage(1); }} className={currentStatus === 'all' ? 'active' : ''}>Tous</span>
        <span onClick={() => { setCurrentStatus('En attente'); setCurrentPage(1); }} className={currentStatus === 'En attente' ? 'active' : ''}>En attente</span>
        <span onClick={() => { setCurrentStatus('Accepté'); setCurrentPage(1); }} className={currentStatus === 'Accepté' ? 'active' : ''}>Acceptés</span>
        <span onClick={() => { setCurrentStatus('Réfusé'); setCurrentPage(1); }} className={currentStatus === 'Réfusé' ? 'active' : ''}>Réfusés</span>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Email</th>
            <th>Pack</th>
            <th>Nombres</th>
            <th>Date</th>
            <th>Tel</th>
            <th>Adresse</th>
            <th>Statut</th>
            <th>Options</th>
          </tr>
        </thead>
        <tbody>
          {renderTable()}
        </tbody>
      </table>
      <div className="pagination">
        <button 
          onClick={() => handlePageChange(currentPage - 1)} 
          disabled={currentPage === 1}
        >
          Précédent
        </button>
        {[...Array(totalPages)].map((_, index) => (
          <button 
            key={index} 
            onClick={() => handlePageChange(index + 1)} 
            className={currentPage === index + 1 ? 'active' : ''}
          >
            {index + 1}
          </button>
        ))}
        <button 
          onClick={() => handlePageChange(currentPage + 1)} 
          disabled={currentPage === totalPages}
        >
          Suivant
        </button>
      </div>

      {/* Modal d'action (accepter/refuser) */}
      {actionModal.show && (
        <div className="action-modal">
          <div className="action-modal-content">
            <h2>Confirmer l'action</h2>
            <p>Êtes-vous sûr de vouloir {actionModal.action === 'accept' ? 'accepter' : 'refuser'} cette demande ?</p>
            <button className="btn-confirm" onClick={handleConfirmAction}>Confirmer</button>
            <button className="btn-cancel" onClick={handleCancelAction}>Annuler</button>
          </div>
        </div>
      )}

      {/* Détails Modal */}
{selectedDetails && (
        <div className="details-modal">
          <div className="details-content">
            <h2>Détails de la demande</h2>
            <p><strong>Nom:</strong> {selectedDetails.nom}</p>
            <p><strong>Prénom:</strong> {selectedDetails.prenom}</p>
            <p><strong>Email:</strong> {selectedDetails.email}</p>
            <p><strong>Pack:</strong> {selectedDetails.pack}</p>
            <p><strong>Nombres:</strong> {selectedDetails.nombres}</p>
            <p><strong>Date:</strong> {selectedDetails.date}</p>
            <p><strong>Statut:</strong> {selectedDetails.statut}</p>
            <p><strong>Adresse:</strong> {selectedDetails.adresse}</p>

            {/* Affichage des documents de chaque utilisateur */}
            {[...Array(selectedDetails.nombres)].map((_, idx) => (
              <div      div key={idx}>
                <h3>Personne {idx + 1}</h3>
                <p><strong>CIN:</strong> <img src={selectedDetails.cin} alt={`CIN ${idx + 1}`} /></p>
                <p><strong>Passeport:</strong> <img src={selectedDetails.passeport} alt={`Passeport ${idx + 1}`} /></p>
              </div>
            ))}

            <button className="details-close-btn" onClick={closeDetails}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
