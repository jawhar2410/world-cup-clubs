import React, { useState } from 'react';
import './resetpassword.css';
import logo from '../../images/logo.png';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    // Simulation d'envoi de l'email
    setMessage('Un email pour réinitialiser votre mot de passe a été envoyé si l adresse existe.');
  };

  return (
    <div className="reset-password-container">
      <form onSubmit={handleSubmit} className="reset-password-form">
        <div className="logo-container">
          <img src={logo} alt="Logo" className="reset-password-logo" />
        </div>
        <h2>Mot de passe oublié</h2>
        <p>Entrez votre adresse e-mail pour recevoir un lien de réinitialisation.</p>

        <div className="form-group">
          <label htmlFor="email">Adresse e-mail</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Votre adresse e-mail"
            required
          />
        </div>

        {message && <p className="reset-message">{message}</p>}

        <button type="submit" className="reset-button">Envoyer</button>
      </form>
    </div>
  );
};

export default ResetPassword;
