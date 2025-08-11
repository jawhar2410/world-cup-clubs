import React from 'react';
import { Link } from 'react-router-dom';
import './home.css';
import fifaImage from '../../images/fifaClub.png';
import fifa from '../../images/fifa.webp';

const Home = () => {
  return (
    <div className="home">
      {/* Contenu principal */}
      <main className="main-content">
        <section className="left-section">
          <div className="image-container">
            <img src={fifa} alt="FIFA Club World Cup 2025" />
          </div>
          <div className="trophy-logo">Club World Cup 2025</div>
          <p>
            FIFA's new premier club competition — the FIFA Club World Cup 2025™ — will seize the world stage from 14 June to 13 July 2025, when 32 of the globe's leading teams gather in the USA for the inaugural edition. Book your seats today to join the passion and find the latest updates and information on tickets for the 64 matches in the USA.
          </p>
          <Link to="/packs">
            <button className="discover-btn">Découvrir</button>
          </Link>
        </section>

        <section className="right-section">
          <p>
            Dans toute sa splendeur
            <strong> Le trophée de la Coupe du Monde des Clubs de la FIFA™</strong> est l'occasion de célébrer l'espoir, l'excellence et la fierté. Il incarne le parcours de chaque club, joueur et supporter, unis par leur passion du football.
          </p>
          <div className="image-container">
            <img src={fifaImage} alt="FIFA Club World Cup 2025" />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;