import React from 'react';
import { Link } from 'react-router-dom'; // Importer Link
import './packs.css';
import supporters from '../../images/supporters.jpg'; // Importer l'image

const packs = [
  {
    id: 1,
    title: 'Mkacha5 N°1',
    description:
      "Ce pack est conçu pour les fans qui souhaitent vivre une expérience complète et sans compromis. Profitez d’un séjour confortable avec des transferts inclus et un accès aux matchs de la Coupe du monde des Clubs 2025. Partagez une chambre triple avec vos amis et bénéficiez d'une assurance voyage pour une tranquillité totale.",
    price: '10909DT/personne',
    image: supporters,
  },
  {
    id: 2,
    title: 'Mkacha5 N°2',
    description:
      "Avec le Pack Mkacha5 N°2, profitez d’un confort optimal grâce à une chambre double dans un hôtel 3 étoiles. Ce pack inclut tous les transferts, les billets pour les matchs, et une assurance voyage, offrant un équilibre parfait entre luxe et convivialité.",
    price: '11820DT/personne',
    image: supporters,
  },
  {
    id: 3,
    title: 'Mkacha5 N°3',
    description:
      "Ce pack est idéal pour les aventuriers souhaitant vivre les matchs intensément tout en profitant de prestations pratiques. Séjournez dans un hôtel 3 étoiles avec une chambre triple, transferts inclus, et bénéficiez de billets pour les matchs et d’une assurance voyage.",
    price: '9209DT/personne',
    image: supporters,
  },
  {
    id: 4,
    title: 'Mkacha5 N°4',
    description:
      "Pour un confort supérieur, le Pack Mkacha5 N°4 propose un séjour dans un hôtel 4 étoiles avec une chambre double. Profitez des transferts inclus, des billets pour les matchs, et d’une assurance voyage pour une expérience premium.",
    price: '14991DT/personne',
    image: supporters,
  },
  {
    id: 5,
    title: 'Mkacha5 N°5',
    description:
      "Découvrez le summum du luxe avec le Pack Mkacha5 N°5. Séjournez dans un hôtel 5 étoiles avec une chambre double, profitez des transferts inclus et des billets pour les matchs, et partez l’esprit tranquille grâce à l’assurance voyage.",
    price: '18905DT/personne',
    image: supporters,
  },
];

const Packs = () => {
  return (
    <div className="packs-container">
      {packs.map((pack, index) => (
        <React.Fragment key={pack.id}>
          <div className="packs-card">
            <div className="packs-image-container">
              <img src={pack.image} alt={pack.title} className="packs-image" />
              <div className="packs-price">{pack.price}</div>
            </div>
            <div className="packs-content">
              <h2>{pack.title}</h2>
              <p>{pack.description}</p>
              <Link to={`/pack/${pack.id}`}>
                <button className="packs-button">Voir plus</button>
              </Link>
            </div>
          </div>
          {index < packs.length - 1 && <div className="packs-divider"></div>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Packs;
