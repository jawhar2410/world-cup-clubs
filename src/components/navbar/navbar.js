import React from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="header">
      <div className="logo"><span>Travel</span></div>
      <div className="auth-buttons">
       <Link to="/login"> <button className="btn">Se Connecter</button>
         </Link>
       <Link to="/signup"> <button className="btn btn-primary">S'inscrire</button>  </Link>
      </div>
    </header>
  );
};

export default Navbar;
